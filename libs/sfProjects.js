// Salesforce case studies shown on /projects and /projects/[slug].
// Source: "PeakNova Ekran Geliştirmeleri" design. `fr` falls back to `en`.

const NAVY = '#0B2347'
const BLUE = '#1558A5'
const MID = '#2A6FC2'
const GOLD = '#BBA43F'
const BROWN = '#7A5C1E'

const step = (icon, color, label) => ({ icon, color, label })

const archDoc = {
  paths: [
    'M146 56 L176 56', 'M366 56 L560 56 L560 104', 'M146 166 L176 166', 'M366 166 L404 166',
    'M484 166 L520 166 L520 130 L540 130', 'M484 166 L520 166 L520 222 L540 222',
    'M146 276 L176 276', 'M366 276 L640 276 L640 248', 'M640 156 L640 196',
  ],
  pills: [
    { y: 38, icon: 'form', label: 'Web formu', labelEn: 'Web form' },
    { y: 148, icon: 'mail', label: 'Outlook', labelEn: 'Outlook' },
    { y: 258, icon: 'chat', label: 'Danışan talebi', labelEn: 'Client request' },
  ],
  boxes: [
    { x: 176, y: 30, w: 190, color: BLUE, icon: 'flag', sub: 'Sales Cloud', title: 'Lead oluşur', titleEn: 'Lead is created' },
    { x: 176, y: 140, w: 190, color: GOLD, icon: 'agent', sub: 'Agentforce', title: 'Belgeyi tanır', titleEn: 'Recognises the document' },
    { x: 540, y: 104, w: 206, color: BLUE, icon: 'bolt', sub: 'Flow', title: 'Süreç adımı ilerler', titleEn: 'Process step advances' },
    { x: 540, y: 196, w: 206, color: BROWN, icon: 'person', sub: 'Agentforce + Flow', title: 'Danışman bilgilenir', titleEn: 'Advisor is notified', accent: true },
    { x: 176, y: 250, w: 190, color: MID, icon: 'doc', sub: 'Service Cloud', title: 'Talep izlenir', titleEn: 'Request is tracked' },
  ],
  diamond: { x: 444, y: 166, l1: 'Belge', l2: 'türü?', l1En: 'Document', l2En: 'type?' },
}

const base = [
  {
    slug: 'danisan-yolculugu',
    section: 'salesforce',
    tags: ['ai-solutions', 'integrations'],
    kind: 'client',
    featured: true,
    steps: [
      step('form', NAVY, ['Web formu', 'Web form']),
      step('flag', BLUE, ['Lead', 'Lead']),
      step('mail', NAVY, ['Outlook belgesi', 'Outlook document']),
      step('agent', GOLD, ['Belge tanıma', 'Recognition']),
      step('bolt', BLUE, ['Adım ilerler', 'Step advances']),
      step('person', BROWN, ['Danışman', 'Advisor']),
    ],
    arch: archDoc,
  },
  {
    slug: 'sikayet-yonetimi',
    section: 'ai-agents',
    tags: [],
    kind: 'client',
    steps: [
      step('chat', NAVY, ['Şikâyet', 'Complaint']),
      step('doc', MID, ['Vaka', 'Case']),
      step('agent', GOLD, ['Agentforce', 'Agentforce']),
      step('check', BLUE, ['Çözüm', 'Resolution']),
    ],
  },
  {
    slug: 'tedarikci-performansi',
    section: 'automation',
    tags: [],
    kind: 'client',
    steps: [
      step('users', NAVY, ['Tedarikçi', 'Supplier']),
      step('data', MID, ['Satış', 'Sales']),
      step('gauge', GOLD, ['Skor', 'Score']),
      step('bolt', BLUE, ['Flow', 'Flow']),
      step('flag', BROWN, ['Değerleme', 'Rating']),
    ],
  },
  {
    slug: 'buyuk-dosya-paylasimi',
    section: 'custom-software',
    tags: ['integrations'],
    kind: 'client',
    steps: [
      step('users', NAVY, ['Tedarikçi', 'Supplier']),
      step('cloud', MID, ['Site', 'Site']),
      step('gear', BLUE, ['LWC', 'LWC']),
      step('folder', BROWN, ['Box', 'Box']),
      step('shield', GOLD, ['Erişim', 'Access']),
    ],
  },
  {
    slug: 'siparis-ajani',
    section: 'ai-agents',
    tags: ['integrations'],
    kind: 'sample',
    steps: [
      step('chat', NAVY, ['Bayi', 'Dealer']),
      step('agent', GOLD, ['Agentforce', 'Agentforce']),
      step('data', MID, ['Data 360', 'Data 360']),
      step('link', BLUE, ['ERP · MCP', 'ERP · MCP']),
      step('check', BLUE, ['Sipariş', 'Order']),
    ],
  },
]

