import { llmsFull } from '@/content/llms'

export const dynamic = 'force-static'

/** /llms-full.txt: the index plus every article in full. See src/content/llms.ts. */
export function GET() {
  return new Response(llmsFull(), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
