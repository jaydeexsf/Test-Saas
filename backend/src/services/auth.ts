import jwt from "jsonwebtoken"
import bcrypt from "bcryptjs"
import { Types } from "mongoose"
import { UserDocument } from "../models/User.js"
export type TokenPair = { accessToken: string, refreshToken: string }
export async function generatePasswordHash(password: string): Promise<string> {
  const saltRounds = 10
  const hash = await bcrypt.hash(password, saltRounds)
  return hash
}
export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  const ok = await bcrypt.compare(password, hash)
  return ok
}
export function signTokens(user: UserDocument): TokenPair {
  const accessSecret = process.env.JWT_ACCESS_SECRET || "access"
  const refreshSecret = process.env.JWT_REFRESH_SECRET || "refresh"
  const accessTtl = parseInt(process.env.JWT_ACCESS_TTL || "900", 10)
  const refreshTtl = parseInt(process.env.JWT_REFRESH_TTL || "2592000", 10)
  const payload = { sub: user._id.toString(), orgId: (user.orgId as Types.ObjectId).toString(), role: user.role }
  const accessToken = jwt.sign(payload, accessSecret, { expiresIn: accessTtl })
  const refreshToken = jwt.sign(payload, refreshSecret, { expiresIn: refreshTtl })
  return { accessToken, refreshToken }
}
export function verifyAccess(token: string): any {
  const accessSecret = process.env.JWT_ACCESS_SECRET || "access"
  const decoded = jwt.verify(token, accessSecret)
  return decoded
}
export function verifyRefresh(token: string): any {
  const refreshSecret = process.env.JWT_REFRESH_SECRET || "refresh"
  const decoded = jwt.verify(token, refreshSecret)
  return decoded
}