// Page sections, in the same order as the "Çözümler" menu; titles are [before, italic, after].
const SECTIONS = [
  { id: 'salesforce', tr: ['Salesforce ve CRM', ['Salesforce ', 've CRM', ''], 'Ekiplerin gerçekten kullandığı kurulum ve toparlama.'], en: ['Salesforce and CRM', ['Salesforce ', 'and CRM', ''], 'Implementation and clean-up that teams actually use.'], fr: ["Salesforce et CRM", ["Salesforce ", "et CRM", ""], "Une mise en place et une remise en ordre que les équipes utilisent vraiment."], de: ["Salesforce und CRM", ["Salesforce ", "und CRM", ""], "Einführung und Aufräumen, die Teams wirklich nutzen."] },
  { id: 'ai-agents', tr: ['AI ajanları', ['AI ', 'ajanları', ''], 'Yanıt veren, ayıklayan ve gerektiğinde işi bir kişiye devreden ajanlar.'], en: ['AI agents', ['AI ', 'agents', ''], 'Agents that answer, triage and hand over to a person when needed.'], fr: ["Agents IA", ["Agents ", "IA", ""], "Des agents qui répondent, trient et passent la main à une personne quand il le faut."], de: ["KI-Agenten", ["KI-", "Agenten", ""], "Agenten, die antworten, sortieren und bei Bedarf an Menschen übergeben."] },
  { id: 'automation', tr: ['Otomasyon', ['', 'Otomasyon', ''], 'Kaydı, yeniden denemesi ve sahibi olan akışlar.'], en: ['Automation', ['', 'Automation', ''], 'Flows with logging, retries and an owner.'], fr: ["Automatisation", ["", "Automatisation", ""], "Des flux avec un journal, une nouvelle tentative et un responsable."], de: ["Automatisierung", ["", "Automatisierung", ""], "Abläufe mit Protokoll, Wiederholung und Verantwortlichen."] },
  { id: 'custom-software', tr: ['Özel yazılım ve SaaS', ['Özel yazılım ', 've SaaS', ''], 'Veri modelinden arayüze üretime hazır platformlar.'], en: ['Custom software and SaaS', ['Custom software ', 'and SaaS', ''], 'Production-ready platforms, from data model to interface.'], fr: ["Logiciel sur mesure et SaaS", ["Logiciel sur mesure ", "et SaaS", ""], "Des plateformes prêtes pour la production, du modèle de données à l’interface."], de: ["Individualsoftware und SaaS", ["Individualsoftware ", "und SaaS", ""], "Produktionsreife Plattformen, vom Datenmodell bis zur Oberfläche."] },
]

const TAGS = {
  'ai-solutions': { tr: 'AI çözümleri', en: 'AI solutions', fr: 'Solutions IA', de: 'KI-Lösungen' },
  integrations: { tr: 'Entegrasyon ve veri', en: 'Integration and data', fr: 'Intégration et données', de: 'Integration und Daten' },
}

