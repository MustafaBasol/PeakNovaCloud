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
    areas: ['salesforce', 'ai-agents', 'ai-solutions', 'automation', 'integrations'],
    filters: ['agentforce', 'sales', 'service', 'flow', 'integration'],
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
    areas: ['salesforce', 'ai-agents'],
    filters: ['agentforce', 'service'],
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
    areas: ['salesforce', 'automation'],
    filters: ['sales', 'flow'],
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
    areas: ['salesforce', 'custom-software', 'integrations'],
    filters: ['experience', 'integration'],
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
    areas: ['salesforce', 'ai-agents', 'integrations'],
    filters: ['agentforce', 'data', 'integration'],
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

// Work page sections, in the same order as the "Çözümler" menu. `salesforce` keeps the design's own headline.
const AREAS = [
  { id: 'all', tr: ['Tümü', 'Neler ', 'kurduk', '?'], en: ['All', 'What have we ', 'built', '?'] },
  { id: 'salesforce', tr: ['Salesforce ve CRM'], en: ['Salesforce and CRM'] },
  { id: 'ai-agents', tr: ['AI ajanları', 'Ajanlarla ', 'ne', ' kurduk?'], en: ['AI agents', 'What have we built with ', 'agents', '?'] },
  { id: 'ai-solutions', tr: ['AI çözümleri', 'Yapay zekayla ', 'ne', ' kurduk?'], en: ['AI solutions', 'What have we built with ', 'AI', '?'] },
  { id: 'automation', tr: ['Otomasyon', 'Neyi ', 'otomatikleştirdik', '?'], en: ['Automation', 'What have we ', 'automated', '?'] },
  { id: 'custom-software', tr: ['Özel yazılım ve SaaS', 'Hangi ', 'yazılımı', ' kurduk?'], en: ['Custom software and SaaS', 'What ', 'software', ' have we built?'] },
  { id: 'integrations', tr: ['Entegrasyon ve veri', 'Neyi ', 'birbirine', ' bağladık?'], en: ['Integration and data', 'What have we ', 'connected', '?'] },
]

