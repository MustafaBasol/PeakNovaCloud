/**
 * Corporate home page copy (approved direction, December 2026).
 * Paths are written without a locale prefix; the page adds it.
 * The ISO/IEC 27001 certificate covers NoraMedi only, and DHBS is an audit, not a KTS
 * registration: keep both wordings.
 */
export type Product = { name: string; audience: string; text: string; features: string; href?: string; link?: string; status?: string };
export type Solution = { name: string; head: string; text: string; list: string[]; href: string };
export type CorporateContent = {
  title: string;
  lead: string;
  seeProducts: string;
  certLink: string;
  products: { title: string; lead: string; items: Product[] };
  solutions: { title: string; lead: string; groupLabel: string; link: string; items: Solution[] };
  sites: { title: string; lead: string; groupLabel: string; all: string };
  work: { title: string; items: { sector: string; title: string; text: string; slug: string; link: string }[] };
  company: {
    title: string;
    lead: string;
    points: { title: string; text: string }[];
    certsLabel: string;
    certs: { mark: [string, string]; name: string; text: string }[];
  };
  cta: string;
};

const tr: CorporateContent = {
  title: "İşletmenizin yazılımını biz geliştiriyoruz.",
  lead: "Kendi ürünlerimiz, firmanıza özel CRM ve muhasebe yazılımları, mobil uygulamalar, yapay zekâ ve kurumsal web siteleri. Hepsi tek ekipten.",
  seeProducts: "Ürünlerimizi görün",
  certLink: "ISO/IEC 27001 ve SPICE belgelerimiz",
  products: {
    title: "Kendi ürünlerimiz",
    lead: "Her ürün tek başına çalışır, NoraMedi ile birlikte de kullanılır.",
    items: [
      { name: "NoraMedi", audience: "Diş klinikleri", text: "Diş klinikleri ve klinik grupları için yönetim platformu. Hasta, randevu, tedavi ve ödeme tek panelde.", features: "WhatsApp ve Instagram mesajları, çoklu şube, hekim hakedişi, laboratuvar takibi", href: "https://noramedi.com/", link: "NoraMedi'yi inceleyin" },
      { name: "NoraCRM", audience: "Satış ekipleri", text: "Her sektörden satış ekibi için CRM. İlk talepten teklife kadar bütün süreç aynı yerde ilerler.", features: "Satış hattı, teklif hazırlama, satış hedefleri, otomasyon kuralları, şube bazlı yetki", href: "/contact", link: "NoraCRM için görüşelim" },
      { name: "NoraStok", audience: "Depo ve tedarik", text: "Klinik, laboratuvar, teknik servis, mağaza ve depolar için stok ve tedarik yönetimi.", features: "Lot ve son kullanma tarihi, barkod okutma, sayım, zimmet, tedarikçi ve alış faturası", href: "/contact", link: "NoraStok için görüşelim" },
      { name: "Nora PACS", audience: "Tıbbi görüntü arşivi", text: "Röntgen ve tomografi görüntülerini saklayan, hekimin tarayıcıdan ulaştığı görüntü arşivi.", features: "DICOM ve JPG desteği, NoraMedi ile veya tek başına kullanım", status: "Çok yakında" },
    ],
  },
  solutions: {
    title: "Hazır ürün yetmiyorsa size özel yazarız",
    lead: "Neye ihtiyacınız olduğunu seçin, nasıl bir sistem kurduğumuzu görün.",
    groupLabel: "Çözüm türleri",
    link: "Çözümü inceleyin",
    items: [
      { name: "Firmaya özel CRM", head: "Satış ekibinizin çalışma biçimine uyan CRM", text: "Hazır CRM işin yarısını karşılıyor, kalanı tablolarda yürüyorsa süreci sizin adımlarınızla yazarız.", list: ["Müşteri, fırsat ve teklif takibi", "Rol ve şube bazlı yetki", "WhatsApp, e-posta ve web formu bağlantısı", "Mevcut verinin aktarılması"], href: "/solutions/custom-software" },
      { name: "Muhasebe ve finans yazılımı", head: "Geliri, gideri ve cariyi aynı yerde görün", text: "Proje, şube veya müşteri bazında takip isteyen firmalar için ön muhasebe ve finans ekranları.", list: ["Gelir, gider ve bütçe takibi", "Cari hesap ve tahsilat", "e-Fatura sağlayıcınızla entegrasyon", "Yönetici raporları"], href: "/solutions/custom-software" },
      { name: "Mobil uygulama", head: "Müşteriniz ve ekibiniz için iOS ve Android uygulaması", text: "Sahadaki ekip, bayi veya son müşteri için. Uygulama mevcut sisteminizle aynı veriyi kullanır.", list: ["iOS ve Android", "Bildirim, konum ve kamera özellikleri", "Mevcut sisteme bağlantı", "Mağazalara yükleme ve güncelleme"], href: "/solutions/custom-software" },
      { name: "Yapay zekâ ajanları", head: "Mesaja yanıt veren, kaydı işleyen ajanlar", text: "Tekrarlayan soruları yanıtlar, talebi sisteme işler, emin olmadığı işi özetiyle birlikte bir kişiye devreder.", list: ["WhatsApp, Instagram ve e-posta", "Belge okuma ve veri çıkarma", "Kendi bilgilerinizle çalışan iç asistan", "İnsan onayı ve işlem kaydı"], href: "/solutions/ai-agents" },
      { name: "İş süreci otomasyonu", head: "Kopyala yapıştır olmadan yürüyen süreçler", text: "Aynı bilgiyi üç araca elle girmek yerine, işi baştan sona izlenebilir bir akışa bağlarız.", list: ["Talep yönlendirme ve takip", "Hatırlatma ve bildirim", "Araçlar arası senkronizasyon", "Hata olduğunda yeniden deneme"], href: "/solutions/automation" },
      { name: "Portal ve yönetim paneli", head: "Müşteri, bayi ve tedarikçi için self servis alan", text: "Sipariş, belge ve talep trafiğini telefondan ve e-postadan çıkarıp ortak bir ekrana taşırız.", list: ["Müşteri ve bayi girişi", "Belge ve büyük dosya paylaşımı", "Talep ve sipariş takibi", "Yönetici ekranları"], href: "/solutions/custom-software" },
      { name: "Entegrasyon", head: "Birbirini görmeyen sistemleri bağlarız", text: "ERP, muhasebe, CRM ve e-ticaret arasında kaydı tutulan, güvenilir veri akışı kurarız.", list: ["API ve webhook bağlantıları", "ERP ve muhasebe aktarımı", "Raporlama için temiz veri", "Akış izleme ve uyarı"], href: "/solutions/integrations" },
      { name: "Salesforce danışmanlığı", head: "Ekibin gerçekten kullandığı bir Salesforce", text: "Sıfırdan kurar, dağılmış kurulumları toparlar, Agentforce ve özel bileşenlerle genişletiriz.", list: ["Sales Cloud ve Service Cloud", "Flow, Apex ve Lightning bileşenleri", "Agentforce", "Veri temizliği ve aktarım"], href: "/solutions/salesforce-crm" },
    ],
  },
  sites: { title: "Sektörünüzü bilen kurumsal siteler", lead: "Randevu, teklif ve WhatsApp hazır gelir. İçeriği yönetim panelinden kendiniz değiştirirsiniz.", groupLabel: "Sektör", all: "Bütün temalar" },
  work: {
    title: "Müşterilerimiz için kurduklarımız",
    items: [
      { sector: "Danışmanlık firması", title: "Belge geldikçe kendiliğinden ilerleyen danışan süreci", text: "Yapay zekâ gelen belgeyi tanıyor, süreç ilgili adıma geçiyor. Danışman yalnızca gerektiğinde devreye giriyor.", slug: "danisan-yolculugu", link: "Danışan sürecini okuyun" },
      { sector: "Günlük kiralama, emlak", title: "Şikâyeti anlayıp çözüme taşıyan yapay zekâ ajanı", text: "Her şikâyet bir vakaya dönüşüyor. Ajanın attığı her adım aynı kayıtta izleniyor.", slug: "sikayet-yonetimi", link: "Şikâyet yönetimini okuyun" },
      { sector: "Üretim ve perakende, Birleşik Krallık", title: "Tedarikçi satışları ve performansı tek ekranda", text: "Hesap değerleme süreci puanlama ve otomatik akışlarla herkes için aynı kurala bağlandı.", slug: "tedarikci-performansi", link: "Tedarikçi yönetimini okuyun" },
    ],
  },
  company: {
    title: "Yazdığımız sistemi kendimiz de işletiyoruz",
    lead: "Sağlık verisi taşıyan bir ürünü ayakta tutmanın disiplinini, size özel yazdığımız yazılıma da taşıyoruz.",
    points: [
      { title: "Önce süreci dinleriz", text: "İşin nasıl aktığını ve kimin karar verdiğini çıkarır, kapsamı yazılı veririz." },
      { title: "Kısa adımlarla teslim ederiz", text: "En değerli tek süreçle başlar, gerçek kullanıcılarla deneyip büyütürüz." },
      { title: "Veriye kimin eriştiği bellidir", text: "Rol bazlı yetki, işlem kaydı ve müşteriler arasında veri ayrımı." },
      { title: "Yayından sonra da buradayız", text: "Sistemi izler, güncel tutar ve ihtiyacınız değiştikçe geliştiririz." },
    ],
    certsLabel: "Belgelerimiz",
    certs: [
      { mark: ["ISO", "27001"], name: "TS ISO/IEC 27001:2022", text: "NoraMedi bilgi güvenliği yönetim sistemi" },
      { mark: ["SPICE", "33061"], name: "TS ISO/IEC 33061 (SPICE)", text: "Yazılım süreç olgunluğu, seviye 2" },
      { mark: ["DHBS", "2026"], name: "Sağlık Bakanlığı DHBS denetimi", text: "NoraMedi, Aralık 2026’da tamamlandı" },
    ],
  },
  cta: "Neyi çözmek istediğinizi anlatın",
};

