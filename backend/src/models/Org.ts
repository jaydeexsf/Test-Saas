import mongoose, { Schema } from "mongoose"
export type OrgDocument = mongoose.Document & {
  name: string
  settings: Record<string, unknown>
  createdAt: Date
  updatedAt: Date
}
const OrgSchema = new Schema<OrgDocument>({
  name: { type: String, required: true },
  settings: { type: Object, default: {} }
}, { timestamps: true })
export default mongoose.model<OrgDocument>("Org", OrgSchema)


