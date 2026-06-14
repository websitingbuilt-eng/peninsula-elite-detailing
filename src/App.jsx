import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight, Award, CalendarDays, Check, ChevronDown, Clock3, Droplets,
  Gem, Instagram, MapPin, Menu, MessageSquareQuote, Phone, ShieldCheck,
  Sparkles, Star, X,
} from 'lucide-react'

const services = [
  {
    icon: Gem,
    number: '01',
    title: 'Ceramic Coating',
    price: 'From $899',
    text: 'Long-term gloss and protection engineered for Bay Area roads. Includes meticulous prep, paint enhancement, and professional-grade coating.',
    features: ['2–7 year protection', 'Deep hydrophobic gloss', 'Wheel & glass options'],
  },
  {
    icon: Sparkles,
    number: '02',
    title: 'Paint Correction',
    price: 'From $549',
    text: 'A measured, multi-stage polishing process that removes swirls, oxidation, and fine defects to restore clarity and depth.',
    features: ['Paint depth inspection', '1–2 stage correction', 'Defect-focused polishing'],
  },
  {
    icon: Droplets,
    number: '03',
    title: 'Interior Detailing',
    price: 'From $299',
    text: 'A complete cabin reset using material-specific techniques for leather, fabric, carpet, and every precision surface.',
    features: ['Deep steam cleaning', 'Leather conditioning', 'Odor treatment available'],
  },
]

const reviews = [
  ['“The finish looks deeper than the day I took delivery. Their process, communication, and attention to detail were on another level.”', 'Daniel R.', 'Palo Alto · Porsche 911'],
  ['“They corrected years of wash marks and coated the car at my home. Incredibly professional from the first text to final walkaround.”', 'Maya K.', 'San Mateo · Range Rover'],
  ['“This is not a quick car wash. Every edge, seam, and surface was handled with real care. The interior feels brand new.”', 'Anthony L.', 'Burlingame · Mercedes AMG'],
]

const faqs = [
  ['What do you need at my location?', 'We need safe access to your vehicle and enough surrounding space to work. Water and power access are helpful, but our mobile setup can accommodate many locations. We confirm everything before your appointment.'],
  ['How long does ceramic coating take?', 'Most ceramic coating appointments require 1–2 days depending on the vehicle, paint condition, and selected protection package. We provide a precise timeline after inspection.'],
  ['Do you service apartments and office garages?', 'Yes, when the property permits mobile detailing and the work area is safe, well-lit, and has adequate clearance. We can coordinate details with you in advance.'],
  ['How often should my vehicle be detailed?', 'For well-maintained vehicles, we recommend a premium maintenance detail every 4–8 weeks. Daily drivers and family vehicles may benefit from more frequent interior care.'],
]

const cities = ['San Francisco', 'Daly City', 'South San Francisco', 'San Bruno', 'Millbrae', 'Burlingame', 'San Mateo', 'Redwood City', 'Palo Alto']

const reveal = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: .65, ease: [0.22, 1, 0.36, 1] } },
}

