import React, { useMemo, useState } from 'react';
import { ArrowRight, BadgeCheck, Building2, Calculator, Check, ChevronDown, Clock, FileText, Heart, Landmark, Mail, MapPin, Menu, Phone, Scale, ShieldCheck, Star, Users, X } from 'lucide-react';
import logoUrl from './assets/8fc37f755ea528d1-taxverve_logo_transparent.png';
import logoWhiteBgUrl from './assets/4a4dab223332277f-img-u7536925360730799036-1.jpg';

const WA = 'https://wa.me/919911957368';
const waMsg = (text: string) => `${WA}?text=${encodeURIComponent(text)}`;
const phoneDisplay = '+91 99119 57368';

type Service = { name: string; price: string; cat: 'Startup' | 'Tax' | 'Legal'; tag: string; bullets: string[]; timeline: string; icon: React.ReactNode };

const services: Service[] = [
  { name: 'Private Limited Company', price: '₹4,999+', cat: 'Startup', tag: 'Most chosen', bullets: ['Name approval, DIN & incorporation', 'MOA, AOA, PAN & TAN included', 'Company kit & post-registration guide'], timeline: '7–10 working days', icon: <Building2 size={22} /> },
  { name: 'LLP Registration', price: '₹3,999+', cat: 'Startup', tag: 'Low compliance', bullets: ['LLPIN, partners & agreement drafting', 'PAN, TAN & incorporation filing', 'Flexible structure for professionals'], timeline: '8–12 working days', icon: <Users size={22} /> },
  { name: 'OPC Registration', price: '₹3,999+', cat: 'Startup', tag: 'Solo founder', bullets: ['One director, limited liability', 'Nominee & incorporation documents', 'PAN, TAN & company kit'], timeline: '7–10 working days', icon: <BadgeCheck size={22} /> },
  { name: 'GST Registration', price: '₹999+', cat: 'Tax', tag: 'Fast filing', bullets: ['GSTIN application & verification', 'Document review before filing', 'Return & compliance guidance'], timeline: '3–7 working days', icon: <Landmark size={22} /> },
  { name: 'Trademark Registration', price: '₹4,999+', cat: 'Legal', tag: 'Protect your name', bullets: ['Trademark search & class advice', 'Application & reply to objections', 'Usage & renewal guidance'], timeline: 'Application in 2–4 days', icon: <ShieldCheck size={22} /> },
  { name: 'Income Tax Return (ITR)', price: '₹999+', cat: 'Tax', tag: 'Season-ready', bullets: ['Salary, business & capital gains', 'Deduction & refund check', 'Notice support guidance'], timeline: '24–48 hours', icon: <Calculator size={22} /> },
  { name: 'FSSAI License', price: '₹1,499+', cat: 'Startup', tag: 'Food business', bullets: ['Basic / State licence assessment', 'Application & document support', 'Renewal reminders'], timeline: '5–10 working days', icon: <FileText size={22} /> },
  { name: 'MSME / Udyam', price: '₹499+', cat: 'Startup', tag: 'Quick start', bullets: ['Udyam registration & certificate', 'Benefits & scheme guidance', 'PAN, Aadhaar & business details check'], timeline: 'Same / next working day', icon: <Star size={22} /> },
  { name: 'NGO Registration', price: '₹4,999+', cat: 'Startup', tag: 'Trust / Society / Section 8', bullets: ['Trust / Society / Section 8 — jo aapke mission ke liye best ho', '12A & 80G Registration support', 'Darpan / CSR-1 guidance'], timeline: '7–15 Working Days', icon: <Heart size={22} /> },
];

const legal = [
  { name: 'Legal Notice', price: '₹1,499+', desc: 'A clear, legally sound notice drafted by an advocate — for recovery, disputes, tenancy or consumer matters.', time: 'Draft in 24–48 hours' },
  { name: 'Agreement Drafting', price: 'On quote', desc: 'Founder, vendor, employment, NDA, service and rent agreements written in plain, enforceable language.', time: 'Draft in 2–4 days' },
  { name: 'Partnership Deed', price: 'On quote', desc: 'Roles, profit sharing, capital, exit and dispute terms — so partners agree before money gets complicated.', time: 'Draft in 2–3 days' },
];