const tr = {
  ui: {
    crumbRoot: 'Çalışmalar', crumbCurrent: 'Salesforce', kicker: 'Salesforce çalışmaları',
    titleA: "Salesforce'ta ", titleEm: 'ne', titleB: ' kurduk?',
    lead: 'Her çalışma aynı yapıyla anlatılır: sorun, yaklaşım, mimari ve ölçülen sonuç. Türü de her kartta açıkça yazar.',
    kinds: { client: 'Müşteri işi', own: 'Kendi ürünümüz', sample: 'Örnek senaryo' },
    kindsNote: 'Örnek senaryolar gerçek bir projeyi değil, nasıl çalıştığımızı gösterir.',
    filterLabel: 'Çalışmaları filtrele', listLabel: 'Çalışma listesi', all: 'Tümü',
    read: 'Vakayı okuyun', caseKicker: 'Vaka sayfası',
    meta: { kind: 'Tür', sector: 'Sektör', sf: 'Salesforce', integ: 'Entegrasyon', duration: 'Süre' },
    problem: 'Sorun', approach: 'Yaklaşım', arch: 'Mimari', result: 'Sonuç',
    ctaA: 'Sıradaki dönüşüm ', ctaEm: 'sizin', ctaB: ' olabilir.',
    ctaLead: "Salesforce'ta çözmek istediğiniz süreci anlatın. Size net bir sonraki adımla dönelim.",
    ctaBtn: 'Projenizi anlatın', back: 'Tüm çalışmalar',
  },
  filters: {
    agentforce: 'Agentforce', sales: 'Sales Cloud', service: 'Service Cloud', flow: 'Flow',
    experience: 'Experience Cloud', data: 'Data 360', integration: 'Entegrasyon',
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
      duration: '[PROJE SÜRESİ]',
      problem: 'Her danışanın yolculuğu farklı belgelerle ve farklı sırayla ilerliyordu. Takip, danışmanların e-posta kutusunda yürüyordu; iş büyüdükçe kimin hangi adımda beklediğini görmek zorlaşıyordu.',
      approach: 'Danışanın yolculuğunu net adımlara ve her adımın beklediği belgelere böldük. Web formundan gelen başvurular Sales Cloud’a lead olarak düşüyor. Danışanın Outlook ile gönderdiği belgeler entegrasyonla Salesforce’a alınıyor; Agentforce belgenin türünü ve içeriğini tanıyor. Flow, gelen belgeye göre süreçteki ilgili adımı ilerletiyor ve Agentforce ile birlikte danışmanı bilgilendiriyor. Danışan talepleri Service Cloud’da izleniyor.',
      archLabel: 'Akış: web formu Sales Cloud’da lead oluşturur; Outlook’tan gelen belgeyi Agentforce tanır, belge türüne göre Flow süreç adımını ilerletir, Agentforce ve Flow danışmanı bilgilendirir; danışan talepleri Service Cloud’da izlenir.',
      metrics: [['Belge başına işlem süresi', '[ÖNCE → SONRA]'], ['Otomatik ilerleyen adımlar', '[ORAN]'], ['Danışman başına danışan', '[ÖNCE → SONRA]']],
      note: 'Süreç artık yönetilebilir ve ölçeklenebilir: yeni bir danışan, yeni bir el işi anlamına gelmiyor. Rakamlar müşterinin yazılı onayıyla eklenecek.',
    },
    'sikayet-yonetimi': {
      sector: 'Emlak · günlük kiralama',
      title: 'Şikâyetleri Agentforce ile çözen vaka yönetimi',
      summary: 'Müşteri şikâyetleri Service Cloud’da vakaya dönüşüyor. Agentforce şikâyeti anlayıp çözüme taşıyor, her adım vakada izleniyor.',
      clouds: ['Agentforce', 'Service Cloud', 'Vaka yönetimi'],
      hero: ['Şikâyetleri ', 'çözüme', ' taşıyan vaka yönetimi.'],
      salesforce: 'Service Cloud, Agentforce', integration: '—', duration: '[PROJE SÜRESİ]',
      approach: 'Müşteri şikâyetleri Service Cloud’da vakaya dönüşüyor. Agentforce şikâyeti anlayıp çözüme taşıyor, her adım vakada izleniyor.',
      metrics: [['Vaka çözüm süresi', '[ÖNCE → SONRA]'], ['Ajanın çözdüğü vakalar', '[ORAN]'], ['İlk yanıt süresi', '[ÖNCE → SONRA]']],
      note: 'Rakamlar müşterinin yazılı onayıyla eklenecek.',
    },
    'tedarikci-performansi': {
      sector: 'Üretim ve perakende · Birleşik Krallık',
      title: 'Tedarikçi satış ve performans yönetimi',
      summary: 'Doğalgaz borusu üreten ve satan bir firmanın çok sayıda tedarikçisinin satışları ve performansı tek yerde. Hesap değerleme süreci lead scoring ve Flow ile kurala bağlandı.',
      clouds: ['Sales Cloud', 'Flow', 'Lead scoring'],
      hero: ['Tedarikçi performansını ', 'tek yerde', ' topladık.'],
      salesforce: 'Sales Cloud, Flow', integration: '—', duration: '[PROJE SÜRESİ]',
      approach: 'Doğalgaz borusu üreten ve satan bir firmanın çok sayıda tedarikçisinin satışları ve performansı tek yerde. Hesap değerleme süreci lead scoring ve Flow ile kurala bağlandı.',
      metrics: [['Değerleme süresi', '[ÖNCE → SONRA]'], ['Kurala bağlı değerleme', '[ORAN]'], ['Tedarikçi sayısı', '[SAYI]']],
      note: 'Rakamlar müşterinin yazılı onayıyla eklenecek.',
    },
    'buyuk-dosya-paylasimi': {
      sector: 'Depo danışmanlığı ve otomasyon',
      title: 'Tedarikçilerle büyük dosya paylaşımı',
      summary: 'Müşteri ve tedarikçilerin ortak, çok büyük dosyaları için Box entegrasyonlu bir LWC bileşeni geliştirdik. Bileşen Experience Cloud sitesinde çalışıyor; özel bir uygulamayla dosyalar kayda ve erişim yetkisine göre paylaşılıyor.',
      clouds: ['Experience Cloud', 'LWC', 'Box entegrasyonu', 'Özel uygulama'],
      hero: ['Büyük dosyaları ', 'güvenle', ' paylaşıyoruz.'],
      salesforce: 'Experience Cloud, LWC', integration: 'Box', duration: '[PROJE SÜRESİ]',
      approach: 'Müşteri ve tedarikçilerin ortak, çok büyük dosyaları için Box entegrasyonlu bir LWC bileşeni geliştirdik. Bileşen Experience Cloud sitesinde çalışıyor; özel bir uygulamayla dosyalar kayda ve erişim yetkisine göre paylaşılıyor.',
      metrics: [['Paylaşılan dosya boyutu', '[BOYUT]'], ['Erişim talepleri', '[ÖNCE → SONRA]'], ['Aktif tedarikçi', '[SAYI]']],
      note: 'Rakamlar müşterinin yazılı onayıyla eklenecek.',
    },
    'siparis-ajani': {
      sector: 'B2B dağıtım',
      title: 'Stoğu ve fiyatı bilen sipariş ajanı',
      summary: 'Bayi siparişlerini Slack ve web üzerinden alan bir Agentforce ajanı. Müşteri bağlamı Data 360’tan, güncel stok bir MCP sunucusu üzerinden ERP’den geliyor; indirim kuralları Agent Script ile kesin kurala bağlı.',
      clouds: ['Agentforce', 'Data 360', 'MCP', 'Agent Script', 'Slack'],
      hero: ['Stoğu ve fiyatı ', 'bilen', ' bir sipariş ajanı.'],
      salesforce: 'Agentforce, Data 360', integration: 'ERP (MCP), Slack', duration: 'Örnek senaryo',
      approach: 'Bayi siparişlerini Slack ve web üzerinden alan bir Agentforce ajanı. Müşteri bağlamı Data 360’tan, güncel stok bir MCP sunucusu üzerinden ERP’den geliyor; indirim kuralları Agent Script ile kesin kurala bağlı.',
      metrics: [['Sipariş alma süresi', '[HEDEF]'], ['Stok hatası', '[HEDEF]'], ['Ajanın tamamladığı sipariş', '[HEDEF]']],
      note: 'Bu bir örnek senaryodur; gerçek bir projeyi değil, çalışma biçimimizi gösterir.',
    },
  },
}

