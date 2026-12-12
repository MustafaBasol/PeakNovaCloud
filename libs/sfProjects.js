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
  { id: 'salesforce', tr: ['Salesforce ve CRM', ['Salesforce ', 've CRM', ''], 'Ekiplerin gerçekten kullandığı kurulum ve toparlama.'], en: ['Salesforce and CRM', ['Salesforce ', 'and CRM', ''], 'Implementation and clean-up that teams actually use.'] },
  { id: 'ai-agents', tr: ['AI ajanları', ['AI ', 'ajanları', ''], 'Yanıt veren, ayıklayan ve gerektiğinde işi bir kişiye devreden ajanlar.'], en: ['AI agents', ['AI ', 'agents', ''], 'Agents that answer, triage and hand over to a person when needed.'] },
  { id: 'automation', tr: ['Otomasyon', ['', 'Otomasyon', ''], 'Kaydı, yeniden denemesi ve sahibi olan akışlar.'], en: ['Automation', ['', 'Automation', ''], 'Flows with logging, retries and an owner.'] },
  { id: 'custom-software', tr: ['Özel yazılım ve SaaS', ['Özel yazılım ', 've SaaS', ''], 'Veri modelinden arayüze üretime hazır platformlar.'], en: ['Custom software and SaaS', ['Custom software ', 'and SaaS', ''], 'Production-ready platforms, from data model to interface.'] },
]

const TAGS = {
  'ai-solutions': ['AI çözümleri', 'AI solutions'],
  integrations: ['Entegrasyon ve veri', 'Integration and data'],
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

const dictionaries = { tr, en, fr: en }

export function getSfProjects(locale) {
  const idx = locale === 'tr' ? 0 : 1
  const dict = dictionaries[locale] || en
  const items = base.map((b) => {
    const c = dict.cases[b.slug]
    return {
      ...b,
      ...c,
      tags: b.tags.map((t) => TAGS[t][idx]),
      steps: b.steps.map((s) => ({ ...s, label: s.label[idx] })),
      arch: b.arch && {
        ...b.arch,
        pills: b.arch.pills.map((p) => ({ ...p, label: idx ? p.labelEn : p.label })),
        boxes: b.arch.boxes.map((x) => ({ ...x, title: idx ? x.titleEn : x.title })),
        diamond: { ...b.arch.diamond, l1: idx ? b.arch.diamond.l1En : b.arch.diamond.l1, l2: idx ? b.arch.diamond.l2En : b.arch.diamond.l2 },
      },
    }
  })
  const sections = SECTIONS.map((x) => {
    const [label, title, lead] = x[idx ? 'en' : 'tr']
    return { id: x.id, label, title, lead, items: items.filter((i) => i.section === x.id) }
  })

  return { ui: dict.ui, items, sections }
}
