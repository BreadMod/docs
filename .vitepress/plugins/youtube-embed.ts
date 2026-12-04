import type MarkdownIt from 'markdown-it'

/**
 * Embed YouTube videos and playlists with image syntax:
 *
 *   ![Title](https://www.youtube.com/watch?v=dQw4w9WgXcQ)
 *   ![Title](https://youtu.be/dQw4w9WgXcQ)
 *   ![Title](https://www.youtube.com/playlist?list=PLxxxxxxxx)
 *   ![Title](https://www.youtube.com/watch?v=dQw4w9WgXcQ&list=PLxxxxxxxx)
 *
 * Non-YouTube images render normally.
 */

const VIDEO_ID = /^[\w-]{11}$/
const PLAYLIST_ID = /^[\w-]+$/

function embedUrl(src: string): string | null {
  let url: URL
  try {
    url = new URL(src)
  } catch {
    return null
  }

  const host = url.hostname.replace(/^(www|m)\./, '')
  let video: string | null | undefined
  if (host === 'youtu.be') {
    video = url.pathname.split('/')[1]
  } else if (host === 'youtube.com') {
    video =
      url.pathname === '/watch'
        ? url.searchParams.get('v')
        : url.pathname.match(/^\/(?:embed|shorts|live)\/([\w-]{11})/)?.[1]
  } else {
    return null
  }

  const list = url.searchParams.get('list')
  const hasVideo = !!video && VIDEO_ID.test(video)
  const hasList = !!list && PLAYLIST_ID.test(list)

  const base = 'https://www.youtube-nocookie.com/embed/'
  if (hasVideo && hasList) return `${base}${video}?list=${list}`
  if (hasVideo) return `${base}${video}`
  if (hasList) return `${base}videoseries?list=${list}`
  return null
}

export function youtubeEmbed(md: MarkdownIt): void {
  const fallback =
    md.renderer.rules.image ??
    ((tokens, idx, options, _env, self) => self.renderToken(tokens, idx, options))

  md.renderer.rules.image = (tokens, idx, options, env, self) => {
    const token = tokens[idx]
    const src = embedUrl(token.attrGet('src') ?? '')
    if (!src) return fallback(tokens, idx, options, env, self)

    const title = md.utils.escapeHtml(token.content || 'YouTube video')
    return (
      `<div style="width:100%;max-width:none;aspect-ratio:16/9;margin:16px 0;border-radius:8px;overflow:hidden;background:#000">` +
      `<iframe src="${src}" title="${title}" loading="lazy" ` +
      `style="width:100%;height:100%;border:0" ` +
      `allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" ` +
      `referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>` +
      `</div>`
    )
  }
}

export default youtubeEmbed