const en: CorporateContent = {
  title: "We build the software your business runs on.",
  lead: "Our own products, custom CRM and accounting software, mobile apps, AI and corporate websites. All from one team.",
  seeProducts: "See our products",
  certLink: "Our ISO/IEC 27001 and SPICE certificates",
  products: {
    title: "Our own products",
    lead: "Each product works on its own and can also be used together with NoraMedi.",
    items: [
      { name: "NoraMedi", audience: "Dental clinics", text: "The management platform for dental clinics and clinic groups. Patients, appointments, treatments and payments in one place.", features: "WhatsApp and Instagram messages, multiple branches, dentist commissions, lab tracking", href: "https://noramedi.com/", link: "Explore NoraMedi" },
      { name: "NoraCRM", audience: "Sales teams", text: "A CRM for sales teams in any sector. Everything from first enquiry to quote moves forward in one place.", features: "Sales pipeline, quotes, sales targets, automation rules, access by branch", href: "/contact", link: "Talk to us about NoraCRM" },
      { name: "NoraStok", audience: "Stock and supply", text: "Stock and supply management for clinics, laboratories, repair services, shops and warehouses.", features: "Batches and expiry dates, barcode scanning, stock counts, custody, suppliers and purchase invoices", href: "/contact", link: "Talk to us about NoraStok" },
      { name: "Nora PACS", audience: "Medical image archive", text: "An archive for X-ray and CT images that clinicians open in their browser.", features: "DICOM and JPG support, with NoraMedi or on its own", status: "Coming soon" },
    ],
  },
  solutions: {
    title: "When no product fits, we write one for you",
    lead: "Choose what you need and see the kind of system we build.",
    groupLabel: "Types of solution",
    link: "Explore the solution",
    items: [
      { name: "Custom CRM", head: "A CRM that fits how your sales team works", text: "If your CRM covers half the job and spreadsheets cover the rest, we build the process around your own steps.", list: ["Customers, opportunities and quotes", "Access by role and branch", "WhatsApp, email and web form connections", "Migration of your existing data"], href: "/solutions/custom-software" },
      { name: "Accounting and finance", head: "Income, expenses and balances in one place", text: "Bookkeeping and finance screens for companies that track by project, branch or customer.", list: ["Income, expenses and budgets", "Customer balances and collections", "Integration with your e-invoice provider", "Management reports"], href: "/solutions/custom-software" },
      { name: "Mobile apps", head: "iOS and Android apps for your customers and team", text: "For field staff, dealers or end customers. The app works with the same data as your existing system.", list: ["iOS and Android", "Notifications, location and camera", "Connection to your existing system", "Store releases and updates"], href: "/solutions/custom-software" },
      { name: "AI agents", head: "Agents that answer messages and update records", text: "They answer repeated questions, log requests and hand anything uncertain to a person with a summary.", list: ["WhatsApp, Instagram and email", "Document reading and data extraction", "Internal assistants using your own information", "Human approval and activity logs"], href: "/solutions/ai-agents" },
      { name: "Process automation", head: "Processes that run without copy and paste", text: "Instead of entering the same details in three tools, we connect the work into one traceable flow.", list: ["Request routing and follow-up", "Reminders and notifications", "Sync between tools", "Automatic retries after errors"], href: "/solutions/automation" },
      { name: "Portals and admin panels", head: "Self-service for customers, dealers and suppliers", text: "We move orders, documents and requests out of phone calls and email into one shared screen.", list: ["Customer and dealer sign-in", "Document and large file sharing", "Request and order tracking", "Management screens"], href: "/solutions/custom-software" },
      { name: "Integration", head: "We connect systems that cannot see each other", text: "Reliable, logged data flows between ERP, accounting, CRM and e-commerce.", list: ["API and webhook connections", "ERP and accounting transfers", "Clean data for reporting", "Monitoring and alerts"], href: "/solutions/integrations" },
      { name: "Salesforce consulting", head: "A Salesforce your team actually uses", text: "We set it up from scratch, tidy existing setups and extend them with Agentforce and custom components.", list: ["Sales Cloud and Service Cloud", "Flow, Apex and Lightning components", "Agentforce", "Data clean-up and migration"], href: "/solutions/salesforce-crm" },
    ],
  },
  sites: { title: "Corporate websites that know your sector", lead: "Bookings, quotes and WhatsApp come ready. You edit the content yourself from an admin panel.", groupLabel: "Sector", all: "All themes" },
  work: {
    title: "What we have built for our clients",
    items: [
      { sector: "Consulting firm", title: "A client process that moves forward as documents arrive", text: "AI recognises each document and the process moves to the right step. Advisors step in only when needed.", slug: "danisan-yolculugu", link: "Read the client process case" },
      { sector: "Short-term rentals, real estate", title: "An AI agent that understands complaints and resolves them", text: "Every complaint becomes a case. Each step the agent takes is tracked in the same record.", slug: "sikayet-yonetimi", link: "Read the complaints case" },
      { sector: "Manufacturing and retail, United Kingdom", title: "Supplier sales and performance on one screen", text: "Scoring and automated flows put account evaluation on the same rules for everyone.", slug: "tedarikci-performansi", link: "Read the supplier case" },
    ],
  },
  company: {
    title: "We run the kind of systems we write",
    lead: "Keeping a healthcare product running takes discipline. We bring the same discipline to the software we write for you.",
    points: [
      { title: "We listen to the process first", text: "We map how the work flows and who decides, then give you the scope in writing." },
      { title: "We deliver in short steps", text: "We start with the most valuable process, test it with real users and grow from there." },
      { title: "You know who can access data", text: "Role-based access, activity logs and separation between customers." },
      { title: "We stay after launch", text: "We monitor the system, keep it up to date and develop it as your needs change." },
    ],
    certsLabel: "Our certificates",
    certs: [
      { mark: ["ISO", "27001"], name: "TS ISO/IEC 27001:2022", text: "Information security management for NoraMedi" },
      { mark: ["SPICE", "33061"], name: "TS ISO/IEC 33061 (SPICE)", text: "Software process maturity, level 2" },
      { mark: ["DHBS", "2026"], name: "Turkish Ministry of Health DHBS audit", text: "NoraMedi, completed in December 2026" },
    ],
  },
  cta: "Tell us what you want to solve",
};

