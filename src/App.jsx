import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight, BarChart3, Check, ChevronDown, CircleCheckBig, Clock3,
  FileCheck2, KeyRound, Layers3, Mail, MapPin, Menu, MonitorSmartphone,
  Search, Smartphone, Sparkles, WalletCards, X, Zap,
} from 'lucide-react'

const reveal = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: .65, ease: [0.22, 1, 0.36, 1] } },
}

const services = [
  [MonitorSmartphone, 'Better First Impressions', 'Look established and professional from the moment a customer finds you online.'],
  [Layers3, 'More Trust', 'Clear messaging and polished presentation help customers feel confident choosing your business.'],
  [BarChart3, 'More Leads', 'Conversion-focused pages and forms turn more local visitors into qualified inquiries.'],
  [Search, 'Local Visibility', 'Strong local SEO foundations help nearby customers discover and understand your business.'],
  [Smartphone, 'More Calls & Bookings', 'Mobile-first layouts make it easy for ready-to-buy customers to take action.'],
  [Zap, 'Fast Performance', 'A fast, accessible website keeps visitors engaged and reflects well on your business.'],
]

const trustPoints = [
  [Clock3, 'Fast Turnaround', 'Launch a polished website quickly without sacrificing the professional details.'],
  [WalletCards, 'Affordable Pricing', 'Clear packages designed to give small businesses a strong return on their investment.'],
  [Smartphone, 'Mobile-First Design', 'Make it easy for customers to call, book, and request a quote from any device.'],
  [Search, 'Local SEO Foundations', 'Help nearby customers find and understand your business more easily.'],
  [KeyRound, 'Ownership of Your Website', 'Your finished website and its associated assets belong to your business.'],
  [FileCheck2, 'No Long-Term Contracts', 'Get the website you need without being locked into an unnecessary agreement.'],
]

const projects = [
  { name: 'Bay Area Mobile Detailing', type: 'Mobile Detailing', outcome: 'More bookings', color: '#73c6ff', dark: '#0b1824', headline: 'Showroom shine, right at your driveway.' },
  { name: 'Peninsula Landscaping', type: 'Landscaping', outcome: 'More quote requests', color: '#b8e457', dark: '#102117', headline: 'Outdoor spaces, built for Bay Area living.' },
  { name: 'South City Auto Care', type: 'Auto Repair', outcome: 'More calls', color: '#ff633c', dark: '#181a1d', headline: 'Honest auto care that keeps you moving.' },
]

const cities = ['South San Francisco', 'Daly City', 'San Bruno', 'Millbrae', 'Burlingame', 'San Mateo', 'Pacifica', 'Redwood City']

const faqs = [
  ['How long does a website project take?', 'Most small-business websites launch in 2–6 weeks. Timing depends on scope, content readiness, and feedback.'],
  ['Do I own my website after launch?', 'Yes. Once your project is complete and paid for, you own your website and all associated assets.'],
  ['Do you provide hosting?', 'Yes. Hosting guidance and setup assistance are available.'],
  ['Can you redesign my current website?', 'Absolutely. Existing websites can be redesigned and modernized.'],
  ['Will my website rank on Google?', 'Every project includes strong local SEO foundations. Ongoing SEO support is also available for businesses that want to keep growing their visibility.'],
]

function Logo() {
  return <a href="#top" className="flex items-center gap-2 font-display text-lg font-extrabold tracking-[-.04em] text-white">
    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue text-white shadow-lg shadow-blue/25"><Zap size={17} fill="currentColor" /></span>
    Arbeed<span className="text-[#6ea1ff]">Digital</span>
  </a>
}

