import Tesseract from "tesseract.js"
export type OcrAdapter = (buffer: Buffer) => Promise<string>
export function createTesseractAdapter(): OcrAdapter {
  return async buffer => {
    try {
      const { data } = await Tesseract.recognize(buffer, "eng")
      return data.text || ""
    } catch {
      return ""
    }
  }
}