const faqs = [
  { q: 'What documents do I need to register a company?', a: 'For most founders: PAN and Aadhaar of directors, a passport-size photo, address proof, and proof for the registered office (rent agreement or NOC plus a utility bill). We share a short, personalised checklist after your first call, so you do not send anything twice.' },
  { q: 'How long does registration take?', a: 'GST usually takes 3–7 working days, a Private Limited Company 7–10 working days, and a trademark application 2–4 days. Timelines depend on name approval and government processing. Your manager keeps you updated at every step.' },
  { q: 'Can everything be done online?', a: 'Yes. Most registrations, GST, ITR, trademark and legal drafting can be completed online from anywhere in India. Documents are collected digitally and filings are tracked by your dedicated manager.' },
  { q: 'Are government fees included in the price?', a: 'The prices shown are our professional fees for the listed work. Government fees, stamp duty and trademark registry fees are extra as applicable, and we confirm the exact amount before you pay — no hidden charges.' },
  { q: 'What is your refund policy?', a: 'If government work has not yet been filed, we offer a refund of the professional fee minus the work already completed. Once a filing is submitted, government fees are non-refundable. We explain this clearly before starting.' },
  { q: 'Do you serve clients outside Noida?', a: 'Yes. We are based in Noida, Sector 62, and serve founders and businesses across India for registrations, tax, trademark and legal drafting. In-person meetings are available in Sector 62 by appointment.' },
];

const testimonials = [
  { name: 'Rohit Sharma', role: 'Founder, logistics startup · Noida', text: 'TaxVerve registered my Pvt Ltd company and GST without a single wasted trip. The checklist was clear, and I always knew what was happening next.', stars: 5 },
  { name: 'Ananya Gupta', role: 'Owner, boutique & online store · Delhi', text: 'Trademark filing felt simple for the first time. They explained the class, checked conflicts, and filed quickly. My brand finally feels protected.', stars: 5 },
  { name: 'Vikram Mehta', role: 'Partner, consulting LLP · Gurugram', text: 'They handle our LLP compliance and ITR every year. One manager, one WhatsApp thread, and everything is on time. That is worth paying for.', stars: 5 },
  { name: 'Priya Nair', role: 'Founder, food business · Noida', text: 'FSSAI and MSME were done in days. Their team was patient with my questions and never pushed a service I did not need.', stars: 5 },
];

function Stars({ n }: { n: number }) {
  return <div className="flex gap-0.5 text-[#E4A93F]" aria-label={`${n} out of 5 stars`}>{Array.from({ length: n }).map((_, i) => <Star key={i} size={16} fill="currentColor" />)}</div>;
}

