/*
Name: Nino Chkhaidze
Date: October 2, 2026
*/

import LaunchesDAO from "../dao/launchesDAO.js"

export default class LaunchesController {
  static async apiGetLaunches(req, res) {
    try {
      const itemsPerPage = req.query.itemsPerPage ? parseInt(req.query.itemsPerPage) : 20
      const pageNumber = req.query.page ? parseInt(req.query.page) : 0
      let filters = {}

      if (req.query.name) {
        filters.name = req.query.name
      }

      if (req.query.status) {
        filters.status = req.query.status
      }

      if (req.query.rocket) {
        filters.rocket = req.query.rocket
        }

      if (req.query.mission) {
        filters.mission = req.query.mission
      }

      const { launchesList, totalNumLaunches } =
        await LaunchesDAO.getLaunches({
          filters,
          pageNumber,
          itemsPerPage
        })

      res.json({
        launches: launchesList,
        pageNumber,
        itemsPerPage,
        filters,
        total_results: totalNumLaunches
      })
    } catch (error) {
      console.error(error)
      res.status(500).json({ error: error.message })
    }
  }
}