function Mark() {
  return <a href="#top" className="flex items-center gap-3 text-white">
    <span className="relative flex h-10 w-10 items-center justify-center rounded-full border border-bronze/50">
      <span className="h-2.5 w-2.5 rotate-45 border border-bronze bg-bronze/20" />
    </span>
    <span>
      <span className="block font-display text-sm font-semibold tracking-[.24em]">CALIBRE</span>
      <span className="block text-[8px] font-bold uppercase tracking-[.38em] text-white/40">Auto Atelier</span>
    </span>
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
  const links = [['Services', '#services'], ['Gallery', '#gallery'], ['Reviews', '#reviews'], ['Coverage', '#coverage']]
  return <header className={`fixed inset-x-0 top-0 z-50 transition-all ${scrolled ? 'border-b border-white/10 bg-charcoal/90 backdrop-blur-xl' : ''}`}>
    <div className="container-shell flex h-[76px] items-center justify-between">
      <Mark />
      <nav className="hidden items-center gap-8 lg:flex">
        {links.map(([label, href]) => <a key={label} href={href} className="text-[11px] font-bold uppercase tracking-[.16em] text-white/55 transition hover:text-white">{label}</a>)}
      </nav>
      <div className="hidden items-center gap-4 sm:flex">
        <a href="tel:+14155550186" className="hidden items-center gap-2 text-xs font-semibold text-white/70 xl:flex"><Phone size={13} className="text-bronze" /> (415) 555-0186</a>
        <a href="#quote" className="btn-gold">Request a quote</a>
      </div>
      <button className="text-white sm:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X /> : <Menu />}</button>
    </div>
    <AnimatePresence>
      {open && <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="mx-4 rounded-2xl border border-white/10 bg-charcoal p-5 shadow-2xl sm:hidden">
        {links.map(([label, href]) => <a onClick={() => setOpen(false)} key={label} href={href} className="block border-b border-white/10 py-3 text-sm font-semibold text-white">{label}</a>)}
        <a onClick={() => setOpen(false)} href="#quote" className="btn-gold mt-5 w-full">Request a quote</a>
      </motion.div>}
    </AnimatePresence>
  </header>
}

function SectionIntro({ eyebrow, title, copy, light = false }) {
  return <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: .2 }} variants={reveal} className="max-w-3xl">
    <div className="eyebrow">{eyebrow}</div>
    <h2 className={`section-title ${light ? 'text-white' : 'text-charcoal'}`}>{title}</h2>
    {copy && <p className={`section-copy ${light ? 'text-white/45' : 'text-stone'}`}>{copy}</p>}
  </motion.div>
}