function LeadForm({ compact = false }: { compact?: boolean }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState('Private Limited Company');
  const [sent, setSent] = useState(false);
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Hello TaxVerve! I am ${name}. My phone is ${phone}. I need help with: ${service}. Please share the next steps.`;
    setSent(true);
    window.open(waMsg(msg), '_blank', 'noopener');
  };
  return (
    <form onSubmit={submit} className="space-y-3">
      <div className="grid sm:grid-cols-2 gap-3">
        <label className="block"><span className="text-xs font-bold text-[#344054]">Your name</span><input required value={name} onChange={e => setName(e.target.value)} className="input mt-1" placeholder="Full name" /></label>
        <label className="block"><span className="text-xs font-bold text-[#344054]">Phone number</span><input required type="tel" pattern="[0-9+ -]{10,15}" value={phone} onChange={e => setPhone(e.target.value)} className="input mt-1" placeholder="10-digit mobile" /></label>
      </div>
      <label className="block"><span className="text-xs font-bold text-[#344054]">What do you need?</span>
        <select value={service} onChange={e => setService(e.target.value)} className="input mt-1">{services.map(s => <option key={s.name}>{s.name}</option>)}<option>Legal Notice / Lawyer Consultation</option><option>Not sure yet — please guide me</option></select>
      </label>
      <button type="submit" className="w-full rounded-xl bg-[var(--green)] hover:bg-[var(--green-2)] text-white font-extrabold py-3.5 px-4 flex items-center justify-center gap-2">Check My Requirement <ArrowRight size={18} /></button>
      {sent && <p className="text-sm font-semibold text-[var(--green)]">WhatsApp opened with your details. Just press send there.</p>}
      {!compact && <p className="text-xs text-[#667085] text-center">No spam. An expert replies within 24 hours, Mon–Sat.</p>}
    </form>
  );
}

function ContactForm() {
  const [name, setName] = useState(''); const [phone, setPhone] = useState(''); const [service, setService] = useState('Private Limited Company'); const [msg, setMsg] = useState(''); const [sent, setSent] = useState(false);
  const submit = (e: React.FormEvent) => { e.preventDefault(); setSent(true); window.open(waMsg(`Hello TaxVerve! I am ${name} (${phone}). Service: ${service}. Message: ${msg || 'Please call me back.'}`), '_blank', 'noopener'); };
  return <form onSubmit={submit} className="space-y-4">
    <div className="grid sm:grid-cols-2 gap-4"><label className="block"><span className="text-sm font-bold">Name</span><input required value={name} onChange={e => setName(e.target.value)} className="input mt-1" placeholder="Full name" /></label><label className="block"><span className="text-sm font-bold">Phone</span><input required type="tel" pattern="[0-9+ -]{10,15}" value={phone} onChange={e => setPhone(e.target.value)} className="input mt-1" placeholder="10-digit mobile" /></label></div>
    <label className="block"><span className="text-sm font-bold">Service</span><select value={service} onChange={e => setService(e.target.value)} className="input mt-1">{services.map(s => <option key={s.name}>{s.name}</option>)}<option>Legal consultation</option></select></label>
    <label className="block"><span className="text-sm font-bold">Message</span><textarea value={msg} onChange={e => setMsg(e.target.value)} rows={4} className="input mt-1 resize-y" placeholder="Tell us about your business or legal matter…" /></label>
    <button className="w-full rounded-xl bg-[var(--green)] hover:bg-[var(--green-2)] text-white font-extrabold py-3.5">Send on WhatsApp <ArrowRight className="inline ml-1" size={18} /></button>
    {sent && <p className="text-sm font-semibold text-[var(--green)]">WhatsApp opened with your message. Press send to reach us.</p>}
  </form>;
}

export default function App() {
  const [filter, setFilter] = useState<'All' | 'Startup' | 'Tax' | 'Legal'>('All');
  const [openFaq, setOpenFaq] = useState(0);
  const [menu, setMenu] = useState(false);
  const filtered = useMemo(() => filter === 'All' ? services : services.filter(s => s.cat === filter), [filter]);

  return (
    <div data-safe-area-inset-root style={{ boxSizing: 'border-box', paddingTop: 'var(--safe-area-inset-top)', minHeight: '100vh', background: 'var(--paper)' }} className="overflow-x-clip text-[var(--ink)]">
      {/* Top bar */}
      <div style={{ background: '#0F2340', backgroundColor: '#0F2340', color: '#FFFFFF' }} className="topbar top-strip bg-[var(--navy)] text-white text-[12px] sm:text-[13px] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex flex-wrap items-center justify-center sm:justify-between gap-x-5 gap-y-1">
          <span className="flex items-center gap-1.5"><MapPin size={14} className="text-[var(--gold)]" /> Noida, Sector 62, Uttar Pradesh</span>
          <span className="hidden md:flex items-center gap-1.5"><Clock size={14} className="text-[var(--gold)]" /> Mon–Sat · 10 AM – 7 PM</span>
          <a href="tel:+919911957368" className="font-bold underline underline-offset-2">Call {phoneDisplay}</a>
        </div>
      </div>

      {/* Sticky nav */}
      <header data-safe-area-sticky-top style={{ top: 'var(--safe-area-inset-top)', background: '#FFFFFF', backgroundColor: '#FFFFFF', color: '#0F2340' }} className="main-header site-header sticky z-40 bg-white border-b border-[#E5E9E5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-[72px] flex items-center justify-between gap-3">
          <a href="#top" className="flex items-center gap-2 shrink-0" aria-label="TaxVerve home">
            <img src={logoUrl} alt="TaxVerve logo" className="h-[38px] sm:h-[44px] w-auto object-contain" />
          </a>
          <nav className="hidden lg:flex items-center" aria-label="Main navigation">
            {['Services', 'Pricing', 'Why Us', 'Process', 'Reviews', 'FAQ', 'Contact'].map(l => <a key={l} className="nav-link" href={`#${l.toLowerCase().replace(' ', '-')}`}>{l}</a>)}
          </nav>
          <div className="hidden md:flex items-center gap-2 shrink-0">
            <a href={waMsg('Hello TaxVerve! I need a free consultation.')} target="_blank" rel="noopener" className="header-cta bg-[var(--green)] text-white text-sm font-extrabold px-4 py-2.5 rounded-full">WhatsApp Now</a>
            <a href="tel:+919911957368" className="border-2 border-[var(--navy)] text-[var(--navy)] text-sm font-extrabold px-4 py-2 rounded-full flex items-center gap-1.5"><Phone size={15} /> Call</a>
          </div>
          <button style={{ background: '#FFFFFF', color: '#0F2340' }} className="lg:hidden p-2 rounded-lg border border-[#E5E9E5] bg-white text-[var(--navy)]" onClick={() => setMenu(!menu)} aria-label={menu ? 'Close menu' : 'Open menu'}>{menu ? <X /> : <Menu />}</button>
        </div>
        {menu && <nav style={{ background: '#FFFFFF', backgroundColor: '#FFFFFF', color: '#0F2340' }} className="mobile-menu lg:hidden border-t border-[#E5E9E5] bg-white text-[var(--navy)] px-4 py-3 flex flex-col gap-1" aria-label="Mobile navigation">
          {['Services', 'Pricing', 'Why Us', 'Process', 'Reviews', 'FAQ', 'Contact'].map(l => <a key={l} onClick={() => setMenu(false)} className="py-2.5 font-bold border-b border-gray-100" href={`#${l.toLowerCase().replace(' ', '-')}`}>{l}</a>)}
          <a href={waMsg('Hello TaxVerve! I need a free consultation.')} target="_blank" rel="noopener" className="header-cta mt-2 text-center bg-[var(--green)] text-white font-extrabold py-3 rounded-xl">WhatsApp Now</a>
          <a href="tel:+919911957368" className="text-center border-2 border-[var(--navy)] font-extrabold py-3 rounded-xl">Call {phoneDisplay}</a>
        </nav>}
      </header>

      <main id="top">
        {/* HERO */}
        <section className="bg-[var(--navy)] text-white hero-pattern overflow-x-clip">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-16 lg:py-20 grid lg:grid-cols-[1.05fr_.95fr] gap-10 lg:gap-14 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-3.5 py-1.5 text-[12px] sm:text-[13px] font-bold"><img src={logoWhiteBgUrl} alt="TaxVerve" className="h-5 w-auto rounded-[4px] bg-white object-contain px-1 py-0.5" /> Trusted Legal &amp; Tax Partner • Noida</div>
              <h1 className="mt-5 text-[clamp(2.15rem,6vw,4.15rem)] leading-[1.02]">Start, Protect &amp; Grow Your Business — <span className="text-[var(--gold)]">Legally Sorted.</span></h1>
              <p className="mt-5 text-[16px] sm:text-lg leading-relaxed text-[#D8E1EC] max-w-[60ch]">Company registration, GST, ITR, trademark and legal notices — handled by CA + Advocate-backed experts, without confusion, hidden charges or endless follow-ups.</p>
              <p className="mt-3 text-[#B9E3CB] font-semibold">Legal. Tax. Business. Sorted.</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href={waMsg('Hello TaxVerve! I want a free consultation for my business.')} target="_blank" rel="noopener" className="bg-[var(--green)] hover:bg-[var(--green-2)] text-white font-extrabold px-6 py-3.5 rounded-full">Get Free Consultation</a>
                <a href="#services" className="bg-white text-[var(--navy)] font-extrabold px-6 py-3.5 rounded-full">Explore Services</a>
              </div>
              <div className="mt-9 grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[['500+', 'Businesses Served'], ['4.9★', 'Google Rating'], ['24 Hrs', 'Response Time'], ['100%', 'Transparent Pricing']].map(([n, l]) => <div key={l} className="bg-white/[.07] border border-white/15 rounded-2xl p-3"><div className="text-xl sm:text-2xl font-extrabold">{n}</div><div className="text-[11px] sm:text-xs text-[#C6D2E0] leading-tight mt-1">{l}</div></div>)}
              </div>
            </div>
            <div className="bg-white text-[var(--ink)] rounded-[26px] p-5 sm:p-7 card-shadow relative">
              <div className="absolute -top-3 left-6 bg-[var(--gold)] text-[var(--navy)] text-xs font-extrabold px-3 py-1.5 rounded-full">FREE • NO OBLIGATION</div>
              <h2 className="text-[26px] sm:text-[30px] leading-tight">Check Your Requirement in 2 Mins</h2>
              <p className="text-sm text-[#667085] mt-2">Fill this in — we will reply on WhatsApp with the exact documents, timeline and cost.</p>
              <div className="mt-5"><LeadForm /></div>
              <div className="mt-5 flex items-center gap-3 border-t pt-4"><img src={logoUrl} alt="TaxVerve" className="h-9 w-auto object-contain" /><p className="text-xs leading-relaxed text-[#667085]">Your details stay private. We never share them with third parties.</p></div>
            </div>
          </div>
        </section>

        {/* Trust strip */}
        <section className="bg-white border-b border-[#E7EAE7]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap justify-center gap-x-5 gap-y-2 text-[13px] sm:text-sm font-extrabold text-[var(--navy)]">
            {['Pvt Ltd', 'LLP', 'OPC', 'GST', 'Trademark', 'ITR', 'FSSAI', 'MSME', 'NGO'].map((t, i) => <span key={t} className="flex items-center gap-5"><span>{t}</span>{i < 8 && <span className="text-[var(--gold)]">•</span>}</span>)}
          </div>
        </section>

        {/* Services */}
        <section id="services" className="max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div><div className="gold-rule mb-3" /><h2 className="text-[clamp(1.9rem,4vw,3rem)] leading-none">Services that get you registered, compliant &amp; protected</h2><p className="text-[#667085] mt-3 max-w-[62ch]">Pick a service — every card shows what you get, how long it takes, and the starting professional fee. Government fees extra as applicable.</p></div>
          </div>
          <div className="mt-7 flex flex-wrap gap-2" role="tablist" aria-label="Filter services">
            {(['All', 'Startup', 'Tax', 'Legal'] as const).map(t => <button key={t} role="tab" aria-selected={filter === t} onClick={() => setFilter(t)} className={`chip ${filter === t ? 'active' : ''}`}>{t}</button>)}
          </div>
          <div className="mt-7 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filtered.map(s => <article key={s.name} className="bg-white rounded-3xl p-5 soft-shadow border border-[#E8ECE8] flex flex-col">
              <div className="flex justify-between items-start"><span className="w-11 h-11 rounded-2xl bg-[var(--green-soft)] text-[var(--green)] grid place-items-center">{s.icon}</span><span className="text-[11px] font-extrabold bg-[#FFF5D9] text-[#7A5A00] px-2.5 py-1 rounded-full">{s.tag}</span></div>
              <h3 className="text-xl mt-4 leading-snug min-h-[52px]">{s.name}</h3>
              <p className="mt-1 text-2xl font-extrabold text-[var(--navy)]">{s.price} <span className="text-xs font-semibold text-[#667085]">starting</span></p>
              <ul className="mt-4 space-y-2 text-sm text-[#475467] flex-1">{s.bullets.map(b => <li key={b} className="flex gap-2"><Check size={16} className="text-[var(--green)] shrink-0 mt-0.5" /><span>{b}</span></li>)}</ul>
              <p className="mt-4 text-xs font-bold text-[#667085] flex items-center gap-1.5"><Clock size={14} /> {s.timeline}</p>
              <a href={waMsg(`Hello TaxVerve! I want to enquire about ${s.name} (${s.price} starting). Please share details.`)} target="_blank" rel="noopener" className="mt-4 bg-[var(--navy)] text-white text-center font-bold py-3 rounded-xl hover:bg-[var(--navy-3)]">Enquire on WhatsApp</a>
            </article>)}
          </div>
          {filtered.length === 0 && <p className="mt-6 text-[#667085]">No services in this category.</p>}
        </section>

        {/* NGO Setup */}
        <section className="bg-white border-y border-[#E7EAE7] py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div><div className="gold-rule mb-3" /><h2 className="text-[clamp(1.9rem,4vw,3rem)]">NGO Ke Liye Complete Setup</h2><p className="text-[#667085] mt-3 max-w-[62ch]">Registration se lekar compliance tak — aap mission par dhyan dein, paperwork hum sambhalte hain.</p></div>
              <a href={waMsg('Hello TaxVerve! I want NGO Registration (Trust / Society / Section 8) with 12A & 80G support. Please share documents, timeline and cost.')} target="_blank" rel="noopener" className="bg-[var(--green)] text-white font-extrabold px-5 py-3 rounded-full">NGO Setup Ke Liye Baat Karein</a>
            </div>
            <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              <article className="rounded-3xl border border-[#E4E9E4] p-6 bg-[var(--cream)]"><span className="w-11 h-11 rounded-2xl bg-[var(--green-soft)] text-[var(--green)] grid place-items-center"><Heart size={21} /></span><h3 className="text-xl mt-4">NGO Registration</h3><p className="text-sm text-[#667085] leading-relaxed mt-2">Trust / Society / Section 8 — jo structure aapke mission ke liye best ho, usi ke saath registration.</p></article>
              <article className="rounded-3xl border border-[#E4E9E4] p-6 bg-[var(--cream)]"><span className="w-11 h-11 rounded-2xl bg-[var(--green-soft)] text-[var(--green)] grid place-items-center"><BadgeCheck size={21} /></span><h3 className="text-xl mt-4">12A &amp; 80G</h3><p className="text-sm text-[#667085] leading-relaxed mt-2">Donation par tax benefit — 12A &amp; 80G registration aur Darpan / CSR-1 guidance ke saath.</p></article>
              <article className="rounded-3xl border border-[#E4E9E4] p-6 bg-[var(--cream)]"><span className="w-11 h-11 rounded-2xl bg-[var(--green-soft)] text-[var(--green)] grid place-items-center"><FileText size={21} /></span><h3 className="text-xl mt-4">Annual Compliance</h3><p className="text-sm text-[#667085] leading-relaxed mt-2">ITR, Audit &amp; Renewals — har saal ki compliance time par, bina kisi tension ke.</p></article>
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="bg-[#EDF2EF] py-14 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="text-center max-w-2xl mx-auto"><div className="gold-rule mx-auto mb-3" /><h2 className="text-[clamp(1.9rem,4vw,3rem)]">Popular Combo Packages</h2><p className="text-[#667085] mt-3">Bundle the essentials and save time. One team, one timeline, one clear price.</p></div>
            <div className="mt-10 grid md:grid-cols-3 gap-5 items-stretch">
              {[
                { name: 'Starter', price: '₹5,999+', desc: 'For new founders who want to launch correctly.', items: ['Private Limited / LLP / OPC registration', 'GST Registration', 'PAN, TAN & company kit', 'Dedicated manager'], cta: 'Start with Starter' },
                { name: 'Growth', price: '₹10,999+', desc: 'Launch + protect your brand from day one.', items: ['Everything in Starter', 'Trademark Registration (1 class)', 'Trademark search & filing', 'Basic agreement template'], cta: 'Choose Growth', featured: true },
                { name: 'Complete Legal', price: '₹19,999+', desc: 'Registration, brand & one full year of calm.', items: ['Everything in Growth', '1 Year Compliance Calendar', 'ITR filing for 1 director', 'Priority legal consultation (2 calls)'], cta: 'Go Complete' },
              ].map(p => <article key={p.name} className={`rounded-[28px] p-6 sm:p-7 flex flex-col ${p.featured ? 'bg-[var(--navy)] text-white card-shadow md:-translate-y-2' : 'bg-white soft-shadow'}`}>
                {p.featured && <span className="self-start bg-[var(--gold)] text-[var(--navy)] text-xs font-extrabold px-3 py-1 rounded-full">MOST POPULAR</span>}
                <h3 className="text-2xl mt-3">{p.name}</h3><p className={`text-sm mt-1 ${p.featured ? 'text-[#C6D2E0]' : 'text-[#667085]'}`}>{p.desc}</p>
                <p className="text-4xl font-extrabold mt-5">{p.price} <span className="text-sm font-semibold opacity-70">starting</span></p>
                <ul className="mt-6 space-y-3 text-sm flex-1">{p.items.map(i => <li key={i} className="flex gap-2"><Check size={17} className="text-[var(--green)] shrink-0 mt-0.5" style={p.featured ? { color: '#7ED6A8' } : undefined} /><span>{i}</span></li>)}</ul>
                <a href={waMsg(`Hello TaxVerve! I am interested in the ${p.name} package (${p.price} starting). Please share full details.`)} target="_blank" rel="noopener" className={`mt-7 text-center font-extrabold py-3.5 rounded-xl ${p.featured ? 'bg-[var(--green)] text-white' : 'bg-[var(--navy)] text-white'}`}>{p.cta}</a>
              </article>)}
            </div>
            <p className="text-center text-sm text-[#667085] mt-6">Government fees, stamp duty and registry fees are extra as applicable. Exact quote shared before you pay.</p>
          </div>
        </section>

        {/* Process + Why */}
        <section id="process" className="max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
          <div className="grid lg:grid-cols-[1fr_.9fr] gap-10">
            <div><div className="gold-rule mb-3" /><h2 className="text-[clamp(1.9rem,4vw,3rem)]">How it works — simple, tracked, done</h2><p className="text-[#667085] mt-3">No office visits for most work. No guessing. You always know what is pending and what is next.</p>
              <ol className="mt-8 relative border-l-2 border-[#D9E7DE] ml-2 space-y-8">
                {[['1', 'Share Requirement on WhatsApp', 'Tell us what you need. We reply with documents, timeline and exact cost.'], ['2', 'Free Expert Call & Documents List', 'A short call with an expert. You get a simple checklist — nothing extra.'], ['3', 'Expert Filing & Tracking', 'Your manager files, follows up with the department, and updates you.'], ['4', 'Certificate Delivered', 'You receive the certificate digitally, with next steps for compliance.']].map(([n, t, d]) => <li key={t} className="relative pl-8"><span className="absolute -left-[19px] top-0 w-9 h-9 rounded-full bg-[var(--green)] text-white grid place-items-center font-extrabold border-4 border-[var(--paper)]">{n}</span><h3 className="text-xl">{t}</h3><p className="text-sm text-[#667085] mt-1 leading-relaxed">{d}</p></li>)}
              </ol>
            </div>
            <div id="why-us" className="bg-[var(--navy)] text-white rounded-[28px] p-6 sm:p-8 h-fit">
              <h2 className="text-[clamp(1.7rem,3vw,2.4rem)]">Why TaxVerve?</h2><p className="text-[#C6D2E0] mt-2 text-sm leading-relaxed">A firm that treats your business like its own — with clear advice, not jargon.</p>
              <ul className="mt-6 space-y-5">{[['CA + Advocate backed', 'Tax and legal work reviewed by qualified experts.'], ['No hidden charges', 'Written quote before we start. Government fees shown separately.'], ['Dedicated manager', 'One person who knows your file and replies on WhatsApp.'], ['All-India service', 'Most work completed fully online, from anywhere in India.'], ['Documents pickup guidance', 'Step-by-step help to collect and verify every document.'], ['Refund policy note', 'If filing has not started, professional fee is refundable as per policy.']].map(([t, d]) => <li key={t} className="flex gap-3"><span className="w-8 h-8 shrink-0 rounded-full bg-[var(--green)] grid place-items-center"><Check size={16} /></span><div><strong>{t}</strong><p className="text-sm text-[#C6D2E0] mt-0.5">{d}</p></div></li>)}</ul>
              <a href={waMsg('Hello TaxVerve! I want to talk to an expert.')} target="_blank" rel="noopener" className="mt-7 block text-center bg-white text-[var(--navy)] font-extrabold py-3.5 rounded-xl">Talk to an Expert</a>
            </div>
          </div>
        </section>

        {/* Legal */}
        <section className="bg-white border-y border-[#E7EAE7] py-14 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex flex-wrap justify-between items-end gap-4"><div><div className="gold-rule mb-3" /><h2 className="text-[clamp(1.9rem,4vw,3rem)]">Legal services, without the fear</h2><p className="text-[#667085] mt-3 max-w-[62ch]">Notices, agreements and consultations — drafted and explained in language you can actually use.</p></div><a href={waMsg('Hello TaxVerve! I need to talk to a lawyer.')} target="_blank" rel="noopener" className="bg-[var(--green)] text-white font-extrabold px-5 py-3 rounded-full">Talk to Lawyer</a></div>
            <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">{legal.map(l => <article key={l.name} className="rounded-3xl border border-[#E4E9E4] p-6 bg-[var(--cream)] flex flex-col"><span className="w-11 h-11 rounded-2xl bg-[var(--navy)] text-white grid place-items-center"><Scale size={21} /></span><h3 className="text-xl mt-4">{l.name}</h3><p className="font-extrabold text-[var(--green)] mt-1">{l.price}</p><p className="text-sm text-[#667085] leading-relaxed mt-2 flex-1">{l.desc}</p><p className="text-xs font-bold mt-4">{l.time}</p><a href={waMsg(`Hello TaxVerve! I need help with ${l.name}. Please connect me to a lawyer.`)} target="_blank" rel="noopener" className="mt-3 font-extrabold text-[var(--green)]">Talk to Lawyer →</a></article>)}</div>
          </div>
        </section>

        {/* Reviews */}
        <section id="reviews" className="max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
          <div className="text-center"><div className="gold-rule mx-auto mb-3" /><h2 className="text-[clamp(1.9rem,4vw,3rem)]">Founders who got sorted</h2><p className="text-[#667085] mt-3">Real businesses, real filings, real follow-through.</p></div>
          <div className="mt-9 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">{testimonials.map(t => <figure key={t.name} className="bg-white rounded-3xl p-6 soft-shadow border border-[#E8ECE8] flex flex-col"><Stars n={t.stars} /><blockquote className="text-[15px] leading-relaxed mt-4 flex-1">“{t.text}”</blockquote><figcaption className="mt-5 border-t pt-4"><strong className="block">{t.name}</strong><span className="text-xs text-[#667085]">{t.role}</span></figcaption></figure>)}</div>
        </section>

        {/* FAQ */}
        <section id="faq" className="bg-[#EDF2EF] py-14 sm:py-20">
          <div className="max-w-3xl mx-auto px-4 sm:px-6"><div className="text-center"><div className="gold-rule mx-auto mb-3" /><h2 className="text-[clamp(1.9rem,4vw,3rem)]">Frequently asked questions</h2><p className="text-[#667085] mt-3">Still unsure? WhatsApp us — an expert answers, not a bot.</p></div>
            <div className="mt-9 space-y-3">{faqs.map((f, i) => <div key={f.q} className="bg-white rounded-2xl border border-[#E0E7E0] overflow-hidden"><button onClick={() => setOpenFaq(openFaq === i ? -1 : i)} aria-expanded={openFaq === i} className="w-full flex items-center justify-between gap-4 text-left px-5 py-4 font-bold"><span>{f.q}</span><ChevronDown size={20} className={`shrink-0 transition-transform ${openFaq === i ? 'rotate-180' : ''}`} /></button>{openFaq === i && <p className="px-5 pb-5 text-sm leading-relaxed text-[#475467]">{f.a}</p>}</div>)}</div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <div className="bg-[var(--navy)] hero-pattern text-white rounded-[32px] px-6 sm:px-10 py-10 sm:py-14 text-center relative overflow-hidden">
            <img src={logoWhiteBgUrl} alt="TaxVerve" className="absolute -right-6 -bottom-6 h-16 w-auto rounded-[12px] bg-white p-2 object-contain opacity-90 shadow-lg sm:h-20" />
            <h2 className="text-[clamp(1.9rem,5vw,3.4rem)] leading-tight max-w-3xl mx-auto">Abhi baat karo, kal se kaam shuru.</h2>
            <p className="text-[#C6D2E0] mt-4 max-w-xl mx-auto">One WhatsApp message is all it takes. We will tell you the documents, timeline and exact cost — free.</p>
            <div className="mt-7 flex flex-wrap justify-center gap-3"><a href={waMsg('Hello TaxVerve! Let us start — I want to discuss my requirement.')} target="_blank" rel="noopener" className="bg-[var(--green)] text-white font-extrabold px-7 py-3.5 rounded-full">Start on WhatsApp</a><a href="tel:+919911957368" className="bg-white text-[var(--navy)] font-extrabold px-7 py-3.5 rounded-full">Call {phoneDisplay}</a></div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="max-w-7xl mx-auto px-4 sm:px-6 pb-16 sm:pb-20">
          <div className="grid lg:grid-cols-[1.05fr_.95fr] gap-6">
            <div className="bg-white rounded-[28px] p-6 sm:p-8 soft-shadow"><div className="gold-rule mb-3" /><h2 className="text-[clamp(1.9rem,4vw,2.8rem)]">Tell us what you need</h2><p className="text-[#667085] mt-2 text-sm">Submit the form — it opens WhatsApp with your message ready to send.</p><div className="mt-6"><ContactForm /></div></div>
            <div className="space-y-5">
              <div className="bg-[var(--navy)] text-white rounded-[28px] p-6 sm:p-8"><h3 className="text-2xl">Visit / Call</h3><ul className="mt-5 space-y-4 text-sm leading-relaxed"><li className="flex gap-3"><MapPin className="shrink-0 text-[var(--gold)]" /><span><strong>Noida, Sector 62</strong><br />Uttar Pradesh, India</span></li><li className="flex gap-3"><Phone className="shrink-0 text-[var(--gold)]" /><span><a href="tel:+919911957368" className="font-bold underline underline-offset-2">{phoneDisplay}</a><br />Phone &amp; WhatsApp</span></li><li className="flex gap-3"><Mail className="shrink-0 text-[var(--gold)]" /><span><a href="mailto:hello@taxverve.in" className="font-bold underline underline-offset-2">hello@taxverve.in</a></span></li><li className="flex gap-3"><Clock className="shrink-0 text-[var(--gold)]" /><span>Mon–Sat · 10 AM – 7 PM<br />Sunday closed</span></li></ul></div>
              <div className="bg-[var(--green-soft)] rounded-[28px] p-6 sm:p-8 border border-[#CDE6D6]"><h3 className="text-xl">Find us</h3><p className="text-sm text-[#475467] mt-2 leading-relaxed">Located in <strong>Noida, Sector 62</strong> — easily reachable from Delhi, Noida and Greater Noida. In-person meetings by appointment.</p><p className="mt-4 text-sm font-bold text-[var(--green)]">Noida Sector 62 · Uttar Pradesh</p></div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[var(--navy)] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid md:grid-cols-2 lg:grid-cols-4 gap-9">
          <div><span style={{ background: '#FFFFFF', backgroundColor: '#FFFFFF', borderRadius: '12px', padding: '10px 14px', display: 'inline-block' }} className="inline-block rounded-[12px] bg-white px-[14px] py-[10px] shadow-lg"><img src={logoWhiteBgUrl} alt="TaxVerve logo" className="h-[38px] sm:h-[44px] w-auto object-contain" /></span><p className="text-sm text-[#C6D2E0] leading-relaxed mt-4">Legal. Tax. Business. Sorted.</p><p className="text-sm text-[#C6D2E0] mt-3">CA + Advocate-backed support for founders and businesses across India.</p></div>
          <nav aria-label="Services"><h3 className="text-lg text-white">Services</h3><ul className="mt-4 space-y-2.5 text-sm text-[#C6D2E0]">{services.map(s => <li key={s.name}><a href="#services" className="hover:text-white">{s.name}</a></li>)}</ul></nav>
          <nav aria-label="Quick links"><h3 className="text-lg text-white">Quick Links</h3><ul className="mt-4 space-y-2.5 text-sm text-[#C6D2E0]">{[['Services', '#services'], ['Pricing', '#pricing'], ['Why Us', '#why-us'], ['Process', '#process'], ['Reviews', '#reviews'], ['FAQ', '#faq'], ['Contact', '#contact']].map(([l, h]) => <li key={l}><a href={h} className="hover:text-white">{l}</a></li>)}</ul></nav>
          <div><h3 className="text-lg text-white">Contact</h3><ul className="mt-4 space-y-2.5 text-sm text-[#C6D2E0]"><li>Noida, Sector 62, Uttar Pradesh</li><li><a href="tel:+919911957368" className="hover:text-white">{phoneDisplay}</a></li><li><a href="mailto:hello@taxverve.in" className="hover:text-white">hello@taxverve.in</a></li><li>Mon–Sat · 10 AM – 7 PM</li></ul></div>
        </div>
        <div className="border-t border-white/15"><div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 text-center text-xs text-[#AEBBD0] leading-relaxed">TaxVerve is a legal &amp; tax consultancy. Govt fees extra as applicable. © {new Date().getFullYear()} TaxVerve. All rights reserved.</div></div>
      </footer>

      {/* Floating actions */}
      <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-3">
        <a href={waMsg('Hello TaxVerve! I need help with my business.')} target="_blank" rel="noopener" aria-label="Chat on WhatsApp" className="w-14 h-14 rounded-full bg-[var(--green)] text-white grid place-items-center shadow-2xl hover:scale-105 transition"><Phone size={24} /></a>
      </div>
      <a href="tel:+919911957368" className="md:hidden fixed bottom-5 left-5 z-50 bg-[var(--navy)] text-white font-extrabold px-5 py-3.5 rounded-full shadow-2xl flex items-center gap-2"><Phone size={18} /> Call Now</a>
    </div>
  );
}
