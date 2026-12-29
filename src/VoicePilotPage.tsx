import { AppWindow, ArrowLeft, Download, FileText, Hand, ListChecks, LockKeyhole, Mail, Mic, MicOff, MousePointerClick, Music, ShieldCheck } from 'lucide-react'
import { MotionConfig } from 'motion/react'
import { FadeIn } from './components/FadeIn'
import { TechIcon } from './components/TechIcon'
import { profile, projects } from './data/site'

const project = projects.find((p) => p.slug === 'voicepilot')!

const abilities = [
  { Icon: AppWindow, color: '#5fc3e8', title: 'Open and search', say: 'Open Google and search Python' },
  { Icon: Mail, color: '#ef6a5b', title: 'Handle email', say: 'Read my last email' },
  { Icon: FileText, color: '#93a2ff', title: 'Write documents', say: 'Open Word and write an article about the sea' },
  { Icon: Music, color: '#5fd0a8', title: 'Control music', say: 'Put on some calm music' },
  { Icon: MousePointerClick, color: '#dba53f', title: 'Use what’s on screen', say: 'Click on the second result' },
  { Icon: ListChecks, color: '#a78bfa', title: 'Combine steps', say: 'Check my unread emails, then play some jazz' },
]
const safety = [
  { Icon: LockKeyhole, title: 'Off until you allow it', text: 'You choose which apps and abilities it may use. Everything starts switched off.' },
  { Icon: Hand, title: 'It asks first', text: 'Before sending an email, closing an app or locking the PC, it waits for your yes. You can answer by voice.' },
  { Icon: ShieldCheck, title: 'Only known actions', text: 'The AI picks from a fixed list. It never runs commands of its own, or types into password and card boxes.' },
  { Icon: MicOff, title: 'You can see it listening', text: 'A sign shows whenever the microphone is on, and recordings are discarded once they become text.' },
]
const steps = [
  { title: 'Install it', text: 'Run the setup file. It doesn’t need administrator rights.' },
  { title: 'Get the speech model', text: 'Open Voice Assistant and download it once (148 MB).' },
  { title: 'Choose your apps', text: 'Turn VoicePilot on, then allow the apps it may use.' },
  { title: 'Speak', text: 'Click the microphone, or press Ctrl + Space in its window.' },
]

const DownloadButton = () => <a className="btn btn-main" href={project.download}><Download size={19} aria-hidden="true" />Download for Windows</a>

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mx-auto max-w-[68rem] px-5 py-16">
      <FadeIn><h2 className="heading mb-10 text-center text-[clamp(1.6rem,3.4vw,2.2rem)]">{title}</h2></FadeIn>
      {children}
    </section>
  )
}

function Shot({ index, title, text }: { index: number; title: string; text: string }) {
  const image = project.images![index]
  return (
    <FadeIn>
      <figure>
        <img src={image.src} alt={image.alt} loading="lazy" className="w-full rounded-lg opacity-90" />
        <figcaption className="mt-4"><span className="font-semibold">{title}</span><br /><span className="text-ash">{text}</span></figcaption>
      </figure>
    </FadeIn>
  )
}

export function VoicePilotPage() {
  return (
    <MotionConfig reducedMotion="user">
      <header className="mx-auto flex max-w-[68rem] items-center justify-between gap-4 px-5 pt-5">
        <a href="/" className="flex items-center gap-2 py-2 text-ash transition-colors hover:text-bone"><ArrowLeft size={18} aria-hidden="true" />Portfolio</a>
        <a href={project.repo!} target="_blank" rel="noreferrer" className="tech flex items-center gap-2.5 py-2 text-ash transition-colors hover:text-bone"><TechIcon name="GitHub" size={22} />Source code</a>
      </header>

      <main>
        <section className="mx-auto max-w-[68rem] px-5 pb-12 pt-16 text-center">
          <FadeIn>
            <span className="ai-mark mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-volt"><Mic size={32} aria-hidden="true" /></span>
            <h1 className="heading mt-7 text-[clamp(2rem,5.4vw,3.5rem)]">VoicePilot AI</h1>
            <p className="mx-auto mt-5 max-w-[36rem] text-[1.2rem] leading-[1.65] text-bone/90">Tell your PC what you need. This voice agent plans the steps, asks your permission and <strong>gets them done</strong>.</p>
            <div className="mt-8 flex justify-center"><DownloadButton /></div>
            <p className="mt-4 text-[0.95rem] text-ash">Windows 10 and 11, 64-bit. 79 MB.</p>
          </FadeIn>
          <FadeIn className="mx-auto mt-12 max-w-[56rem]"><img src={project.images![0].src} alt={project.images![0].alt} width={1280} height={720} className="h-auto w-full rounded-lg opacity-90" /></FadeIn>
        </section>

        <Section title="What you can ask">
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {abilities.map(({ Icon, color, title, say }) => (
              <li key={title}><FadeIn className="h-full"><div className="tech h-full rounded-lg bg-ink-2 p-6">
                <Icon size={28} color={color} strokeWidth={1.9} aria-hidden="true" />
                <h3 className="mt-4 text-[1.1rem] font-bold">{title}</h3>
                <p className="mt-1 text-ash">“{say}”</p>
              </div></FadeIn></li>
            ))}
          </ul>
        </Section>

        <Section title="You stay in control">
          <ul className="mx-auto grid max-w-[56rem] gap-x-12 gap-y-9 sm:grid-cols-2">
            {safety.map(({ Icon, title, text }) => (
              <li key={title}><FadeIn className="tech flex gap-4"><Icon size={26} className="mt-0.5 shrink-0 text-gold" aria-hidden="true" /><div><h3 className="font-bold">{title}</h3><p className="mt-1 text-ash">{text}</p></div></FadeIn></li>
            ))}
          </ul>
          <div className="mt-14 grid gap-8 sm:grid-cols-2">
            <Shot index={1} title="Permissions" text="Each ability has its own switch." />
            <Shot index={2} title="Approval" text="You see the whole email before it’s sent." />
          </div>
        </Section>

        <Section title="How it works">
          <ol className="mx-auto max-w-[40rem] space-y-5 border-l-2 border-volt pl-6">
            {project.architecture.map((a) => <li key={a.label}><h3 className="font-bold">{a.label}</h3><p className="text-ash">{a.detail}</p></li>)}
          </ol>
          <p className="mx-auto mt-8 max-w-[40rem] text-ash">For longer requests the agent picks one step, checks its real result, then picks the next.</p>
          <ul aria-label="Built with" className="mt-10 flex flex-wrap justify-center gap-2.5">
            {project.tech.map((t) => <li key={t} className="tech flex items-center gap-2.5 rounded-lg bg-ink-2 px-3.5 py-2.5"><TechIcon name={t} size={23} />{t}</li>)}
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
          <div className="mx-auto mt-8 max-w-[40rem] space-y-3 text-center text-[0.95rem] text-ash">
            <p>The app isn’t code-signed yet, so Windows may warn about an unknown publisher.</p>
            <p>Simple commands are understood on your PC. Requests that need thinking are sent as text to Google Gemini, including the emails they involve. You can turn this off in Settings.</p>
          </div>
        </div>
      </section>
      <footer className="px-5 py-9 text-center text-[0.95rem] text-ash">Made by <a className="text-bone underline underline-offset-4" href="/">{profile.name}</a></footer>
    </MotionConfig>
  )
}
