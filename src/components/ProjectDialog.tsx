import { ArrowUpRight, Download, X } from 'lucide-react'
import { useLayoutEffect, useRef } from 'react'
import { profile, type Project } from '@/data/site'
import { DemoLogin } from './DemoLogin'
import { TechIcon } from './TechIcon'
import { ProjectVisual } from '@/visuals'

/** Native <dialog>: focus trapping, Escape and focus return come for free. */
export function ProjectDialog({ project: p, onClose }: { project: Project; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  const links = [
    { label: 'Open the site', href: p.demo },
    { label: 'Project page', href: p.page },
    { label: 'GitHub', href: p.repo },
  ].filter((l): l is { label: string; href: string } => Boolean(l.href))
  // Layout effect: its cleanup runs while the dialog is still in the page, so focus can return to the card.
  useLayoutEffect(() => {
    const dialog = ref.current!
    dialog.showModal()
    document.documentElement.style.overflow = 'hidden'
    return () => { dialog.close(); document.documentElement.style.overflow = '' }
  }, [])

  return (
    <dialog ref={ref} aria-labelledby="project-title" onCancel={(e) => { e.preventDefault(); onClose() }} onClick={(e) => e.target === ref.current && onClose()}
      className="project-dialog m-auto max-h-[88dvh] w-[min(46rem,calc(100vw-1.5rem))] overflow-y-auto overscroll-contain rounded-lg bg-ink-2 text-bone">
      <div className="sticky top-0 z-10 flex h-0 justify-end">
        <button type="button" onClick={onClose} aria-label="Close project" className="mr-3 mt-3 grid h-11 w-11 place-items-center rounded-full bg-ink text-bone transition-colors hover:bg-volt"><X size={20} aria-hidden="true" /></button>
      </div>
      {p.images
        ? <img src={p.images[0].src} alt={p.images[0].alt} className="block w-full opacity-90" />
        : <div className="aspect-[2.2/1] opacity-75"><ProjectVisual slug={p.slug} /></div>}
      <div className="space-y-9 p-6 sm:p-10">
        <header>
          <h2 id="project-title" className="heading text-[1.9rem]">{p.title}</h2>
          <p className="mt-1 text-ash">{p.context}</p>
          <p className="mt-5">{p.overview}</p>
          {links.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-3">
              {links.map((l, i) => <a key={l.label} className={`btn ${i === 0 ? 'btn-main' : 'btn-quiet'}`} href={l.href} target="_blank" rel="noreferrer">{l.label} <ArrowUpRight size={18} aria-hidden="true" /><span className="sr-only">(opens in a new tab)</span></a>)}
              {p.download && <a className="btn btn-quiet" href={p.download}>Download <Download size={17} aria-hidden="true" /></a>}
            </div>
          )}
          {p.login && <DemoLogin {...p.login} />}
        </header>
        <section>
          <h3 className="sub">Built with</h3>
          <ul className="flex flex-wrap gap-2.5">
            {p.tech.map((t) => <li key={t} className="tech flex items-center gap-2.5 rounded-lg bg-ink px-3 py-2 text-[0.95rem]"><TechIcon name={t} size={22} />{t}</li>)}
          </ul>
        </section>
        <div className="grid gap-7 sm:grid-cols-2">
          <section><h3 className="sub">Problem</h3><p className="text-ash">{p.problem}</p></section>
          <section><h3 className="sub">Solution</h3><p className="text-ash">{p.solution}</p></section>
        </div>
        <section>
          <h3 className="sub">Features</h3>
          <ul className="list-disc space-y-1.5 pl-5 text-ash marker:text-volt-soft">{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
        </section>
        {p.images && (
          <section>
            <h3 className="sub">Screenshots</h3>
            <div className={`grid gap-4 ${p.portrait ? 'grid-cols-2 sm:grid-cols-4' : 'sm:grid-cols-2'}`}>{p.images.slice(1).map((i) => <a key={i.src} href={i.src} target="_blank" rel="noreferrer"><img src={i.src} alt={`${i.alt} (opens full size in a new tab)`} loading="lazy" className="w-full rounded" /></a>)}</div>
          </section>
        )}
        <section>
          <h3 className="sub">Architecture</h3>
          <ol className="space-y-3 border-l-2 border-volt pl-5">
            {p.architecture.map((a) => <li key={a.label}><span className="font-semibold">{a.label}</span><br /><span className="text-ash">{a.detail}</span></li>)}
          </ol>
        </section>
        <section>
          <h3 className="sub">Challenges</h3>
          <ul className="list-disc space-y-1.5 pl-5 text-ash marker:text-volt-soft">{p.challenges.map((c) => <li key={c}>{c}</li>)}</ul>
        </section>
        <section><h3 className="sub">Result</h3><p>{p.result}</p></section>
        {!p.images && (
          <footer className="flex flex-wrap items-center gap-x-5 gap-y-4">
            {!p.repo && !p.demo && <a className="btn btn-main" href={`mailto:${profile.email}?subject=${encodeURIComponent(`About ${p.title}`)}`}>Ask about this project</a>}
            <p className="text-[0.9rem] text-ash">The image is an illustration.</p>
          </footer>
        )}
      </div>
    </dialog>
  )
}
