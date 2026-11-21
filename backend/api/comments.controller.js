/*
Name: Nino Chkhaidze
CUD Node.js Data using React.js
Date: November 20, 2026
*/

import CommentsDAO from '../dao/commentsDAO.js'

export default class CommentsController {

  static async apiPostComment(req,res,next) {
    console.log(req.body);
    try {
      const launchId = req.body.launchId
      const text = req.body.text

      const userInfo = {
        name: req.body.username,
        _id: req.body.userId
      }

      const commentResponse = await CommentsDAO.addComment(
        launchId,
        userInfo,
        text
      )
    res.json(commentResponse)
    } catch(e) {
    res.status(500).json({ error: e.message })
    }
  }

  static async apiUpdateComment(req,res,next) {
  try {
    const commentId = req.body.commentId
    const text = req.body.text
    const userId = req.body.userId;
    
    const commentResponse = await CommentsDAO.updateComment(
      commentId,
      userId,
      text
    )

    var { error } = commentResponse
    if(error) {
      res.status(500).json({ error });
      return
    }
    if(commentResponse.modifiedCount === 0) {
      throw new Error ("unable to update comment. User may not be original poster")
    }
    res.json(commentResponse)
  } catch(e) {
    res.status(500).json({ error: e.message})
  }
}

    static async apiDeleteComment(req,res,next) {
  try {
    const commentId = req.body.commentId
    const userId = req.body.userId
    const commentResponse = await CommentsDAO.deleteComment(
      commentId,
      userId,
    )
    res.json(commentResponse)
  } catch(e) {
    res.status(500).json({ error: e.message})
  }
}

  



}
