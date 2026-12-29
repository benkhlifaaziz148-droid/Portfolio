import { BrainCircuit, Check, Copy, Mail } from 'lucide-react'
import { MotionConfig } from 'motion/react'
import { useEffect, useState, useSyncExternalStore } from 'react'
import { AgentMap } from './components/AgentMap'
import { FadeIn } from './components/FadeIn'
import { ProjectDialog } from './components/ProjectDialog'
import { TechIcon } from './components/TechIcon'
import { nav, profile, projects, socialLinks, stack, timeline } from './data/site'
import { ProjectVisual } from './visuals'

const subscribe = (cb: () => void) => {
  addEventListener('hashchange', cb)
  return () => removeEventListener('hashchange', cb)
}
/** The open project lives in the URL, so it can be shared and closed with Back. */
const useHash = () => useSyncExternalStore(subscribe, () => location.hash)
const closeProject = () => {
  history.pushState(null, '', location.pathname + location.search)
  dispatchEvent(new HashChangeEvent('hashchange'))
}

function Title({ children, note }: { children: string; note?: string }) {
  return (
    <FadeIn className="mb-12 text-center">
      <h2 className="heading text-[clamp(1.9rem,4vw,2.6rem)]">{children}</h2>
      {note && <p className="mt-2 text-ash">{note}</p>}
    </FadeIn>
  )
}

function Header() {
  return (
    <header className="mx-auto flex max-w-[68rem] items-center justify-between px-5 pt-5">
      <a href="#home" aria-label="AI developer, home" title="AI developer" className="ai-mark grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-volt"><BrainCircuit size={25} aria-hidden="true" /></a>
      <nav aria-label="Main">
        <ul className="flex gap-x-3.5 text-[0.95rem] text-ash sm:gap-x-9 sm:text-[1.05rem]">
          {nav.map((n) => <li key={n.id}><a className="block py-2 transition-colors hover:text-bone" href={`#${n.id}`}>{n.label}</a></li>)}
        </ul>
      </nav>
    </header>
  )
}

function Intro() {
  return (
    <section id="home" className="mx-auto grid min-h-[calc(94svh-4rem)] max-w-[68rem] items-center gap-12 px-5 py-14 lg:grid-cols-[1.25fr_1fr]">
      <FadeIn className="text-center lg:text-left">
        <h1 className="heading text-[clamp(1.75rem,4.3vw,3rem)]">{profile.name}</h1>
        <p className="mt-5 text-[clamp(1.1rem,2vw,1.35rem)] font-medium text-volt-soft">{profile.role}</p>
        <p className="mx-auto mt-7 max-w-[36rem] text-[1.2rem] leading-[1.65] text-bone/90 lg:mx-0">
          I build <strong>AI that gets things done</strong>: agents, RAG assistants and LLM workflows that reason over real data. Around them I develop the <strong>full-stack</strong> apps people use, and when an idea needs to touch the physical world, I connect it to <strong>embedded devices</strong>.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3 lg:justify-start">
          <a className="btn btn-main" href="#projects">See my work</a>
          <a className="btn btn-quiet" href="#contact">Contact me</a>
        </div>
        {profile.available && <p className="mt-8 flex items-center justify-center gap-2.5 text-ash lg:justify-start"><span className="h-2 w-2 rounded-full bg-volt-soft" aria-hidden="true" />Available for work in {profile.city}</p>}
      </FadeIn>
      <FadeIn className="mx-auto w-full max-w-[21rem] lg:max-w-none"><AgentMap /></FadeIn>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="mx-auto max-w-[54rem] px-5 py-20">
      <Title note="What I work with">About me</Title>
      <div className="space-y-12">
        {stack.map((group) => (
          <FadeIn key={group.title} className="text-center">
            <h3 className="mb-5 text-ash">{group.title}</h3>
            <ul className="flex flex-wrap justify-center gap-x-3 gap-y-6">
              {group.tools.map((t) => (
                <li key={t} className="tech flex w-[5.4rem] flex-col items-center gap-3 text-[0.9rem] text-bone/85"><TechIcon name={t} />{t}</li>
              ))}
            </ul>
          </FadeIn>
        ))}
      </div>
      <FadeIn className="mt-14 text-center text-ash"><p>I speak Arabic, French and English.</p></FadeIn>
    </section>
  )
}

