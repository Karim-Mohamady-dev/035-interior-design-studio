import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { en, ar } from './i18n'

type Lang = 'en' | 'ar'
const SLUG = '035-interior-design-studio'
const LANG_KEY = `lang-${SLUG}`
const COOKIE_KEY = `cookie-${SLUG}`

function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      (entries) => { if (entries[0].isIntersecting) { setSeen(true); obs.disconnect() } },
      { threshold: 0.08, rootMargin: '0px 0px -60px 0px' },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return (
    <div ref={ref} className={`reveal ${seen ? 'in' : ''} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  )
}

export default function App() {
  const [lang, setLang] = useState<Lang>(() => {
    const stored = typeof localStorage !== 'undefined' ? localStorage.getItem(LANG_KEY) : null
    return stored === 'ar' ? 'ar' : 'en'
  })
  const [menu, setMenu] = useState(false)
  const [open, setOpen] = useState<number | null>(0)
  const [legal, setLegal] = useState<null | 'privacy' | 'terms'>(null)
  const [cookie, setCookie] = useState(() => {
    const stored = typeof localStorage !== 'undefined' ? localStorage.getItem(COOKIE_KEY) : null
    return stored !== '1'
  })
  const t = lang === 'en' ? en : ar
  const dir = lang === 'ar' ? 'rtl' : 'ltr'

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = dir
    localStorage.setItem(LANG_KEY, lang)
  }, [lang, dir])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setLegal(null); setMenu(false) } }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const nav = [
    { href: '#work', label: t.nav.work },
    { href: '#services', label: t.nav.services },
    { href: '#studio', label: t.nav.studio },
  ]

  return (
    <div className="min-h-screen overflow-x-hidden">
      <a href="#main" className="sr-only focus:not-sr-only">{t.nav.skip}</a>

      <header className="sticky top-0 z-40 border-b border-line/60 bg-sand/85 backdrop-blur-md">
        <div className="mx-auto flex h-[72px] max-w-[1280px] items-center justify-between gap-4 px-5 md:px-8">
          <a href="#top" className="flex items-center gap-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-clay" />
            <span className="text-[15px] font-medium tracking-tight">{t.brand}</span>
            <span className="label hidden sm:inline">{t.brandSub}</span>
          </a>
          <nav className="hidden items-center gap-1 rounded-full border border-line/80 bg-white/40 px-2 py-1.5 md:flex">
            {nav.map((n) => (
              <a key={n.href} href={n.href} className="rounded-full px-3.5 py-1.5 text-[13px] font-medium text-ink/75 transition-colors hover:bg-olive hover:text-sand">
                {n.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <button onClick={() => setLang(lang === 'en' ? 'ar' : 'en')} className="label hover:text-ink" aria-label={t.nav.language}>
              {lang === 'en' ? 'العربية' : 'English'}
            </button>
            <span className="hidden sm:block">
              <a href="#contact" className="btn px-4 py-2.5 text-xs">{t.nav.cta}</a>
            </span>
            <button onClick={() => setMenu(!menu)} className="text-lg leading-none md:hidden" aria-expanded={menu} aria-label={menu ? t.nav.close : t.nav.menu}>
              {menu ? '✕' : '☰'}
            </button>
          </div>
        </div>
      </header>

      {menu && (
        <div className="fixed inset-x-0 top-[72px] z-30 border-b border-line bg-sand md:hidden">
          <div className="px-5 py-5">
            {nav.map((n) => (
              <a key={n.href} href={n.href} onClick={() => setMenu(false)} className="block border-b border-line/70 py-4 text-lg">{n.label}</a>
            ))}
            <a href="#contact" onClick={() => setMenu(false)} className="btn mt-5 w-full">{t.nav.cta}</a>
          </div>
        </div>
      )}

      <main id="main">
        {/* Hero */}
        <section id="top" className="mx-auto max-w-[1280px] px-5 pt-5 md:px-8 md:pt-8">
          <div className="grid overflow-hidden rounded-[1.75rem] md:grid-cols-2 md:rounded-[2.25rem]">
            <div className="bg-olive px-7 py-12 text-sand md:px-12 md:py-16">
              <span className="label text-sand/55!">{t.hero.kicker}</span>
              <Reveal>
                <h1 className="display mt-8 text-sand!">
                  <span className="block">{t.hero.title1}</span>
                  <span className="block"><em>{t.hero.title2}</em></span>
                </h1>
              </Reveal>
              <p className="mt-7 max-w-[46ch] text-[0.95rem] font-light leading-[1.75] text-sand/70">{t.hero.lead}</p>
              <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
                <a href="#work" className="btn btn-clay">{t.hero.cta}</a>
                <a href="#contact" className="btn-ghost text-sand! hover:text-clay!">{t.hero.secondary}</a>
              </div>
              <dl className="mt-12 grid grid-cols-3 gap-4 border-t border-sand/15 pt-6">
                {t.hero.facts.map((f) => (
                  <div key={f.l}>
                    <dt className="text-2xl font-light md:text-3xl">{f.v}</dt>
                    <dd className="label mt-1.5 text-sand/50!">{f.l}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="relative min-h-[320px] bg-sand2 md:min-h-full">
              <img src="/photos/hero.jpg" alt={t.hero.cap} className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/55 to-transparent px-6 pb-5 pt-16">
                <p className="label text-sand/85!">{t.hero.cap}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Services accordion */}
        <section id="services" className="mx-auto max-w-[1280px] px-5 py-16 md:px-8 md:py-24">
          <div className="grid gap-10 md:grid-cols-12 md:gap-14">
            <div className="md:col-span-5">
              <p className="label">{t.services.label}</p>
              <h2 className="h2 mt-4 max-w-[20ch]">{t.services.title}</h2>
              <p className="lede mt-6 max-w-[42ch]">{t.services.intro}</p>
            </div>
            <div className="md:col-span-7">
              <div className="border-t border-line">
                {t.services.items.map((s, i) => {
                  const isOpen = open === i
                  return (
                    <div key={s.n} className="border-b border-line">
                      <button
                        onClick={() => setOpen(isOpen ? null : i)}
                        className="flex w-full items-center gap-4 py-5 text-start"
                        aria-expanded={isOpen}
                      >
                        <span className="label w-7 shrink-0">{s.n}</span>
                        <span className="h3 flex-1">{s.title}</span>
                        <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line text-lg transition-colors ${isOpen ? 'bg-olive text-sand' : 'text-ink/60'}`} aria-hidden="true">
                          {isOpen ? '−' : '+'}
                        </span>
                      </button>
                      {isOpen && <p className="body max-w-[58ch] pb-6 ps-11 pe-12">{s.body}</p>}
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Work */}
        <section id="work" className="border-t border-line bg-sand2/60 py-16 md:py-24">
          <div className="mx-auto max-w-[1280px] px-5 md:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="label">{t.work.label}</p>
                <h2 className="h2 mt-4 max-w-[22ch]">{t.work.title}</h2>
              </div>
              <p className="label">{t.work.note}</p>
            </div>
            <div className="mt-12 grid gap-x-7 gap-y-14 md:grid-cols-2">
              {t.work.items.map((p, i) => (
                <Reveal key={p.title} delay={(i % 2) * 90} className={`group ${i % 2 === 1 ? 'md:mt-16' : ''}`}>
                  <figure>
                    <div className="overflow-hidden rounded-[1.25rem] bg-sand">
                      <img src={p.img} alt={p.alt} loading="lazy" className="photo aspect-[4/3] h-full w-full object-cover" />
                    </div>
                    <figcaption className="relative -mt-10 mx-4 rounded-[1rem] bg-sand px-5 py-5 shadow-[0_18px_40px_-30px_rgba(30,33,26,0.55)] md:mx-6">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <span className="h3">{p.title}</span>
                        <span className="label">{p.year}</span>
                      </div>
                      <div className="label mt-1.5">{p.type} · {p.place}</div>
                      <p className="body mt-3">{p.blurb}</p>
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="border-t border-line py-16 md:py-24">
          <div className="mx-auto max-w-[1280px] px-5 md:px-8">
            <p className="label">{t.process.label}</p>
            <h2 className="h2 mt-4 max-w-[30ch]">{t.process.title}</h2>
            <div className="mt-12 grid gap-8 md:grid-cols-3 md:gap-10">
              {t.process.steps.map((s, i) => (
                <Reveal key={s.n} delay={i * 80}>
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-full bg-olive text-sm text-sand">{s.n}</span>
                    <span className="h-px flex-1 bg-line" />
                  </div>
                  <h3 className="h3 mt-6">{s.title}</h3>
                  <p className="body mt-3 max-w-[40ch]">{s.body}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Studio */}
        <section id="studio" className="bg-olive py-16 text-sand md:py-24">
          <div className="mx-auto grid max-w-[1280px] items-center gap-10 px-5 md:grid-cols-12 md:gap-14 md:px-8">
            <Reveal className="md:col-span-6">
              <div className="overflow-hidden rounded-[1.5rem]">
                <img src={t.studio.img} alt={t.studio.cap} loading="lazy" className="aspect-[4/3] h-full w-full object-cover" />
              </div>
              <p className="label mt-3 text-sand/50!">{t.studio.cap}</p>
            </Reveal>
            <div className="md:col-span-6">
              <p className="label text-sand/50!">{t.studio.label}</p>
              <h2 className="h2 mt-4 max-w-[20ch] text-sand!">{t.studio.title}</h2>
              <p className="mt-6 max-w-[50ch] text-[0.95rem] font-light leading-[1.8] text-sand/70">{t.studio.body1}</p>
              <p className="mt-4 max-w-[50ch] text-[0.9rem] font-light leading-[1.8] text-sand/60">{t.studio.body2}</p>
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="py-16 md:py-24">
          <div className="mx-auto max-w-[1280px] px-5 md:px-8">
            <p className="label">{t.team.label}</p>
            <h2 className="h2 mt-4 max-w-[22ch]">{t.team.title}</h2>
            <div className="mt-11 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {t.team.people.map((p, i) => (
                <Reveal key={p.name} delay={i * 70}>
                  <div className="group rounded-[1.25rem] bg-sand2/70 p-4">
                    <div className="overflow-hidden rounded-[0.9rem]">
                      <img src={p.img} alt={p.name} loading="lazy" className="photo aspect-[4/5] h-full w-full object-cover" />
                    </div>
                    <div className="mt-4 px-1 pb-1">
                      <div className="flex items-baseline justify-between gap-3">
                        <span className="h3">{p.name}</span>
                        <span className="label">{p.role}</span>
                      </div>
                      <p className="body mt-2.5">{p.bio}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Proof */}
        <section className="pb-16 md:pb-24">
          <div className="mx-auto max-w-[1280px] px-5 md:px-8">
            <Reveal>
              <figure className="rounded-[1.75rem] bg-sand2 px-7 py-12 text-center md:px-16 md:py-16">
                <p className="label">{t.proof.label}</p>
                <blockquote className="mx-auto mt-7 max-w-3xl">
                  <p className="font-display text-[1.3rem] font-light leading-[1.5] tracking-tight md:text-[1.85rem] md:leading-[1.4]">
                    “{t.proof.quote}”
                  </p>
                </blockquote>
                <figcaption className="mt-8">
                  <div className="text-sm font-medium">{t.proof.name}</div>
                  <div className="label mt-1.5">{t.proof.role}</div>
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="border-t border-line py-16 md:py-24">
          <div className="mx-auto grid max-w-[1280px] gap-12 px-5 md:grid-cols-12 md:gap-14 md:px-8">
            <div className="md:col-span-5">
              <p className="label">{t.contact.label}</p>
              <h2 className="h2 mt-4 max-w-[18ch]">{t.contact.title}</h2>
              <p className="lede mt-6 max-w-[42ch]">{t.contact.body}</p>
              <dl className="mt-10 space-y-4 border-t border-line pt-6">
                {t.contact.info.map((r) => (
                  <div key={r.k} className="grid grid-cols-3 gap-4">
                    <dt className="label">{r.k}</dt>
                    <dd className="col-span-2 text-sm text-ink/80">
                      {/[+\d]/.test(r.v.slice(0, 2)) ? <span dir="ltr">{r.v}</span> : r.v}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="md:col-span-7">
              <ContactForm t={t} />
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-olive py-14 text-sand">
        <div className="mx-auto max-w-[1280px] px-5 md:px-8">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="flex items-center gap-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-clay" />
                <span className="text-[15px] font-medium">{t.brand}</span>
              </div>
              <p className="mt-4 max-w-[36ch] text-sm font-light text-sand/60">{t.footer.tag}</p>
            </div>
            <div className="md:col-span-3">
              <p className="label text-sand/45!">{t.footer.nav}</p>
              <ul className="mt-4 space-y-2">
                {nav.map((n) => (
                  <li key={n.href}><a href={n.href} className="text-sm text-sand/75 transition-colors hover:text-sand">{n.label}</a></li>
                ))}
                <li><a href="#contact" className="text-sm text-sand/75 transition-colors hover:text-sand">{t.nav.contact}</a></li>
              </ul>
            </div>
            <div className="md:col-span-2">
              <p className="label text-sand/45!">{t.footer.legal}</p>
              <ul className="mt-4 space-y-2">
                <li><button onClick={() => setLegal('privacy')} className="text-sm text-sand/75 transition-colors hover:text-sand">{t.footer.privacy}</button></li>
                <li><button onClick={() => setLegal('terms')} className="text-sm text-sand/75 transition-colors hover:text-sand">{t.footer.terms}</button></li>
              </ul>
            </div>
            <div className="md:col-span-2">
              <p className="label text-sand/45!">{t.footer.contact}</p>
              <p className="mt-4 text-sm font-light leading-relaxed text-sand/60">{t.contact.info[0].v}</p>
            </div>
          </div>
          <div className="mt-12 flex flex-wrap items-baseline justify-between gap-3 border-t border-sand/15 pt-6">
            <p className="label text-sand/40!">{t.footer.rights}</p>
            <p className="label max-w-[60ch] text-sand/35!">{t.footer.note}</p>
          </div>
        </div>
      </footer>

      {cookie && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-sand">
          <div className="mx-auto flex max-w-[1280px] flex-col gap-3 px-5 py-4 md:flex-row md:items-center md:justify-between md:px-8">
            <p className="max-w-[70ch] text-[0.8125rem] leading-relaxed text-mute">{t.cookie.text}</p>
            <div className="flex items-center gap-4">
              <button onClick={() => setLegal('privacy')} className="label hover:text-ink">{t.cookie.more}</button>
              <button onClick={() => { localStorage.setItem(COOKIE_KEY, '1'); setCookie(false) }} className="btn px-5 py-2.5 text-xs">
                {t.cookie.accept}
              </button>
            </div>
          </div>
        </div>
      )}

      {legal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 p-4 backdrop-blur-sm" onClick={() => setLegal(null)}>
          <div role="dialog" aria-modal="true" className="max-h-[82vh] w-full max-w-2xl overflow-y-auto rounded-[1.25rem] bg-sand p-7 md:p-10" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between gap-6">
              <h2 className="h2 text-[1.5rem]">{legal === 'privacy' ? t.legal.privacy.title : t.legal.terms.title}</h2>
              <button onClick={() => setLegal(null)} className="label hover:text-ink" aria-label={t.legal.close}>✕</button>
            </div>
            <div className="mt-6 space-y-4">
              {(legal === 'privacy' ? t.legal.privacy.body : t.legal.terms.body).map((p) => (
                <p key={p.slice(0, 24)} className="body">{p}</p>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function ContactForm({ t }: { t: typeof en }) {
  const [form, setForm] = useState({ name: '', email: '', scope: t.contact.scopes[0], message: '' })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [sent, setSent] = useState(false)

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [k]: e.target.value })
    setErrors({ ...errors, [k]: '' })
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const next: Record<string, string> = {}
    if (!form.name.trim()) next.name = '·'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email)) next.email = '·'
    if (form.message.trim().length < 10) next.message = '·'
    setErrors(next)
    if (Object.keys(next).length === 0) setSent(true)
  }

  if (sent) {
    return (
      <div className="rounded-[1.25rem] border border-line bg-white/45 p-8 md:p-10">
        <span className="label">{t.contact.label}</span>
        <h3 className="h3 mt-4">{t.contact.successTitle}</h3>
        <p className="body mt-3">{t.contact.successBody}</p>
        <button onClick={() => { setSent(false); setForm({ name: '', email: '', scope: t.contact.scopes[0], message: '' }) }} className="btn-ghost mt-8">
          {t.contact.again}
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={submit} noValidate className="rounded-[1.25rem] border border-line bg-white/45 p-6 md:p-9">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="label">{t.contact.name}</span>
          <input className={`field mt-2 ${errors.name ? 'field-error' : ''}`} value={form.name} onChange={set('name')} autoComplete="name" />
        </label>
        <label className="block">
          <span className="label">{t.contact.email}</span>
          <input className={`field mt-2 ${errors.email ? 'field-error' : ''}`} value={form.email} onChange={set('email')} autoComplete="email" inputMode="email" dir="ltr" />
        </label>
      </div>
      <label className="mt-5 block">
        <span className="label">{t.contact.scope}</span>
        <select className="field mt-2" value={form.scope} onChange={set('scope')}>
          {t.contact.scopes.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
      </label>
      <label className="mt-5 block">
        <span className="label">{t.contact.message}</span>
        <textarea rows={4} className={`field mt-2 ${errors.message ? 'field-error' : ''}`} value={form.message} onChange={set('message')} placeholder={t.contact.placeholder} />
      </label>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <button type="submit" className="btn">{t.contact.submit}</button>
        <p className="label">{t.contact.note}</p>
      </div>
    </form>
  )
}
