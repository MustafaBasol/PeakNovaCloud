'use client'
import React, { useState } from 'react'
import { useEditor, EditorContent } from '@tiptap/react'
import { BubbleMenu, FloatingMenu } from '@tiptap/react/menus'
import StarterKit from '@tiptap/starter-kit'
import Image from '@tiptap/extension-image'
import Placeholder from '@tiptap/extension-placeholder'
import { Node } from '@tiptap/core'
import { parseImageUrl, parseVideoUrl } from '@/libs/blogMedia'
import '@/components/blog-prose/blog-prose.css'

// Video block: YouTube / Vimeo iframe or a direct video file.
const Embed = Node.create({
  name: 'embed',
  group: 'block',
  atom: true,
  draggable: true,
  addAttributes() {
    return { src: { default: null }, kind: { default: 'video' } }
  },
  parseHTML() {
    return [{
      tag: 'div[data-embed]',
      getAttrs: (el) => {
        const src = el.querySelector('iframe,video')?.getAttribute('src')
        return src ? { src, kind: el.getAttribute('data-embed') } : false
      },
    }]
  },
  renderHTML({ node }) {
    const { src, kind } = node.attrs
    const inner = kind === 'video'
      ? ['video', { src, controls: 'true', playsinline: 'true', preload: 'metadata' }]
      : ['iframe', { src, allowfullscreen: 'true', loading: 'lazy', title: 'Embedded video' }]
    return ['div', { 'data-embed': kind, class: 'blog-embed' }, inner]
  },
})

const btn = 'px-2.5 py-1.5 rounded text-sm hover:bg-gray-100 text-gray-700 data-[on=true]:bg-gray-900 data-[on=true]:text-white'