const tr = {
  ui: {
    crumbRoot: 'Çalışmalar', crumbCurrent: 'Vaka', kicker: 'Çalışmalarımız',
    sectionsLabel: 'Bölümler', section: 'Bölüm', count: 'çalışma',
    titleA: 'Neler ', titleEm: 'kurduk', titleB: '?',
    lead: 'Her çalışma aynı yapıyla anlatılır: sorun, yaklaşım, mimari ve sonuç. Türü de her kartta açıkça yazar.',
    kinds: { client: 'Müşteri işi', own: 'Kendi ürünümüz', sample: 'Örnek senaryo' },
    kindsNote: 'Örnek senaryolar gerçek bir projeyi değil, nasıl çalıştığımızı gösterir.',
    listLabel: 'Çalışma listesi',
    read: 'Vakayı okuyun', caseKicker: 'Vaka sayfası',
    meta: { kind: 'Tür', sector: 'Sektör', sf: 'Salesforce', integ: 'Entegrasyon' },
    problem: 'Sorun', approach: 'Yaklaşım', arch: 'Mimari', result: 'Sonuç',
    ctaA: 'Sıradaki dönüşüm ', ctaEm: 'sizin', ctaB: ' olabilir.',
    ctaLead: "Çözmek istediğiniz süreci anlatın. Size net bir sonraki adımla dönelim.",
    ctaBtn: 'Projenizi anlatın', back: 'Tüm çalışmalar',
  },
  cases: {
    'danisan-yolculugu': {
      sector: 'Danışmanlık hizmetleri',
      title: 'Danışan yolculuğunu yönetilebilir ve ölçeklenebilir süreçlere böldük',
      summary: 'Bir danışmanlık firmasının danışanlarıyla yürüttüğü işi adımlara ayırdık. Web formundan gelen başvurular lead oluyor, Outlook’tan gelen belgeleri Agentforce tanıyor, Flow süreci belgenin türüne ve içeriğine göre ilerletiyor ve danışman doğru anda bilgilendiriliyor.',
      clouds: ['Sales Cloud', 'Service Cloud', 'Flow', 'Agentforce', 'Outlook entegrasyonu', 'Web-to-Lead'],
      hero: ['Danışmanlık sürecini ', 'akışa', ' dönüştürdük.'],
      lead: 'Bir danışmanlık firmasının danışanlarıyla yürüttüğü işi adımlara böldük. Belgeler geldikçe süreç kendiliğinden ilerliyor, danışman yalnızca gerektiği anda devreye giriyor.',
      salesforce: 'Sales Cloud, Service Cloud, Flow, Agentforce',
      integration: 'Outlook, web formu (Web-to-Lead)',
    
      problem: 'Her danışanın yolculuğu farklı belgelerle ve farklı sırayla ilerliyordu. Takip, danışmanların e-posta kutusunda yürüyordu; iş büyüdükçe kimin hangi adımda beklediğini görmek zorlaşıyordu.',
      approach: 'Danışanın yolculuğunu net adımlara ve her adımın beklediği belgelere böldük. Web formundan gelen başvurular Sales Cloud’a lead olarak düşüyor. Danışanın Outlook ile gönderdiği belgeler entegrasyonla Salesforce’a alınıyor; Agentforce belgenin türünü ve içeriğini tanıyor. Flow, gelen belgeye göre süreçteki ilgili adımı ilerletiyor ve Agentforce ile birlikte danışmanı bilgilendiriyor. Danışan talepleri Service Cloud’da izleniyor.',
      archLabel: 'Akış: web formu Sales Cloud’da lead oluşturur; Outlook’tan gelen belgeyi Agentforce tanır, belge türüne göre Flow süreç adımını ilerletir, Agentforce ve Flow danışmanı bilgilendirir; danışan talepleri Service Cloud’da izlenir.',
      metrics: [['Akıştaki adım', '6'], ['Başvuru ve belge kanalı', '2'], ['Salesforce bileşeni', '4']],
      note: 'Süreç artık yönetilebilir ve ölçeklenebilir: yeni bir danışan, yeni bir el işi anlamına gelmiyor.',
      highlight: ['6', 'adımlı tek akış'],
    },
    'sikayet-yonetimi': {
      sector: 'Emlak · günlük kiralama',
      title: 'Şikâyetleri Agentforce ile çözen vaka yönetimi',
      summary: 'Müşteri şikâyetleri Service Cloud’da vakaya dönüşüyor. Agentforce şikâyeti anlayıp çözüme taşıyor, her adım vakada izleniyor.',
      clouds: ['Agentforce', 'Service Cloud', 'Vaka yönetimi'],
      hero: ['Şikâyetleri ', 'çözüme', ' taşıyan vaka yönetimi.'],
      salesforce: 'Service Cloud, Agentforce', integration: '—',
      approach: 'Müşteri şikâyetleri Service Cloud’da vakaya dönüşüyor. Agentforce şikâyeti anlayıp çözüme taşıyor, her adım vakada izleniyor.',
      metrics: [['Vakada izlenen adım', '%100'], ['Şikâyetten çözüme adım', '4'], ['Salesforce bileşeni', '2']],
      note: '',
      highlight: ['%100', 'adım vakada izlenir'],
    },
    'tedarikci-performansi': {
      sector: 'Üretim ve perakende · Birleşik Krallık',
      title: 'Tedarikçi satış ve performans yönetimi',
      summary: 'Doğalgaz borusu üreten ve satan bir firmanın çok sayıda tedarikçisinin satışları ve performansı tek yerde. Hesap değerleme süreci lead scoring ve Flow ile kurala bağlandı.',
      clouds: ['Sales Cloud', 'Flow', 'Lead scoring'],
      hero: ['Tedarikçi performansını ', 'tek yerde', ' topladık.'],
      salesforce: 'Sales Cloud, Flow', integration: '—',
      approach: 'Doğalgaz borusu üreten ve satan bir firmanın çok sayıda tedarikçisinin satışları ve performansı tek yerde. Hesap değerleme süreci lead scoring ve Flow ile kurala bağlandı.',
      metrics: [['Akıştaki adım', '5'], ['Satış ve performans ekranı', 'Tek'], ['Salesforce bileşeni', '2']],
      note: '',
      highlight: ['5', 'adımda tedarikçiden değerlemeye'],
    },
    'buyuk-dosya-paylasimi': {
      sector: 'Depo danışmanlığı ve otomasyon',
      title: 'Tedarikçilerle büyük dosya paylaşımı',
      summary: 'Müşteri ve tedarikçilerin ortak, çok büyük dosyaları için Box entegrasyonlu bir LWC bileşeni geliştirdik. Bileşen Experience Cloud sitesinde çalışıyor; özel bir uygulamayla dosyalar kayda ve erişim yetkisine göre paylaşılıyor.',
      clouds: ['Experience Cloud', 'LWC', 'Box entegrasyonu', 'Özel uygulama'],
      hero: ['Büyük dosyaları ', 'güvenle', ' paylaşıyoruz.'],
      salesforce: 'Experience Cloud, LWC', integration: 'Box',
      approach: 'Müşteri ve tedarikçilerin ortak, çok büyük dosyaları için Box entegrasyonlu bir LWC bileşeni geliştirdik. Bileşen Experience Cloud sitesinde çalışıyor; özel bir uygulamayla dosyalar kayda ve erişim yetkisine göre paylaşılıyor.',
      metrics: [['Akıştaki adım', '5'], ['Bir araya gelen teknoloji', '3'], ['Erişim', 'Yetkiye göre']],
      note: '',
      highlight: ['3', 'teknoloji tek paylaşım akışında'],
    },
    'siparis-ajani': {
      sector: 'B2B dağıtım',
      title: 'Stoğu ve fiyatı bilen sipariş ajanı',
      summary: 'Bayi siparişlerini Slack ve web üzerinden alan bir Agentforce ajanı. Müşteri bağlamı Data 360’tan, güncel stok bir MCP sunucusu üzerinden ERP’den geliyor; indirim kuralları Agent Script ile kesin kurala bağlı.',
      clouds: ['Agentforce', 'Data 360', 'MCP', 'Agent Script', 'Slack'],
      hero: ['Stoğu ve fiyatı ', 'bilen', ' bir sipariş ajanı.'],
      salesforce: 'Agentforce, Data 360', integration: 'ERP (MCP), Slack',
      approach: 'Bayi siparişlerini Slack ve web üzerinden alan bir Agentforce ajanı. Müşteri bağlamı Data 360’tan, güncel stok bir MCP sunucusu üzerinden ERP’den geliyor; indirim kuralları Agent Script ile kesin kurala bağlı.',
      metrics: [['Akıştaki adım', '5'], ['Sipariş kanalı', '2'], ['İndirim kuralı', 'Kesin']],
      note: 'Bu bir örnek senaryodur; gerçek bir projeyi değil, çalışma biçimimizi gösterir.',
      highlight: ['5', 'adımda bayiden siparişe'],
    },
  },
}

