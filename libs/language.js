import { NextResponse } from 'next/server'

export const LANGUAGES = ['en', 'tr', 'fr', 'de']

// Reads ?lang= and rejects anything that is not a known locale, so a bad value
// never reaches a Prisma enum filter.
export function readLanguage(searchParams) {
  const language = searchParams.get('lang')
  if (!LANGUAGES.includes(language)) {
    return {
      language: null,
      response: NextResponse.json({ success: false, error: 'Invalid or missing lang' }, { status: 400 }),
    }
  }
  return { language, response: null }
}