export default function BlogEditor({ initialHtml, onChange }) {
  const [panel, setPanel] = useState(null) // 'image' | 'video' | 'link'
  const [value, setValue] = useState('')
  const [problem, setProblem] = useState('')

  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({ heading: { levels: [2, 3] }, link: { openOnClick: false, autolink: true } }),
      Image.configure({ inline: false }),
      Embed,
      Placeholder.configure({ placeholder: 'Hikâyeni yaz… (boş satırda + ile görsel, GIF veya video ekle)' }),
    ],
    content: initialHtml || '',
    onUpdate: ({ editor: e }) => onChange(e.getHTML()),
  })

  if (!editor) return <div className="min-h-[300px]" />

  // Inserts below the cursor (or replaces an empty line) so earlier media is never overwritten.
  const insertBlock = (node) => {
    const { selection } = editor.state
    const { $from } = selection
    let target
    if (!selection.node && $from.parent.type.name === 'paragraph' && $from.parent.content.size === 0) {
      target = { from: $from.before(), to: $from.after() }
    } else {
      target = selection.node ? selection.to : selection.$to.after()
    }
    editor.chain().focus().insertContentAt(target, [node, { type: 'paragraph' }]).run()
  }

  const open = (kind) => {
    setPanel(kind)
    setProblem('')
    setValue(kind === 'link' ? editor.getAttributes('link').href || '' : '')
  }

  const submit = (e) => {
    e?.preventDefault?.()
    const text = value.trim()
    if (panel === 'link') {
      if (!text) editor.chain().focus().unsetLink().run()
      else if (/^(https?:\/\/|mailto:)/i.test(text)) editor.chain().focus().extendMarkRange('link').setLink({ href: text }).run()
      else return setProblem('Bağlantı http(s):// ile başlamalı.')
    } else if (panel === 'image') {
      const media = parseImageUrl(text)
      if (!media) return setProblem('Geçerli bir görsel/GIF bağlantısı gir (http veya https).')
      insertBlock({ type: 'image', attrs: { src: media.src } })
    } else if (panel === 'video') {
      const media = parseVideoUrl(text)
      if (!media) return setProblem('YouTube, Vimeo veya doğrudan .mp4/.webm bağlantısı gir.')
      insertBlock({ type: 'embed', attrs: { src: media.src, kind: media.kind } })
    }
    setPanel(null)
    setValue('')
  }

  const on = (name, attrs) => editor.isActive(name, attrs)

  return (
    <div className="border rounded-lg bg-white">
      <div className="sticky top-0 z-10 flex flex-wrap items-center gap-1 border-b bg-white/95 p-2 rounded-t-lg">
        <button type="button" className={btn} data-on={on('bold')} onClick={() => editor.chain().focus().toggleBold().run()}><b>B</b></button>
        <button type="button" className={btn} data-on={on('italic')} onClick={() => editor.chain().focus().toggleItalic().run()}><i>I</i></button>
        <button type="button" className={btn} data-on={on('heading', { level: 2 })} onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}>H2</button>
        <button type="button" className={btn} data-on={on('heading', { level: 3 })} onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}>H3</button>
        <button type="button" className={btn} data-on={on('blockquote')} onClick={() => editor.chain().focus().toggleBlockquote().run()}>“ ”</button>
        <button type="button" className={btn} data-on={on('bulletList')} onClick={() => editor.chain().focus().toggleBulletList().run()}>• Liste</button>
        <button type="button" className={btn} data-on={on('codeBlock')} onClick={() => editor.chain().focus().toggleCodeBlock().run()}>{'</>'}</button>
        <button type="button" className={btn} data-on={on('link')} onClick={() => open('link')}>Bağlantı</button>
        <span className="mx-1 h-5 w-px bg-gray-300" />
        <button type="button" className={btn} onClick={() => open('image')}>🖼 Görsel / GIF</button>
        <button type="button" className={btn} onClick={() => open('video')}>▶ Video</button>
        <button type="button" className={btn} onClick={() => editor.chain().focus().setHorizontalRule().run()}>— Ayraç</button>
      </div>

      {panel && (
        <div className="flex flex-col gap-2 border-b bg-gray-50 p-3">
          <label className="text-sm text-gray-700" htmlFor="blog-media-url">
            {panel === 'image' && 'Görsel veya GIF bağlantısı (Giphy sayfa bağlantıları da olur)'}
            {panel === 'video' && 'YouTube, Vimeo veya doğrudan video (.mp4, .webm) bağlantısı'}
            {panel === 'link' && 'Bağlantı adresi (boş bırakırsan bağlantı kaldırılır)'}
          </label>
          <div className="flex gap-2">
            <input id="blog-media-url" autoFocus value={value} onChange={(e) => { setValue(e.target.value); setProblem('') }}
              onKeyDown={(e) => { if (e.key === 'Enter') submit(e) }}
              placeholder="https://" className="flex-1 rounded border p-2" />
            <button type="button" onClick={submit} className="rounded bg-blue-600 px-4 text-white">Ekle</button>
            <button type="button" className="rounded bg-gray-200 px-3" onClick={() => setPanel(null)}>Vazgeç</button>
          </div>
          {problem && <p className="text-sm text-red-600">{problem}</p>}
        </div>
      )}

      <BubbleMenu editor={editor} shouldShow={({ editor: e, from, to }) => from !== to && !e.isActive('image') && !e.isActive('embed')}>
        <div className="flex gap-1 rounded-lg bg-gray-900 p-1 text-white shadow-lg">
          <button type="button" className="px-2 py-1 rounded hover:bg-gray-700" onClick={() => editor.chain().focus().toggleBold().run()}><b>B</b></button>
          <button type="button" className="px-2 py-1 rounded hover:bg-gray-700" onClick={() => editor.chain().focus().toggleItalic().run()}><i>I</i></button>
          <button type="button" className="px-2 py-1 rounded hover:bg-gray-700" onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}>H2</button>
          <button type="button" className="px-2 py-1 rounded hover:bg-gray-700" onClick={() => editor.chain().focus().toggleBlockquote().run()}>“ ”</button>
          <button type="button" className="px-2 py-1 rounded hover:bg-gray-700" onClick={() => open('link')}>🔗</button>
        </div>
      </BubbleMenu>

      <FloatingMenu editor={editor}>
        <div className="flex gap-1 rounded-full border bg-white px-2 py-1 text-sm shadow">
          <button type="button" className="px-2 hover:text-blue-600" onClick={() => open('image')}>🖼 Görsel / GIF</button>
          <button type="button" className="px-2 hover:text-blue-600" onClick={() => open('video')}>▶ Video</button>
          <button type="button" className="px-2 hover:text-blue-600" onClick={() => editor.chain().focus().setHorizontalRule().run()}>—</button>
        </div>
      </FloatingMenu>

      <EditorContent editor={editor} className="blog-prose blog-editor p-5 min-h-[360px] text-gray-900 [&_.ProseMirror]:outline-none [&_.ProseMirror]:min-h-[320px] [&_.ProseMirror_p.is-editor-empty:first-child::before]:content-[attr(data-placeholder)] [&_.ProseMirror_p.is-editor-empty:first-child::before]:text-gray-400 [&_.ProseMirror_p.is-editor-empty:first-child::before]:float-left [&_.ProseMirror_p.is-editor-empty:first-child::before]:h-0 [&_.ProseMirror_p.is-editor-empty:first-child::before]:pointer-events-none [&_.ProseMirror-selectednode]:outline [&_.ProseMirror-selectednode]:outline-2 [&_.ProseMirror-selectednode]:outline-blue-500" />
    </div>
  )
}