const en = {
  ui: {
    crumbRoot: 'Work', crumbCurrent: 'Case', kicker: 'Our work',
    sectionsLabel: 'Sections', section: 'Section', count: 'cases',
    titleA: 'What have we ', titleEm: 'built', titleB: '?',
    lead: 'Every piece of work is told the same way: problem, approach, architecture and result. The type is stated clearly on every card.',
    kinds: { client: 'Client work', own: 'Our own product', sample: 'Sample scenario' },
    kindsNote: 'Sample scenarios show how we work, not a real project.',
    listLabel: 'Work list',
    read: 'Read the case', caseKicker: 'Case study',
    meta: { kind: 'Type', sector: 'Industry', sf: 'Salesforce', integ: 'Integration' },
    problem: 'Problem', approach: 'Approach', arch: 'Architecture', result: 'Result',
    ctaA: 'Your process could be ', ctaEm: 'next', ctaB: '.',
    ctaLead: 'Tell us which process you want to solve. We will come back with a clear next step.',
    ctaBtn: 'Tell us about your project', back: 'All work',
  },
  cases: {
    'danisan-yolculugu': {
      sector: 'Consulting services',
      title: 'We split the client journey into manageable, scalable processes',
      summary: 'We broke a consulting firm’s client work into steps. Web form submissions become leads, Agentforce recognises documents arriving from Outlook, Flow moves the process on by document type and content, and the advisor is notified at the right moment.',
      clouds: ['Sales Cloud', 'Service Cloud', 'Flow', 'Agentforce', 'Outlook integration', 'Web-to-Lead'],
      hero: ['We turned a consulting process into a ', 'flow', '.'],
      lead: 'We split a consulting firm’s client work into steps. As documents arrive the process moves on by itself, and the advisor steps in only when needed.',
      salesforce: 'Sales Cloud, Service Cloud, Flow, Agentforce',
      integration: 'Outlook, web form (Web-to-Lead)',
    
      problem: 'Each client’s journey ran on different documents in a different order. Tracking lived in advisors’ inboxes; as the work grew, it became hard to see who was waiting at which step.',
      approach: 'We split the client journey into clear steps and the documents each step waits for. Web form submissions land in Sales Cloud as leads. Documents clients send by Outlook are brought into Salesforce through the integration; Agentforce recognises the type and content. Flow advances the relevant step based on the document and, with Agentforce, notifies the advisor. Client requests are tracked in Service Cloud.',
      archLabel: 'Flow: a web form creates a lead in Sales Cloud; Agentforce recognises a document from Outlook, Flow advances the process step by document type, Agentforce and Flow notify the advisor; client requests are tracked in Service Cloud.',
      metrics: [['Steps in the flow', '6'], ['Intake channels', '2'], ['Salesforce components', '4']],
      note: 'The process is now manageable and scalable: a new client no longer means new manual work.',
      highlight: ['6', 'steps in one flow'],
    },
    'sikayet-yonetimi': {
      sector: 'Real estate · short-term rental',
      title: 'Case management that resolves complaints with Agentforce',
      summary: 'Customer complaints become cases in Service Cloud. Agentforce understands the complaint and takes it to resolution, with every step tracked on the case.',
      clouds: ['Agentforce', 'Service Cloud', 'Case management'],
      hero: ['Case management that takes complaints to ', 'resolution', '.'],
      salesforce: 'Service Cloud, Agentforce', integration: '—',
      approach: 'Customer complaints become cases in Service Cloud. Agentforce understands the complaint and takes it to resolution, with every step tracked on the case.',
      metrics: [['Steps tracked on the case', '100%'], ['Steps from complaint to resolution', '4'], ['Salesforce components', '2']],
      note: '',
      highlight: ['100%', 'of steps tracked on the case'],
    },
    'tedarikci-performansi': {
      sector: 'Manufacturing and retail · United Kingdom',
      title: 'Supplier sales and performance management',
      summary: 'Sales and performance for the many suppliers of a natural gas pipe manufacturer, in one place. Account rating is rule-based through lead scoring and Flow.',
      clouds: ['Sales Cloud', 'Flow', 'Lead scoring'],
      hero: ['Supplier performance, ', 'in one place', '.'],
      salesforce: 'Sales Cloud, Flow', integration: '—',
      approach: 'Sales and performance for the many suppliers of a natural gas pipe manufacturer, in one place. Account rating is rule-based through lead scoring and Flow.',
      metrics: [['Steps in the flow', '5'], ['Sales and performance view', 'One'], ['Salesforce components', '2']],
      note: '',
      highlight: ['5', 'steps from supplier to rating'],
    },
    'buyuk-dosya-paylasimi': {
      sector: 'Warehouse consulting and automation',
      title: 'Sharing large files with suppliers',
      summary: 'We built a Box-integrated LWC component for the very large files customers and suppliers share. It runs on an Experience Cloud site; a custom app shares files by record and access permission.',
      clouds: ['Experience Cloud', 'LWC', 'Box integration', 'Custom app'],
      hero: ['Sharing large files, ', 'securely', '.'],
      salesforce: 'Experience Cloud, LWC', integration: 'Box',
      approach: 'We built a Box-integrated LWC component for the very large files customers and suppliers share. It runs on an Experience Cloud site; a custom app shares files by record and access permission.',
      metrics: [['Steps in the flow', '5'], ['Technologies combined', '3'], ['Access', 'By permission']],
      note: '',
      highlight: ['3', 'technologies in one sharing flow'],
    },
    'siparis-ajani': {
      sector: 'B2B distribution',
      title: 'An order agent that knows stock and price',
      summary: 'An Agentforce agent that takes dealer orders over Slack and the web. Customer context comes from Data 360, live stock from the ERP through an MCP server; discount rules are fixed with Agent Script.',
      clouds: ['Agentforce', 'Data 360', 'MCP', 'Agent Script', 'Slack'],
      hero: ['An order agent that ', 'knows', ' stock and price.'],
      salesforce: 'Agentforce, Data 360', integration: 'ERP (MCP), Slack',
      approach: 'An Agentforce agent that takes dealer orders over Slack and the web. Customer context comes from Data 360, live stock from the ERP through an MCP server; discount rules are fixed with Agent Script.',
      metrics: [['Steps in the flow', '5'], ['Order channels', '2'], ['Discount rules', 'Fixed']],
      note: 'This is a sample scenario; it shows how we work, not a real project.',
      highlight: ['5', 'steps from dealer to order'],
    },
  },
}

