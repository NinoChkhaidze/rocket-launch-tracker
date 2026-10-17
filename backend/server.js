/*
Name: Nino Chkhaidze
Date: October 16, 2026
*/

import express from 'express'
import cors from 'cors'
import launches from './api/launches.route.js'

const app = express()

app.use(cors())
app.use(express.json())

app.use("/api/v1/nc582/launches", launches)

app.use((req,res) => {
  res.status(404).json({error: "not found"})
})

export default app

