import { ArrowLeft, BellRing, CalendarSync, ChartPie, Download, FileJson, Gauge, Landmark, Search, Wallet } from 'lucide-react'
import { MotionConfig } from 'motion/react'
import { FadeIn } from './components/FadeIn'
import { TechIcon } from './components/TechIcon'
import { profile, projects } from './data/site'

const project = projects.find((p) => p.slug === 'masroufi')!

const abilities = [
  { Icon: Gauge, color: '#dba53f', title: 'Monthly budgets', text: 'Set a limit per category and see how close you are.' },
  { Icon: BellRing, color: '#ef6a5b', title: 'One clear alert', text: 'You are notified once when a budget is exceeded, not every time you spend.' },
  { Icon: CalendarSync, color: '#93a2ff', title: 'Recurring payments', text: 'Rent, salary and subscriptions are recorded when they are due.' },
  { Icon: ChartPie, color: '#5fd0a8', title: 'Statistics', text: 'See each category’s share and how your balance moved.' },
  { Icon: Landmark, color: '#5fc3e8', title: 'Several accounts', text: 'Follow your bank, cash and savings, with transfers between them.' },
  { Icon: Search, color: '#a78bfa', title: 'Search and filters', text: 'Find a transaction by text, category or date.' },
]
const shots = [
  { title: 'Overview', text: 'Your balance, the month’s totals and budget warnings.' },
  { title: 'Statistics', text: 'Where the month’s money went, by category.' },
  { title: 'Budgets', text: 'What is spent and what is left.' },
  { title: 'History', text: 'Every transaction, grouped by day.' },
]
const decisions = [
  { title: 'Money is never a decimal number', text: 'Amounts are stored as whole thousandths, so totals are exact and the Tunisian dinar keeps its three decimals.' },
  { title: 'A payment can’t be recorded twice', text: 'The app checks about every 12 hours and each time it opens. The database refuses a due date that already exists.' },
  { title: 'A bad backup changes nothing', text: 'The JSON file is checked first, then everything is replaced in one database transaction.' },
]
const steps = [
  { title: 'Download the APK', text: 'Open this page on your Android phone and tap the button.' },
  { title: 'Allow the install', text: 'Android asks you to allow apps from your browser, because this one isn’t on Google Play.' },
  { title: 'Create your user', text: 'Tap + and type a name. There is no account or password.' },
  { title: 'Add a first expense', text: 'Tap Ajouter, enter an amount and pick a category.' },
]

const DownloadButton = () => <a className="btn btn-main" href={project.download} download><Download size={19} aria-hidden="true" />Download the APK</a>

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mx-auto max-w-[68rem] px-5 py-16">
      <FadeIn><h2 className="heading mb-10 text-center text-[clamp(1.6rem,3.4vw,2.2rem)]">{title}</h2></FadeIn>
      {children}
    </section>
  )
}