// French and German copy
const fr = {
  "ui": {
    "crumbRoot": "Réalisations",
    "crumbCurrent": "Cas",
    "kicker": "Nos réalisations",
    "sectionsLabel": "Sections",
    "section": "Section",
    "count": "réalisations",
    "titleA": "Qu’avons-nous ",
    "titleEm": "construit",
    "titleB": " ?",
    "lead": "Chaque réalisation est présentée de la même façon : problème, approche, architecture et résultat. Son type est indiqué sur chaque carte.",
    "kinds": {
      "client": "Projet client",
      "own": "Notre produit",
      "sample": "Scénario type"
    },
    "kindsNote": "Les scénarios types montrent notre façon de travailler, pas un projet réel.",
    "listLabel": "Liste des réalisations",
    "read": "Lire le cas",
    "caseKicker": "Étude de cas",
    "meta": {
      "kind": "Type",
      "sector": "Secteur",
      "sf": "Salesforce",
      "integ": "Intégration"
    },
    "problem": "Problème",
    "approach": "Approche",
    "arch": "Architecture",
    "result": "Résultat",
    "ctaA": "Le prochain processus, ",
    "ctaEm": "le vôtre",
    "ctaB": " ?",
    "ctaLead": "Décrivez le processus à résoudre. Nous reviendrons vers vous avec une prochaine étape claire.",
    "ctaBtn": "Parlez-nous de votre projet",
    "back": "Toutes les réalisations"
  },
  "cases": {
    "danisan-yolculugu": {
      "sector": "Services de conseil",
      "title": "Un parcours client découpé en processus gérables et évolutifs",
      "summary": "Nous avons découpé en étapes le travail d’un cabinet de conseil avec ses clients. Les formulaires web deviennent des leads, Agentforce reconnaît les documents reçus par Outlook, Flow fait avancer le processus et le conseiller est prévenu au bon moment.",
      "clouds": [
        "Sales Cloud",
        "Service Cloud",
        "Flow",
        "Agentforce",
        "Intégration Outlook",
        "Web-to-Lead"
      ],
      "hero": [
        "Un processus de conseil devenu un ",
        "flux",
        "."
      ],
      "salesforce": "Sales Cloud, Service Cloud, Flow, Agentforce",
      "integration": "Outlook, formulaire web (Web-to-Lead)",
      "approach": "Nous avons découpé le parcours en étapes claires avec les documents attendus. Les formulaires arrivent dans Sales Cloud comme leads. Les documents envoyés par Outlook sont importés dans Salesforce ; Agentforce en reconnaît le type et le contenu. Flow avance l’étape concernée et, avec Agentforce, prévient le conseiller. Les demandes sont suivies dans Service Cloud.",
      "metrics": [
        [
          "Étapes du flux",
          "6"
        ],
        [
          "Canaux d’entrée",
          "2"
        ],
        [
          "Composants Salesforce",
          "4"
        ]
      ],
      "note": "Le processus est désormais gérable et évolutif : un nouveau client ne signifie plus de nouveau travail manuel.",
      "highlight": [
        "6",
        "étapes dans un seul flux"
      ],
      "lead": "Nous avons découpé en étapes le travail d’un cabinet de conseil. Le processus avance à mesure que les documents arrivent ; le conseiller intervient seulement quand il le faut.",
      "problem": "Chaque parcours client reposait sur des documents différents, dans un ordre différent. Le suivi vivait dans les boîtes mail des conseillers et devenait difficile à lire.",
      "archLabel": "Flux : un formulaire web crée un lead ; Agentforce reconnaît le document reçu par Outlook, Flow avance l’étape et le conseiller est prévenu."
    },
    "sikayet-yonetimi": {
      "sector": "Immobilier · location à la journée",
      "title": "Gestion des dossiers qui résout les réclamations avec Agentforce",
      "summary": "Les réclamations deviennent des dossiers dans Service Cloud. Agentforce comprend la réclamation et la mène à la résolution, chaque étape étant suivie dans le dossier.",
      "clouds": [
        "Agentforce",
        "Service Cloud",
        "Gestion des dossiers"
      ],
      "hero": [
        "Des réclamations menées à la ",
        "résolution",
        "."
      ],
      "salesforce": "Service Cloud, Agentforce",
      "integration": "—",
      "approach": "Les réclamations deviennent des dossiers dans Service Cloud. Agentforce comprend la réclamation et la mène à la résolution, chaque étape étant suivie dans le dossier.",
      "metrics": [
        [
          "Étapes suivies dans le dossier",
          "100 %"
        ],
        [
          "Étapes jusqu’à la résolution",
          "4"
        ],
        [
          "Composants Salesforce",
          "2"
        ]
      ],
      "note": "",
      "highlight": [
        "100 %",
        "des étapes suivies dans le dossier"
      ]
    },
    "tedarikci-performansi": {
      "sector": "Industrie et commerce · Royaume-Uni",
      "title": "Gestion des ventes et de la performance fournisseurs",
      "summary": "Les ventes et la performance des nombreux fournisseurs d’un fabricant de tuyaux de gaz naturel, réunies en un seul endroit. La notation des comptes suit des règles grâce au lead scoring et à Flow.",
      "clouds": [
        "Sales Cloud",
        "Flow",
        "Lead scoring"
      ],
      "hero": [
        "La performance fournisseurs ",
        "en un seul endroit",
        "."
      ],
      "salesforce": "Sales Cloud, Flow",
      "integration": "—",
      "approach": "Les ventes et la performance des nombreux fournisseurs sont réunies en un seul endroit. La notation des comptes est encadrée par le lead scoring et Flow.",
      "metrics": [
        [
          "Étapes du flux",
          "5"
        ],
        [
          "Vue ventes et performance",
          "Une"
        ],
        [
          "Composants Salesforce",
          "2"
        ]
      ],
      "note": "",
      "highlight": [
        "5",
        "étapes du fournisseur à la notation"
      ]
    },
    "buyuk-dosya-paylasimi": {
      "sector": "Conseil en entrepôt et automatisation",
      "title": "Partage de gros fichiers avec les fournisseurs",
      "summary": "Pour les très gros fichiers échangés entre clients et fournisseurs, nous avons développé un composant LWC intégré à Box. Il fonctionne sur un site Experience Cloud ; une application dédiée partage les fichiers selon l’enregistrement et les droits.",
      "clouds": [
        "Experience Cloud",
        "LWC",
        "Intégration Box",
        "Application sur mesure"
      ],
      "hero": [
        "De gros fichiers partagés ",
        "en sécurité",
        "."
      ],
      "salesforce": "Experience Cloud, LWC",
      "integration": "Box",
      "approach": "Nous avons développé un composant LWC intégré à Box sur un site Experience Cloud ; les fichiers sont partagés selon l’enregistrement et les droits d’accès.",
      "metrics": [
        [
          "Étapes du flux",
          "5"
        ],
        [
          "Technologies réunies",
          "3"
        ],
        [
          "Accès",
          "Selon les droits"
        ]
      ],
      "note": "",
      "highlight": [
        "3",
        "technologies dans un seul flux de partage"
      ]
    },
    "siparis-ajani": {
      "sector": "Distribution B2B",
      "title": "Un agent de commande qui connaît le stock et le prix",
      "summary": "Un agent Agentforce qui prend les commandes des revendeurs via Slack et le web. Le contexte client vient de Data 360, le stock de l’ERP via un serveur MCP ; les règles de remise sont fixées avec Agent Script.",
      "clouds": [
        "Agentforce",
        "Data 360",
        "MCP",
        "Agent Script",
        "Slack"
      ],
      "hero": [
        "Un agent qui ",
        "connaît",
        " stock et prix."
      ],
      "salesforce": "Agentforce, Data 360",
      "integration": "ERP (MCP), Slack",
      "approach": "Un agent Agentforce prend les commandes via Slack et le web. Le contexte client vient de Data 360, le stock de l’ERP via un serveur MCP ; les règles de remise sont fixées avec Agent Script.",
      "metrics": [
        [
          "Étapes du flux",
          "5"
        ],
        [
          "Canaux de commande",
          "2"
        ],
        [
          "Règles de remise",
          "Fixes"
        ]
      ],
      "note": "Ceci est un scénario type ; il montre notre façon de travailler, pas un projet réel.",
      "highlight": [
        "5",
        "étapes du revendeur à la commande"
      ]
    }
  }
}

