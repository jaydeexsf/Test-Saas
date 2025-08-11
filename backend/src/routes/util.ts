import { RequestHandler } from "express"
import jwt from "jsonwebtoken"
import { UserRole } from "../models/User.js"
export function requireAuth(roles?: UserRole[]): RequestHandler {
  return (req, res, next) => {
    const header = req.headers.authorization || ""
    const token = header.startsWith("Bearer ") ? header.slice(7) : undefined
    if (!token) return res.status(401).json({ error: "unauthorized" })
    try {
      const payload = jwt.verify(token, process.env.JWT_ACCESS_SECRET || "access") as any
      ;(req as any).auth = payload
      if (roles && !roles.includes(payload.role)) return res.status(403).json({ error: "forbidden" })
      next()
    } catch {
      res.status(401).json({ error: "unauthorized" })
    }
  }
}


