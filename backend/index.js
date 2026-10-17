/*
Name: Nino Chkhaidze
Date: October 16, 2026
*/

import app from "./server.js"
import mongodb from "mongodb"
import dotenv from "dotenv"
import LaunchesDAO from "./dao/launchesDAO.js"
import CommentsDAO from "./dao/commentsDAO.js"

async function main() {
  dotenv.config()

  const client = new mongodb.MongoClient(process.env.LAUNCHES_DB_URI)
  const port = process.env.PORT || 8000

  try {
    await client.connect()
    await LaunchesDAO.injectDB(client)
    await CommentsDAO.injectDB(client)

    app.listen(port, () => {
      console.log(`server is running on port: ${port}`)
    })
  } catch (error) {
    console.error(error)
    process.exit(1)
  }
}

main().catch(console.error)