function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-[68rem] px-5 py-20">
      <Title note="Select one to read more">Projects</Title>
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <li key={p.slug}>
            <FadeIn className="h-full">
              <a href={`#/work/${p.slug}`} className="card group flex h-full flex-col overflow-hidden rounded-lg bg-ink-2">
                <div className="aspect-[16/9] shrink-0 overflow-hidden opacity-45 transition-opacity duration-300 group-hover:opacity-80">{p.images ? <img src={p.images[0].src} alt="" loading="lazy" className="h-full w-full object-cover object-top" /> : <ProjectVisual slug={p.slug} />}</div>
                <div className="flex grow flex-col p-5">
                  <h3 className="text-[1.15rem] font-bold">{p.title}</h3>
                  <p className="mt-1 text-[0.95rem] text-ash">{p.subtitle}</p>
                  <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-[0.85rem] text-bone/85">
                    {p.categories.map((c) => <li key={c} className="flex items-center gap-1.5"><TechIcon name={c} size={17} />{c}</li>)}
                  </ul>
                  <ul aria-label="Built with" className="mt-auto flex flex-wrap gap-2 pt-5">
                    {p.tech.map((t) => <li key={t} title={t} className="tech grid h-10 w-10 place-items-center rounded-lg bg-ink"><TechIcon name={t} size={22} /><span className="sr-only">{t}</span></li>)}
                  </ul>
                </div>
              </a>
            </FadeIn>
          </li>
        ))}
      </ul>
    </section>
  )
}

function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-[46rem] px-5 py-20">
      <Title>Experience and education</Title>
      <ol className="space-y-11">
        {timeline.map((e) => (
          <li key={e.id}>
            <FadeIn className="grid gap-x-8 gap-y-1 sm:grid-cols-[9rem_1fr]">
              <p className="pt-0.5 text-[0.95rem] text-ash">{e.dates}</p>
              <div>
                <h3 className="text-[1.15rem] font-bold">{e.title}</h3>
                <p className="text-volt-soft">{e.place}</p>
                <p className="mt-2 text-ash">{e.points.join(' ')}</p>
              </div>
            </FadeIn>
          </li>
        ))}
      </ol>
    </section>
  )
}

function Contact() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch { location.href = `mailto:${profile.email}` }
  }
  return (
    <section id="contact" className="mt-16 bg-ink-2 px-5 py-20 text-center">
      <FadeIn>
        <h2 className="heading text-[clamp(1.7rem,3.6vw,2.3rem)]">Have an idea? Let’s engineer it.</h2>
        <p className="mt-3 text-ash">{profile.email}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a className="btn btn-main" href={`mailto:${profile.email}`}>Email me</a>
          <button type="button" className="btn btn-quiet" onClick={copy}>{copied ? <Check size={17} aria-hidden="true" /> : <Copy size={17} aria-hidden="true" />}<span aria-live="polite">{copied ? 'Copied' : 'Copy address'}</span></button>
        </div>
      </FadeIn>
    </section>
  )
}

function Footer() {
  return (
    <footer className="px-5 py-9 text-center text-[0.95rem] text-ash">
      <ul className="flex justify-center gap-4">
        {socialLinks.map((l) => (
          <li key={l.label}><a className="tech grid h-14 w-14 place-items-center rounded-xl bg-ink-2" href={l.href} target="_blank" rel="noreferrer" aria-label={l.label} title={l.label}><TechIcon name={l.label} size={28} /></a></li>
        ))}
        <li><a className="tech grid h-14 w-14 place-items-center rounded-xl bg-ink-2 text-gold" href={`mailto:${profile.email}`} aria-label="Email" title="Email"><Mail size={28} aria-hidden="true" /></a></li>
      </ul>
      <p className="mt-6"><a className="transition-colors hover:text-bone" href="#home">Back to top</a></p>
      <p className="mt-2">© {new Date().getFullYear()} {profile.name}</p>
    </footer>
  )
}

export default function App() {
  const hash = useHash()
  const project = projects.find((p) => hash === `#/work/${p.slug}`)
  useEffect(() => {
    document.title = project ? `${project.title} | ${profile.name}` : `${profile.name} | ${profile.role}`
  }, [project])
  return (
    <MotionConfig reducedMotion="user">
      <Header />
      <main><Intro /><About /><Projects /><Experience /><Contact /></main>
      <Footer />
      {project && <ProjectDialog key={project.slug} project={project} onClose={closeProject} />}
    </MotionConfig>
  )
}
