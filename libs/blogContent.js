import sanitizeHtml from 'sanitize-html'

// The blog editor produces HTML. It is sanitized on every write and again on
// render, so a stored value can never run script, whatever put it there.
const OPTIONS = {
  allowedTags: [
    'p', 'br', 'h2', 'h3', 'h4', 'strong', 'b', 'em', 'i', 'u', 's', 'a', 'ul', 'ol', 'li',
    'blockquote', 'code', 'pre', 'hr', 'img', 'figure', 'figcaption', 'div', 'iframe', 'video',
  ],
  allowedAttributes: {
    a: ['href', 'target', 'rel'],
    img: ['src', 'alt', 'title', 'loading'],
    div: ['data-embed', 'class'],
    iframe: ['src', 'allowfullscreen', 'loading', 'title'],
    video: ['src', 'controls', 'playsinline', 'preload', 'loop', 'muted'],
  },
  allowedClasses: { div: ['blog-embed'] },
  allowedSchemes: ['http', 'https', 'mailto'],
  allowedSchemesByTag: { img: ['http', 'https'], video: ['http', 'https'], iframe: ['https'] },
  allowedIframeHostnames: ['www.youtube-nocookie.com', 'player.vimeo.com'],
  allowProtocolRelative: false,
  transformTags: {
    a: (tagName, attribs) => ({
      tagName,
      attribs: { ...attribs, target: '_blank', rel: 'noopener noreferrer' },
    }),
  },
}

export function sanitizeBlogHtml(html) {
  return sanitizeHtml(typeof html === 'string' ? html : '', OPTIONS)
}

// Cleans every block of a blog's `content` array. Unknown block types are dropped.
export function sanitizeBlogContent(content) {
  if (!Array.isArray(content)) return []
  const blocks = []
  for (const block of content) {
    if (!block || typeof block !== 'object') continue
    if (block.type === 'html') {
      blocks.push({ type: 'html', html: sanitizeBlogHtml(block.html) })
    } else if (block.type === 'text') {
      blocks.push({
        type: 'text',
        title: String(block.title ?? ''),
        content: sanitizeBlogHtml(block.content),
      })
    } else if (block.type === 'image') {
      blocks.push({
        type: 'image',
        imageUrl: String(block.imageUrl ?? ''),
        caption: String(block.caption ?? ''),
      })
    }
  }
  return blocks
}
