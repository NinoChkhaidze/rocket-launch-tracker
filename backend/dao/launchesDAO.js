/*
Name: Nino Chkhaidze
CUD Node.js Data using React.js
Date: November 20, 2026
*/

import mongodb from "mongodb"
const ObjectId = mongodb.ObjectId
let launches

// The only fields a launch card shows (_id is included automatically)
const cardFields = {
  name: 1,
  net: 1,
  image: 1,
  "status.name": 1,
  "status.abbrev": 1,
  "mission.name": 1,
  "rocket.configuration.name": 1,
  "pad.location.name": 1
}

export default class LaunchesDAO {
  static async injectDB(connection) {
    if (launches) {
      return
    } try {
      launches = connection.db(process.env.LAUNCHES_NS).collection("launches_nc582")
    } catch (e) {
      console.error(`Unable to connect to launches collection: ${e}`)
    }
  }

  static async getLaunches({
    filters = {},
    pageNumber = 0,
    itemsPerPage = 20
  } = {}) {
    let query = {}

    if (filters.name) {
      // Escape characters that have a special meaning in a regex
      query.name = {
        $regex: String(filters.name).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
        $options: "i"
      }
    }

    // "net" is text such as "2026-09-19T03:15:00Z", so a year is a text range
    if (filters.year) {
      query.net = {
        $gte: filters.year,
        $lt: String(Number(filters.year) + 1)
      }
    }

    if (filters.status) {
      query["status.name"] = filters.status
    }

    if (filters.rocket) {
      query["rocket.configuration.name"] = filters.rocket
    }

    if (filters.mission) {
        query["mission.name"] = {
            $regex: filters.mission,
            $options: "i"
        }
    }

    if (filters.company) {
      query["launch_service_provider.name"] = filters.company
    }

    const launchesList = await launches
      .find(query)
      .project(cardFields)
      .sort({ net: -1, _id: 1 })
      .limit(itemsPerPage)
      .skip(itemsPerPage * pageNumber)
      .toArray()

    const totalNumLaunches = await launches.countDocuments(query)

    return {
      launchesList,
      totalNumLaunches
    }
  }

  // The choices for the dropdown menus
  static async getFilters() {
    const sorted = (values) => values.filter(Boolean).sort((a, b) => a.localeCompare(b))

    const [years, rocket, status, company] = await Promise.all([
      // The year is the first 4 characters of "net"
      launches.aggregate([{ $group: { _id: { $substrCP: ["$net", 0, 4] } } }]).toArray(),
      launches.distinct("rocket.configuration.name"),
      launches.distinct("status.name"),
      launches.distinct("launch_service_provider.name")
    ])

    return {
      year: sorted(years.map((year) => year._id)).reverse(),
      rocket: sorted(rocket),
      result: sorted(status),
      company: sorted(company)
    }
  }

  static async getLaunchById(id) {
  
    try {
      return await launches.aggregate([
        {
          $match: {
            _id: new ObjectId(id)
          }
        },
        { $lookup:
          {
            from: 'comments_nc582',
            localField: '_id',
            foreignField: 'launchId',
            as: 'comments'
          }
        }
      ]).next()
    }
    catch (error) {
      console.error(`Unable to retrieve launch by ID: ${error}`)
      return null
    }
  }

}