const en = {
  ui: {
    crumbRoot: 'Work', crumbCurrent: 'Salesforce', kicker: 'Salesforce work',
    titleA: 'What have we built on ', titleEm: 'Salesforce', titleB: '?',
    lead: 'Every piece of work is told the same way: problem, approach, architecture and measured result. The type is stated clearly on every card.',
    kinds: { client: 'Client work', own: 'Our own product', sample: 'Sample scenario' },
    kindsNote: 'Sample scenarios show how we work, not a real project.',
    filterLabel: 'Filter work', listLabel: 'Work list', all: 'All',
    read: 'Read the case', caseKicker: 'Case study',
    meta: { kind: 'Type', sector: 'Industry', sf: 'Salesforce', integ: 'Integration', duration: 'Duration' },
    problem: 'Problem', approach: 'Approach', arch: 'Architecture', result: 'Result',
    ctaA: 'Your process could be ', ctaEm: 'next', ctaB: '.',
    ctaLead: 'Tell us which process you want to solve in Salesforce. We will come back with a clear next step.',
    ctaBtn: 'Tell us about your project', back: 'All work',
  },
  filters: {
    agentforce: 'Agentforce', sales: 'Sales Cloud', service: 'Service Cloud', flow: 'Flow',
    experience: 'Experience Cloud', data: 'Data 360', integration: 'Integration',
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
      duration: '[PROJECT DURATION]',
      problem: 'Each client’s journey ran on different documents in a different order. Tracking lived in advisors’ inboxes; as the work grew, it became hard to see who was waiting at which step.',
      approach: 'We split the client journey into clear steps and the documents each step waits for. Web form submissions land in Sales Cloud as leads. Documents clients send by Outlook are brought into Salesforce through the integration; Agentforce recognises the type and content. Flow advances the relevant step based on the document and, with Agentforce, notifies the advisor. Client requests are tracked in Service Cloud.',
      archLabel: 'Flow: a web form creates a lead in Sales Cloud; Agentforce recognises a document from Outlook, Flow advances the process step by document type, Agentforce and Flow notify the advisor; client requests are tracked in Service Cloud.',
      metrics: [['Handling time per document', '[BEFORE → AFTER]'], ['Steps advanced automatically', '[RATE]'], ['Clients per advisor', '[BEFORE → AFTER]']],
      note: 'The process is now manageable and scalable: a new client no longer means new manual work. Figures will be added with the client’s written approval.',
    },
    'sikayet-yonetimi': {
      sector: 'Real estate · short-term rental',
      title: 'Case management that resolves complaints with Agentforce',
      summary: 'Customer complaints become cases in Service Cloud. Agentforce understands the complaint and takes it to resolution, with every step tracked on the case.',
      clouds: ['Agentforce', 'Service Cloud', 'Case management'],
      hero: ['Case management that takes complaints to ', 'resolution', '.'],
      salesforce: 'Service Cloud, Agentforce', integration: '—', duration: '[PROJECT DURATION]',
      approach: 'Customer complaints become cases in Service Cloud. Agentforce understands the complaint and takes it to resolution, with every step tracked on the case.',
      metrics: [['Case resolution time', '[BEFORE → AFTER]'], ['Cases resolved by the agent', '[RATE]'], ['First response time', '[BEFORE → AFTER]']],
      note: 'Figures will be added with the client’s written approval.',
    },
    'tedarikci-performansi': {
      sector: 'Manufacturing and retail · United Kingdom',
      title: 'Supplier sales and performance management',
      summary: 'Sales and performance for the many suppliers of a natural gas pipe manufacturer, in one place. Account rating is rule-based through lead scoring and Flow.',
      clouds: ['Sales Cloud', 'Flow', 'Lead scoring'],
      hero: ['Supplier performance, ', 'in one place', '.'],
      salesforce: 'Sales Cloud, Flow', integration: '—', duration: '[PROJECT DURATION]',
      approach: 'Sales and performance for the many suppliers of a natural gas pipe manufacturer, in one place. Account rating is rule-based through lead scoring and Flow.',
      metrics: [['Rating time', '[BEFORE → AFTER]'], ['Rule-based ratings', '[RATE]'], ['Suppliers covered', '[COUNT]']],
      note: 'Figures will be added with the client’s written approval.',
    },
    'buyuk-dosya-paylasimi': {
      sector: 'Warehouse consulting and automation',
      title: 'Sharing large files with suppliers',
      summary: 'We built a Box-integrated LWC component for the very large files customers and suppliers share. It runs on an Experience Cloud site; a custom app shares files by record and access permission.',
      clouds: ['Experience Cloud', 'LWC', 'Box integration', 'Custom app'],
      hero: ['Sharing large files, ', 'securely', '.'],
      salesforce: 'Experience Cloud, LWC', integration: 'Box', duration: '[PROJECT DURATION]',
      approach: 'We built a Box-integrated LWC component for the very large files customers and suppliers share. It runs on an Experience Cloud site; a custom app shares files by record and access permission.',
      metrics: [['Shared file size', '[SIZE]'], ['Access requests', '[BEFORE → AFTER]'], ['Active suppliers', '[COUNT]']],
      note: 'Figures will be added with the client’s written approval.',
    },
    'siparis-ajani': {
      sector: 'B2B distribution',
      title: 'An order agent that knows stock and price',
      summary: 'An Agentforce agent that takes dealer orders over Slack and the web. Customer context comes from Data 360, live stock from the ERP through an MCP server; discount rules are fixed with Agent Script.',
      clouds: ['Agentforce', 'Data 360', 'MCP', 'Agent Script', 'Slack'],
      hero: ['An order agent that ', 'knows', ' stock and price.'],
      salesforce: 'Agentforce, Data 360', integration: 'ERP (MCP), Slack', duration: 'Sample scenario',
      approach: 'An Agentforce agent that takes dealer orders over Slack and the web. Customer context comes from Data 360, live stock from the ERP through an MCP server; discount rules are fixed with Agent Script.',
      metrics: [['Order intake time', '[TARGET]'], ['Stock errors', '[TARGET]'], ['Orders completed by the agent', '[TARGET]']],
      note: 'This is a sample scenario; it shows how we work, not a real project.',
    },
  },
}

