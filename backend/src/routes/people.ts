import { Router } from "express"
import { z } from "zod"
import Person from "../models/Person.js"
import { requireAuth } from "./util.js"
const router = Router()
router.get("/", requireAuth(), async (req, res) => {
  const orgId = req.auth.orgId
  const people = await Person.find({ orgId }).sort({ createdAt: -1 }).limit(100)
  res.json({ items: people.map(p => ({ id: p._id.toString(), name: p.name, employeeId: p.employeeId })) })
})
router.post("/", requireAuth(["admin", "manager"]), async (req, res) => {
  const schema = z.object({ name: z.string(), employeeId: z.string().optional(), meta: z.any().optional() })
  const parsed = schema.safeParse(req.body)
  if (!parsed.success) return res.status(400).json({ error: "invalid_input" })
  const created = await Person.create({ orgId: req.auth.orgId, name: parsed.data.name, employeeId: parsed.data.employeeId, meta: parsed.data.meta || {} })
  res.status(201).json({ id: created._id.toString() })
})
export default router


