import { GoogleGenAI } from '@google/genai'

// Free-tier Gemini model — used across the blog and Sesigo SEO content
// generators instead of Claude, to avoid Anthropic API cost. Swap this
// constant if Google renames/retires the model (gemini-2.5-flash was
// retired for new users as of this writing; 3.6-flash is its replacement).
export const GEMINI_MODEL = 'gemini-3.6-flash'

export function createGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY
  if (!apiKey) throw new Error('Missing GEMINI_API_KEY')
  return new GoogleGenAI({ apiKey })
}

/**
 * Calls Gemini with a JSON schema and returns the parsed object. Throws if
 * the model doesn't return valid JSON (rare with responseMimeType set, but
 * not impossible) — callers should catch and handle.
 */
export async function generateJson<T>(params: {
  systemInstruction: string
  prompt: string
  schema: Record<string, unknown>
}): Promise<T> {
  const ai = createGeminiClient()
  const response = await ai.models.generateContent({
    model: GEMINI_MODEL,
    contents: params.prompt,
    config: {
      systemInstruction: params.systemInstruction,
      responseMimeType: 'application/json',
      responseSchema: params.schema,
    },
  })
  const text = response.text
  if (!text) throw new Error('Gemini returned no text content')
  return JSON.parse(text) as T
}
