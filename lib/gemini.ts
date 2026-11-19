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
  const response = await withRetry(() =>
    ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: params.prompt,
      config: {
        systemInstruction: params.systemInstruction,
        responseMimeType: 'application/json',
        responseSchema: params.schema,
      },
    })
  )
  const text = response.text
  if (!text) throw new Error('Gemini returned no text content')
  return JSON.parse(text) as T
}

// The free-tier model regularly returns 503 "high demand" / 429 for a few
// minutes at a time — without retries, most weekly runs were losing posts.
const RETRY_DELAYS_MS = [15_000, 30_000, 60_000, 120_000, 240_000]

function isTransient(err: unknown): boolean {
  const status = (err as { status?: number })?.status
  if (status === 429 || status === 500 || status === 502 || status === 503 || status === 504) return true
  const msg = String((err as Error)?.message ?? err)
  return /"code":\s*(429|500|502|503|504)|UNAVAILABLE|RESOURCE_EXHAUSTED|high demand|ECONNRESET|ETIMEDOUT|fetch failed/i.test(msg)
}

async function withRetry<T>(fn: () => Promise<T>): Promise<T> {
  for (let attempt = 0; ; attempt++) {
    try {
      return await fn()
    } catch (err) {
      if (attempt >= RETRY_DELAYS_MS.length || !isTransient(err)) throw err
      const delay = RETRY_DELAYS_MS[attempt]
      console.warn(`Gemini transient error (attempt ${attempt + 1}), retrying in ${delay / 1000}s...`)
      await new Promise((r) => setTimeout(r, delay))
    }
  }
}
