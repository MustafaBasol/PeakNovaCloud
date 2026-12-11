// Turns a pasted link into something the blog can show.
// kinds: image (also animated GIF), video (direct file), youtube, vimeo.

const IMAGE_EXT = /\.(gif|png|jpe?g|webp|avif|svg)(\?.*)?$/i
const VIDEO_EXT = /\.(mp4|webm|ogv|ogg|mov|m4v)(\?.*)?$/i

function toUrl(value) {
  try {
    const url = new URL(String(value || '').trim())
    return url.protocol === 'https:' || url.protocol === 'http:' ? url : null
  } catch {
    return null
  }
}

export function parseImageUrl(value) {
  const url = toUrl(value)
  if (!url) return null
  const host = url.hostname.replace(/^www\./, '')

  // https://giphy.com/gifs/some-title-AbC123 -> the animated file
  if (host === 'giphy.com' && url.pathname.startsWith('/gifs/')) {
    const id = url.pathname.split('/').filter(Boolean).pop().split('-').pop()
    if (id) return { kind: 'image', src: `https://i.giphy.com/media/${id}/giphy.gif` }
  }
  if (VIDEO_EXT.test(url.pathname)) return null
  return { kind: 'image', src: url.toString() }
}

export function parseVideoUrl(value) {
  const url = toUrl(value)
  if (!url) return null
  const host = url.hostname.replace(/^www\./, '').replace(/^m\./, '')

  if (host === 'youtu.be') {
    const id = url.pathname.split('/').filter(Boolean)[0]
    if (/^[\w-]{6,15}$/.test(id || '')) return { kind: 'youtube', src: `https://www.youtube-nocookie.com/embed/${id}` }
  }
  if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
    const parts = url.pathname.split('/').filter(Boolean)
    const id = url.searchParams.get('v') || (['shorts', 'embed', 'live'].includes(parts[0]) ? parts[1] : '')
    if (/^[\w-]{6,15}$/.test(id || '')) return { kind: 'youtube', src: `https://www.youtube-nocookie.com/embed/${id}` }
  }
  if (host === 'vimeo.com' || host === 'player.vimeo.com') {
    const id = url.pathname.split('/').filter(Boolean).find((part) => /^\d+$/.test(part))
    if (id) return { kind: 'vimeo', src: `https://player.vimeo.com/video/${id}` }
  }
  if (VIDEO_EXT.test(url.pathname)) return { kind: 'video', src: url.toString() }
  return null
}

export { IMAGE_EXT, VIDEO_EXT }
