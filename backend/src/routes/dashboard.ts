import { Router } from "express"
import { requireAuth } from "./util.js"
import Credential from "../models/Credential.js"
const router = Router()
router.get("/health", requireAuth(), async (req, res) => {
  const now = new Date()
  const in30 = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000)
  const expiring = await Credential.countDocuments({ orgId: req.auth.orgId, expiryDate: { $lte: in30 }, status: { $in: ["active", "pending"] } })
  res.json({ expiringIn30Days: expiring, score: Math.max(0, 100 - expiring) })
})
export default router


