// Theme showcase. Images live in public/themes/<id>.webp (960×600 home page screenshot).
// Clinic demos are served from noramedi.com addresses, all others from peaknovas.com.

export const THEME_GROUPS = [
  {
    id: 'clinic',
    title: { tr: 'Klinikler', en: 'Clinics', fr: 'Cliniques', de: 'Kliniken' },
    themes: [
      { id: 'klinik-prestij', name: 'Prestij Klinik', url: 'https://prestij.noramedi.com/',
        text: { tr: 'Diş klinikleri için hekim, tedavi ve hasta bilgilendirme sayfaları.', en: 'Doctor, treatment and patient information pages for dental clinics.', fr: 'Pages praticiens, soins et information patient pour les cabinets dentaires.', de: 'Seiten für Ärzte, Behandlungen und Patienteninfos für Zahnkliniken.' } },
      { id: 'klinik-zarafet', name: 'Zarafet', url: 'https://zarafet.noramedi.com/',
        text: { tr: 'Dergi sayfası gibi sade ve zarif; tipografi öne çıkar.', en: 'Editorial and understated, with typography up front.', fr: 'Sobre et élégant comme un magazine, porté par la typographie.', de: 'Schlicht und elegant wie ein Magazin, mit starker Typografie.' } },
      { id: 'klinik-uyum', name: 'Uyum', url: 'https://uyum.noramedi.com/',
        text: { tr: 'Sıcak ve ferah; saatler, telefon ve adres ilk ekranda.', en: 'Warm and light, with hours, phone and address on the first screen.', fr: 'Chaleureux et lumineux ; horaires, téléphone et adresse dès le premier écran.', de: 'Warm und hell; Zeiten, Telefon und Adresse auf dem ersten Bildschirm.' } },
      { id: 'klinik-vizyon', name: 'Vizyon', url: 'https://vizyon.noramedi.com/',
        text: { tr: 'Koyu zeminli, düzenli ve bilgi odaklı.', en: 'Dark, structured and information-first.', fr: 'Fond sombre, structuré et centré sur l’information.', de: 'Dunkel, strukturiert und auf Information ausgerichtet.' } },
    ],
  },
  {
    id: 'construction',
    title: { tr: 'Yapı ve teknik servis', en: 'Construction and trades', fr: 'Bâtiment et dépannage', de: 'Bau und Handwerk' },
    themes: [
      { id: 'yapi-prestij', name: 'Prestij', url: 'https://yapi-prestij.peaknovas.com/',
        text: { tr: 'Koyu ve sinematik kurumsal görünüm, büyük görselli anlatım.', en: 'A dark, cinematic corporate look built around large imagery.', fr: 'Une image d’entreprise sombre et cinématographique, portée par de grandes photos.', de: 'Dunkler, filmischer Unternehmensauftritt mit großen Bildern.' } },
      { id: 'yapi-mimari', name: 'Mimari', url: 'https://yapi-mimari.peaknovas.com/',
        text: { tr: 'Sıcak, editoryal, iç mimarlık dergisi hissi.', en: 'Warm and editorial, like an interior design magazine.', fr: 'Chaleureux et éditorial, façon magazine de décoration.', de: 'Warm und redaktionell wie ein Einrichtungsmagazin.' } },
      { id: 'yapi-dinamik', name: 'Dinamik', url: 'https://yapi-dinamik.peaknovas.com/',
        text: { tr: 'Aydınlık ve teknik; etkileşimli ev kesiti, hızlı teklif.', en: 'Bright and technical, with an interactive house cutaway and quick quotes.', fr: 'Clair et technique, avec une maison en coupe interactive et des devis rapides.', de: 'Hell und technisch, mit interaktivem Hausschnitt und schneller Anfrage.' } },
      { id: 'yapi-signature', name: 'Signature', url: 'https://yapi-signature.peaknovas.com/',
        text: { tr: 'Sinematik açılış, sıcak ritim ve kolay gezinme.', en: 'A cinematic opening, a warm rhythm and easy navigation.', fr: 'Ouverture cinématographique, rythme chaleureux et navigation simple.', de: 'Filmischer Einstieg, warmer Rhythmus und einfache Navigation.' } },
      { id: 'yapi-atolye', name: 'Atölye', url: 'https://yapi-atolye.peaknovas.com/',
        text: { tr: 'Büyük hizmet kartları, proje galerisi, maliyet hesaplama.', en: 'Large service cards, a project gallery and a cost calculator.', fr: 'Grandes cartes de services, galerie de projets et estimateur de coût.', de: 'Große Leistungskarten, Projektgalerie und Kostenrechner.' } },
    ],
  },
]

export const THEME_UI = {
  tr: { heading: 'Temalarımız', note: 'Demolardaki firma adları ve içerikler hayalidir.', open: 'Demoyu aç', alt: 'ana sayfa görünümü', newTab: 'yeni sekmede açılır' },
  en: { heading: 'Our themes', note: 'Company names and content in the demos are fictional. Demos are in Turkish.', open: 'Open demo', alt: 'home page preview', newTab: 'opens in a new tab' },
  fr: { heading: 'Nos thèmes', note: 'Les entreprises et contenus des démos sont fictifs. Les démos sont en turc.', open: 'Voir la démo', alt: 'aperçu de la page d’accueil', newTab: 'ouvre un nouvel onglet' },
  de: { heading: 'Unsere Vorlagen', note: 'Firmennamen und Inhalte der Demos sind erfunden. Die Demos sind auf Türkisch.', open: 'Demo ansehen', alt: 'Vorschau der Startseite', newTab: 'öffnet in neuem Tab' },
}
