import mongoose, { Schema, Types } from "mongoose"
export type CredentialStatus = "pending" | "active" | "expired" | "invalid"
export type CredentialDocument = mongoose.Document & {
  personId: Types.ObjectId
  orgId: Types.ObjectId
  fileKey: string
  type?: string
  issuer?: string
  issueDate?: Date
  expiryDate?: Date
  status: CredentialStatus
  ocrData?: Record<string, unknown>
  confidence?: number
  createdAt: Date
  updatedAt: Date
}
const CredentialSchema = new Schema<CredentialDocument>({
  personId: { type: Schema.Types.ObjectId, ref: "Person", required: true, index: true },
  orgId: { type: Schema.Types.ObjectId, ref: "Org", required: true, index: true },
  fileKey: { type: String, required: true },
  type: { type: String },
  issuer: { type: String },
  issueDate: { type: Date },
  expiryDate: { type: Date },
  status: { type: String, enum: ["pending", "active", "expired", "invalid"], default: "pending", index: true },
  ocrData: { type: Object },
  confidence: { type: Number }
}, { timestamps: true })
export default mongoose.model<CredentialDocument>("Credential", CredentialSchema)


