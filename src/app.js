import express from "express"
import cors from "cors"
import dotenv from "dotenv"

import contactRoutes from "./api/routes/contact.routes.js"

import { errorMiddleware } from "./middleware/error.middleware.js"
import { notFoundMiddleware } from "./middleware/notFound.middleware.js"

dotenv.config()

const app = express()

app.use(cors())
app.use(express.json())

app.get("/", (req, res) => {
  res.json({
    message: "Corporate API running"
  })
})

app.use("/api/contact", contactRoutes)

app.use(notFoundMiddleware)
app.use(errorMiddleware)

export default app