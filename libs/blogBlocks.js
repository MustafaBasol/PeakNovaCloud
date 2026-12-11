// Client-safe helpers (no sanitizer here; the server sanitizes on save).
const esc = (v) => String(v ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]))

// Legacy text/image blocks -> one HTML string, for loading old posts into the editor.
export function blocksToHtml(content) {
  if (!Array.isArray(content)) return ''
  return content
    .map((block) => {
      if (block?.type === 'html') return block.html || ''
      if (block?.type === 'text') {
        return `${block.title ? `<h2>${esc(block.title)}</h2>` : ''}${block.content || ''}`
      }
      if (block?.type === 'image' && block.imageUrl) {
        return `<img src="${esc(block.imageUrl)}" alt="">${block.caption ? `<p><em>${esc(block.caption)}</em></p>` : ''}`
      }
      return ''
    })
    .join('')
}

export function slugify(value) {
  return String(value || '')
    .toLowerCase()
    .replace(/ğ/g, 'g').replace(/ü/g, 'u').replace(/ş/g, 's').replace(/ı/g, 'i').replace(/ö/g, 'o').replace(/ç/g, 'c')
    .normalize('NFKD').replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')
    .slice(0, 80)
}
