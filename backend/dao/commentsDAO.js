/*
Name: Nino Chkhaidze
CUD Node.js Data using React.js
Date: November 20, 2026
*/

import mongodb from "mongodb"
const ObjectId = mongodb.ObjectId

let comments
export default class CommentsDAO {
  static async injectDB(conn) {
    if (comments) {
      return
    } try {
      comments = await conn.db(process.env.LAUNCHES_NS).collection("comments_nc582")
    } catch (e) {
      console.error(`unable to establish connection handle in commentDAO: ${e}`)
    }
  }

  static async addComment(launchId, user, text) {
    try {
      const commentDoc = {
        username: user.name,
        userId: user._id,
        text: text,
        launchId: ObjectId.createFromHexString(launchId),
        lastModified: new Date()
      }
      return await comments.insertOne(commentDoc)
    } catch (e) {
      console.error(`unable to post comment: ${e}`)
      console.error(e)
      return { error: e }
    }
  }

  static async updateComment(commentId, userId, text) {
    try {
      const updateResponse = await comments.updateOne(
        { userId: userId, _id: ObjectId.createFromHexString(commentId) },
        { $set: { text: text, lastModified: new Date() } }
      )
      return updateResponse
    } catch (e) {
      console.error(`unable to update comment: ${e}`)
      console.error(e)
      return { error: e }
    }
  }

  static async deleteComment(commentId, userId) {
    try {
      const deleteResponse = await comments.deleteOne({
        _id: ObjectId.createFromHexString(commentId),
        userId: userId
      })
      return deleteResponse
    } catch (e) {
      console.error(`unable to delete comment: ${e}`)
      console.error(e)
      return { error: e.message }
    }
  }
}
