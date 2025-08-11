import mongoose, { Schema, Types } from "mongoose"
export type PersonDocument = mongoose.Document & {
  orgId: Types.ObjectId
  name: string
  employeeId?: string
  meta: Record<string, unknown>
  createdAt: Date
  updatedAt: Date
}
const PersonSchema = new Schema<PersonDocument>({
  orgId: { type: Schema.Types.ObjectId, ref: "Org", required: true, index: true },
  name: { type: String, required: true },
  employeeId: { type: String },
  meta: { type: Object, default: {} }
}, { timestamps: true })
export default mongoose.model<PersonDocument>("Person", PersonSchema)


