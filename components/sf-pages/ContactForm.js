'use client'
import { useState } from 'react'
import { useTranslations } from 'next-intl'

const ADDRESS = 'info@peaknovas.com'
const EMPTY = { name: '', surname: '', email: '', telefon: '', servis: '' }
const FIELDS = [
  ['name', 'name', 'text', 'given-name', 80],
  ['surname', 'surname', 'text', 'family-name', 80],
  ['email', 'email', 'email', 'email', 254],
  ['telefon', 'tele', 'tel', 'tel', 32],
]

export default function ContactForm({ copy, notice, noticeHref }) {
  const t = useTranslations('Form')
  const [data, setData] = useState(EMPTY)
  const [status, setStatus] = useState('idle')

  const change = (event) => setData({ ...data, [event.target.name]: event.target.value })
  // If the server cannot send, the visitor can still send the same text from their own mail app.
  const mailto = `mailto:${ADDRESS}?subject=${encodeURIComponent(copy.subject)}&body=${encodeURIComponent(
    `${data.servis}\n\n${data.name} ${data.surname}\n${data.email}\n${data.telefon}`,
  )}`

  const submit = async (event) => {
    event.preventDefault()
    setStatus('sending')
    try {
      const response = await fetch('/api/sendMail', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ data }),
      })
      if (!response.ok) throw new Error('send failed')
      setData(EMPTY)
      setStatus('sent')
    } catch {
      setStatus('failed')
    }
  }

  return (
    <form className="form" onSubmit={submit}>
      {FIELDS.map(([name, label, type, autoComplete, max]) => (
        <label key={name}>
          <span>{t(label)}</span>
          <input name={name} type={type} autoComplete={autoComplete} maxLength={max} required value={data[name]} onChange={change} />
        </label>
      ))}
      <label className="wide">
        <span>{copy.message}</span>
        <textarea name="servis" rows={6} maxLength={4000} required value={data.servis} onChange={change} />
      </label>
      <p className="wide notice">{notice[0]}<a href={noticeHref} target="_blank" rel="noopener">{notice[1]}</a>{notice[2]}</p>
      <div className="wide send">
        <button type="submit" className="btn" disabled={status === 'sending'}>{status === 'sending' ? copy.sending : copy.send}</button>
        <p role="status">
          {status === 'sent' ? copy.sent : null}
          {status === 'failed' ? <>{copy.failed} <a className="tlink" href={mailto}>{ADDRESS}</a></> : null}
        </p>
      </div>
    </form>
  )
}
