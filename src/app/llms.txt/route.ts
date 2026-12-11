import { llmsIndex } from '@/content/llms'

export const dynamic = 'force-static'

/** /llms.txt: a Markdown index of the site for AI assistants. See src/content/llms.ts. */
export function GET() {
  return new Response(llmsIndex(), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