function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  const links = [['Services', '#services'], ['Work', '#work'], ['Process', '#process'], ['Pricing', '#pricing'], ['FAQ', '#faq']]
  return <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? 'border-b border-white/10 bg-ink/85 shadow-xl shadow-black/10 backdrop-blur-xl' : ''}`}>
    <div className="container-shell flex h-20 items-center justify-between">
      <Logo />
      <nav className="hidden items-center gap-7 lg:flex">{links.map(([label, href]) => <a key={label} href={href} className="text-xs font-bold text-white/55 transition hover:text-white">{label}</a>)}</nav>
      <a href="#contact" className="hidden rounded-full bg-white px-5 py-2.5 text-sm font-bold text-ink transition hover:bg-blue hover:text-white sm:inline-flex">Get a Free Website Mockup</a>
      <button onClick={() => setOpen(!open)} className="text-white lg:hidden" aria-label="Toggle menu">{open ? <X /> : <Menu />}</button>
    </div>
    <AnimatePresence>{open && <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="mx-4 rounded-2xl border border-white/10 bg-ink p-5 shadow-2xl lg:hidden">
      {links.map(([label, href]) => <a onClick={() => setOpen(false)} key={label} href={href} className="block border-b border-white/10 py-3 font-semibold text-white">{label}</a>)}
      <a onClick={() => setOpen(false)} href="#contact" className="btn-primary mt-5 w-full">Get a Free Website Mockup</a>
    </motion.div>}</AnimatePresence>
  </header>
}

function BrowserMockup({ project }) {
  return <div className="browser-card overflow-hidden rounded-[1.4rem] border border-white/10 bg-white shadow-2xl shadow-black/30">
    <div className="flex h-8 items-center gap-1.5 bg-slate-100 px-3"><i className="h-2 w-2 rounded-full bg-red-400" /><i className="h-2 w-2 rounded-full bg-amber-400" /><i className="h-2 w-2 rounded-full bg-emerald-400" /></div>
    <div className="relative aspect-[4/3] overflow-hidden p-5" style={{ background: project.dark }}>
      <div className="flex items-center justify-between text-[7px] font-bold text-white"><span>{project.name.toUpperCase()}</span><span className="rounded-full px-2 py-1 text-black" style={{ background: project.color }}>GET A QUOTE</span></div>
      <div className="mt-10 max-w-[75%]"><div className="mb-2 text-[7px] font-bold uppercase tracking-[.2em]" style={{ color: project.color }}>{project.type}</div><div className="font-display text-[21px] font-extrabold leading-[1.05] tracking-[-.06em] text-white">{project.headline}</div><div className="mt-3 h-1 w-20 rounded-full bg-white/15" /><div className="mt-1 h-1 w-14 rounded-full bg-white/10" /></div>
      <div className="absolute -bottom-8 -right-8 h-36 w-36 rounded-full opacity-80" style={{ background: project.color }} />
      <div className="absolute bottom-5 right-5 rounded-xl bg-white/95 p-3 shadow-xl"><div className="text-[6px] font-bold uppercase tracking-wider text-slate-500">Designed for</div><div className="mt-1 font-display text-sm font-extrabold text-ink">{project.outcome}</div><div className="mt-1 text-[6px] font-bold text-slate-500">Concept website</div></div>
    </div>
  </div>
}

function App() {
  const [activeFaq, setActiveFaq] = useState(0)
  const [status, setStatus] = useState('idle')

  const submitForm = async (event) => {
    event.preventDefault()
    setStatus('sending')
    const form = event.currentTarget
    try {
      const response = await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(new FormData(form)).toString() })
      if (!response.ok) throw new Error('Submission failed')
      form.reset()
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  return <div id="top" className="overflow-hidden">
    <Header />
    <main>
      <section className="mesh relative min-h-[880px] overflow-hidden pt-20 text-white">
        <div className="grid-lines absolute inset-0 opacity-40" /><div className="noise absolute inset-0 opacity-20" /><div className="hero-orb absolute -right-24 top-20 h-[520px] w-[520px] rounded-full" />
        <div className="container-shell relative grid min-h-[800px] items-center gap-14 py-20 lg:grid-cols-[1.06fr_.94fr]">
          <motion.div initial="hidden" animate="show" variants={reveal}>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-bold text-white/80"><span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" /><span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" /></span> Now booking Bay Area projects</div>
            <h1 className="max-w-3xl font-display text-[3.4rem] font-extrabold leading-[.97] tracking-[-.065em] sm:text-6xl lg:text-[5rem]">The website that turns <span className="gradient-text">attention into customers.</span></h1>
            <p className="mt-7 max-w-xl text-base leading-7 text-white/60 sm:text-lg">Arbeed Digital helps Bay Area businesses make a better first impression, earn trust fast, and turn more online visitors into calls, leads, and bookings.</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row"><a href="#contact" className="btn-primary">See Your Free Website Mockup <ArrowRight size={16} /></a><a href="#work" className="btn-dark">See concept work</a></div>
            <div className="mt-9 flex flex-wrap gap-x-7 gap-y-3 text-xs font-semibold text-white/55">{['More leads', 'More calls', 'Better first impressions'].map(x => <span key={x} className="flex items-center gap-2"><CircleCheckBig size={14} className="text-blue" />{x}</span>)}</div>
            <div className="mt-10 grid max-w-xl grid-cols-3 gap-3 border-t border-white/10 pt-7">{[['2–6 wks', 'Typical launch'], ['100%', 'Custom built'], ['1 day', 'Response time']].map(([stat, label]) => <div key={label}><div className="font-display text-xl font-extrabold">{stat}</div><div className="mt-1 text-[9px] font-bold uppercase tracking-[.14em] text-white/35">{label}</div></div>)}</div>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: .8, delay: .2 }} className="relative"><div className="absolute -inset-10 rounded-full bg-blue/20 blur-[90px]" /><div className="relative rotate-[2deg]"><BrowserMockup project={projects[1]} /></div><motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 5, repeat: Infinity }} className="glass absolute -bottom-8 -left-5 rounded-2xl border border-white/10 p-4 shadow-2xl sm:-left-12"><div className="text-[10px] font-bold uppercase tracking-wider text-white/35">Built for action</div><div className="mt-1 font-display text-2xl font-extrabold">More bookings</div></motion.div></motion.div>
        </div>
        <div className="border-t border-white/10"><div className="container-shell flex flex-wrap items-center justify-between gap-4 py-5 text-[10px] font-bold uppercase tracking-[.16em] text-white/35"><span>Built for Bay Area businesses</span>{['Contractors', 'Landscapers', 'Auto shops', 'Home services', 'Professionals'].map(x => <span key={x}>{x}</span>)}</div></div>
      </section>

      <section id="services" className="py-24 md:py-32"><div className="container-shell"><div className="max-w-3xl"><div className="eyebrow">Business outcomes first</div><h2 className="section-title">A better website can mean more calls, leads, and bookings.</h2><p className="section-copy">We build professional business websites that make a stronger first impression, earn more trust, and turn local visitors into customers.</p></div><div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-slate-200 bg-slate-200 md:grid-cols-2 lg:grid-cols-3">{services.map(([Icon, title, text], i) => <motion.div key={title} initial="hidden" whileInView="show" viewport={{ once: true }} variants={reveal} transition={{ delay: i * .05 }} className="group bg-white p-7 transition hover:bg-mist sm:p-9"><div className="mb-8 flex h-11 w-11 items-center justify-center rounded-xl bg-ink text-white transition group-hover:bg-blue"><Icon size={20} /></div><h3 className="font-display text-xl font-extrabold tracking-[-.04em]">{title}</h3><p className="mt-3 text-sm leading-6 text-slate-600">{text}</p></motion.div>)}</div></div></section>

      <section className="bg-mist py-24 md:py-32"><div className="container-shell"><div className="mx-auto max-w-3xl text-center"><div className="eyebrow">Built for small business</div><h2 className="section-title">Why Local Businesses Choose Arbeed Digital</h2><p className="section-copy mx-auto">Professional websites, practical pricing, and a straightforward process built around helping your business earn more trust and win more customers.</p></div><div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">{trustPoints.map(([Icon, title, text], i) => <motion.div key={title} initial="hidden" whileInView="show" viewport={{ once: true }} variants={reveal} transition={{ delay: i * .05 }} className="rounded-3xl border border-slate-200/80 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"><div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue/10 text-blue"><Icon size={20} /></div><h3 className="mt-6 font-display text-lg font-extrabold">{title}</h3><p className="mt-3 text-sm leading-6 text-slate-500">{text}</p></motion.div>)}</div></div></section>

      <section id="work" className="bg-ink py-24 text-white md:py-32"><div className="container-shell"><div className="flex flex-col justify-between gap-8 md:flex-row md:items-end"><div><div className="eyebrow !border-white/10 !bg-white/5 !text-[#67a0ff]">Concept portfolio</div><h2 className="section-title !text-white">See what your business could look like online.</h2></div><p className="max-w-md text-sm leading-6 text-white/50">These concept websites demonstrate how Arbeed Digital can position local service businesses to earn more calls, bookings, and trust.</p></div><div className="mt-14 grid gap-7 lg:grid-cols-3">{projects.map(project => <motion.div key={project.name} initial="hidden" whileInView="show" viewport={{ once: true }} variants={reveal} className="group rounded-3xl border border-white/0 p-3 transition hover:border-white/10 hover:bg-white/[.025]"><BrowserMockup project={project} /><div className="mt-5 px-1"><div className="mb-2 inline-flex rounded-full bg-white/5 px-2.5 py-1 text-[9px] font-bold uppercase tracking-widest text-[#67a0ff]">Concept Website</div><h3 className="font-display text-lg font-extrabold">{project.name}</h3><p className="mt-1 text-xs text-white/40">{project.type} · Built to drive {project.outcome.toLowerCase()}</p></div></motion.div>)}</div></div></section>

      <section id="process" className="py-24 md:py-32"><div className="container-shell"><div className="text-center"><div className="eyebrow">Our process</div><h2 className="section-title mx-auto max-w-2xl">A simple path to a website that wins more business.</h2></div><div className="relative mt-16 grid gap-8 md:grid-cols-4"><div className="absolute left-[12%] right-[12%] top-7 hidden border-t border-dashed border-blue/25 md:block" />{[['01', 'Show us your business', 'Tell us what you do, who you serve, and what you want your website to accomplish.'], ['02', 'See your free mockup', 'We show you a professional direction for how your business could look online.'], ['03', 'Build your website', 'We create a fast, mobile-first website focused on trust, calls, and bookings.'], ['04', 'Launch & grow', 'Your new website goes live and starts working to bring in more customers.']].map(([n, t, d]) => <div key={n} className="relative text-center"><div className="relative z-10 mx-auto flex h-14 w-14 items-center justify-center rounded-full border-4 border-white bg-blue font-display text-sm font-extrabold text-white shadow-lg shadow-blue/20">{n}</div><h3 className="mt-6 font-display text-lg font-extrabold">{t}</h3><p className="mx-auto mt-2 max-w-[230px] text-sm leading-6 text-slate-500">{d}</p></div>)}</div></div></section>

      <section id="pricing" className="bg-mist py-24 md:py-32"><div className="container-shell"><div className="text-center"><div className="eyebrow">Straightforward investment</div><h2 className="section-title">Professional websites at practical prices.</h2><p className="section-copy mx-auto">Choose the right starting point for a stronger online presence and more customer inquiries.</p></div><div className="mx-auto mt-14 grid max-w-5xl gap-6 lg:grid-cols-3">{[
        { name: 'Launch Package', price: '$499+', desc: 'For small businesses ready to establish a professional online presence.', list: ['1–5 Pages', 'Mobile Responsive Design', 'Contact Form', 'Basic SEO Setup', '2 Rounds of Revisions'] },
        { name: 'Growth Package', price: '$999+', desc: 'For businesses ready to generate more leads, calls, and bookings.', popular: true, list: ['Up to 10 Pages', 'Premium Custom Design', 'Lead Generation Focused Layout', 'Local SEO Foundations', 'Advanced Contact Forms', '3 Rounds of Revisions'] },
        { name: 'Custom Package', price: 'Custom Quote', desc: 'For larger businesses with advanced website and growth needs.', list: ['Large Businesses', 'Custom Functionality', 'Advanced Integrations', 'Ongoing Growth Support'] },
      ].map(plan => <div key={plan.name} className={`relative rounded-3xl border p-7 sm:p-8 ${plan.popular ? 'border-blue bg-ink text-white shadow-2xl shadow-blue/15 lg:-translate-y-4' : 'border-slate-200 bg-white'}`}>{plan.popular && <span className="absolute right-5 top-5 rounded-full bg-blue px-3 py-1 text-[9px] font-bold uppercase tracking-widest">Most popular</span>}<h3 className="font-display text-lg font-extrabold">{plan.name}</h3><p className={`mt-3 min-h-12 text-sm leading-6 ${plan.popular ? 'text-white/50' : 'text-slate-500'}`}>{plan.desc}</p><div className="mt-7 font-display text-4xl font-extrabold tracking-[-.05em]">{plan.price}</div><div className={`my-7 border-t ${plan.popular ? 'border-white/10' : 'border-slate-100'}`} /><ul className="space-y-3">{plan.list.map(x => <li key={x} className={`flex gap-2 text-sm ${plan.popular ? 'text-white/70' : 'text-slate-600'}`}><Check size={15} className="mt-0.5 shrink-0 text-blue" />{x}</li>)}</ul><a href="#contact" className={`mt-8 w-full ${plan.popular ? 'btn-primary' : 'btn-light'}`}>See Your Free Mockup <ArrowRight size={15} /></a></div>)}</div></div></section>

      <section className="relative overflow-hidden py-24 md:py-32"><div className="absolute inset-y-0 right-0 hidden w-1/2 bg-mist lg:block" /><div className="container-shell relative grid items-center gap-14 lg:grid-cols-[.85fr_1.15fr]"><div><div className="eyebrow"><MapPin size={13} /> Local Bay Area agency</div><h2 className="section-title">Proudly Serving Bay Area Businesses</h2><p className="section-copy text-base">Arbeed Digital helps local Bay Area businesses establish a stronger online presence, build trust with nearby customers, and turn more website visitors into calls, quotes, and bookings.</p><a href="#contact" className="btn-primary mt-8">Get a Free Website Mockup <ArrowRight size={15} /></a></div><div className="grid gap-3 sm:grid-cols-2">{cities.map(city => <div key={city} className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue/10 text-blue"><MapPin size={16} /></span><span className="font-display text-sm font-extrabold">{city}</span></div>)}</div></div></section>

      <section id="faq" className="border-y border-slate-200 bg-slate-50 py-24 md:py-32"><div className="container-shell grid gap-14 lg:grid-cols-[.75fr_1.25fr]"><div><div className="eyebrow">FAQ</div><h2 className="section-title">Questions before we get started?</h2><p className="section-copy text-base">Get clear answers about ownership, hosting, timelines, redesigns, and local SEO.</p></div><div className="divide-y divide-slate-200 border-y border-slate-200">{faqs.map(([q, a], i) => <button key={q} onClick={() => setActiveFaq(activeFaq === i ? -1 : i)} className="w-full py-6 text-left"><div className="flex items-center justify-between gap-5 font-display font-extrabold">{q}<ChevronDown size={18} className={`shrink-0 transition ${activeFaq === i ? 'rotate-180 text-blue' : ''}`} /></div><AnimatePresence>{activeFaq === i && <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden pr-8 pt-3 text-sm leading-6 text-slate-500">{a}</motion.p>}</AnimatePresence></button>)}</div></div></section>

      <section id="contact" className="mesh relative py-24 text-white md:py-32"><div className="grid-lines absolute inset-0 opacity-30" /><div className="container-shell relative grid gap-14 lg:grid-cols-[.9fr_1.1fr]"><div><div className="eyebrow !border-white/10 !bg-white/5 !text-[#67a0ff]">See what is possible</div><h2 className="section-title !text-white">Get a free website mockup for your business.</h2><p className="mt-6 max-w-lg text-base leading-7 text-white/55">Tell us about your business and goals. We will show you a professional direction designed to create more trust, calls, leads, and bookings.</p><div className="mt-10 space-y-4">{['See your business with a stronger online presence', 'No pressure or long-term contract', 'Response within one business day'].map(x => <div key={x} className="flex items-center gap-3 text-sm font-semibold text-white/70"><CircleCheckBig size={17} className="text-blue" />{x}</div>)}</div></div>
        <form name="consultation" method="POST" data-netlify="true" netlify-honeypot="bot-field" onSubmit={submitForm} className="rounded-3xl bg-white p-6 text-ink shadow-2xl sm:p-9"><input type="hidden" name="form-name" value="consultation" /><p className="hidden"><label>Do not fill this out: <input name="bot-field" /></label></p><div className="grid gap-5 sm:grid-cols-2"><label className="form-label">Your name<input name="name" required className="form-input" placeholder="John Smith" /></label><label className="form-label">Email address<input name="email" required type="email" className="form-input" placeholder="john@company.com" /></label><label className="form-label">Phone number<input name="phone" type="tel" className="form-input" placeholder="Your phone number" /></label><label className="form-label">What type of business do you operate?<select name="business-type" required className="form-input bg-white"><option value="">Choose one</option><option>Landscaping</option><option>Mobile Detailing</option><option>Auto Repair</option><option>Handyman</option><option>House Cleaning</option><option>Contractor</option><option>Professional Services</option><option>Other</option></select></label></div><label className="form-label mt-5 block">What would make this project a win?<textarea name="message" required rows="4" className="form-input resize-none" placeholder="Tell us about your goals, current website, and timeline..." /></label><button disabled={status === 'sending'} className="btn-primary mt-6 w-full disabled:cursor-wait disabled:opacity-70">{status === 'sending' ? 'Sending your request...' : 'Request My Free Website Mockup'} <ArrowRight size={16} /></button>{status === 'success' ? <p className="mt-4 text-center text-xs font-bold text-emerald-600">Thanks. Your request was sent successfully.</p> : status === 'error' ? <p className="mt-4 text-center text-xs font-bold text-red-500">Something went wrong. Please try again in a moment.</p> : <p className="mt-4 text-center text-[10px] text-slate-400">No spam. No pressure. Just a useful conversation.</p>}</form>
      </div></section>
    </main>
    <footer className="bg-[#040b14] py-12 text-white"><div className="container-shell"><div className="grid gap-10 border-b border-white/10 pb-10 md:grid-cols-[1.3fr_.8fr_1fr]"><div><Logo /><p className="mt-5 max-w-sm text-sm leading-6 text-white/40">Professional websites that help local businesses make better first impressions, build trust, and generate more customers.</p><p className="mt-5 text-xs font-bold uppercase tracking-[.16em] text-[#67a0ff]">Serving Businesses Throughout the San Francisco Bay Area</p></div><div><div className="text-xs font-bold uppercase tracking-[.16em] text-white/35">Services</div><div className="mt-5 grid gap-3 text-sm font-semibold text-white/70"><a href="#services">Website Design</a><a href="#services">Website Redesign</a><a href="#services">Local SEO</a><a href="#services">Business Websites</a></div></div><div className="flex flex-col gap-4 text-sm font-bold"><div className="flex items-center gap-2 text-white/65"><Mail size={15} className="text-blue" /> Replies within one business day</div><a href="#contact" className="flex items-center gap-2"><Sparkles size={15} className="text-blue" /> Get a Free Website Mockup</a></div></div><div className="flex flex-col justify-between gap-4 pt-7 text-[11px] text-white/30 sm:flex-row"><span>© 2026 Arbeed Digital. All rights reserved.</span><a href="#contact">Contact</a></div></div></footer>
  </div>
}

export default App