const de = {
  "ui": {
    "crumbRoot": "Referenzen",
    "crumbCurrent": "Fall",
    "kicker": "Unsere Arbeiten",
    "sectionsLabel": "Abschnitte",
    "section": "Abschnitt",
    "count": "Projekte",
    "titleA": "Was haben wir ",
    "titleEm": "gebaut",
    "titleB": "?",
    "lead": "Jede Arbeit ist gleich aufgebaut: Problem, Vorgehen, Architektur und Ergebnis. Die Art steht auf jeder Karte.",
    "kinds": {
      "client": "Kundenprojekt",
      "own": "Eigenes Produkt",
      "sample": "Beispielszenario"
    },
    "kindsNote": "Beispielszenarien zeigen unsere Arbeitsweise, kein echtes Projekt.",
    "listLabel": "Liste der Arbeiten",
    "read": "Fall lesen",
    "caseKicker": "Fallstudie",
    "meta": {
      "kind": "Art",
      "sector": "Branche",
      "sf": "Salesforce",
      "integ": "Integration"
    },
    "problem": "Problem",
    "approach": "Vorgehen",
    "arch": "Architektur",
    "result": "Ergebnis",
    "ctaA": "Der nächste Prozess: ",
    "ctaEm": "Ihrer",
    "ctaB": "?",
    "ctaLead": "Beschreiben Sie den Prozess, den Sie lösen wollen. Wir melden uns mit einem klaren nächsten Schritt.",
    "ctaBtn": "Erzählen Sie von Ihrem Projekt",
    "back": "Alle Arbeiten"
  },
  "cases": {
    "danisan-yolculugu": {
      "sector": "Beratungsleistungen",
      "title": "Die Kundenreise in steuerbare, skalierbare Prozesse zerlegt",
      "summary": "Wir haben die Arbeit einer Beratungsfirma mit ihren Kunden in Schritte zerlegt. Webformulare werden zu Leads, Agentforce erkennt Dokumente aus Outlook, Flow führt den Prozess weiter und der Berater wird zum richtigen Zeitpunkt informiert.",
      "clouds": [
        "Sales Cloud",
        "Service Cloud",
        "Flow",
        "Agentforce",
        "Outlook-Integration",
        "Web-to-Lead"
      ],
      "hero": [
        "Aus Beratung wurde ein ",
        "Ablauf",
        "."
      ],
      "salesforce": "Sales Cloud, Service Cloud, Flow, Agentforce",
      "integration": "Outlook, Webformular (Web-to-Lead)",
      "approach": "Wir haben die Kundenreise in klare Schritte mit erwarteten Dokumenten zerlegt. Formulare landen als Leads in der Sales Cloud. Dokumente aus Outlook werden nach Salesforce übernommen; Agentforce erkennt Art und Inhalt. Flow führt den passenden Schritt weiter und informiert mit Agentforce den Berater. Anfragen werden in der Service Cloud verfolgt.",
      "metrics": [
        [
          "Schritte im Ablauf",
          "6"
        ],
        [
          "Eingangskanäle",
          "2"
        ],
        [
          "Salesforce-Komponenten",
          "4"
        ]
      ],
      "note": "Der Prozess ist jetzt steuerbar und skalierbar: Ein neuer Kunde bedeutet keine neue Handarbeit.",
      "highlight": [
        "6",
        "Schritte in einem Ablauf"
      ],
      "lead": "Wir haben die Arbeit einer Beratungsfirma in Schritte zerlegt. Mit jedem Dokument läuft der Prozess weiter; der Berater greift nur ein, wenn es nötig ist.",
      "problem": "Jede Kundenreise lief mit anderen Dokumenten in anderer Reihenfolge. Die Nachverfolgung lag in den Postfächern der Berater und wurde unübersichtlich.",
      "archLabel": "Ablauf: Ein Webformular erzeugt einen Lead; Agentforce erkennt das Dokument aus Outlook, Flow führt den Schritt weiter und der Berater wird informiert."
    },
    "sikayet-yonetimi": {
      "sector": "Immobilien · Kurzzeitmiete",
      "title": "Fallmanagement, das Beschwerden mit Agentforce löst",
      "summary": "Kundenbeschwerden werden zu Fällen in der Service Cloud. Agentforce versteht die Beschwerde und führt sie zur Lösung; jeder Schritt wird am Fall verfolgt.",
      "clouds": [
        "Agentforce",
        "Service Cloud",
        "Fallmanagement"
      ],
      "hero": [
        "Beschwerden konsequent zur ",
        "Lösung",
        " geführt."
      ],
      "salesforce": "Service Cloud, Agentforce",
      "integration": "—",
      "approach": "Kundenbeschwerden werden zu Fällen in der Service Cloud. Agentforce versteht die Beschwerde und führt sie zur Lösung; jeder Schritt wird am Fall verfolgt.",
      "metrics": [
        [
          "Am Fall verfolgte Schritte",
          "100 %"
        ],
        [
          "Schritte bis zur Lösung",
          "4"
        ],
        [
          "Salesforce-Komponenten",
          "2"
        ]
      ],
      "note": "",
      "highlight": [
        "100 %",
        "der Schritte am Fall verfolgt"
      ]
    },
    "tedarikci-performansi": {
      "sector": "Industrie und Handel · Vereinigtes Königreich",
      "title": "Vertriebs- und Leistungssteuerung für Lieferanten",
      "summary": "Verkäufe und Leistung der vielen Lieferanten eines Herstellers von Erdgasrohren an einem Ort. Die Kontobewertung ist über Lead Scoring und Flow an Regeln gebunden.",
      "clouds": [
        "Sales Cloud",
        "Flow",
        "Lead Scoring"
      ],
      "hero": [
        "Lieferantenleistung ",
        "an einem Ort",
        "."
      ],
      "salesforce": "Sales Cloud, Flow",
      "integration": "—",
      "approach": "Verkäufe und Leistung der vielen Lieferanten liegen an einem Ort. Die Kontobewertung ist über Lead Scoring und Flow an Regeln gebunden.",
      "metrics": [
        [
          "Schritte im Ablauf",
          "5"
        ],
        [
          "Vertriebs- und Leistungssicht",
          "Eine"
        ],
        [
          "Salesforce-Komponenten",
          "2"
        ]
      ],
      "note": "",
      "highlight": [
        "5",
        "Schritte vom Lieferanten zur Bewertung"
      ]
    },
    "buyuk-dosya-paylasimi": {
      "sector": "Lagerberatung und Automatisierung",
      "title": "Große Dateien mit Lieferanten teilen",
      "summary": "Für sehr große Dateien zwischen Kunden und Lieferanten haben wir eine LWC-Komponente mit Box-Anbindung entwickelt. Sie läuft auf einer Experience-Cloud-Site; eine eigene Anwendung teilt Dateien nach Datensatz und Berechtigung.",
      "clouds": [
        "Experience Cloud",
        "LWC",
        "Box-Integration",
        "Eigene Anwendung"
      ],
      "hero": [
        "Große Dateien ",
        "sicher",
        " geteilt."
      ],
      "salesforce": "Experience Cloud, LWC",
      "integration": "Box",
      "approach": "Wir haben eine LWC-Komponente mit Box-Anbindung auf einer Experience-Cloud-Site entwickelt; Dateien werden nach Datensatz und Berechtigung geteilt.",
      "metrics": [
        [
          "Schritte im Ablauf",
          "5"
        ],
        [
          "Verbundene Technologien",
          "3"
        ],
        [
          "Zugriff",
          "Nach Rechten"
        ]
      ],
      "note": "",
      "highlight": [
        "3",
        "Technologien in einem Freigabeablauf"
      ]
    },
    "siparis-ajani": {
      "sector": "B2B-Distribution",
      "title": "Ein Bestellagent, der Bestand und Preis kennt",
      "summary": "Ein Agentforce-Agent, der Händlerbestellungen über Slack und Web annimmt. Der Kundenkontext kommt aus Data 360, der Bestand über einen MCP-Server aus dem ERP; Rabattregeln sind mit Agent Script fest verdrahtet.",
      "clouds": [
        "Agentforce",
        "Data 360",
        "MCP",
        "Agent Script",
        "Slack"
      ],
      "hero": [
        "Ein Agent, der Bestand und Preis ",
        "kennt",
        "."
      ],
      "salesforce": "Agentforce, Data 360",
      "integration": "ERP (MCP), Slack",
      "approach": "Ein Agentforce-Agent nimmt Bestellungen über Slack und Web an. Der Kundenkontext kommt aus Data 360, der Bestand über einen MCP-Server aus dem ERP; Rabattregeln sind mit Agent Script fest verdrahtet.",
      "metrics": [
        [
          "Schritte im Ablauf",
          "5"
        ],
        [
          "Bestellkanäle",
          "2"
        ],
        [
          "Rabattregeln",
          "Fest"
        ]
      ],
      "note": "Dies ist ein Beispielszenario; es zeigt unsere Arbeitsweise, kein echtes Projekt.",
      "highlight": [
        "5",
        "Schritte vom Händler zur Bestellung"
      ]
    }
  }
}