const dictionaries = { tr, en, fr: en }

export function getSfProjects(locale, areaId = 'all') {
  const idx = locale === 'tr' ? 0 : 1
  const dict = dictionaries[locale] || en
  const items = base.map((b) => {
    const c = dict.cases[b.slug]
    return {
      ...b,
      ...c,
      steps: b.steps.map((s) => ({ ...s, label: s.label[idx] })),
      arch: b.arch && {
        ...b.arch,
        pills: b.arch.pills.map((p) => ({ ...p, label: idx ? p.labelEn : p.label })),
        boxes: b.arch.boxes.map((x) => ({ ...x, title: idx ? x.titleEn : x.title })),
        diamond: { ...b.arch.diamond, l1: idx ? b.arch.diamond.l1En : b.arch.diamond.l1, l2: idx ? b.arch.diamond.l2En : b.arch.diamond.l2 },
      },
    }
  })
  const ids = ['agentforce', 'sales', 'service', 'flow', 'experience', 'data', 'integration']
  const filters = [{ id: 'all', label: dict.ui.all, count: items.length }].concat(
    ids.map((id) => ({ id, label: dict.filters[id], count: items.filter((i) => i.filters.includes(id)).length }))
  )
  const lang = locale === 'tr' ? 'tr' : 'en'
  const current = AREAS.find((a) => a.id === areaId) || AREAS[0]
  const areas = AREAS.map((a) => ({
    id: a.id,
    label: a[lang][0],
    count: a.id === 'all' ? items.length : items.filter((i) => i.areas.includes(a.id)).length,
  }))
  let ui = dict.ui
  if (current.id !== 'salesforce') {
    const [label, titleA, titleEm, titleB] = current[lang]
    const root = lang === 'tr' ? 'Çalışmalarımız' : 'Our work'
    ui = {
      ...ui,
      crumbCurrent: current.id === 'all' ? '' : label,
      kicker: current.id === 'all' ? root : label,
      titleA, titleEm, titleB,
      ctaLead: lang === 'tr'
        ? 'Çözmek istediğiniz süreci anlatın. Size net bir sonraki adımla dönelim.'
        : 'Tell us which process you want to solve. We will come back with a clear next step.',
    }
  }

  return { ui, items, filters, areas, area: current.id }
}