function App() {
  const [activeFaq, setActiveFaq] = useState(0)
  const [submitted, setSubmitted] = useState(false)

  return <div id="top" className="overflow-hidden bg-ivory text-charcoal">
    <Header />
    <main>
      <section className="hero relative flex min-h-[820px] items-end overflow-hidden bg-charcoal pb-16 pt-28 text-white lg:min-h-[900px] lg:pb-20">
        <div className="absolute inset-0 bg-[url('/images/hero-detailing.png')] bg-cover bg-[center_top]" />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/80 to-charcoal/5" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-charcoal/30" />
        <div className="grain absolute inset-0 opacity-30" />
        <div className="container-shell relative z-10">
          <motion.div initial="hidden" animate="show" variants={reveal} className="max-w-3xl">
            <div className="mb-7 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[.28em] text-bronze"><span className="h-px w-10 bg-bronze" /> Bay Area mobile detailing</div>
            <h1 className="font-display text-[3.55rem] font-medium leading-[.94] tracking-[-.06em] sm:text-7xl lg:text-[6.8rem]">Preservation<br /><em className="font-light text-bronze">without compromise.</em></h1>
            <p className="mt-7 max-w-xl text-base leading-7 text-white/55 sm:text-lg">Concierge-level automotive detailing, paint correction, and ceramic protection performed at your home or office.</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href="#quote" className="btn-gold">Build your detail <ArrowRight size={15} /></a>
              <a href="#services" className="btn-ghost">Explore services</a>
            </div>
          </motion.div>
          <div className="mt-16 grid max-w-4xl grid-cols-2 gap-px border-y border-white/10 bg-white/10 sm:grid-cols-4">
            {[['4.9 / 5', 'Client rating'], ['7+ years', 'Coating protection'], ['100%', 'Mobile service'], ['Peninsula', 'Based & operated']].map(([n, l]) => <div key={l} className="bg-charcoal/65 px-4 py-5 backdrop-blur-md sm:px-6"><div className="font-display text-xl text-white">{n}</div><div className="mt-1 text-[8px] font-bold uppercase tracking-[.2em] text-white/35">{l}</div></div>)}
          </div>
        </div>
        <a href="#services" className="absolute bottom-20 right-10 hidden rotate-90 items-center gap-3 text-[8px] font-bold uppercase tracking-[.3em] text-white/35 xl:flex">Discover <span className="h-px w-12 bg-white/30" /></a>
      </section>

      <section className="border-b border-black/10 bg-cream py-6">
        <div className="container-shell flex flex-wrap items-center justify-between gap-5 text-[9px] font-bold uppercase tracking-[.2em] text-stone">
          <span className="text-charcoal">Crafted for discerning owners</span>
          <span>Fully insured</span><span>Professional-grade coatings</span><span>Private residences & offices</span><span>By appointment only</span>
        </div>
      </section>

      <section id="services" className="py-24 md:py-32">
        <div className="container-shell">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionIntro eyebrow="Signature services" title="A higher standard of vehicle care." copy="Every service begins with a thoughtful inspection and ends only when the finish meets our exacting standard." />
            <a href="#quote" className="link-arrow">Discuss your vehicle <ArrowRight size={14} /></a>
          </div>
          <div className="mt-14 grid gap-5 lg:grid-cols-3">
            {services.map((service, i) => <motion.article key={service.title} initial="hidden" whileInView="show" viewport={{ once: true }} variants={reveal} transition={{ delay: i * .08 }} className="service-card group relative overflow-hidden border border-black/10 bg-cream p-7 sm:p-9">
              <div className="flex items-start justify-between"><span className="flex h-12 w-12 items-center justify-center rounded-full border border-bronze/35 text-bronze"><service.icon size={20} strokeWidth={1.5} /></span><span className="font-display text-5xl font-light text-charcoal/10">{service.number}</span></div>
              <h3 className="mt-12 font-display text-3xl font-medium tracking-[-.04em]">{service.title}</h3>
              <div className="mt-3 text-[10px] font-bold uppercase tracking-[.18em] text-bronze">{service.price}</div>
              <p className="mt-5 min-h-24 text-sm leading-6 text-stone">{service.text}</p>
              <ul className="mt-7 space-y-3 border-t border-black/10 pt-6">{service.features.map(feature => <li key={feature} className="flex items-center gap-2 text-xs font-semibold"><Check size={13} className="text-bronze" />{feature}</li>)}</ul>
            </motion.article>)}
          </div>
        </div>
      </section>

      <section id="gallery" className="bg-charcoal py-24 text-white md:py-32">
        <div className="container-shell">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionIntro light eyebrow="Selected work" title="The finish speaks for itself." copy="Precision work on vehicles whose owners notice the difference." />
            <a href="https://instagram.com" className="link-arrow text-white/60" aria-label="View our Instagram"><Instagram size={14} /> Follow the atelier</a>
          </div>
          <div className="gallery-grid mt-14">
            <div className="gallery-item gallery-main"><img src="/images/hero-detailing.png" alt="Black luxury vehicle after ceramic coating" /><span>Paint correction · Ceramic protection</span></div>
            <div className="gallery-item gallery-interior"><img src="/images/interior-detailing.png" alt="Luxury interior detail in progress" /><span>Interior preservation detail</span></div>
            <div className="gallery-item gallery-crop-one"><img src="/images/hero-detailing.png" alt="Mirror finish on a detailed luxury car" /><span>Gloss refinement</span></div>
            <div className="gallery-item gallery-crop-two"><img src="/images/interior-detailing.png" alt="Precision leather and console detailing" /><span>Precision cabin care</span></div>
          </div>
        </div>
      </section>

      <section className="bg-cream py-24 md:py-32">
        <div className="container-shell grid gap-14 lg:grid-cols-[.9fr_1.1fr] lg:items-center">
          <div className="relative min-h-[560px] overflow-hidden"><img src="/images/interior-detailing.png" alt="Premium mobile interior detailing" className="absolute inset-0 h-full w-full object-cover" /><div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 to-transparent" /><div className="absolute bottom-7 left-7 right-7 border-l border-bronze pl-5 text-white"><div className="font-display text-xl">Quiet precision.</div><div className="mt-1 text-xs text-white/50">Every surface. Every material. Properly considered.</div></div></div>
          <div>
            <SectionIntro eyebrow="The calibre method" title="Careful by design. Remarkable by result." copy="Premium detailing is not about rushing through a checklist. It is about choosing the right process, product, and tool for every surface of your vehicle." />
            <div className="mt-10 space-y-7">
              {[[CalendarDays, 'Concierge scheduling', 'We come to your home or office at a time built around your day.'], [ShieldCheck, 'Purpose-selected protection', 'Every recommendation is matched to your vehicle, use, and ownership goals.'], [Award, 'Measured craftsmanship', 'A disciplined process, premium products, and an uncompromising final inspection.']].map(([Icon, title, text]) => <div key={title} className="flex gap-5 border-t border-black/10 pt-6"><Icon size={20} className="mt-1 shrink-0 text-bronze" strokeWidth={1.5} /><div><h3 className="font-display text-lg font-medium">{title}</h3><p className="mt-1 text-sm leading-6 text-stone">{text}</p></div></div>)}
            </div>
          </div>
        </div>
      </section>

      <section id="reviews" className="py-24 md:py-32">
        <div className="container-shell">
          <div className="mx-auto text-center"><div className="eyebrow">Owner reviews</div><h2 className="section-title mx-auto max-w-3xl">Trusted with the vehicles that matter.</h2></div>
          <div className="mt-14 grid gap-5 lg:grid-cols-3">
            {reviews.map(([quote, name, car], i) => <motion.div key={name} initial="hidden" whileInView="show" viewport={{ once: true }} variants={reveal} transition={{ delay: i * .08 }} className="border border-black/10 bg-cream p-7 sm:p-9">
              <div className="flex gap-1 text-bronze">{[1,2,3,4,5].map(x => <Star key={x} size={12} fill="currentColor" />)}</div>
              <MessageSquareQuote className="mt-8 text-charcoal/10" size={32} />
              <p className="mt-5 font-display text-xl font-light leading-8 text-charcoal">{quote}</p>
              <div className="mt-8 border-t border-black/10 pt-5"><div className="text-xs font-bold uppercase tracking-[.12em]">{name}</div><div className="mt-1 text-[10px] uppercase tracking-[.12em] text-stone">{car}</div></div>
            </motion.div>)}
          </div>
        </div>
      </section>

      <section id="coverage" className="border-y border-white/10 bg-charcoal py-24 text-white md:py-32">
        <div className="container-shell grid gap-14 lg:grid-cols-[.9fr_1.1fr] lg:items-center">
          <SectionIntro light eyebrow="Mobile across the Peninsula" title="Premium auto detailing, delivered to you." copy="Calibre Auto Atelier provides high-end mobile detailing, ceramic coating, and paint correction throughout San Francisco and the Peninsula. From daily drivers in San Mateo to collector cars in Palo Alto, every vehicle receives focused, professional care." />
          <div className="grid gap-px bg-white/10 sm:grid-cols-3">
            {cities.map(city => <div key={city} className="flex items-center gap-3 bg-charcoal p-5 text-xs font-semibold text-white/65 transition hover:bg-white/5 hover:text-white"><MapPin size={13} className="text-bronze" />{city}</div>)}
          </div>
        </div>
      </section>

      <section className="bg-cream py-24 md:py-32">
        <div className="container-shell grid gap-14 lg:grid-cols-[.8fr_1.2fr]">
          <div><div className="eyebrow">Common questions</div><h2 className="section-title">Before your appointment.</h2><p className="section-copy text-stone">Thoughtful service starts with clear expectations. Here are the details owners ask us most often.</p></div>
          <div className="border-y border-black/10">
            {faqs.map(([question, answer], i) => <button key={question} onClick={() => setActiveFaq(activeFaq === i ? -1 : i)} className="w-full border-b border-black/10 py-6 text-left last:border-0">
              <div className="flex items-center justify-between gap-5 font-display text-lg font-medium">{question}<ChevronDown size={17} className={`shrink-0 transition ${activeFaq === i ? 'rotate-180 text-bronze' : ''}`} /></div>
              <AnimatePresence>{activeFaq === i && <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="max-w-2xl overflow-hidden pt-3 text-sm leading-6 text-stone">{answer}</motion.p>}</AnimatePresence>
            </button>)}
          </div>
        </div>
      </section>

      <section id="quote" className="relative bg-bronze py-24 md:py-32">
        <div className="grain absolute inset-0 opacity-20" />
        <div className="container-shell relative grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
          <div><div className="mb-5 text-[10px] font-bold uppercase tracking-[.25em] text-charcoal/60">Request an appointment</div><h2 className="section-title max-w-lg">Let’s build the right detail for your vehicle.</h2><p className="mt-6 max-w-md text-sm leading-6 text-charcoal/65">Tell us about your vehicle and what you would like to improve. We will respond with a tailored recommendation and clear investment range within one business day.</p>
            <div className="mt-10 space-y-4 text-xs font-semibold"><a href="tel:+14155550186" className="flex items-center gap-3"><Phone size={15} /> (415) 555-0186</a><div className="flex items-center gap-3"><Clock3 size={15} /> Monday–Saturday · By appointment</div></div>
          </div>
          <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true) }} className="bg-charcoal p-6 text-white shadow-2xl sm:p-10">
            {submitted ? <div className="flex min-h-[420px] flex-col items-center justify-center text-center"><span className="flex h-16 w-16 items-center justify-center rounded-full border border-bronze text-bronze"><Check size={26} /></span><h3 className="mt-7 font-display text-3xl">Request received.</h3><p className="mt-3 max-w-sm text-sm leading-6 text-white/45">Thank you. A Calibre detail specialist will review your vehicle and reach out within one business day.</p><button type="button" onClick={() => setSubmitted(false)} className="link-arrow mt-7 text-white/60">Submit another request <ArrowRight size={13} /></button></div> : <>
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="form-label">Name<input required className="form-input" placeholder="Your name" /></label>
                <label className="form-label">Phone<input required className="form-input" type="tel" placeholder="(415) 555-0000" /></label>
                <label className="form-label">Email<input required className="form-input" type="email" placeholder="you@email.com" /></label>
                <label className="form-label">City<input required className="form-input" placeholder="San Mateo" /></label>
                <label className="form-label sm:col-span-2">Vehicle<input required className="form-input" placeholder="Year, make, and model" /></label>
                <label className="form-label sm:col-span-2">Service<select className="form-input" defaultValue=""><option value="" disabled>Select a service</option><option>Ceramic coating</option><option>Paint correction</option><option>Interior detailing</option><option>Maintenance detail</option><option>Not sure yet</option></select></label>
                <label className="form-label sm:col-span-2">What would you like us to know?<textarea className="form-input min-h-24 resize-none" placeholder="Tell us about the vehicle’s condition and your goals." /></label>
              </div>
              <button className="mt-7 flex w-full items-center justify-center gap-2 bg-bronze px-6 py-4 text-[10px] font-bold uppercase tracking-[.18em] text-charcoal transition hover:bg-white">Request my tailored quote <ArrowRight size={14} /></button>
              <p className="mt-4 text-center text-[9px] uppercase tracking-[.14em] text-white/25">No pressure. Clear recommendations. Thoughtful service.</p>
            </>}
          </form>
        </div>
      </section>
    </main>

    <footer className="bg-charcoal py-12 text-white">
      <div className="container-shell flex flex-col gap-8 border-b border-white/10 pb-10 md:flex-row md:items-center md:justify-between"><Mark /><div className="flex flex-wrap gap-6 text-[9px] font-bold uppercase tracking-[.16em] text-white/40"><a href="#services">Services</a><a href="#gallery">Gallery</a><a href="#reviews">Reviews</a><a href="#quote">Request quote</a></div></div>
      <div className="container-shell mt-7 flex flex-col gap-3 text-[9px] uppercase tracking-[.14em] text-white/25 sm:flex-row sm:justify-between"><span>© 2026 Calibre Auto Atelier</span><span>Premium mobile detailing · San Francisco Bay Area</span></div>
    </footer>
  </div>
}

export default App