// Short labels inside the flow strips and the architecture drawing, keyed by the English label.
const LABELS = {
  fr: { 'Web form': 'Formulaire', 'Outlook document': 'Document Outlook', Recognition: 'Reconnaissance', 'Step advances': 'Étape suivante', Advisor: 'Conseiller', Complaint: 'Réclamation', Case: 'Dossier', Resolution: 'Résolution', Supplier: 'Fournisseur', Sales: 'Ventes', Rating: 'Notation', Access: 'Accès', Dealer: 'Revendeur', Order: 'Commande', 'Client request': 'Demande client', 'Lead is created': 'Lead créé', 'Recognises the document': 'Reconnaît le document', 'Process step advances': 'Le processus avance', 'Advisor is notified': 'Conseiller prévenu', 'Request is tracked': 'Demande suivie', Document: 'Type de', 'type?': 'document ?' },
  de: { 'Web form': 'Webformular', 'Outlook document': 'Outlook-Dokument', Recognition: 'Erkennung', 'Step advances': 'Nächster Schritt', Advisor: 'Berater', Complaint: 'Beschwerde', Case: 'Fall', Resolution: 'Lösung', Supplier: 'Lieferant', Sales: 'Verkäufe', Score: 'Score', Rating: 'Bewertung', Access: 'Zugriff', Dealer: 'Händler', Order: 'Bestellung', 'Client request': 'Kundenanfrage', 'Lead is created': 'Lead entsteht', 'Recognises the document': 'Erkennt das Dokument', 'Process step advances': 'Prozess läuft weiter', 'Advisor is notified': 'Berater informiert', 'Request is tracked': 'Anfrage verfolgt', Document: 'Dokument-', 'type?': 'art?' },
}