const fr: CorporateContent = {
  title: "Nous développons les logiciels de votre entreprise.",
  lead: "Nos propres produits, des CRM et logiciels de gestion sur mesure, des applications mobiles, de l’IA et des sites d’entreprise. Le tout par une seule équipe.",
  seeProducts: "Voir nos produits",
  certLink: "Nos certificats ISO/IEC 27001 et SPICE",
  products: {
    title: "Nos propres produits",
    lead: "Chaque produit fonctionne seul et peut aussi s’utiliser avec NoraMedi.",
    items: [
      { name: "NoraMedi", audience: "Cabinets dentaires", text: "La plateforme de gestion des cabinets et groupes dentaires. Patients, rendez-vous, soins et paiements au même endroit.", features: "Messages WhatsApp et Instagram, plusieurs sites, rémunération des praticiens, suivi du laboratoire", href: "https://noramedi.com/", link: "Découvrir NoraMedi" },
      { name: "NoraCRM", audience: "Équipes commerciales", text: "Un CRM pour les équipes commerciales de tous secteurs. De la première demande au devis, tout avance au même endroit.", features: "Pipeline, devis, objectifs de vente, règles d’automatisation, droits par site", href: "/contact", link: "Parlons de NoraCRM" },
      { name: "NoraStok", audience: "Stock et achats", text: "Gestion des stocks et des achats pour cabinets, laboratoires, services techniques, magasins et entrepôts.", features: "Lots et dates de péremption, lecture de codes-barres, inventaires, attribution du matériel, fournisseurs et factures d’achat", href: "/contact", link: "Parlons de NoraStok" },
      { name: "Nora PACS", audience: "Archive d’images médicales", text: "Une archive de radiographies et de scanners que le praticien ouvre dans son navigateur.", features: "Formats DICOM et JPG, avec NoraMedi ou seul", status: "Bientôt disponible" },
    ],
  },
  solutions: {
    title: "Si aucun produit ne convient, nous l’écrivons pour vous",
    lead: "Choisissez votre besoin et voyez le type de système que nous construisons.",
    groupLabel: "Types de solutions",
    link: "Découvrir la solution",
    items: [
      { name: "CRM sur mesure", head: "Un CRM adapté à la façon de travailler de vos commerciaux", text: "Si votre CRM couvre la moitié du travail et que le reste vit dans des tableurs, nous construisons le processus selon vos étapes.", list: ["Clients, opportunités et devis", "Droits par rôle et par site", "Connexion à WhatsApp, à l’e-mail et aux formulaires web", "Reprise de vos données"], href: "/solutions/custom-software" },
      { name: "Comptabilité et finance", head: "Recettes, dépenses et comptes clients au même endroit", text: "Des écrans de gestion financière pour les entreprises qui suivent leurs chiffres par projet, site ou client.", list: ["Recettes, dépenses et budgets", "Comptes clients et encaissements", "Intégration à votre service de facturation électronique", "Rapports de direction"], href: "/solutions/custom-software" },
      { name: "Applications mobiles", head: "Des applications iOS et Android pour vos clients et vos équipes", text: "Pour le terrain, les revendeurs ou les clients finaux. L’application utilise les mêmes données que votre système.", list: ["iOS et Android", "Notifications, localisation et appareil photo", "Connexion au système existant", "Mise en ligne et mises à jour"], href: "/solutions/custom-software" },
      { name: "Agents IA", head: "Des agents qui répondent et mettent les fiches à jour", text: "Ils répondent aux questions répétitives, enregistrent les demandes et confient les cas incertains à une personne, avec un résumé.", list: ["WhatsApp, Instagram et e-mail", "Lecture de documents et extraction de données", "Assistants internes fondés sur vos informations", "Validation humaine et historique"], href: "/solutions/ai-agents" },
      { name: "Automatisation", head: "Des processus sans copier-coller", text: "Au lieu de saisir la même information dans trois outils, nous relions le travail dans un flux traçable.", list: ["Orientation et suivi des demandes", "Rappels et notifications", "Synchronisation entre outils", "Nouvelle tentative en cas d’erreur"], href: "/solutions/automation" },
      { name: "Portails et back-offices", head: "Un espace en libre-service pour clients, revendeurs et fournisseurs", text: "Commandes, documents et demandes quittent le téléphone et l’e-mail pour un écran partagé.", list: ["Accès clients et revendeurs", "Partage de documents et de gros fichiers", "Suivi des demandes et commandes", "Écrans de gestion"], href: "/solutions/custom-software" },
      { name: "Intégration", head: "Nous relions les systèmes qui s’ignorent", text: "Des flux de données fiables et tracés entre ERP, comptabilité, CRM et e-commerce.", list: ["Connexions API et webhooks", "Échanges avec l’ERP et la comptabilité", "Données propres pour les rapports", "Surveillance et alertes"], href: "/solutions/integrations" },
      { name: "Conseil Salesforce", head: "Un Salesforce que l’équipe utilise vraiment", text: "Nous l’installons, remettons de l’ordre dans l’existant et l’étendons avec Agentforce et des composants sur mesure.", list: ["Sales Cloud et Service Cloud", "Flow, Apex et composants Lightning", "Agentforce", "Nettoyage et reprise des données"], href: "/solutions/salesforce-crm" },
    ],
  },
  sites: { title: "Des sites d’entreprise qui connaissent votre métier", lead: "Rendez-vous, devis et WhatsApp sont prêts. Vous modifiez vous-même le contenu depuis l’espace d’administration.", groupLabel: "Secteur", all: "Tous les thèmes" },
  work: {
    title: "Ce que nous avons construit pour nos clients",
    items: [
      { sector: "Cabinet de conseil", title: "Un parcours client qui avance à l’arrivée des documents", text: "L’IA reconnaît le document et le processus passe à la bonne étape. Le conseiller n’intervient que si nécessaire.", slug: "danisan-yolculugu", link: "Lire le cas du parcours client" },
      { sector: "Location courte durée, immobilier", title: "Un agent IA qui comprend les réclamations et les résout", text: "Chaque réclamation devient un dossier. Chaque action de l’agent est suivie dans la même fiche.", slug: "sikayet-yonetimi", link: "Lire le cas des réclamations" },
      { sector: "Industrie et commerce, Royaume-Uni", title: "Ventes et performance des fournisseurs sur un seul écran", text: "L’évaluation des comptes suit les mêmes règles pour tous grâce au scoring et aux flux automatiques.", slug: "tedarikci-performansi", link: "Lire le cas des fournisseurs" },
    ],
  },
  company: {
    title: "Nous exploitons nous-mêmes ce que nous écrivons",
    lead: "Faire fonctionner un produit de santé demande de la rigueur. Nous l’appliquons aussi aux logiciels écrits pour vous.",
    points: [
      { title: "Nous écoutons d’abord", text: "Nous décrivons le flux de travail et les décideurs, puis remettons le périmètre par écrit." },
      { title: "Nous livrons par étapes courtes", text: "Nous commençons par le processus le plus utile, testons avec de vrais utilisateurs, puis élargissons." },
      { title: "Vous savez qui accède aux données", text: "Droits par rôle, historique des actions et séparation entre clients." },
      { title: "Nous restons après le lancement", text: "Nous surveillons le système, le tenons à jour et le faisons évoluer avec vos besoins." },
    ],
    certsLabel: "Nos certificats",
    certs: [
      { mark: ["ISO", "27001"], name: "TS ISO/IEC 27001:2022", text: "Sécurité de l’information pour NoraMedi" },
      { mark: ["SPICE", "33061"], name: "TS ISO/IEC 33061 (SPICE)", text: "Maturité des processus logiciels, niveau 2" },
      { mark: ["DHBS", "2026"], name: "Audit DHBS du ministère turc de la Santé", text: "NoraMedi, achevé en décembre 2026" },
    ],
  },
  cta: "Dites-nous ce que vous voulez résoudre",
};

