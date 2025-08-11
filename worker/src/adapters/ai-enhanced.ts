import Tesseract from "tesseract.js"
import { analyzeCredentialWithAI } from "../../backend/src/services/ai.js"
export type EnhancedOcrResult = {
  text: string
  aiAnalysis: {
    type?: string
    issuer?: string
    issueDate?: string
    expiryDate?: string
    confidence: number
    summary: string
  }
}
export async function createAiEnhancedAdapter(): Promise<(buffer: Buffer) => Promise<EnhancedOcrResult>> {
  return async buffer => {
    const { data } = await Tesseract.recognize(buffer, "eng")
    const text = data.text || ""
    const aiAnalysis = await analyzeCredentialWithAI(text)
    return { text, aiAnalysis }
  }
}
