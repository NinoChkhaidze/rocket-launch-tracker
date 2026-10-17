/*
Name: Nino Chkhaidze
CUD MongoDB Data using Node.js
Date: October 16, 2026
*/

import express from 'express'
import LaunchesController from "./launches.controller.js"
import CommentsController from "./comments.controller.js"

const router = express.Router()
router.route("/").get(LaunchesController.apiGetLaunches)

router.route("/comment")
    .post(CommentsController.apiPostComment)
    .put(CommentsController.apiUpdateComment)
    .delete(CommentsController.apiDeleteComment);

export default router

