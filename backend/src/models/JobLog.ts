import mongoose, { Schema } from "mongoose"
export type JobLogDocument = mongoose.Document & {
  jobId: string
  type: string
  status: string
  payload?: Record<string, unknown>
  result?: Record<string, unknown>
  createdAt: Date
  updatedAt: Date
}
const JobLogSchema = new Schema<JobLogDocument>({
  jobId: { type: String, index: true },
  type: { type: String, required: true },
  status: { type: String, required: true },
  payload: { type: Object },
  result: { type: Object }
}, { timestamps: true })
export default mongoose.model<JobLogDocument>("JobLog", JobLogSchema)


