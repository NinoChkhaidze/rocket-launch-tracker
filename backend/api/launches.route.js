/*
Name: Nino Chkhaidze
Date: October 2, 2026
*/

import express from 'express'
import LaunchesController from "./launches.controller.js"

const router = express.Router()
router.route("/").get(LaunchesController.apiGetLaunches)
export default router

