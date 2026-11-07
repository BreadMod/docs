import type MarkdownIt from 'markdown-it'
import { renderToSVGString } from 'scratchblocks-plus/node-ssr.js'

export interface ScratchblocksOptions {
  lang?: string // fence language to match
  style?: 'scratch2' | 'scratch3'
  languages?: string[]
  scale?: number
}

export function scratchblocksPlugin(md: MarkdownIt, opts: ScratchblocksOptions = {}) {
  const { lang = 'scratch', style = 'scratch3', languages = ['en'], scale = 1 } = opts
  const fence = md.renderer.rules.fence!

  md.renderer.rules.fence = (tokens, idx, options, env, self) => {
    const tok = tokens[idx]
    if (tok.info.trim() !== lang) return fence(tokens, idx, options, env, self)

	const svg = renderToSVGString(tok.content.trim(), { style, languages, scale })
	const src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg)
	const alt = md.utils.escapeHtml(tok.content.trim())
	return `<img class="scratchblocks" src="${src}" alt="${alt}">`
  }
}