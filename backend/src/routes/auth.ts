import { Router } from "express"
import { z } from "zod"
import Org from "../models/Org.js"
import User from "../models/User.js"
import { generatePasswordHash, signTokens, verifyPassword, verifyRefresh } from "../services/auth.js"
const router = Router()
router.post("/register", async (req, res) => {
  const schema = z.object({ orgName: z.string(), name: z.string(), email: z.string().email(), password: z.string().min(8) })
  const parsed = schema.safeParse(req.body)
  if (!parsed.success) return res.status(400).json({ error: "invalid_input" })
  const existing = await User.findOne({ email: parsed.data.email })
  if (existing) return res.status(409).json({ error: "email_exists" })
  const org = await Org.create({ name: parsed.data.orgName, settings: {} })
  const passwordHash = await generatePasswordHash(parsed.data.password)
  const user = await User.create({ orgId: org._id, email: parsed.data.email, passwordHash, role: "admin", name: parsed.data.name })
  const tokens = signTokens(user)
  res.json({ user: { id: user._id.toString(), orgId: org._id.toString(), email: user.email, role: user.role, name: user.name }, tokens })
})
router.post("/login", async (req, res) => {
  const schema = z.object({ email: z.string().email(), password: z.string() })
  const parsed = schema.safeParse(req.body)
  if (!parsed.success) return res.status(400).json({ error: "invalid_input" })
  const user = await User.findOne({ email: parsed.data.email })
  if (!user) return res.status(401).json({ error: "invalid_credentials" })
  const ok = await verifyPassword(parsed.data.password, user.passwordHash)
  if (!ok) return res.status(401).json({ error: "invalid_credentials" })
  const tokens = signTokens(user)
  await User.updateOne({ _id: user._id }, { $set: { lastLogin: new Date() } })
  res.json({ user: { id: user._id.toString(), orgId: user.orgId.toString(), email: user.email, role: user.role, name: user.name }, tokens })
})
router.post("/refresh", async (req, res) => {
  const schema = z.object({ refreshToken: z.string() })
  const parsed = schema.safeParse(req.body)
  if (!parsed.success) return res.status(400).json({ error: "invalid_input" })
  try {
    const payload = verifyRefresh(parsed.data.refreshToken)
    const user = await User.findById(payload.sub)
    if (!user) return res.status(401).json({ error: "invalid_token" })
    const tokens = signTokens(user)
    res.json({ tokens })
  } catch {
    res.status(401).json({ error: "invalid_token" })
  }
})
export default router


