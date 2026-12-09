/*
Name: Nino Chkhaidze
CUD Node.js Data using React.js
Date: November 20, 2026
*/

import mongodb from "mongodb"
const ObjectId = mongodb.ObjectId
let launches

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
      query.name = {
        $regex: filters.name,
        $options: "i"
      }
    }

    if (filters.status) {
      query["status.name"] = {
        $regex: filters.status,
        $options: "i"
      }
    }
    
    if (filters.rocket) {
        query["rocket.configuration.name"] = {
            $regex: filters.rocket,
            $options: "i"
        }   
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

    try {
      const launchesList = await launches
        .find(query)
        .limit(itemsPerPage)
        .skip(itemsPerPage * pageNumber)
        .toArray()

      const totalNumLaunches = await launches.countDocuments(query)

      return {
        launchesList,
        totalNumLaunches
      }
    } catch (error) {
      console.error(`Unable to retrieve launches: ${error}`)

      return {
        launchesList: [],
        totalNumLaunches: 0
      }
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