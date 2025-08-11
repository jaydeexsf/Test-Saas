import dotenv from "dotenv"
dotenv.config()
import { Worker, QueueEvents, Queue } from "bullmq"
import mongoose from "mongoose"
import Credential from "./models/Credential.js"
import { createTesseractAdapter } from "./adapters/tesseract.js"
import { createAiEnhancedAdapter } from "./adapters/ai-enhanced.js"
const connection = { host: process.env.REDIS_HOST || "localhost", port: parseInt(process.env.REDIS_PORT || "6379", 10) }
const queueName = process.env.QUEUE_PREFIX ? `${process.env.QUEUE_PREFIX}:ocr` : "ocr"
const queue = new Queue(queueName, { connection })
const events = new QueueEvents(queueName, { connection })
const mongoUri = process.env.MONGO_URI || "mongodb://localhost:27017/credentialguard"
mongoose.set("strictQuery", true)
mongoose.connect(mongoUri).then(() => {
  const useAI = process.env.DEEPSEEK_API_KEY && process.env.DEEPSEEK_API_KEY !== ""
  let ocr: any
  if (useAI) {
    createAiEnhancedAdapter().then(adapter => {
      ocr = adapter
    })
  } else {
    ocr = createTesseractAdapter()
  }
  const w = new Worker(queueName, async job => {
    if (job.name !== "ocr") return
    const payload = job.data as { fileKey: string, buffer: string, orgId: string, personId: string }
    const buffer = Buffer.from(payload.buffer, "base64")
    if (useAI && ocr) {
      const result = await ocr(buffer)
      const { text, aiAnalysis } = result
      const expiryDate = aiAnalysis.expiryDate ? new Date(aiAnalysis.expiryDate) : undefined
      await Credential.updateOne({ fileKey: payload.fileKey }, { 
        $set: { 
          orgId: payload.orgId, 
          personId: payload.personId, 
          ocrData: { text, aiAnalysis }, 
          type: aiAnalysis.type,
          issuer: aiAnalysis.issuer,
          issueDate: aiAnalysis.issueDate ? new Date(aiAnalysis.issueDate) : undefined,
          expiryDate,
          status: expiryDate && expiryDate < new Date() ? "expired" : "active", 
          confidence: aiAnalysis.confidence 
        } 
      })
    } else {
      const text = await ocr(buffer)
      const issuer = text.split("\n").find(l => l.toLowerCase().includes("issuer")) || undefined
      const expiry = text.match(/(\d{4}-\d{2}-\d{2})/)
      const expiryDate = expiry ? new Date(expiry[1]) : undefined
      await Credential.updateOne({ fileKey: payload.fileKey }, { 
        $set: { 
          orgId: payload.orgId, 
          personId: payload.personId, 
          ocrData: { text }, 
          issuer, 
          expiryDate, 
          status: expiryDate && expiryDate < new Date() ? "expired" : "active", 
          confidence: 0.6 
        } 
      })
    }
  }, { connection, concurrency: 2, prefix: process.env.QUEUE_PREFIX || "" })
  events.on("completed", () => {})
  events.on("failed", () => {})
  process.on("SIGINT", async () => { await w.close(); await events.close(); await queue.close(); await mongoose.disconnect(); process.exit(0) })
})


