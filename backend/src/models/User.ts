import mongoose, { Schema, Types } from "mongoose"
export type UserRole = "admin" | "manager" | "viewer"
export type UserDocument = mongoose.Document & {
  orgId: Types.ObjectId
  email: string
  passwordHash: string
  role: UserRole
  name: string
  lastLogin?: Date
  createdAt: Date
  updatedAt: Date
}
const UserSchema = new Schema<UserDocument>({
  orgId: { type: Schema.Types.ObjectId, ref: "Org", required: true },
  email: { type: String, required: true, unique: true, index: true },
  passwordHash: { type: String, required: true },
  role: { type: String, enum: ["admin", "manager", "viewer"], required: true },
  name: { type: String, required: true },
  lastLogin: { type: Date }
}, { timestamps: true })
export default mongoose.model<UserDocument>("User", UserSchema)


