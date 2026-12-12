'use client'
// Ported from the approved design "SfAna.dc.html" (Salesforce ve CRM solution page).
import { Fragment, useEffect, useState, useSyncExternalStore } from 'react'
import { EN } from './en'
import { FR } from './fr'
import { DE } from './de'

const COPY = { en: EN, fr: FR, de: DE }
import './sf-solution.css'

const STILL = '(prefers-reduced-motion: reduce)'
const watchStill = (onChange) => {
  const query = window.matchMedia(STILL)
  query.addEventListener('change', onChange)
  return () => query.removeEventListener('change', onChange)
}

export default function SalesforceSolution({ locale }) {
  const [s, setS] = useState({})
  const reduce = useSyncExternalStore(watchStill, () => window.matchMedia(STILL).matches, () => false)
  const set = (patch) => setS((old) => ({ ...old, ...patch }))
  const tr = (text) => (locale === 'tr' ? text : (COPY[locale] || EN)[text] ?? EN[text] ?? text)

  useEffect(() => {
    if (reduce) return undefined
    const timer = setInterval(() => {
      setS((old) => (old.paused ? old : { ...old, t: ((old.t === undefined ? 7 : old.t) + 1) % 9 }))
    }, 1400)
    return () => clearInterval(timer)
  }, [reduce])

  const values = () => {
        // t: 0 start, 1 agent, 2 data, 3 decision, 4 "no" branch, 5 "yes" branch, 6 end, 7-8 hold
    const t = reduce ? 8 : (s.t === undefined ? 7 : s.t);
    const all = t >= 7;
    const on = (k) => (all || t >= k ? 'true' : 'false');
    const now = (k) => (t === k ? 'true' : 'false');
    const cn = (k) => (t === k ? 'on' : '');
    const L = [
      { name: 'Kaynaklar ve kanallar', icon: '#i-link', text: 'Ajan CRM, ERP, e-posta ve belge kayıtlarından beslenir; ekibin ve müşterinin zaten çalıştığı yerde yanıt verir.', build: ['Kaynak sistem bağlantıları ve kimlik doğrulama', 'Role ve kanala göre yanıt kuralları', 'Olay ve kayıt akışlarının izlenmesi'] },
      { name: 'Konu ve kurallar', icon: '#i-branch', text: 'Ajanın hangi işleri yapacağı, hangilerini asla yapmayacağı. Agentforce kuralları ve modelin akıl yürütmesini birlikte tanımlamaya izin verir.', build: ['Konu haritası ve talimatlar', 'Kesin kurallar ve sınırlar', 'Örnek konuşmalarla doğrulama'], code: 'konu: fatura_degisikligi\n  izin: bilgi_ver, vaka_ac\n  yasak: kaydi_degistir\n  kural: her zaman insan_onayi' },
      { name: 'Eylemler', icon: '#i-bolt', text: 'Ajanın sistemde gerçekten iş yapmasını sağlayan kısım: kayıt oluşturmak, sipariş sorgulamak, randevu açmak.', build: ['Flow ve Apex eylemleri', 'Harici API ve MCP bağlantıları', 'Her eylem için yetki ve kayıt'] },
      { name: 'Veri', icon: '#i-data', text: 'Ajan, müşteriyi tanıdığı kadar iyi yanıt verir. CRM kayıtları, belgeler ve diğer sistemlerdeki veri tek bağlamda birleşir.', build: ['Data 360 veri akışları ve kimlik eşleştirme', 'Bilgi bankası ve belgeye dayalı yanıtlar', 'Veri kalitesi kuralları'] },
      { name: 'Güven ve devir', icon: '#i-shield', text: 'Kişisel veri maskelenir, hassas işler onaya düşer. Ajanın emin olmadığı yerde konuşma bir kişiye özetle devredilir.', build: ['Maskeleme ve erişim ayarları', 'Onay gerektiren eylemler', 'Özetli devir ve vaka açma'] },
      { name: 'Test ve gözlem', icon: '#i-check', text: 'Yayından önce gerçek örneklerle test, yayından sonra oturumların izlenmesi. Hata kalıplarını bulup ajanı düzenli iyileştiririz.', build: ['Test senaryoları ve kabul ölçütleri', 'Oturum izleme ve uyarılar', 'Düzenli iyileştirme döngüsü'] }
    ];
    const layer = s.layer === undefined ? 1 : s.layer;
    const C = [
      { t: 'Agentforce', tc: 't-agent', icon: '#i-agent', p: 'Servis, satış ve iç operasyon ajanları; kuraldan teste, yayından gözleme.', tags: ['Servis ajanı', 'Satış ajanı'] },
      { t: 'Flow, Apex ve LWC', tc: 't-act', icon: '#i-bolt', p: 'Otomasyon ve özel geliştirme; test edilmiş, belgelenmiş, devredilebilir.', tags: ['Flow', 'Apex', 'LWC'] },
      { t: 'Sales Cloud', tc: 't-act', icon: '#i-flag', p: 'Potansiyel müşteriden teklife satış süreci, ekibin kullandığı sade ekranlarla.', tags: ['Süreç', 'Raporlar'] },
      { t: 'Service Cloud', tc: 't-data', icon: '#i-chat', p: 'Çok kanallı destek, vaka yönetimi, hizmet seviyesi ve bilgi bankası.', tags: ['Çok kanal', 'SLA'] },
      { t: 'Data 360', tc: 't-data', icon: '#i-data', p: 'Dağınık veriyi tek müşteri görünümünde birleştirir, ajanlara bağlam verir.', tags: ['Kimlik eşleştirme', 'Segment'] },
      { t: 'Experience Cloud', tc: 't-start', icon: '#i-person', p: 'Müşteri, bayi ve iş ortağı portalları, Salesforce verisiyle canlı.', tags: ['Self servis', 'Bayi'] },
      { t: 'Entegrasyon', tc: 't-start', icon: '#i-link', p: 'ERP, muhasebe, e-ticaret ve mesajlaşmayla iki yönlü, kayıtlı veri akışı.', tags: ['MuleSoft', 'REST'] },
      { t: 'Org sağlık taraması', tc: 't-human', icon: '#i-shield', p: 'Devraldığımız kurulumları ölçer, güvenlik ve veri sorunlarını önceliklendiririz.', tags: ['Güvenlik', 'Teknik borç'] }
    ];
    const S = [
      { t: 'Keşif', tc: 't-data', icon: '#i-data', p: 'Süreçleri, verileri ve mevcut org’u inceleriz. Çıktı: öncelik listesi ve kapsam.' },
      { t: 'Mimari', tc: 't-start', icon: '#i-branch', p: 'Veri modeli, yetkiler ve entegrasyon planı. Çıktı: onaylı mimari.' },
      { t: 'İlk değer', tc: 't-agent', icon: '#i-bolt', p: 'En yüksek değerli tek süreç ya da tek ajan, gerçek kullanıcılarla çalışır hâlde.' },
      { t: 'Yaygınlaştırma', tc: 't-act', icon: '#i-person', p: 'Diğer ekipler, kanallar ve süreçler; eğitim ve belgelerle.' },
      { t: 'Gözlem', tc: 't-human', icon: '#i-check', p: 'Kullanımı ve ajan oturumlarını izler, düzenli iyileştiririz.' }
    ];
    const step = s.step === undefined ? 0 : s.step;
    const cur = L[layer];
    return {
      snap: t === 0 ? 'true' : 'false',
      paused: s.paused ? 'true' : 'false',
      pauseLabel: tr(s.paused ? 'Çalıştır' : 'Durdur'),
      toggle: () => set({ paused: !s.paused }),
      n0: on(0), n1: on(1), n2: on(2), n3: on(3), n4: on(4), n5: on(5), n6: on(6),
      w0: now(0), w1: now(1), w2: now(2), w3: now(3), w4: now(4), w5: now(5), w6: now(6),
      c1: cn(1), c2: cn(2), c3: cn(3), c4: cn(4), c5: cn(5), c6: cn(6),
      layers: L.map((x, k) => ({ n: '0' + (k + 1), name: tr(x.name), icon: x.icon, sel: k === layer ? 'true' : 'false', pick: () => set({ layer: k }) })),
      cur: { n: '0' + (layer + 1), name: tr(cur.name), text: tr(cur.text), build: cur.build.map((b) => ({ t: tr(b) })), code: tr(cur.code || '') },
      caps: C.map((c) => ({ t: tr(c.t), tc: c.tc, icon: c.icon, p: tr(c.p), tags: c.tags.map((g) => ({ t: tr(g) })) })),
      steps: S.map((x, k) => ({ n: '0' + (k + 1), t: tr(x.t), tc: x.tc, icon: x.icon, on: k === step ? 'true' : 'false', pick: () => set({ step: k }) })),
      sc: { n: '0' + (step + 1), t: tr(S[step].t), p: tr(S[step].p) }
    };
  }
  const v = values()

  return (
<div className="sf">
<svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
<symbol id="i-bolt" viewBox="0 0 24 24"><path d="M13 3 L5 14 H11 L10 21 L19 9 H13 Z"></path></symbol>
<symbol id="i-agent" viewBox="0 0 24 24"><circle cx="12" cy="9" r="4"></circle><path d="M5 20 C6 15.5 18 15.5 19 20"></path><path d="M12 2 V4"></path></symbol>
<symbol id="i-data" viewBox="0 0 24 24"><ellipse cx="12" cy="6" rx="7" ry="3"></ellipse><path d="M5 6 V18 C5 19.7 8 21 12 21 C16 21 19 19.7 19 18 V6"></path><path d="M5 12 C5 13.7 8 15 12 15 C16 15 19 13.7 19 12"></path></symbol>
<symbol id="i-branch" viewBox="0 0 24 24"><path d="M12 3 L21 12 L12 21 L3 12 Z"></path></symbol>
<symbol id="i-gear" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"></circle><path d="M12 2 V5 M12 19 V22 M2 12 H5 M19 12 H22 M4.9 4.9 L7 7 M17 17 L19.1 19.1 M4.9 19.1 L7 17 M17 7 L19.1 4.9"></path></symbol>
<symbol id="i-person" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"></circle><path d="M4 21 C5 16 19 16 20 21"></path></symbol>
<symbol id="i-chat" viewBox="0 0 24 24"><path d="M4 5 H20 V16 H9 L5 20 V16 H4 Z"></path></symbol>
<symbol id="i-shield" viewBox="0 0 24 24"><path d="M12 3 L20 6 V12 C20 16.5 16.5 20 12 21 C7.5 20 4 16.5 4 12 V6 Z"></path></symbol>
<symbol id="i-check" viewBox="0 0 24 24"><path d="M5 12 L10 17 L19 7"></path></symbol>
<symbol id="i-link" viewBox="0 0 24 24"><path d="M10 14 L14 10"></path><path d="M8 11 L5.5 13.5 A3.5 3.5 0 0 0 10.5 18.5 L13 16"></path><path d="M16 13 L18.5 10.5 A3.5 3.5 0 0 0 13.5 5.5 L11 8"></path></symbol>
<symbol id="i-flag" viewBox="0 0 24 24"><path d="M5 21 V4"></path><path d="M5 4 H17 L14.5 8 L17 12 H5"></path></symbol>
<symbol id="i-mail" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"></rect><path d="M3 7 L12 13 L21 7"></path></symbol>
<symbol id="i-doc" viewBox="0 0 24 24"><path d="M6 3 H14 L19 8 V21 H6 Z"></path><path d="M14 3 V8 H19"></path><path d="M9 13 H16 M9 17 H14"></path></symbol>
<symbol id="i-folder" viewBox="0 0 24 24"><path d="M3 6 H9 L11 8 H21 V19 H3 Z"></path></symbol>
<symbol id="i-users" viewBox="0 0 24 24"><circle cx="9" cy="9" r="3.5"></circle><path d="M2.5 20 C3.5 15.5 14.5 15.5 15.5 20"></path><circle cx="17" cy="8" r="2.5"></circle><path d="M17 13.5 C19.5 13.5 21.5 15.5 21.5 18"></path></symbol>
<symbol id="i-gauge" viewBox="0 0 24 24"><path d="M4 17 A8 8 0 1 1 20 17"></path><path d="M12 17 L16 10"></path></symbol>
<symbol id="i-form" viewBox="0 0 24 24"><rect x="4" y="3" width="16" height="18" rx="2"></rect><path d="M8 8 H16 M8 12 H16 M8 16 H12"></path></symbol>
<symbol id="i-cloud" viewBox="0 0 24 24"><path d="M7 18 H17.5 A3.5 3.5 0 0 0 17 11 A5 5 0 0 0 7.2 10.2 A4 4 0 0 0 7 18 Z"></path></symbol>
</svg>
<section className="hero grid-bg" aria-labelledby="sf-title">
<div className="sky" aria-hidden="true"></div>
<nav className="crumb" aria-label={tr("Konum")}><span>{tr("Çözümler")}</span><span aria-hidden="true">/</span><span>{tr("Salesforce ve CRM")}</span></nav>
<div className="hgrid">
<div className="hcopy">
<p className="kick"><b></b>{tr("Salesforce ve CRM · Agentforce")}</p>
<h1 id="sf-title">{tr("Salesforce'u")}{" "}<em>{tr("akışlarla")}</em>{" "}{tr("çalışan bir sisteme dönüştürüyoruz.")}</h1>
<p className="lead">{tr("Önce organizasyonunuzu anlıyoruz: süreçleri, farklı sistemlere dağılmış veriyi ve işin tıkandığı yerleri. Sonra Data 360, Flow, Agentforce ve entegrasyonla çözümü kuruyor, sonucunu ölçüyoruz.")}</p>
<div className="acts">
<a className="btn" href={`/${locale}/contact`}>{tr("Görüşme planlayın")}</a>
<a className="btn ghost" href={`/${locale}/projects#b-salesforce`}>{tr("Salesforce çalışmaları")}</a>
</div>
</div>
<div className="bld" aria-label={tr("Örnek akış: teklif sürecinde darboğaz teşhisi")}>
<div className="bld-bar">
<div><strong>{tr("Akış: Teklif süreci teşhisi")}</strong><span>{tr("Data 360 + Flow")}</span></div>
<div><span className="stag">{tr("Örnek senaryo")}</span><button type="button" className="pause" onClick={v.toggle} aria-pressed={v.paused}>{v.pauseLabel}</button></div>
</div>
<div className="bld-cv grid-bg">
<div className="nv hnv" data-snap={v.snap}><svg viewBox="0 0 150 150" aria-hidden="true"><ellipse cx="62" cy="143" rx="34" ry="5" fill="rgba(11,35,71,0.14)"></ellipse><g className="nv-b"><path className="nv-star" d="M62 2 L65.5 12.5 L76 16 L65.5 19.5 L62 30 L58.5 19.5 L48 16 L58.5 12.5 Z" fill="#BBA43F"></path><path d="M62 34 C92 34 104 56 104 84 C104 116 86 134 62 134 C38 134 20 116 20 84 C20 56 32 34 62 34 Z" fill="#0B2347"></path><path d="M38 50 C46 43 56 40 66 41" stroke="rgba(255,255,255,0.22)" strokeWidth="4" fill="none" strokeLinecap="round"></path><rect x="34" y="58" width="56" height="32" rx="16" fill="#FFFFFF"></rect><g className="nv-eyes"><ellipse cx="52" cy="72" rx="4" ry="5" fill="#1558A5"></ellipse><ellipse cx="72" cy="72" rx="4" ry="5" fill="#1558A5"></ellipse></g><path d="M56 81 Q62 85 68 81" stroke="#1558A5" strokeWidth="2" fill="none" strokeLinecap="round"></path><circle cx="62" cy="110" r="3.5" fill="#BBA43F"></circle><path d="M24 96 C14 104 12 114 16 122" stroke="#0B2347" strokeWidth="9" fill="none" strokeLinecap="round"></path><g className="nv-arm"><path d="M100 94 C112 88 118 76 118 64" stroke="#0B2347" strokeWidth="9" fill="none" strokeLinecap="round"></path><circle cx="118" cy="58" r="9" fill="#0B2347"></circle><rect x="106" y="46" width="6" height="13" rx="3" fill="#0B2347" transform="rotate(-30 109 52)"></rect><rect className="nv-fi" x="115.5" y="38" width="6" height="17" rx="3" fill="#0B2347"></rect></g><g className="nv-burst" stroke="#BBA43F" strokeWidth="2.6" strokeLinecap="round"><path d="M128 28 L130 21"></path><path d="M137 34 L143 30"></path><path d="M140 44 L147 45"></path><path d="M119 27 L116 21"></path></g><circle className="nv-ring" cx="124" cy="42" r="6" fill="none" stroke="#BBA43F" strokeWidth="2"></circle></g></svg></div>
<svg viewBox="0 0 600 640" preserveAspectRatio="none" aria-hidden="true">
<path className="cn" data-on={v.c1} d="M300 66 L300 106"></path>
<path className="cn" data-on={v.c2} d="M300 166 L300 196"></path>
<path className="cn" data-on={v.c3} d="M300 256 L300 290"></path>
<path className="cn" data-on={v.c4} d="M300 386 L300 404 L150 404 L150 432"></path>
<path className="cn" data-on={v.c5} d="M300 386 L300 404 L450 404 L450 432"></path>
<path className="cn" data-on={v.c6} d="M150 492 L150 540 L300 540 L300 566"></path>
<path className="cn" data-on={v.c6} d="M450 492 L450 540 L300 540"></path>
<text className="lbl" x="178" y="398">{tr("Hayır")}</text>
<text className="lbl" x="396" y="398">{tr("Evet")}</text>
</svg>
<div className="node" style={{ left: "50%", top: "30px" }} data-on={v.n0} data-now={v.w0}><div className="pill"><span className="ti"><svg><use href="#i-link"></use></svg></span><span>{tr("Başlangıç: ERP, CRM, Exceller, e-posta kayıtları")}</span></div></div>
<div className="node" style={{ left: "50%", top: "106px" }} data-on={v.n1} data-now={v.w1}><div className="el"><span className="ti t-data"><svg><use href="#i-data"></use></svg></span><span><small>{tr("Data 360")}</small><b>{tr("Dağınık kayıtları tek süreçte birleştirir")}</b></span></div></div>
<div className="node" style={{ left: "50%", top: "196px" }} data-on={v.n2} data-now={v.w2}><div className="el"><span className="ti t-agent"><svg><use href="#i-agent"></use></svg></span><span><small>{tr("Agentforce analizi")}</small><b>{tr("İşin biriktiği adımı bulur: teklif onayı")}</b></span></div></div>
<div className="node" style={{ left: "50%", top: "290px" }} data-on={v.n3} data-now={v.w3}><div className="dia"><span>{tr("Kuralla")}<br />{tr("çözülür mü?")}</span></div></div>
<div className="node sm" style={{ left: "25%", top: "432px" }} data-on={v.n4} data-now={v.w4}><div className="el"><span className="ti t-human"><svg><use href="#i-person"></use></svg></span><span><small>{tr("Süreç sahibi")}</small><b>{tr("Kök neden ve çözüm önerisi sunulur")}</b></span></div></div>
<div className="node sm" style={{ left: "75%", top: "432px" }} data-on={v.n5} data-now={v.w5}><div className="el"><span className="ti t-act"><svg><use href="#i-bolt"></use></svg></span><span><small>{tr("Flow eylemi")}</small><b>{tr("Onayı yönlendirir, eşik ve hatırlatma koyar")}</b></span></div></div>
<div className="node" style={{ left: "50%", top: "566px" }} data-on={v.n6} data-now={v.w6}><div className="pill"><span className="ti"><svg><use href="#i-flag"></use></svg></span>{tr("Bitiş: önce ve sonra ölçümü")}</div></div>
</div>
<div className="bld-ft"><span><b>{tr("Kural:")}</b>{" "}{tr("süreçteki değişikliği ekip onaylar.")}</span><span><b>{tr("Veri:")}</b>{" "}{tr("kaynak sistemler yerinde kalır.")}</span></div>
</div>
</div>
</section>
<section className="probs" aria-labelledby="sf-probs">
<div className="wrap">
<p className="kick"><b></b>{tr("Neden takılıyor")}</p>
<h2 className="h2" id="sf-probs">{tr("Çoğu Salesforce kurulumunda akış")}{" "}<em>{tr("bir yerde")}</em>{" "}{tr("kopuyor.")}</h2>
<div className="pgrid">
<div className="pcard">
<svg className="mini" viewBox="0 0 320 90" aria-hidden="true"><g fill="#FFFFFF" stroke="#CCDCEF"><rect x="16" y="28" width="70" height="34" rx="10"></rect><rect x="234" y="28" width="70" height="34" rx="10"></rect></g><path d="M86 45 L132 45 M188 45 L234 45" stroke="#B9CDE6" strokeWidth="1.6"></path><path d="M144 34 L176 56 M176 34 L144 56" stroke="#BBA43F" strokeWidth="2"></path><text x="51" y="50" fontSize="11" fontFamily="Instrument Sans, sans-serif" textAnchor="middle" fill="#43536B">{tr("CRM")}</text><text x="269" y="50" fontSize="11" fontFamily="Instrument Sans, sans-serif" textAnchor="middle" fill="#43536B">{tr("Ekip")}</text></svg>
<b>{tr("CRM kuruldu, ekip kullanmıyor.")}</b><p>{tr("Ekranlar kalabalık, süreç gerçek işe uymuyor. Kayıtlar yine tablolarda tutuluyor.")}</p>
<div className="fix"><span className="ti"><svg><use href="#i-check"></use></svg></span><span>{tr("Süreci ekiple birlikte yeniden çizer, ekranları sadeleştiririz.")}</span></div>
</div>
<div className="pcard">
<svg className="mini" viewBox="0 0 320 90" aria-hidden="true"><g fill="#FFFFFF" stroke="#CCDCEF"><rect x="16" y="10" width="70" height="28" rx="9"></rect><rect x="16" y="52" width="70" height="28" rx="9"></rect><rect x="234" y="30" width="70" height="30" rx="10"></rect></g><path d="M86 24 L150 24 M86 66 L150 66" stroke="#B9CDE6" strokeWidth="1.6" strokeDasharray="4 5"></path><circle cx="160" cy="24" r="4" fill="#BBA43F"></circle><circle cx="160" cy="66" r="4" fill="#BBA43F"></circle><text x="51" y="28" fontSize="11" fontFamily="Instrument Sans, sans-serif" textAnchor="middle" fill="#43536B">{tr("ERP")}</text><text x="51" y="70" fontSize="11" fontFamily="Instrument Sans, sans-serif" textAnchor="middle" fill="#43536B">{tr("E-ticaret")}</text><text x="269" y="49" fontSize="11" fontFamily="Instrument Sans, sans-serif" textAnchor="middle" fill="#43536B">{tr("Rapor")}</text></svg>
<b>{tr("Veri dağınık, rapora güven yok.")}</b><p>{tr("Aynı müşteri üç kez kayıtlı, ERP ve e-ticaret verisi CRM'i görmüyor.")}</p>
<div className="fix"><span className="ti"><svg><use href="#i-check"></use></svg></span><span>{tr("Veriyi temizler, sistemleri bağlar, tek doğruluk kaynağı kurarız.")}</span></div>
</div>
<div className="pcard">
<svg className="mini" viewBox="0 0 320 90" aria-hidden="true"><g fill="#FFFFFF" stroke="#CCDCEF"><rect x="16" y="28" width="80" height="34" rx="10"></rect></g><path d="M96 45 L150 45" stroke="#B9CDE6" strokeWidth="1.6"></path><g transform="translate(176 45)"><rect x="-17" y="-17" width="34" height="34" rx="6" transform="rotate(45)" fill="#FFFFFF" stroke="#BBA43F" strokeWidth="1.5"></rect></g><path d="M202 45 L234 45" stroke="#B9CDE6" strokeWidth="1.6" strokeDasharray="3 6"></path><text x="56" y="50" fontSize="11" fontFamily="Instrument Sans, sans-serif" textAnchor="middle" fill="#43536B">{tr("Pilot ajan")}</text><text x="176" y="49" fontSize="13" fontFamily="Instrument Sans, sans-serif" textAnchor="middle" fill="#43536B">{tr("?")}</text><text x="276" y="50" fontSize="11" fontFamily="Instrument Sans, sans-serif" textAnchor="middle" fill="#7391B6">{tr("Üretim")}</text></svg>
<b>{tr("AI denemesi pilotta kaldı.")}</b><p>{tr("Ajan demoda iyi görünüyor ama kurallar, yetkiler ve ölçüm olmadan üretime çıkmıyor.")}</p>
<div className="fix"><span className="ti"><svg><use href="#i-check"></use></svg></span><span>{tr("Ajanı kural, eylem ve testleriyle birlikte üretime taşırız.")}</span></div>
</div>
</div>
</div>
</section>
<section className="anat" aria-labelledby="sf-anat">
<div className="wrap">
<p className="kick"><b></b>{tr("Agentforce")}</p>
<h2 className="h2" id="sf-anat">{tr("Bir ajanın")}{" "}<em>{tr("anatomisi")}</em>{tr(", altı adımlık bir akış.")}</h2>
<p className="lead">{tr("İyi bir Agentforce ajanı, iyi bir modelden çok iyi tasarlanmış kurallar, eylemler ve veridir. Her adımı seçin; o adımda neyi kurduğumuzu sağdaki panelde görün.")}</p>
<div className="agrid">
<ol className="aflow" role="tablist" aria-label={tr("Ajan katmanları")}>
{v.layers.map((l, i) => (<Fragment key={i}>
<li><button type="button" className="anode" role="tab" aria-selected={l.sel} onClick={l.pick}><span className="ti"><svg><use href={l.icon}></use></svg></span><b>{l.name}</b><i>{l.n}</i></button></li>
</Fragment>))}
</ol>
<div className="props" role="tabpanel">
<div className="props-h"><span>{tr("Öğe özellikleri")}</span><span>{v.cur.n}{" "}/ 06</span></div>
<div className="props-b">
<h3>{v.cur.name}</h3>
<div className="fld"><label>{tr("Ne işe yarar")}</label><p>{v.cur.text}</p></div>
<div className="fld"><label>{tr("Bizim kurduklarımız")}</label><ul>{v.cur.build.map((b, i) => (<Fragment key={i}><li>{b.t}</li></Fragment>))}</ul></div>
{v.cur.code ? (<><div className="fld"><label>{tr("Örnek kural (sözde kod)")}</label><pre className="code">{v.cur.code}</pre></div></>) : null}
</div>
</div>
</div>
</div>
</section>
<section className="caps" aria-labelledby="sf-caps">
<div className="wrap">
<p className="kick"><b></b>{tr("Yetkinlikler")}</p>
<h2 className="h2" id="sf-caps">{tr("Salesforce'ta")}{" "}<em>{tr("neler")}</em>{" "}{tr("yapıyoruz?")}</h2>
<p className="lead">{tr("Mimari kuruyor, geliştiriyor ve devreye alıyoruz. Kurduğumuz her şey sizin org'unuzda yaşar ve belgeleriyle size devredilir.")}</p>
<div className="pal">
{v.caps.map((c, i) => (<Fragment key={i}><div className="tile"><span className="ti" data-t={c.tc}><svg><use href={c.icon}></use></svg></span><b>{c.t}</b><p>{c.p}</p><div>{c.tags.map((g, i) => (<Fragment key={i}><span>{g.t}</span></Fragment>))}</div></div></Fragment>))}
</div>
</div>
</section>
<section className="flow" aria-labelledby="sf-flow">
<div className="wrap">
<p className="kick"><b></b>{tr("Nasıl ilerliyoruz")}</p>
<h2 className="h2" id="sf-flow">{tr("Önce")}{" "}<em>{tr("tek")}</em>{" "}{tr("bir süreç. Sonra bütün ekip.")}</h2>
<div className="hflow">
<div className="hrow">
<div className="pill"><span className="ti"><svg><use href="#i-chat"></use></svg></span>{tr("Talep")}</div>
{v.steps.map((s, i) => (<Fragment key={i}><div className="hst"><button type="button" className="el" aria-pressed={s.on} onClick={s.pick}><span className="ti" data-t={s.tc}><svg><use href={s.icon}></use></svg></span><span><small>{s.n}</small><b>{s.t}</b></span></button></div></Fragment>))}
<div className="hend"><div className="pill"><span className="ti"><svg><use href="#i-flag"></use></svg></span>{tr("Ölçüm")}</div></div>
</div>
</div>
<div className="hdesc"><div><span>{v.sc.n}{" "}/ 05</span><b>{v.sc.t}</b><p>{v.sc.p}</p></div></div>
</div>
</section>
<section className="part" aria-labelledby="sf-part">
<div className="wrap pt">
<div className="pt-h">
<p className="kick"><b></b>{tr("İş ortaklığı")}</p>
<h2 className="h2" id="sf-part">{tr("Salesforce iş ortağıyız.")}{" "}<em>{tr("Ama")}</em>{" "}{tr("yalnızca Salesforce yapmıyoruz.")}</h2>
<p className="lead">{tr("Salesforce'u en iyi kuranlar, onun dışında kalan sistemleri de anlayanlardır. AI, özel yazılım ve entegrasyon tarafını aynı ekipten alırsınız.")}</p>
</div>
<div className="pt-cols">
<div><span className="ti t-data"><svg><use href="#i-cloud"></use></svg></span><div><b>{tr("Güncel platform bilgisi")}</b><p>{tr("İş ortağı olarak ürün yol haritasına, eğitimlere ve geliştirme ortamlarına erişiyoruz. Önerilerimiz bugünkü Salesforce'a dayanır.")}</p></div></div>
<div><span className="ti t-agent"><svg><use href="#i-flag"></use></svg></span><div><b>{tr("Sonuçla ölçülen teslim")}</b><p>{tr("Salesforce iş ortaklarını müşteri sonuçlarıyla değerlendiriyor. Biz de her projeyi başta belirlediğimiz ölçütlerle kapatıyoruz.")}</p></div></div>
<div><span className="ti t-act"><svg><use href="#i-link"></use></svg></span><div><b>{tr("Salesforce'un ötesi")}</b><p>{tr("ERP, e-ticaret, mesajlaşma ve kendi yazılımınız. Salesforce'u bunlarla konuşturan katmanı da biz kuruyoruz.")}</p></div></div>
</div>
</div>
</section>
<section className="work grid-bg" aria-labelledby="sf-work">
<div className="wrap">
<div className="wtop"><div style={{ display: "flex", flexDirection: "column", gap: "18px" }}><p className="kick"><b></b>{tr("Çalışmalar")}</p><h2 className="h2" id="sf-work">{tr("Salesforce'ta")}{" "}<em>{tr("kurduklarımız.")}</em></h2></div><a className="tlink" href={`/${locale}/projects#b-salesforce`}>{tr("Tüm Salesforce çalışmaları  →")}</a></div>
<div className="wcards">
<a className="wc" href={`/${locale}/projects/danisan-yolculugu`}><div aria-hidden="true"><span className="st"><span className="dot" style={{ background: "#0B2347" }}><svg><use href="#i-form"></use></svg></span><em>{tr("Web formu")}</em></span><span className="ln"></span><span className="st"><span className="dot" style={{ background: "#1558A5" }}><svg><use href="#i-flag"></use></svg></span><em>{tr("Lead")}</em></span><span className="ln"></span><span className="st"><span className="dot" style={{ background: "#0B2347" }}><svg><use href="#i-mail"></use></svg></span><em>{tr("Outlook belgesi")}</em></span><span className="ln"></span><span className="st"><span className="dot" style={{ background: "#BBA43F" }}><svg><use href="#i-agent"></use></svg></span><em>{tr("Belge tanıma")}</em></span><span className="ln"></span><span className="st"><span className="dot" style={{ background: "#1558A5" }}><svg><use href="#i-bolt"></use></svg></span><em>{tr("Adım ilerler")}</em></span><span className="ln"></span><span className="st"><span className="dot" style={{ background: "#7A5C1E" }}><svg><use href="#i-person"></use></svg></span><em>{tr("Danışman")}</em></span></div><div><div className="wmeta"><span className="ktag">{tr("Müşteri işi")}</span><span>{tr("Danışmanlık hizmetleri")}</span></div><b>{tr("Danışan yolculuğunu yönetilebilir süreçlere böldük")}</b><p>{tr("Web formundan lead, Outlook’tan belge. Agentforce belgeyi tanıyor, Flow süreci ilerletiyor, danışman doğru anda haberdar oluyor.")}</p></div></a>
<a className="wc" href={`/${locale}/projects/sikayet-yonetimi`}><div aria-hidden="true"><span className="st"><span className="dot" style={{ background: "#0B2347" }}><svg><use href="#i-chat"></use></svg></span><em>{tr("Şikâyet")}</em></span><span className="ln"></span><span className="st"><span className="dot" style={{ background: "#2A6FC2" }}><svg><use href="#i-doc"></use></svg></span><em>{tr("Vaka")}</em></span><span className="ln"></span><span className="st"><span className="dot" style={{ background: "#BBA43F" }}><svg><use href="#i-agent"></use></svg></span><em>{tr("Agentforce")}</em></span><span className="ln"></span><span className="st"><span className="dot" style={{ background: "#1558A5" }}><svg><use href="#i-check"></use></svg></span><em>{tr("Çözüm")}</em></span></div><div><div className="wmeta"><span className="ktag">{tr("Müşteri işi")}</span><span>{tr("Emlak · günlük kiralama")}</span></div><b>{tr("Şikâyetleri Agentforce ile çözen vaka yönetimi")}</b><p>{tr("Müşteri şikâyetleri Service Cloud’da vakaya dönüşüyor, Agentforce her vakayı anlayıp çözüme taşıyor.")}</p></div></a>
<a className="wc" href={`/${locale}/projects/tedarikci-performansi`}><div aria-hidden="true"><span className="st"><span className="dot" style={{ background: "#0B2347" }}><svg><use href="#i-users"></use></svg></span><em>{tr("Tedarikçi")}</em></span><span className="ln"></span><span className="st"><span className="dot" style={{ background: "#2A6FC2" }}><svg><use href="#i-cloud"></use></svg></span><em>{tr("Site")}</em></span><span className="ln"></span><span className="st"><span className="dot" style={{ background: "#1558A5" }}><svg><use href="#i-gear"></use></svg></span><em>{tr("LWC")}</em></span><span className="ln"></span><span className="st"><span className="dot" style={{ background: "#7A5C1E" }}><svg><use href="#i-folder"></use></svg></span><em>{tr("Box")}</em></span><span className="ln"></span><span className="st"><span className="dot" style={{ background: "#BBA43F" }}><svg><use href="#i-shield"></use></svg></span><em>{tr("Erişim")}</em></span></div><div><div className="wmeta"><span className="ktag">{tr("Müşteri işi")}</span><span>{tr("Depo danışmanlığı ve otomasyon")}</span></div><b>{tr("Tedarikçilerle büyük dosya paylaşımı")}</b><p>{tr("Box entegrasyonlu LWC bileşeni Experience Cloud sitesinde; dosyalar kayda ve erişim yetkisine göre paylaşılıyor.")}</p></div></a>
</div>
</div></section>
<section className="faq grid-bg" aria-labelledby="sf-faq">
<div className="wrap fgrid">
<div><p className="kick"><b></b>{tr("Sık sorulanlar")}</p><h2 className="h2" id="sf-faq">{tr("Başlamadan")}{" "}<em>{tr("önce.")}</em></h2></div>
<div className="fq">
<details open><summary>{tr("Agentforce için hangi lisanslar gerekiyor?")}</summary><p>{tr("Kullanım senaryosuna ve mevcut sürümünüze bağlı. Keşif aşamasında mevcut lisanslarınızı inceleyip neye ihtiyaç olduğunu, neye olmadığını açıkça yazıyoruz. Lisans kararı sizindir.")}</p></details>
<details><summary>{tr("Mevcut Salesforce kurulumumuzu devralabilir misiniz?")}</summary><p>{tr("Evet. Org sağlık taramasıyla başlarız: veri kalitesi, otomasyonlar, kod, yetkiler ve güvenlik ayarları. Bulguları önceliklendirilmiş bir planla sunarız.")}</p></details>
<details><summary>{tr("Müşteri verileri nerede kalıyor?")}</summary><p>{tr("Veriler Salesforce org'unuzda kalır. Erişim, maskeleme ve kayıt ayarlarını sizin politikanıza göre yapılandırırız. KVKK değerlendirmesini uyum ekibinizle birlikte yaparız.")}</p></details>
<details><summary>{tr("Salesforce dışındaki sistemlerle bağlanabilir mi?")}</summary><p>{tr("ERP, muhasebe, e-ticaret ve mesajlaşma kanallarını API, MuleSoft ya da kendi entegrasyon katmanımızla bağlarız. Her akış kayıtlı ve yeniden denemelidir.")}</p></details>
</div>
</div>
</section>
<section className="cta" aria-labelledby="sf-cta">
<svg viewBox="0 0 1440 520" preserveAspectRatio="none" aria-hidden="true"><path className="cn on" d="M0 110 L130 110 L130 300 L210 300" style={{ stroke: "rgba(201,217,238,0.35)" }}></path><path className="cn on" d="M1440 410 L1310 410 L1310 220 L1230 220" style={{ stroke: "rgba(201,217,238,0.35)" }}></path></svg>
<div className="nv loop cnv"><svg viewBox="0 0 150 150" aria-hidden="true"><ellipse cx="62" cy="143" rx="34" ry="5" fill="rgba(11,35,71,0.14)"></ellipse><g className="nv-b"><path className="nv-star" d="M62 2 L65.5 12.5 L76 16 L65.5 19.5 L62 30 L58.5 19.5 L48 16 L58.5 12.5 Z" fill="#BBA43F"></path><path d="M62 34 C92 34 104 56 104 84 C104 116 86 134 62 134 C38 134 20 116 20 84 C20 56 32 34 62 34 Z" fill="#0B2347"></path><path d="M38 50 C46 43 56 40 66 41" stroke="rgba(255,255,255,0.22)" strokeWidth="4" fill="none" strokeLinecap="round"></path><rect x="34" y="58" width="56" height="32" rx="16" fill="#FFFFFF"></rect><g className="nv-eyes"><ellipse cx="52" cy="72" rx="4" ry="5" fill="#1558A5"></ellipse><ellipse cx="72" cy="72" rx="4" ry="5" fill="#1558A5"></ellipse></g><path d="M56 81 Q62 85 68 81" stroke="#1558A5" strokeWidth="2" fill="none" strokeLinecap="round"></path><circle cx="62" cy="110" r="3.5" fill="#BBA43F"></circle><path d="M24 96 C14 104 12 114 16 122" stroke="#0B2347" strokeWidth="9" fill="none" strokeLinecap="round"></path><g className="nv-arm"><path d="M100 94 C112 88 118 76 118 64" stroke="#0B2347" strokeWidth="9" fill="none" strokeLinecap="round"></path><circle cx="118" cy="58" r="9" fill="#0B2347"></circle><rect x="106" y="46" width="6" height="13" rx="3" fill="#0B2347" transform="rotate(-30 109 52)"></rect><rect className="nv-fi" x="115.5" y="38" width="6" height="17" rx="3" fill="#0B2347"></rect></g><g className="nv-burst" stroke="#BBA43F" strokeWidth="2.6" strokeLinecap="round"><path d="M128 28 L130 21"></path><path d="M137 34 L143 30"></path><path d="M140 44 L147 45"></path><path d="M119 27 L116 21"></path></g><circle className="nv-ring" cx="124" cy="42" r="6" fill="none" stroke="#BBA43F" strokeWidth="2"></circle></g></svg></div>
<h2 className="h2" id="sf-cta" style={{ position: "relative" }}>{tr("Salesforce'unuz")}{" "}<em>{tr("gerçekten")}</em>{" "}{tr("çalışıyor mu?")}</h2>
<p className="lead" style={{ position: "relative" }}>{tr("Org'unuzu birlikte inceleyelim. Nereden başlanacağını net bir planla söyleyelim.")}</p>
<a className="btn" href={`/${locale}/contact`} style={{ marginTop: "8px", position: "relative" }}>{tr("Görüşme planlayın")}</a>
<p className="tm">{tr("Salesforce, Agentforce, Sales Cloud, Service Cloud, Experience Cloud, Data 360, Slack ve MuleSoft, Salesforce, Inc.'in ticari markalarıdır.")}</p>
</section>
</div>
  )
}
