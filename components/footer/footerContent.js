// Footer copy and the small flow diagram shown for each entry.
// A flow is read left to right (top to bottom on phones): each column feeds the next.
// A step is "label", "*label" for the part we build, or "!label" where a person decides.
// "|" breaks a label onto two lines. side = data feeding a column; retry = column that retries.

export const FOOTER = {
  tr: {
    line: 'İşin gerçekte nasıl aktığına göre kuruyoruz.', nav: 'Site', solutions: 'Çözümler', work: 'Çalışmalar', about: 'Hakkımızda', blogs: 'Blog', contact: 'İletişim',
    cta: 'Projenizi anlatın', copy: 'E-postayı kopyala', copied: 'Kopyalandı', move: 'gez', open: 'aç', go: 'Sayfayı aç', policy: 'Gizlilik Politikası', top: 'Yukarı çık', lang: 'Dil', human: 'Kişinin karar verdiği adım',
    items: {
      'ai-agents': { text: 'Yanıt veren, ayıklayan ve gerektiğinde işi bir kişiye devreden ajanlar.', flow: [['Müşteri|mesajı'], ['*Ajan'], ['Yanıt ve kayıt', '!Kişiye devir']], side: [1, 'CRM ve stok verisi'], note: 'Emin olmadığı yerde konuşmayı özetle devreder' },
      'ai-solutions': { text: 'Belgeleriniz üzerinde arama, veri çıkarma ve özetleme.', flow: [['Belge', 'E-posta'], ['*Tanıma ve|veri çıkarma'], ['Sisteme yazılır', '!Kişi onayı']], note: 'Emin olunmayan sonuç onaya düşer' },
      automation: { text: 'Kaydı, yeniden denemesi ve sahibi olan akışlar.', flow: [['Tetik'], ['*Akış'], ['!Onay'], ['Kayıt|güncellenir']], retry: 1, note: 'Her adım kayıtlı, sorumlusu belli' },
      'custom-software': { text: 'Veri modelinden arayüze üretime hazır platformlar.', flow: [['Ekip', 'Müşteri', 'Bayi'], ['Arayüz'], ['*Servisler|ve yetkiler'], ['Veri modeli']], note: 'Her kullanıcı yalnızca yetkisindekini görür' },
      'salesforce-crm': { text: 'Ekiplerin gerçekten kullandığı kurulum ve toparlama.', flow: [['Talep'], ['*Flow ve|Agentforce'], ['Otomatik işlem', '!Onay'], ['CRM kaydı']], side: [1, 'Data 360'], note: 'Kural dışı durum onaya gider' },
      integrations: { text: 'Sistemlerinizi tek bir bütün gibi çalıştıran akışlar.', flow: [['CRM', 'ERP', 'E-ticaret'], ['*Entegrasyon|katmanı'], ['Tek kayıt', 'AI ajanları']], retry: 1, note: 'Her aktarım kayıtlı ve yeniden denemeli' },
      websites: { text: 'Sektöre özel hazır temalarla yayına hazır siteler.', flow: [['Tema seçimi'], ['*Marka ve|içerik'], ['Yayında|site']], note: 'Demoları gezip tarzınızı seçin' },
      projects: { text: 'Her çalışma aynı yapıyla anlatılır: sorun, yaklaşım, mimari ve sonuç.', flow: [['Sorun'], ['Yaklaşım'], ['*Mimari'], ['Sonuç']] },
      about: { text: 'Önerdiğimiz mimariyi önce kendi ürünlerimizde çalıştırıyoruz.', flow: [['Kendi|ürünlerimiz'], ['*Denenmiş|mimari'], ['Sizin|sisteminiz']] },
      blogs: { text: 'Projelerde öğrendiklerimizi ve işe yarayan ayrıntıları yazıyoruz.', flow: [['Proje'], ['*Öğrendiğimiz'], ['Yazı']] },
      contact: { text: 'Bugün nasıl işlediğini anlatın. Size net bir sonraki adımla dönelim.', flow: [['Siz|anlatın'], ['*Keşif'], ['Kapsam'], ['Net sonraki|adım']] },
    },
  },
  en: {
    line: 'Built around how your work actually flows.', nav: 'Site', solutions: 'Solutions', work: 'Work', about: 'About', blogs: 'Blog', contact: 'Contact',
    cta: 'Tell us about your project', copy: 'Copy email address', copied: 'Copied', move: 'move', open: 'open', go: 'Open page', policy: 'Privacy Policy', top: 'Back to top', lang: 'Language', human: 'A person decides here',
    items: {
      'ai-agents': { text: 'Agents that answer, triage and hand work to a person when needed.', flow: [['Customer|message'], ['*Agent'], ['Answer and log', '!Hand-off']], side: [1, 'CRM and stock data'], note: 'When unsure, it hands over with a summary' },
      'ai-solutions': { text: 'Search, data extraction and summaries over your documents.', flow: [['Document', 'Email'], ['*Read and|extract'], ['Saved', '!Approval']], note: 'Uncertain results wait for approval' },
      automation: { text: 'Workflows with a record, a retry and an owner.', flow: [['Trigger'], ['*Flow'], ['!Approval'], ['Record|updated']], retry: 1, note: 'Every step is logged and owned' },
      'custom-software': { text: 'Production-ready platforms from data model to interface.', flow: [['Team', 'Customer', 'Dealer'], ['Interface'], ['*Services and|permissions'], ['Data model']], note: 'Each user sees only what they may' },
      'salesforce-crm': { text: 'Setup and clean-up that teams actually use.', flow: [['Request'], ['*Flow and|Agentforce'], ['Automatic step', '!Approval'], ['CRM record']], side: [1, 'Data 360'], note: 'Exceptions go to approval' },
      integrations: { text: 'Flows that make your systems work as one.', flow: [['CRM', 'ERP', 'E-commerce'], ['*Integration|layer'], ['One record', 'AI agents']], retry: 1, note: 'Every transfer is logged and retried' },
      websites: { text: 'Ready-to-launch sites from sector-specific themes.', flow: [['Pick a theme'], ['*Brand and|content'], ['Live site']], note: 'Browse the demos and choose your style' },
      projects: { text: 'Each case follows the same structure: problem, approach, architecture, result.', flow: [['Problem'], ['Approach'], ['*Architecture'], ['Result']] },
      about: { text: 'We run the architecture we recommend in our own products first.', flow: [['Our own|products'], ['*Tested|architecture'], ['Your|system']] },
      blogs: { text: 'What we learn on projects, and the details that make it work.', flow: [['Project'], ['*Lesson'], ['Article']] },
      contact: { text: 'Tell us how it works today. We come back with a clear next step.', flow: [['You|describe'], ['*Discovery'], ['Scope'], ['Clear next|step']] },
    },
  },
  fr: {
    line: 'Construit selon le flux réel de votre travail.', nav: 'Site', solutions: 'Solutions', work: 'Réalisations', about: 'À propos', blogs: 'Blog', contact: 'Contact',
    cta: 'Parlez-nous de votre projet', copy: 'Copier l’adresse e-mail', copied: 'Copiée', move: 'parcourir', open: 'ouvrir', go: 'Ouvrir la page', policy: 'Politique de confidentialité', top: 'Haut de page', lang: 'Langue', human: 'Une personne décide ici',
    items: {
      'ai-agents': { text: 'Des agents qui répondent, trient et passent la main à une personne.', flow: [['Message|client'], ['*Agent'], ['Réponse, trace', '!Relais humain']], side: [1, 'CRM et stock'], note: 'En cas de doute, il transmet avec un résumé' },
      'ai-solutions': { text: 'Recherche, extraction de données et synthèse de vos documents.', flow: [['Document', 'E-mail'], ['*Lecture et|extraction'], ['Saisie système', '!Validation']], note: 'Un résultat incertain attend validation' },
      automation: { text: 'Des flux avec trace, nouvelle tentative et responsable.', flow: [['Signal'], ['*Flux'], ['!Accord'], ['Fiche|à jour']], retry: 1, note: 'Chaque étape est tracée et attribuée' },
      'custom-software': { text: 'Des plateformes prêtes pour la production, des données à l’interface.', flow: [['Équipe', 'Client', 'Revendeur'], ['Interface'], ['*Services|et droits'], ['Données']], note: 'Chacun ne voit que ce qui lui est permis' },
      'salesforce-crm': { text: 'Une mise en place que les équipes utilisent vraiment.', flow: [['Demande'], ['*Flow et|Agentforce'], ['Action auto', '!Accord'], ['Fiche CRM']], side: [1, 'Data 360'], note: 'Les exceptions passent par un accord' },
      integrations: { text: 'Des flux qui font travailler vos systèmes comme un seul.', flow: [['CRM', 'ERP', 'Boutique'], ['*Couche|d’intégration'], ['Fiche unique', 'Agents IA']], retry: 1, note: 'Chaque transfert est tracé et relancé' },
      websites: { text: 'Des sites prêts à publier à partir de thèmes métier.', flow: [['Choix du thème'], ['*Marque et|contenus'], ['Site en ligne']], note: 'Parcourez les démos et choisissez votre style' },
      projects: { text: 'Chaque cas suit la même structure : problème, approche, architecture, résultat.', flow: [['Problème'], ['Approche'], ['*Architecture'], ['Résultat']] },
      about: { text: 'Nous appliquons d’abord à nos produits l’architecture conseillée.', flow: [['Nos|produits'], ['*Architecture|éprouvée'], ['Votre|système']] },
      blogs: { text: 'Ce que nous apprenons en projet, et les détails qui comptent.', flow: [['Projet'], ['*Leçon'], ['Article']] },
      contact: { text: 'Décrivez votre fonctionnement actuel. Nous revenons avec une étape claire.', flow: [['Vous|décrivez'], ['*Cadrage'], ['Périmètre'], ['Prochaine|étape']] },
    },
  },
  de: {
    line: 'Gebaut nach dem echten Ablauf Ihrer Arbeit.', nav: 'Website', solutions: 'Lösungen', work: 'Referenzen', about: 'Über uns', blogs: 'Blog', contact: 'Kontakt',
    cta: 'Erzählen Sie von Ihrem Projekt', copy: 'E-Mail-Adresse kopieren', copied: 'Kopiert', move: 'wechseln', open: 'öffnen', go: 'Seite öffnen', policy: 'Datenschutzerklärung', top: 'Nach oben', lang: 'Sprache', human: 'Hier entscheidet ein Mensch',
    items: {
      'ai-agents': { text: 'Agenten, die antworten, sortieren und bei Bedarf an Menschen übergeben.', flow: [['Kunden-|nachricht'], ['*Agent'], ['Antwort + Log', '!Übergabe']], side: [1, 'CRM und Bestand'], note: 'Bei Unsicherheit übergibt er mit Zusammenfassung' },
      'ai-solutions': { text: 'Suche, Datenauslese und Zusammenfassungen über Ihre Dokumente.', flow: [['Dokument', 'E-Mail'], ['*Lesen und|auslesen'], ['Ins System', '!Freigabe']], note: 'Unsichere Ergebnisse warten auf Freigabe' },
      automation: { text: 'Abläufe mit Protokoll, Wiederholung und Verantwortlichem.', flow: [['Auslöser'], ['*Ablauf'], ['!Freigabe'], ['Datensatz|aktuell']], retry: 1, note: 'Jeder Schritt ist protokolliert und zugeordnet' },
      'custom-software': { text: 'Produktionsreife Plattformen vom Datenmodell bis zur Oberfläche.', flow: [['Team', 'Kunde', 'Händler'], ['Oberfläche'], ['*Dienste|und Rechte'], ['Datenmodell']], note: 'Jeder sieht nur, was erlaubt ist' },
      'salesforce-crm': { text: 'Einrichtung und Aufräumen, die Teams wirklich nutzen.', flow: [['Anfrage'], ['*Flow und|Agentforce'], ['Automatisch', '!Freigabe'], ['CRM-Eintrag']], side: [1, 'Data 360'], note: 'Ausnahmen gehen zur Freigabe' },
      integrations: { text: 'Abläufe, die Ihre Systeme wie eines arbeiten lassen.', flow: [['CRM', 'ERP', 'Shop'], ['*Integrations-|schicht'], ['Ein Datensatz', 'KI-Agenten']], retry: 1, note: 'Jede Übertragung wird protokolliert und wiederholt' },
      websites: { text: 'Startklare Websites aus branchenspezifischen Vorlagen.', flow: [['Vorlage wählen'], ['*Marke und|Inhalte'], ['Website live']], note: 'Demos ansehen und Stil wählen' },
      projects: { text: 'Jeder Fall ist gleich aufgebaut: Problem, Vorgehen, Architektur, Ergebnis.', flow: [['Problem'], ['Vorgehen'], ['*Architektur'], ['Ergebnis']] },
      about: { text: 'Empfohlene Architektur setzen wir zuerst in eigenen Produkten ein.', flow: [['Eigene|Produkte'], ['*Erprobte|Architektur'], ['Ihr|System']] },
      blogs: { text: 'Was wir in Projekten lernen, und die Details, auf die es ankommt.', flow: [['Projekt'], ['*Erkenntnis'], ['Artikel']] },
      contact: { text: 'Beschreiben Sie den heutigen Ablauf. Wir melden uns mit dem nächsten Schritt.', flow: [['Sie|erzählen'], ['*Analyse'], ['Umfang'], ['Nächster|Schritt']] },
    },
  },
}
