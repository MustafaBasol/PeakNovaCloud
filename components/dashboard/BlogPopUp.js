'use client'
import React, { useState } from 'react'
import dynamic from 'next/dynamic'
import { getEntityId } from '@/libs/entityId'
import { blocksToHtml, slugify } from '@/libs/blogBlocks'

const BlogEditor = dynamic(() => import('./BlogEditor'), {
  ssr: false,
  loading: () => <div className="min-h-[360px] rounded-lg border p-5 text-gray-400">Editör yükleniyor…</div>,
})

const LANGUAGES = [['tr', 'Türkçe'], ['en', 'English'], ['fr', 'Français'], ['de', 'Deutsch']]

export default function PopUpBlog({ setIsOpen, item = {}, handleSubmit, error }) {
  const isEdit = Boolean(getEntityId(item))
  const [formData, setFormData] = useState({
    ...item,
    title: item.title || '',
    slug: item.slug || '',
    summary: item.summary || '',
    coverImage: item.coverImage || '',
    language: item.language || 'tr',
    seo: item.seo && typeof item.seo === 'object' ? item.seo : {},
  })
  const [slugTouched, setSlugTouched] = useState(isEdit)
  const [html, setHtml] = useState(() => blocksToHtml(item.content))
  const [saving, setSaving] = useState(false)
  const [localError, setLocalError] = useState('')

  const set = (name, value) => setFormData((prev) => ({ ...prev, [name]: value }))
  const setSeo = (name, value) => setFormData((prev) => ({ ...prev, seo: { ...prev.seo, [name]: value } }))

  const onTitle = (value) => {
    setFormData((prev) => ({ ...prev, title: value, slug: slugTouched ? prev.slug : slugify(value) }))
  }

  const onSubmit = async (event) => {
    event.preventDefault()
    const textOnly = html.replace(/<[^>]*>/g, '').trim()
    if (!textOnly && !/<(img|video|iframe)\b|data-embed/i.test(html)) {
      setLocalError('Yazının içeriği boş.')
      return
    }
    setLocalError('')
    setSaving(true)
    try {
      await handleSubmit(event, { ...formData, content: [{ type: 'html', html }] })
    } finally {
      setSaving(false)
    }
  }

  const shownError = localError || error

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-white text-gray-900">
      <form onSubmit={onSubmit} className="mx-auto max-w-3xl px-4 pb-24">
        <div className="sticky top-0 z-20 -mx-4 flex flex-wrap items-center justify-between gap-3 border-b bg-white/95 px-4 py-3">
          <span className="text-sm text-gray-500">{isEdit ? 'Yazıyı düzenle' : 'Yeni yazı'}</span>
          <div className="flex items-center gap-3">
            <select aria-label="Dil" value={formData.language} onChange={(e) => set('language', e.target.value)} className="rounded border p-1.5 text-sm">
              {LANGUAGES.map(([code, label]) => <option key={code} value={code}>{label}</option>)}
            </select>
            <button type="button" onClick={() => setIsOpen(false)} className="rounded px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-100">Kapat</button>
            <button type="submit" disabled={saving} className="rounded-full bg-green-600 px-5 py-1.5 text-sm font-medium text-white disabled:opacity-60">
              {saving ? 'Kaydediliyor…' : isEdit ? 'Kaydet' : 'Yayınla'}
            </button>
          </div>
        </div>

        {shownError && <div role="alert" className="mt-4 rounded border border-red-200 bg-red-50 p-3 text-sm text-red-700">{shownError}</div>}

        <textarea
          aria-label="Başlık" required rows={2} placeholder="Başlık"
          value={formData.title} onChange={(e) => onTitle(e.target.value)}
          className="mt-8 w-full resize-none border-0 bg-transparent font-serif text-4xl font-bold leading-tight outline-none placeholder:text-gray-300 md:text-5xl"
        />
        <textarea
          aria-label="Alt başlık" required rows={2} placeholder="Kısa özet / alt başlık"
          value={formData.summary} onChange={(e) => set('summary', e.target.value)}
          className="mt-2 w-full resize-none border-0 bg-transparent font-serif text-xl leading-snug text-gray-600 outline-none placeholder:text-gray-300"
        />

        <div className="my-6">
          <label htmlFor="coverImage" className="mb-1 block text-sm text-gray-500">Kapak görseli bağlantısı</label>
          <input id="coverImage" value={formData.coverImage} onChange={(e) => set('coverImage', e.target.value)} placeholder="https://… veya /gorsel.jpg" className="w-full rounded border p-2" />
          {formData.coverImage && /^(https?:\/\/|\/)/.test(formData.coverImage) && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={formData.coverImage} alt="" className="mt-3 max-h-64 w-full rounded-lg object-cover" />
          )}
        </div>

        <BlogEditor initialHtml={html} onChange={setHtml} />

        <details className="mt-8 rounded-lg border p-4">
          <summary className="cursor-pointer font-medium">Adres (slug) ve SEO</summary>
          <div className="mt-4 flex flex-col gap-3">
            <label className="text-sm text-gray-600" htmlFor="slug">Slug</label>
            <input id="slug" required value={formData.slug} onChange={(e) => { setSlugTouched(true); set('slug', slugify(e.target.value)) }} className="rounded border p-2" />
            <label className="text-sm text-gray-600" htmlFor="metaTitle">Meta başlık</label>
            <input id="metaTitle" value={formData.seo.metaTitle || ''} onChange={(e) => setSeo('metaTitle', e.target.value)} className="rounded border p-2" />
            <label className="text-sm text-gray-600" htmlFor="metaDescription">Meta açıklama</label>
            <textarea id="metaDescription" value={formData.seo.metaDescription || ''} onChange={(e) => setSeo('metaDescription', e.target.value)} className="rounded border p-2" />
            <label className="text-sm text-gray-600" htmlFor="metaKeywords">Anahtar kelimeler</label>
            <input id="metaKeywords" value={formData.seo.metaKeywords || ''} onChange={(e) => setSeo('metaKeywords', e.target.value)} className="rounded border p-2" />
          </div>
        </details>
      </form>
    </div>
  )
}