const dictionaries = { tr, en, fr, de }

export function getSfProjects(locale) {
  const idx = locale === 'tr' ? 0 : 1
  const say = (text) => LABELS[locale]?.[text] ?? text
  const lang = dictionaries[locale] ? locale : 'en'
  const dict = dictionaries[locale] || en
  const items = base.map((b) => {
    const c = dict.cases[b.slug]
    return {
      ...b,
      ...c,
      tags: b.tags.map((t) => TAGS[t][lang]),
      steps: b.steps.map((s) => ({ ...s, label: say(s.label[idx]) })),
      arch: b.arch && {
        ...b.arch,
        pills: b.arch.pills.map((p) => ({ ...p, label: idx ? say(p.labelEn) : p.label })),
        boxes: b.arch.boxes.map((x) => ({ ...x, title: idx ? say(x.titleEn) : x.title })),
        diamond: { ...b.arch.diamond, l1: idx ? say(b.arch.diamond.l1En) : b.arch.diamond.l1, l2: idx ? say(b.arch.diamond.l2En) : b.arch.diamond.l2 },
      },
    }
  })
  const sections = SECTIONS.map((x) => {
    const [label, title, lead] = x[lang]
    return { id: x.id, label, title, lead, items: items.filter((i) => i.section === x.id) }
  })

  return { ui: dict.ui, items, sections }
}
