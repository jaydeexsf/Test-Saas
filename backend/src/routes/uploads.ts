import { Router } from "express"
import multer from "multer"
import { z } from "zod"
import { requireAuth } from "./util.js"
import { Queue } from "bullmq"
import Credential from "../models/Credential.js"
const router = Router()
const upload = multer({ storage: multer.memoryStorage() })
const queue = new Queue(process.env.QUEUE_PREFIX ? `${process.env.QUEUE_PREFIX}:ocr` : "ocr", { connection: { host: process.env.REDIS_HOST || "localhost", port: parseInt(process.env.REDIS_PORT || "6379", 10) } })
router.post("/", requireAuth(["admin", "manager"]), upload.single("file"), async (req, res) => {
  const schema = z.object({ personId: z.string() })
  const parsed = schema.safeParse(req.body)
  if (!parsed.success) return res.status(400).json({ error: "invalid_input" })
  if (!req.file) return res.status(400).json({ error: "missing_file" })
  const fileKey = `org_${req.auth.orgId}/person_${parsed.data.personId}/${Date.now()}_${req.file.originalname}`
  await Credential.create({ personId: parsed.data.personId, orgId: req.auth.orgId, fileKey, status: "pending" })
  await queue.add("ocr", { fileKey, buffer: req.file.buffer.toString("base64"), orgId: req.auth.orgId, personId: parsed.data.personId }, { attempts: 5, backoff: { type: "exponential", delay: 2000 } })
  res.status(201).json({ fileKey })
})
export default router


