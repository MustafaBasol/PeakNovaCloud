const dict = {
  tr: {
    root: 'Blog', kicker: 'Blog', titleA: 'Sahadan ', titleEm: 'notlar', titleB: '.',
    lead: 'Salesforce projelerinde öğrendiklerimizi, kurduğumuz yöntemleri ve işe yarayan ayrıntıları yazıyoruz.',
    read: 'Yazıyı okuyun', min: 'dk okuma', empty: 'Henüz yazı yok.', related: 'Diğer yazılar', all: 'Tüm yazılar', byline: 'PeakNova',
  },
  en: {
    root: 'Blog', kicker: 'Blog', titleA: 'Notes from the ', titleEm: 'field', titleB: '.',
    lead: 'What we learn on Salesforce projects: the methods we build with and the details that turn out to matter.',
    read: 'Read the post', min: 'min read', empty: 'No posts yet.', related: 'More posts', all: 'All posts', byline: 'PeakNova',
  },
  fr: {
    root: 'Blog', kicker: 'Blog', titleA: 'Notes du ', titleEm: 'terrain', titleB: '.',
    lead: 'Ce que nous apprenons sur les projets Salesforce : nos méthodes et les détails qui comptent vraiment.',
    read: "Lire l'article", min: 'min de lecture', empty: "Pas encore d'articles.", related: "Autres articles", all: 'Tous les articles', byline: 'PeakNova',
  },
  de: {
    root: 'Blog', kicker: 'Blog', titleA: 'Notizen aus der ', titleEm: 'Praxis', titleB: '.',
    lead: 'Was wir in Salesforce-Projekten lernen: unsere Methoden und die Details, auf die es wirklich ankommt.',
    read: 'Beitrag lesen', min: 'Min. Lesezeit', empty: 'Noch keine Beiträge.', related: 'Weitere Beiträge', all: 'Alle Beiträge', byline: 'PeakNova',
  },
}

export function blogUi(locale) {
  return dict[locale] || dict.en
}

export function readingMinutes(content) {
  const text = (Array.isArray(content) ? content : [])
    .map((b) => `${b?.html || ''} ${b?.text || ''} ${b?.content || ''} ${b?.title || ''}`)
    .join(' ')
    .replace(/<[^>]*>/g, ' ')
  const words = text.split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.round(words / 200))
}

export function formatDate(value, locale) {
  if (!value) return ''
  try {
    return new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(value))
  } catch {
    return ''
  }
}
