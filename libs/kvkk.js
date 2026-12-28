// Personal data notice (KVKK art. 10). It describes what this site really does: when the contact
// form, mail provider, analytics or hosting changes, update every language and UPDATED.
// It is a notice, not a consent text: do not put a consent checkbox on it (Board decision 2026/347).
export const UPDATED = '2026-12-28'
export const COMPANY = {
  name: 'Peaknova Yazılım ve Bilgi Teknolojileri Ticaret Limited Şirketi',
  address: 'Fikirtepe Mah. Rüzgar Sk. A1 Blok No: 44 A İç Kapı No: 18, Kadıköy / İstanbul',
  email: 'info@peaknovas.com',
}

const KVKK = {
  tr: {
    title: 'Kişisel Verilerin Korunması Aydınlatma Metni',
    link: 'KVKK Aydınlatma Metni',
    updated: 'Yürürlük tarihi',
    form: ['Kişisel verilerinizi nasıl işlediğimizi ', 'Aydınlatma Metni', '’nde okuyabilirsiniz.'],
    intro: 'Bu metin, peaknovas.com sitesini ziyaret ettiğinizde veya iletişim formuyla ya da e-postayla bize ulaştığınızda kişisel verilerinizi nasıl işlediğimizi açıklar. 6698 sayılı Kişisel Verilerin Korunması Kanunu’nun (Kanun) 10. maddesi uyarınca hazırlanmıştır.',
    controller: { title: 'Veri sorumlusu', text: 'Kişisel verileriniz, veri sorumlusu olarak aşağıdaki şirket tarafından işlenir.', address: 'Adres', email: 'E-posta' },
    processing: {
      title: 'Hangi verileri, neden işliyoruz?',
      heads: ['Veri', 'Amaç', 'Hukuki sebep'],
      rows: [
        ['Ad, soyad, e-posta adresi, telefon numarası', 'Talebinizi yanıtlamak, görüşme planlamak ve istediğinizde teklif hazırlamak', 'Sözleşmenin kurulmasıyla doğrudan ilgili olması (m. 5/2-c); teklif istemediğiniz sorularda, sizi yanıtlamaktaki meşru menfaatimiz (m. 5/2-f)'],
        ['Mesajınızda yazdığınız bilgiler', 'İhtiyacınızı anlamak ve size uygun çözümü önermek', 'Sözleşmenin kurulmasıyla doğrudan ilgili olması (m. 5/2-c); teklif istemediğiniz sorularda meşru menfaatimiz (m. 5/2-f)'],
        ['IP adresi ve istek zamanı gibi bağlantı bilgileri', 'Siteyi güvenli tutmak, formun kötüye kullanılmasını önlemek', 'Meşru menfaatimiz (m. 5/2-f)'],
        ['Ziyaret edilen sayfalar, cihaz ve tarayıcı bilgisi', 'Google Analytics ile sitenin kullanımını ölçmek', 'Çerez bildiriminde verdiğiniz açık rıza (m. 5/1). İzin vermezseniz bu veriler toplanmaz.'],
        ['Yazışma ve teklif kayıtları', 'Bir uyuşmazlık çıkarsa haklarımızı korumak', 'Bir hakkın tesisi, kullanılması veya korunması için zorunlu olması (m. 5/2-e)'],
      ],
      note: 'Mesajınızda sağlık bilgisi, kimlik numarası veya başka kişilere ait veriler paylaşmamanızı rica ederiz. Talebinizi yanıtlamak için bunlara ihtiyacımız yoktur.',
    },
    sections: [
      { title: 'Verileri nasıl topluyoruz?', body: ['Verileriniz, doldurduğunuz iletişim formu, bize gönderdiğiniz e-postalar, siteyle kurduğunuz bağlantı ve izin verdiğiniz çerezler aracılığıyla elektronik ortamda, otomatik yollarla toplanır.'] },
      { title: 'Verileri kimlerle paylaşıyoruz?', body: ['Verilerinizi satmayız ve reklam amacıyla kimseye vermeyiz. Yalnızca aşağıdaki alıcılara, belirtilen amaçla sınırlı olarak aktarırız:'], list: [
        'Google: iletişim formundan gelen mesajların e-postayla iletilmesi; izin verdiyseniz ziyaret ölçümü',
        'Cloudflare: sitenin güvenliği ve hızlı açılması',
        'Barındırma hizmeti sağlayıcımız: sitenin çalıştırılması',
        'Yetkili kamu kurumları ve yargı mercileri: kanunen zorunlu olan taleplerin karşılanması',
      ], after: ['Google ve Cloudflare’in sunucuları yurt dışında bulunabilir. Bu nedenle adınız, iletişim bilgileriniz, mesajınız ve bağlantı bilgileriniz yukarıdaki amaçlarla yurt dışına aktarılabilir. Yurt dışına aktarım, Kanun’un 9. maddesine tabidir.'] },
      { title: 'Verileri ne kadar saklıyoruz?', body: ['Talebiniz sonuçlanana ve aramızdaki görüşme bitene kadar saklarız. Birlikte çalışmaya başlarsak kayıtlar, sözleşme süresince ve ilgili mevzuatın öngördüğü süre boyunca tutulur. İşleme sebebi ortadan kalktığında verileri siler, yok eder veya anonim hâle getiririz.', 'Çerezlerin süreleri Gizlilik Politikası’nda yazar.'] },
      { title: 'Haklarınız', body: ['Kanun’un 11. maddesine göre bize başvurarak:'], list: [
        'kişisel verilerinizin işlenip işlenmediğini öğrenebilir, işlenmişse bilgi isteyebilirsiniz,',
        'işlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenebilirsiniz,',
        'yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri öğrenebilirsiniz,',
        'eksik veya yanlış işlenmişse düzeltilmesini isteyebilirsiniz,',
        'Kanun’daki şartlar oluştuğunda silinmesini veya yok edilmesini isteyebilirsiniz,',
        'düzeltme, silme ve yok etme işlemlerinin, verilerin aktarıldığı kişilere bildirilmesini isteyebilirsiniz,',
        'yalnızca otomatik sistemlerle yapılan bir analiz sonucunda aleyhinize bir sonuç çıkarsa itiraz edebilirsiniz,',
        'kanuna aykırı işleme nedeniyle zarara uğrarsanız zararınızın giderilmesini isteyebilirsiniz.',
      ], after: ['Çerezlere verdiğiniz izni, sayfanın altındaki “Çerez tercihleri” bağlantısından istediğiniz zaman geri alabilirsiniz.'] },
      { title: 'Bize nasıl başvurabilirsiniz?', body: ['Başvurunuzu yukarıdaki posta adresine yazılı olarak ya da daha önce bize bildirdiğiniz e-posta adresinizden info@peaknovas.com adresine gönderebilirsiniz. Başvuruda adınız, soyadınız, talebiniz ve size ulaşabileceğimiz bir adres bulunmalıdır; yazılı başvuruda imzanız da gerekir. Kimliğinizi doğrulamak için ek bilgi isteyebiliriz.', 'Başvurunuzu en geç 30 gün içinde ücretsiz sonuçlandırırız. İşlem ayrıca bir maliyet gerektirirse Kişisel Verileri Koruma Kurulu’nun belirlediği tarifedeki ücret alınabilir. Yanıtımızı yeterli bulmazsanız veya süresinde yanıt alamazsanız Kurul’a şikâyette bulunabilirsiniz.'] },
    ],
  },
  en: {
    title: 'Personal Data Protection Notice',
    link: 'Personal data notice',
    updated: 'Effective date',
    form: ['Read how we process your personal data in our ', 'data protection notice', '.'],
    intro: 'This notice explains how we process your personal data when you visit peaknovas.com or contact us by form or email. It is provided under Article 10 of the Turkish Personal Data Protection Law No. 6698 (the Law).',
    controller: { title: 'Data controller', text: 'The following company processes your personal data as data controller.', address: 'Address', email: 'Email' },
    processing: {
      title: 'What data do we process, and why?',
      heads: ['Data', 'Purpose', 'Legal basis'],
      rows: [
        ['First name, last name, email address, phone number', 'To answer your request, arrange a meeting and prepare a quote when you ask for one', 'Directly related to establishing a contract (Art. 5/2-c); for questions without a quote request, our legitimate interest in answering you (Art. 5/2-f)'],
        ['The information you write in your message', 'To understand your needs and suggest a suitable solution', 'Directly related to establishing a contract (Art. 5/2-c); for questions without a quote request, our legitimate interest (Art. 5/2-f)'],
        ['Connection data such as IP address and time of request', 'To keep the site secure and prevent misuse of the form', 'Our legitimate interest (Art. 5/2-f)'],
        ['Pages visited, device and browser information', 'To measure use of the site with Google Analytics', 'Your explicit consent given in the cookie notice (Art. 5/1). Without it, this data is not collected.'],
        ['Correspondence and quote records', 'To protect our rights if a dispute arises', 'Necessary to establish, exercise or protect a right (Art. 5/2-e)'],
      ],
      note: 'Please do not include health information, identity numbers or other people’s data in your message. We do not need them to answer you.',
    },
    sections: [
      { title: 'How do we collect the data?', body: ['We collect your data electronically and by automated means, through the contact form you fill in, the emails you send us, your connection to the site and the cookies you allow.'] },
      { title: 'Who do we share it with?', body: ['We do not sell your data or give it to anyone for advertising. We transfer it only to the recipients below, for the stated purpose:'], list: [
        'Google: delivering contact form messages by email and, with your consent, measuring visits',
        'Cloudflare: site security and speed',
        'Our hosting provider: running the site',
        'Competent public authorities and courts: meeting requests required by law',
      ], after: ['Google and Cloudflare may use servers outside Türkiye. Your name, contact details, message and connection data may therefore be transferred abroad for the purposes above. Transfers abroad are subject to Article 9 of the Law.'] },
      { title: 'How long do we keep it?', body: ['We keep it until your request is settled and our discussion has ended. If we start working together, records are kept for the term of the contract and for the period required by law. When the reason for processing ends, we delete, destroy or anonymise the data.', 'Cookie periods are listed in the Privacy Policy.'] },
      { title: 'Your rights', body: ['Under Article 11 of the Law, you can apply to us to:'], list: [
        'learn whether your personal data is processed and request information about it,',
        'learn the purpose of processing and whether the data is used accordingly,',
        'learn which third parties in Türkiye or abroad received it,',
        'have incomplete or incorrect data corrected,',
        'have it deleted or destroyed when the conditions in the Law are met,',
        'have corrections, deletions and destruction notified to the third parties that received the data,',
        'object to a result against you that comes solely from automated analysis,',
        'claim compensation if you suffer damage because of unlawful processing.',
      ], after: ['You can withdraw your cookie consent at any time through the cookie settings link at the bottom of the page.'] },
      { title: 'How can you apply?', body: ['Send your application in writing to the postal address above, or to info@peaknovas.com from the email address you have already given us. Include your first and last name, your request and an address where we can reach you; written applications also need your signature. We may ask for more information to verify your identity.', 'We answer within 30 days at the latest, free of charge. If the work involves an extra cost, the fee set by the Personal Data Protection Board may apply. If you find our answer insufficient or receive none in time, you can complain to the Board.'] },
    ],
  },
  fr: {
    title: 'Information sur la protection des données personnelles',
    link: 'Protection des données',
    updated: 'Date d’effet',
    form: ['Le traitement de vos données est expliqué dans notre ', 'notice d’information', '.'],
    intro: 'Cette notice explique comment nous traitons vos données personnelles lorsque vous visitez peaknovas.com ou nous contactez par formulaire ou par e-mail. Elle est établie en application de l’article 10 de la loi turque n° 6698 sur la protection des données personnelles (la Loi).',
    controller: { title: 'Responsable du traitement', text: 'La société suivante traite vos données personnelles en qualité de responsable du traitement.', address: 'Adresse', email: 'E-mail' },
    processing: {
      title: 'Quelles données traitons-nous, et pourquoi ?',
      heads: ['Données', 'Finalité', 'Base juridique'],
      rows: [
        ['Prénom, nom, adresse e-mail, numéro de téléphone', 'Répondre à votre demande, organiser un échange et préparer un devis si vous le souhaitez', 'Lien direct avec la conclusion d’un contrat (art. 5/2-c) ; pour les questions sans demande de devis, notre intérêt légitime à vous répondre (art. 5/2-f)'],
        ['Les informations écrites dans votre message', 'Comprendre votre besoin et proposer une solution adaptée', 'Lien direct avec la conclusion d’un contrat (art. 5/2-c) ; pour les questions sans demande de devis, notre intérêt légitime (art. 5/2-f)'],
        ['Données de connexion comme l’adresse IP et l’heure de la requête', 'Assurer la sécurité du site et éviter l’usage abusif du formulaire', 'Notre intérêt légitime (art. 5/2-f)'],
        ['Pages visitées, informations sur l’appareil et le navigateur', 'Mesurer l’utilisation du site avec Google Analytics', 'Votre consentement explicite donné dans le bandeau de cookies (art. 5/1). Sans lui, ces données ne sont pas collectées.'],
        ['Échanges et devis', 'Protéger nos droits en cas de litige', 'Nécessité pour constater, exercer ou défendre un droit (art. 5/2-e)'],
      ],
      note: 'Merci de ne pas indiquer dans votre message d’informations de santé, de numéros d’identité ni de données concernant d’autres personnes. Nous n’en avons pas besoin pour vous répondre.',
    },
    sections: [
      { title: 'Comment collectons-nous les données ?', body: ['Vos données sont collectées par voie électronique et automatisée : formulaire de contact, e-mails que vous nous envoyez, connexion au site et cookies que vous autorisez.'] },
      { title: 'Avec qui les partageons-nous ?', body: ['Nous ne vendons pas vos données et ne les transmettons à personne à des fins publicitaires. Nous les transférons uniquement aux destinataires suivants, pour la finalité indiquée :'], list: [
        'Google : envoi par e-mail des messages du formulaire et, avec votre accord, mesure des visites',
        'Cloudflare : sécurité et rapidité du site',
        'Notre hébergeur : fonctionnement du site',
        'Autorités publiques et juridictions compétentes : réponse aux demandes imposées par la loi',
      ], after: ['Google et Cloudflare peuvent utiliser des serveurs situés hors de Turquie. Votre nom, vos coordonnées, votre message et vos données de connexion peuvent donc être transférés à l’étranger pour les finalités ci-dessus. Ces transferts sont soumis à l’article 9 de la Loi.'] },
      { title: 'Combien de temps les conservons-nous ?', body: ['Jusqu’au traitement de votre demande et à la fin de nos échanges. Si nous travaillons ensemble, les documents sont conservés pendant la durée du contrat et la durée prévue par la réglementation. Lorsque le motif du traitement disparaît, nous supprimons, détruisons ou anonymisons les données.', 'La durée des cookies figure dans la politique de confidentialité.'] },
      { title: 'Vos droits', body: ['Selon l’article 11 de la Loi, vous pouvez nous demander :'], list: [
        'si vos données personnelles sont traitées et, le cas échéant, des informations à ce sujet,',
        'la finalité du traitement et si les données sont utilisées conformément à celle-ci,',
        'les tiers qui les ont reçues, en Turquie ou à l’étranger,',
        'la correction de données incomplètes ou inexactes,',
        'leur suppression ou leur destruction lorsque les conditions de la Loi sont réunies,',
        'la notification de ces corrections et suppressions aux tiers destinataires,',
        'l’examen de votre opposition à un résultat défavorable issu uniquement d’une analyse automatisée,',
        'la réparation du dommage causé par un traitement illicite.',
      ], after: ['Vous pouvez retirer votre accord aux cookies à tout moment avec le lien des préférences de cookies en bas de page.'] },
      { title: 'Comment nous adresser une demande ?', body: ['Écrivez à l’adresse postale ci-dessus, ou à info@peaknovas.com depuis l’adresse e-mail que vous nous avez déjà communiquée. Indiquez vos nom et prénom, votre demande et une adresse où vous joindre ; une demande écrite doit être signée. Nous pouvons demander des informations pour vérifier votre identité.', 'Nous répondons gratuitement dans un délai maximal de 30 jours. Si le traitement entraîne un coût, le tarif fixé par le Conseil turc de protection des données peut s’appliquer. Si la réponse vous paraît insuffisante ou n’arrive pas à temps, vous pouvez saisir ce Conseil.'] },
    ],
  },
  de: {
    title: 'Informationen zum Schutz personenbezogener Daten',
    link: 'Datenschutzhinweis',
    updated: 'Gültig ab',
    form: ['Wie wir Ihre Daten verarbeiten, lesen Sie in unserem ', 'Datenschutzhinweis', '.'],
    intro: 'Dieser Hinweis erklärt, wie wir Ihre personenbezogenen Daten verarbeiten, wenn Sie peaknovas.com besuchen oder uns per Formular oder E-Mail kontaktieren. Grundlage ist Artikel 10 des türkischen Datenschutzgesetzes Nr. 6698 (das Gesetz).',
    controller: { title: 'Verantwortlicher', text: 'Das folgende Unternehmen verarbeitet Ihre personenbezogenen Daten als Verantwortlicher.', address: 'Anschrift', email: 'E-Mail' },
    processing: {
      title: 'Welche Daten verarbeiten wir und warum?',
      heads: ['Daten', 'Zweck', 'Rechtsgrundlage'],
      rows: [
        ['Vorname, Nachname, E-Mail-Adresse, Telefonnummer', 'Ihre Anfrage beantworten, ein Gespräch vereinbaren und auf Wunsch ein Angebot erstellen', 'Unmittelbarer Bezug zum Abschluss eines Vertrags (Art. 5/2-c); bei Fragen ohne Angebotswunsch unser berechtigtes Interesse an einer Antwort (Art. 5/2-f)'],
        ['Angaben in Ihrer Nachricht', 'Ihren Bedarf verstehen und eine passende Lösung vorschlagen', 'Unmittelbarer Bezug zum Abschluss eines Vertrags (Art. 5/2-c); bei Fragen ohne Angebotswunsch unser berechtigtes Interesse (Art. 5/2-f)'],
        ['Verbindungsdaten wie IP-Adresse und Zeitpunkt der Anfrage', 'Die Website schützen und Missbrauch des Formulars verhindern', 'Unser berechtigtes Interesse (Art. 5/2-f)'],
        ['Besuchte Seiten, Geräte- und Browserdaten', 'Die Nutzung der Website mit Google Analytics messen', 'Ihre ausdrückliche Einwilligung im Cookie-Hinweis (Art. 5/1). Ohne sie werden diese Daten nicht erhoben.'],
        ['Schriftverkehr und Angebote', 'Unsere Rechte bei einem Streitfall wahren', 'Erforderlich zur Begründung, Ausübung oder Wahrung eines Rechts (Art. 5/2-e)'],
      ],
      note: 'Bitte nennen Sie in Ihrer Nachricht keine Gesundheitsdaten, Ausweisnummern oder Daten anderer Personen. Für eine Antwort benötigen wir sie nicht.',
    },
    sections: [
      { title: 'Wie erheben wir die Daten?', body: ['Wir erheben Ihre Daten elektronisch und automatisiert: über das Kontaktformular, Ihre E-Mails, Ihre Verbindung zur Website und die von Ihnen erlaubten Cookies.'] },
      { title: 'An wen geben wir sie weiter?', body: ['Wir verkaufen Ihre Daten nicht und geben sie nicht zu Werbezwecken weiter. Wir übermitteln sie nur an diese Empfänger und nur für den genannten Zweck:'], list: [
        'Google: Zustellung der Formularnachrichten per E-Mail und, mit Ihrer Einwilligung, Besuchsmessung',
        'Cloudflare: Sicherheit und Geschwindigkeit der Website',
        'Unser Hosting-Anbieter: Betrieb der Website',
        'Zuständige Behörden und Gerichte: Erfüllung gesetzlich vorgeschriebener Anfragen',
      ], after: ['Google und Cloudflare können Server außerhalb der Türkei nutzen. Name, Kontaktdaten, Nachricht und Verbindungsdaten können daher für die genannten Zwecke ins Ausland übermittelt werden. Für diese Übermittlung gilt Artikel 9 des Gesetzes.'] },
      { title: 'Wie lange speichern wir sie?', body: ['Bis Ihre Anfrage erledigt und unser Austausch beendet ist. Arbeiten wir zusammen, bewahren wir Unterlagen für die Vertragsdauer und die gesetzlich vorgesehene Zeit auf. Entfällt der Grund der Verarbeitung, löschen, vernichten oder anonymisieren wir die Daten.', 'Die Laufzeiten der Cookies stehen in der Datenschutzerklärung.'] },
      { title: 'Ihre Rechte', body: ['Nach Artikel 11 des Gesetzes können Sie bei uns:'], list: [
        'erfahren, ob Ihre Daten verarbeitet werden, und Auskunft darüber verlangen,',
        'den Zweck der Verarbeitung und die zweckgemäße Nutzung erfragen,',
        'erfahren, an welche Dritten im In- oder Ausland sie übermittelt wurden,',
        'unvollständige oder falsche Daten berichtigen lassen,',
        'die Löschung oder Vernichtung verlangen, wenn die gesetzlichen Voraussetzungen vorliegen,',
        'verlangen, dass Berichtigung und Löschung den Empfängern mitgeteilt werden,',
        'einem nachteiligen Ergebnis widersprechen, das allein auf automatisierter Auswertung beruht,',
        'Ersatz verlangen, wenn Ihnen durch rechtswidrige Verarbeitung ein Schaden entsteht.',
      ], after: ['Ihre Cookie-Einwilligung können Sie jederzeit über den Link zu den Cookie-Einstellungen am Seitenende widerrufen.'] },
      { title: 'Wie stellen Sie einen Antrag?', body: ['Schreiben Sie an die oben genannte Anschrift oder von der uns bereits bekannten E-Mail-Adresse an info@peaknovas.com. Nennen Sie Vor- und Nachnamen, Ihr Anliegen und eine Adresse, unter der wir Sie erreichen; schriftliche Anträge müssen unterschrieben sein. Zur Prüfung Ihrer Identität können wir weitere Angaben erbitten.', 'Wir antworten spätestens innerhalb von 30 Tagen und kostenlos. Verursacht die Bearbeitung zusätzliche Kosten, kann die von der türkischen Datenschutzbehörde festgelegte Gebühr anfallen. Ist unsere Antwort unzureichend oder bleibt sie aus, können Sie sich bei der Behörde beschweren.'] },
    ],
  },
}

export const kvkkFor = (locale) => KVKK[locale] || KVKK.en