const de: CorporateContent = {
  title: "Wir entwickeln die Software für Ihr Unternehmen.",
  lead: "Eigene Produkte, individuelle CRM- und Buchhaltungssoftware, mobile Apps, KI und Unternehmenswebsites. Alles aus einem Team.",
  seeProducts: "Unsere Produkte ansehen",
  certLink: "Unsere Zertifikate nach ISO/IEC 27001 und SPICE",
  products: {
    title: "Unsere eigenen Produkte",
    lead: "Jedes Produkt läuft eigenständig und lässt sich auch mit NoraMedi verwenden.",
    items: [
      { name: "NoraMedi", audience: "Zahnkliniken", text: "Die Verwaltungsplattform für Zahnkliniken und Klinikgruppen. Patienten, Termine, Behandlungen und Zahlungen an einem Ort.", features: "WhatsApp- und Instagram-Nachrichten, mehrere Standorte, Behandlerabrechnung, Laborverfolgung", href: "https://noramedi.com/", link: "NoraMedi ansehen" },
      { name: "NoraCRM", audience: "Vertriebsteams", text: "Ein CRM für Vertriebsteams aller Branchen. Von der ersten Anfrage bis zum Angebot läuft alles an einem Ort.", features: "Vertriebspipeline, Angebote, Verkaufsziele, Automatisierungsregeln, Rechte je Standort", href: "/contact", link: "Über NoraCRM sprechen" },
      { name: "NoraStok", audience: "Lager und Einkauf", text: "Lager- und Einkaufsverwaltung für Kliniken, Labore, technische Dienste, Geschäfte und Lagerhäuser.", features: "Chargen und Ablaufdaten, Barcode-Scan, Inventur, Geräteausgabe, Lieferanten und Eingangsrechnungen", href: "/contact", link: "Über NoraStok sprechen" },
      { name: "Nora PACS", audience: "Medizinisches Bildarchiv", text: "Ein Archiv für Röntgen- und CT-Bilder, das Behandler im Browser öffnen.", features: "DICOM und JPG, mit NoraMedi oder eigenständig", status: "Demnächst" },
    ],
  },
  solutions: {
    title: "Passt kein fertiges Produkt, schreiben wir eines für Sie",
    lead: "Wählen Sie Ihren Bedarf und sehen Sie, welche Art System wir bauen.",
    groupLabel: "Lösungsarten",
    link: "Lösung ansehen",
    items: [
      { name: "Individuelles CRM", head: "Ein CRM, das zur Arbeitsweise Ihres Vertriebs passt", text: "Wenn das CRM die Hälfte abdeckt und der Rest in Tabellen läuft, bauen wir den Prozess nach Ihren Schritten.", list: ["Kunden, Chancen und Angebote", "Rechte nach Rolle und Standort", "Anbindung von WhatsApp, E-Mail und Webformular", "Übernahme vorhandener Daten"], href: "/solutions/custom-software" },
      { name: "Buchhaltung und Finanzen", head: "Einnahmen, Ausgaben und Konten an einem Ort", text: "Finanzübersichten für Unternehmen, die nach Projekt, Standort oder Kunde auswerten.", list: ["Einnahmen, Ausgaben und Budgets", "Kundenkonten und Zahlungseingänge", "Anbindung an Ihren E-Rechnungsdienst", "Berichte für die Leitung"], href: "/solutions/custom-software" },
      { name: "Mobile Apps", head: "iOS- und Android-Apps für Kunden und Teams", text: "Für Außendienst, Händler oder Endkunden. Die App nutzt dieselben Daten wie Ihr bestehendes System.", list: ["iOS und Android", "Benachrichtigungen, Standort und Kamera", "Anbindung an das bestehende System", "Veröffentlichung und Updates"], href: "/solutions/custom-software" },
      { name: "KI-Agenten", head: "Agenten, die antworten und Daten pflegen", text: "Sie beantworten wiederkehrende Fragen, erfassen Anfragen und übergeben Unklares mit Zusammenfassung an einen Menschen.", list: ["WhatsApp, Instagram und E-Mail", "Dokumente lesen und Daten auslesen", "Interne Assistenten mit Ihren Informationen", "Menschliche Freigabe und Protokoll"], href: "/solutions/ai-agents" },
      { name: "Prozessautomatisierung", head: "Abläufe ohne Kopieren und Einfügen", text: "Statt dieselben Angaben in drei Tools einzugeben, verbinden wir die Arbeit zu einem nachvollziehbaren Ablauf.", list: ["Anfragen zuweisen und verfolgen", "Erinnerungen und Benachrichtigungen", "Abgleich zwischen Tools", "Neuer Versuch nach Fehlern"], href: "/solutions/automation" },
      { name: "Portale und Verwaltung", head: "Self-Service für Kunden, Händler und Lieferanten", text: "Bestellungen, Dokumente und Anfragen wandern aus Telefon und E-Mail auf eine gemeinsame Oberfläche.", list: ["Zugang für Kunden und Händler", "Dokumente und große Dateien teilen", "Anfragen und Bestellungen verfolgen", "Ansichten für die Leitung"], href: "/solutions/custom-software" },
      { name: "Integration", head: "Wir verbinden Systeme, die nichts voneinander wissen", text: "Zuverlässige, protokollierte Datenflüsse zwischen ERP, Buchhaltung, CRM und Onlineshop.", list: ["API- und Webhook-Anbindungen", "Übertragung zu ERP und Buchhaltung", "Saubere Daten für Berichte", "Überwachung und Warnungen"], href: "/solutions/integrations" },
      { name: "Salesforce-Beratung", head: "Ein Salesforce, das Ihr Team wirklich nutzt", text: "Wir führen es ein, räumen bestehende Systeme auf und erweitern sie mit Agentforce und eigenen Komponenten.", list: ["Sales Cloud und Service Cloud", "Flow, Apex und Lightning-Komponenten", "Agentforce", "Datenbereinigung und Übernahme"], href: "/solutions/salesforce-crm" },
    ],
  },
  sites: { title: "Unternehmenswebsites, die Ihre Branche kennen", lead: "Termine, Angebote und WhatsApp sind fertig eingebaut. Inhalte ändern Sie selbst in der Verwaltung.", groupLabel: "Branche", all: "Alle Vorlagen" },
  work: {
    title: "Was wir für unsere Kunden gebaut haben",
    items: [
      { sector: "Beratungsunternehmen", title: "Ein Kundenprozess, der mit jedem Dokument weiterläuft", text: "Die KI erkennt das Dokument und der Prozess springt zum passenden Schritt. Berater greifen nur bei Bedarf ein.", slug: "danisan-yolculugu", link: "Fallstudie Kundenprozess lesen" },
      { sector: "Kurzzeitvermietung, Immobilien", title: "Ein KI-Agent, der Beschwerden versteht und löst", text: "Jede Beschwerde wird zum Fall. Jeder Schritt des Agenten steht im selben Datensatz.", slug: "sikayet-yonetimi", link: "Fallstudie Beschwerden lesen" },
      { sector: "Produktion und Handel, Großbritannien", title: "Lieferantenverkäufe und Leistung auf einem Bildschirm", text: "Punktebewertung und automatische Abläufe sorgen für gleiche Regeln bei jeder Kontobewertung.", slug: "tedarikci-performansi", link: "Fallstudie Lieferanten lesen" },
    ],
  },
  company: {
    title: "Wir betreiben selbst, was wir schreiben",
    lead: "Ein Gesundheitsprodukt zu betreiben verlangt Disziplin. Dieselbe Disziplin steckt in der Software, die wir für Sie schreiben.",
    points: [
      { title: "Wir hören zuerst zu", text: "Wir klären, wie die Arbeit läuft und wer entscheidet, und geben Ihnen den Umfang schriftlich." },
      { title: "Wir liefern in kurzen Schritten", text: "Wir beginnen mit dem wertvollsten Prozess, testen mit echten Nutzern und bauen aus." },
      { title: "Klar ist, wer Daten sieht", text: "Rechte nach Rolle, Protokolle und Trennung zwischen Kunden." },
      { title: "Wir bleiben nach dem Start", text: "Wir überwachen das System, halten es aktuell und entwickeln es mit Ihrem Bedarf weiter." },
    ],
    certsLabel: "Unsere Zertifikate",
    certs: [
      { mark: ["ISO", "27001"], name: "TS ISO/IEC 27001:2022", text: "Informationssicherheit für NoraMedi" },
      { mark: ["SPICE", "33061"], name: "TS ISO/IEC 33061 (SPICE)", text: "Reife der Softwareprozesse, Stufe 2" },
      { mark: ["DHBS", "2026"], name: "DHBS-Prüfung des türkischen Gesundheitsministeriums", text: "NoraMedi, abgeschlossen im Dezember 2026" },
    ],
  },
  cta: "Erzählen Sie uns, was Sie lösen möchten",
};

const byLocale: Record<string, CorporateContent> = { tr, en, fr, de };

export function corporateFor(locale: string): CorporateContent {
  return byLocale[locale] ?? en;
}
