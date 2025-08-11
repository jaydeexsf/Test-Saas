import axios from "axios"
export type AiAnalysis = {
  type?: string
  issuer?: string
  issueDate?: string
  expiryDate?: string
  confidence: number
  summary: string
}
export async function analyzeCredentialWithAI(text: string): Promise<AiAnalysis> {
  const deepseekUrl = process.env.DEEPSEEK_API_URL || "https://api.deepseek.com/v1/chat/completions"
  const apiKey = process.env.DEEPSEEK_API_KEY
  if (!apiKey) {
    return { confidence: 0.5, summary: "AI analysis unavailable" }
  }
  try {
    const prompt = `Analyze this credential text and extract structured information. Return JSON with: type (credential type), issuer (issuing organization), issueDate (YYYY-MM-DD), expiryDate (YYYY-MM-DD), confidence (0-1), summary (brief description). Text: ${text}`
    const response = await axios.post(deepseekUrl, {
      model: "deepseek-chat",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.1
    }, {
      headers: { Authorization: `Bearer ${apiKey}` }
    })
    const content = response.data.choices[0]?.message?.content
    if (content) {
      try {
        const parsed = JSON.parse(content)
        return { ...parsed, confidence: parsed.confidence || 0.5 }
      } catch {
        return { confidence: 0.5, summary: content }
      }
    }
  } catch (error) {
    console.error("AI analysis failed:", error)
  }
  return { confidence: 0.5, summary: "AI analysis failed" }
}
