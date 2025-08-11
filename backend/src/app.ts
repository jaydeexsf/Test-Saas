import dotenv from "dotenv"
dotenv.config()
import express from "express"
import cors from "cors"
import mongoose from "mongoose"
import authRouter from "./routes/auth.js"
import peopleRouter from "./routes/people.js"
import uploadsRouter from "./routes/uploads.js"
import dashboardRouter from "./routes/dashboard.js"
const app = express()
app.use(cors({ origin: process.env.CORS_ORIGINS?.split(",") || ["*"] }))
app.use(express.json())
const mongoUri = process.env.MONGO_URI || "mongodb://localhost:27017/credentialguard"
mongoose.set("strictQuery", true)
mongoose.connect(mongoUri)
app.use("/api/auth", authRouter)
app.use("/api/people", peopleRouter)
app.use("/api/uploads", uploadsRouter)
app.use("/api/dashboard", dashboardRouter)
app.get("/api/health", (_, res) => res.json({ ok: true }))
export default app