export function MasroufiPage() {
  return (
    <MotionConfig reducedMotion="user">
      <header className="mx-auto flex max-w-[68rem] items-center justify-between gap-4 px-5 pt-5">
        <a href="/" className="flex items-center gap-2 py-2 text-ash transition-colors hover:text-bone"><ArrowLeft size={18} aria-hidden="true" />Portfolio</a>
        <a href={project.repo!} target="_blank" rel="noreferrer" className="tech flex items-center gap-2.5 py-2 text-ash transition-colors hover:text-bone"><TechIcon name="GitHub" size={22} />Source code</a>
      </header>

      <main>
        <section className="mx-auto max-w-[68rem] px-5 pb-12 pt-16 text-center">
          <FadeIn>
            <span className="ai-mark mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-volt"><Wallet size={32} aria-hidden="true" /></span>
            <h1 className="heading mt-7 text-[clamp(2rem,5.4vw,3.5rem)]">Masroufi</h1>
            <p className="mx-auto mt-5 max-w-[36rem] text-[1.2rem] leading-[1.65] text-bone/90">Know where your money goes. Follow expenses, income and budgets in an app that <strong>keeps your data on your phone</strong>.</p>
            <div className="mt-8 flex justify-center"><DownloadButton /></div>
            <p className="mt-4 text-[0.95rem] text-ash">Android 7.0 or later. 14 MB. The app is in French.</p>
          </FadeIn>
          <FadeIn className="mx-auto mt-12 max-w-[56rem]"><img src={project.images![0].src} alt={project.images![0].alt} width={1280} height={720} className="h-auto w-full rounded-lg" /></FadeIn>
        </section>

        <Section title="What it does">
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {abilities.map(({ Icon, color, title, text }) => (
              <li key={title}><FadeIn className="h-full"><div className="tech h-full rounded-lg bg-ink-2 p-6">
                <Icon size={28} color={color} strokeWidth={1.9} aria-hidden="true" />
                <h3 className="mt-4 text-[1.1rem] font-bold">{title}</h3>
                <p className="mt-1 text-ash">{text}</p>
              </div></FadeIn></li>
            ))}
          </ul>
        </Section>

        <Section title="Inside the app">
          <ul className="grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-4">
            {shots.map((s, i) => {
              const image = project.images![i + 1]
              return (
                <li key={s.title}><FadeIn><figure>
                  <a href={image.src} target="_blank" rel="noreferrer"><img src={image.src} alt={`${image.alt} (opens full size in a new tab)`} width={540} height={1212} loading="lazy" className="h-auto w-full rounded-2xl" /></a>
                  <figcaption className="mt-4"><span className="font-semibold">{s.title}</span><br /><span className="text-ash">{s.text}</span></figcaption>
                </figure></FadeIn></li>
              )
            })}
          </ul>
          <p className="mt-8 text-center text-[0.95rem] text-ash">The names and amounts are made up.</p>
        </Section>

        <Section title="How it’s built">
          <ol className="mx-auto max-w-[40rem] space-y-5 border-l-2 border-volt pl-6">
            {project.architecture.map((a) => <li key={a.label}><h3 className="font-bold">{a.label}</h3><p className="text-ash">{a.detail}</p></li>)}
          </ol>
          <ul aria-label="Built with" className="mt-10 flex flex-wrap justify-center gap-2.5">
            {project.tech.map((t) => <li key={t} className="tech flex items-center gap-2.5 rounded-lg bg-ink-2 px-3.5 py-2.5"><TechIcon name={t} size={23} />{t}</li>)}
          </ul>
          <ul className="mt-14 grid gap-x-10 gap-y-8 md:grid-cols-3">
            {decisions.map((d) => <li key={d.title}><FadeIn><h3 className="font-bold">{d.title}</h3><p className="mt-1 text-ash">{d.text}</p></FadeIn></li>)}
          </ul>
        </Section>
      </main>

      <section className="mt-12 bg-ink-2 px-5 py-20" aria-labelledby="start">
        <div className="mx-auto max-w-[56rem]">
          <h2 id="start" className="heading text-center text-[clamp(1.6rem,3.4vw,2.2rem)]">Get started</h2>
          <ol className="mt-10 grid gap-x-12 gap-y-7 sm:grid-cols-2">
            {steps.map((s, i) => <li key={s.title} className="flex gap-4"><span className="heading w-6 shrink-0 text-[1.25rem] text-volt-soft" aria-hidden="true">{i + 1}</span><div><h3 className="font-bold">{s.title}</h3><p className="text-ash">{s.text}</p></div></li>)}
          </ol>
          <div className="mt-11 flex justify-center"><DownloadButton /></div>
          <p className="mx-auto mt-8 flex max-w-[40rem] items-start justify-center gap-3 text-[0.95rem] text-ash"><FileJson size={20} className="mt-0.5 shrink-0 text-gold" aria-hidden="true" />Uninstalling the app can erase your data. Export a backup from Réglages first.</p>
        </div>
      </section>
      <footer className="px-5 py-9 text-center text-[0.95rem] text-ash">Made by <a className="text-bone underline underline-offset-4" href="/">{profile.name}</a></footer>
    </MotionConfig>
  )
}
