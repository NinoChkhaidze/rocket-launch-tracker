/*
Name: Nino Chkhaidze
CUD Node.js Data using React.js
Date: November 20, 2026
*/

import express from 'express'
import LaunchesController from "./launches.controller.js"
import CommentsController from "./comments.controller.js"

const router = express.Router()
router.route("/").get(LaunchesController.apiGetLaunches)
router.route("/filters").get(LaunchesController.apiGetFilters)
router.route("/id/:id").get(LaunchesController.apiGetLaunchById)

router.route("/comment")
    .post(CommentsController.apiPostComment)
    .put(CommentsController.apiUpdateComment)
    .delete(CommentsController.apiDeleteComment);
    
export default router

