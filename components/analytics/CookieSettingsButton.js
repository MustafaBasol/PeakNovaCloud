'use client'
import React from 'react'
import { SETTINGS_EVENT } from '@/libs/analytics'

const LABEL = { tr: 'Çerez tercihleri', en: 'Cookie preferences', fr: 'Préférences de cookies', de: 'Cookie-Einstellungen' }

export default function CookieSettingsButton({ locale, className }) {
  return (
    <button type="button" className={className} onClick={() => window.dispatchEvent(new Event(SETTINGS_EVENT))}>
      {LABEL[locale] || LABEL.en}
    </button>
  )
}
