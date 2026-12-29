import { ArrowDown, ArrowLeft, ArrowRight, BatteryWarning, BusFront, Cloud, Copy, CreditCard, Cpu, KeyRound, Landmark, Leaf, MapPinned, MessagesSquare, MonitorSmartphone, RefreshCw, ScanEye, WifiOff } from 'lucide-react'
import { MotionConfig } from 'motion/react'
import { FadeIn } from './components/FadeIn'
import { TechIcon } from './components/TechIcon'
import { profile, projects } from './data/site'

const project = projects.find((p) => p.slug === 'smart-bus')!
const appRepo = 'https://github.com/benkhlifaaziz148-droid/edubus_mobile'
const img = (name: string) => `/edubus/img/${name}.webp`

const abilities = [
  { Icon: MapPinned, color: '#5fc3e8', title: 'Live bus map', text: 'Parents and the school watch the bus move.' },
  { Icon: CreditCard, color: '#93a2ff', title: 'Card attendance', text: 'One tap records who got on, who got off and when.' },
  { Icon: ScanEye, color: '#ef6a5b', title: 'Drowsiness alarm', text: 'A camera watches the driver’s eyes and sounds a buzzer.' },
  { Icon: Landmark, color: '#dba53f', title: 'Lessons on the road', text: 'Passing a monument creates a lesson and a quiz.' },
  { Icon: Leaf, color: '#5fd0a8', title: 'Driving score', text: 'GPS speeds show speeding and harsh braking.' },
  { Icon: MessagesSquare, color: '#a78bfa', title: 'Live chat', text: 'Parents, the driver and the office share one conversation.' },
]

const layers = [
  { Icon: Cpu, title: 'On the bus', items: ['Raspberry Pi 4, Python', 'SIM808 GPS over serial', 'RFID card reader', 'USB camera and buzzer'] },
  { Icon: Cloud, title: 'In between', items: ['MQTT over TLS for live data', 'HTTPS and JSON for data to keep'] },
  { Icon: Copy, title: 'Server', items: ['PHP API', 'MySQL database', 'Gemini for lessons and quizzes'] },
  { Icon: MonitorSmartphone, title: 'Screens', items: ['Flutter app for parents, students and drivers', 'Web dashboard for the school'] },
]

type Flow = { id: string; title: string; lead: string; steps: string[]; file: string; code: string; image: string; alt: string }
const flows: Flow[] = [
  {
    id: 'gps', title: 'Live position',
    lead: 'Each position takes two paths: a fast one for the map, and a safe one for the history.',
    steps: [
      'The Raspberry Pi reads the SIM808, then waits 2 seconds and reads again.',
      'It publishes the position to the MQTT topic edubus/location. The app and dashboard are subscribed, so the marker moves without reloading.',
      'The broker keeps the last position, so a parent who opens the app sees the bus at once.',
      'The same position is posted to the PHP API, which stores it for the route history and driving score.',
    ],
    file: 'ai/gps.py',
    code: `payload = {
    "busId": self.config["bus_id"],
    "latitude": fix.lat,
    "longitude": fix.lng,
    "speed": fix.speed_kmh,
    ...
}
self.client.publish(topic, json.dumps(payload),
                    qos=0, retain=True)`,
    image: 'a-trip', alt: 'A route from Ariana to Carthage on the dashboard map, with three buses',
  },
  {
    id: 'rfid', title: 'Card attendance',
    lead: 'The bus only sends a card number and a time. The server decides what it means.',
    steps: [
      'The reader sends the card number to the Raspberry Pi, which adds the exact time.',
      'The server finds the student. If their last scan today was “on”, this one is “off”, and the other way round.',
      'A second tap within 20 seconds is ignored.',
      'An unknown card is set aside for the office to assign. It’s never given to a student by guesswork.',
    ],
    file: 'api/rfid_scan.php',
    code: `if ($last && strtotime($when)
    - strtotime($last['dateactivation']) < 20) {
    // same card, read twice: ignored
}
$statut = ($last['statut'] ?? '') === 'montee'
    ? 'descente' : 'montee';`,
    image: 'a-presence', alt: 'The attendance page with boarding and exit times for sample students',
  },
  {
    id: 'driver', title: 'Drowsiness detection',
    lead: 'It runs on the Raspberry Pi, so the buzzer works even without a connection.',
    steps: [
      'OpenCV looks for faces in each camera frame with a Haar cascade. The largest face is the driver.',
      'A second cascade looks for two open eyes inside that face.',
      'After 3 seconds without open eyes, the buzzer sounds.',
      'An alert goes to the office over MQTT, repeated at most every 10 seconds while the eyes stay closed.',
    ],
    file: 'ai/somnolence.py',
    code: `SEUIL = 3.0         # seconds, eyes closed
PERTE_VISAGE = 1.0  # seconds, face lost
RAPPEL = 10.0       # seconds between alerts

duree = t - self.debut
alarme = duree >= SEUIL`,
    image: 'a-alertes', alt: 'The alert center showing a drowsiness alert after 3.02 seconds',
  },
  {
    id: 'lesson', title: 'Lessons from places',
    lead: 'The position of the bus decides when the AI writes, and about what.',
    steps: [
      'For each new position, the server measures the distance to 55 Tunisian monuments with the haversine formula.',
      'The first time a bus enters a monument’s radius, Gemini writes a lesson. A second request turns that lesson into a 7-question quiz, returned as JSON.',
      'The server checks the questions, builds a PDF and assigns the quiz to the students.',
      'If Gemini is unavailable, a simpler lesson is built from the database alone.',
    ],
    file: 'includes/geofencing.php',
    code: `$d = eb_haversine($lat, $lng,
    $m['latitude'], $m['longitude']);

if ($d <= $m['rayon_detection_km']
    && ($best === null
        || $d < $best['distance_km'])) {
    $best = $m + ['distance_km' => $d];
}`,
    image: 'a-geofencing', alt: 'The dashboard map of the monuments that trigger a lesson',
  },
]

const decisions = [
  { Icon: WifiOff, title: 'No network, no lost cards', text: 'Scans are saved on the bus first. When the connection returns they are sent in order, with their original time.' },
  { Icon: BatteryWarning, title: 'A slow server can’t freeze the map', text: 'Saving a position runs in the background. If the last save isn’t finished, the next one is skipped and the live map carries on.' },
  { Icon: Copy, title: 'Nothing is counted twice', text: 'Database locks stop two requests from saving the same position or writing the same lesson at once.' },
  { Icon: RefreshCw, title: 'It reconnects by itself', text: 'The bus and the dashboard retry with growing pauses, up to 30 seconds.' },
  { Icon: ScanEye, title: 'A lost face isn’t a sleeping driver', text: 'If the camera loses the face for more than a second, the timer resets instead of sounding a false alarm.' },
  { Icon: KeyRound, title: 'Only known devices can write', text: 'The bus sends a secret device key with every API request, and its MQTT traffic is encrypted.' },
]

const phones = [
  { image: 'p-bus', title: 'Parent', text: 'Where the bus is now', alt: 'The parent’s live bus map' },
  { image: 'p-presence', title: 'Parent', text: 'On and off times', alt: 'Boarding and exit times of two sample children' },
  { image: 'e-quiz', title: 'Student', text: 'A quiz from the road', alt: 'A quiz question about the Great Mosque of Sousse' },
  { image: 'c-map', title: 'Driver', text: 'Today’s route', alt: 'The driver’s route on a dark map' },
]

function CodeButtons() {
  return (
    <div className="flex flex-wrap justify-center gap-3">
      <a className="btn btn-main tech" href={project.repo!} target="_blank" rel="noreferrer"><TechIcon name="GitHub" size={21} />Bus and website code<span className="sr-only">(opens in a new tab)</span></a>
      <a className="btn btn-quiet tech" href={appRepo} target="_blank" rel="noreferrer"><TechIcon name="GitHub" size={21} />Mobile app code<span className="sr-only">(opens in a new tab)</span></a>
    </div>
  )
}

function Section({ id, title, intro, children }: { id?: string; title: string; intro?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="mx-auto max-w-[68rem] px-5 py-16">
      <FadeIn className="mb-10 text-center">
        <h2 className="heading text-[clamp(1.6rem,3.4vw,2.2rem)]">{title}</h2>
        {intro && <p className="mx-auto mt-4 max-w-[38rem] text-ash">{intro}</p>}
      </FadeIn>
      {children}
    </section>
  )
}

export function EduBusPage() {
  return (
    <MotionConfig reducedMotion="user">
      <header className="mx-auto flex max-w-[68rem] items-center justify-between gap-4 px-5 pt-5">
        <a href="/#/work/smart-bus" className="flex items-center gap-2 py-2 text-ash transition-colors hover:text-bone"><ArrowLeft size={18} aria-hidden="true" />Portfolio</a>
        <a href={project.repo!} target="_blank" rel="noreferrer" className="tech flex items-center gap-2.5 py-2 text-ash transition-colors hover:text-bone"><TechIcon name="GitHub" size={22} />Source code</a>
      </header>

      <main>
        <section className="mx-auto max-w-[68rem] px-5 pb-12 pt-16 text-center">
          <FadeIn>
            <span className="ai-mark mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-volt"><BusFront size={32} aria-hidden="true" /></span>
            <h1 className="heading mt-7 text-[clamp(2rem,5.4vw,3.5rem)]">EduBus</h1>
            <p className="mx-auto mt-5 max-w-[37rem] text-[1.2rem] leading-[1.65] text-bone/90">A smart school bus. It knows <strong>where it is</strong>, <strong>who is on board</strong> and whether <strong>the driver is awake</strong>, and it turns the road into lessons.</p>
            <div className="mt-8"><CodeButtons /></div>
            <p className="mt-4 text-[0.95rem] text-ash">{project.context}</p>
          </FadeIn>
          <div className="mx-auto mt-12 max-w-[56rem]">
            <video className="aspect-video w-full rounded-lg bg-ink-2" controls playsInline preload="none" poster={img('t-home')} aria-label="A day with EduBus, a one-minute cartoon">
              <source src="/edubus/a-day-with-edubus.mp4" type="video/mp4" />
            </video>
            <p className="mt-3 text-[0.95rem] text-ash">A day with EduBus, in one minute. Best with sound.</p>
          </div>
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

        <Section id="architecture" title="How the parts connect" intro="Data leaves the bus in two ways: MQTT for what must be seen now, HTTPS for what must be kept.">
          <FadeIn>
            <ol className="grid items-stretch gap-2 lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr]">
              {layers.map(({ Icon, title, items }, i) => (
                <li key={title} className="contents">
                  {i > 0 && <span className="grid place-items-center py-1 text-volt-soft" aria-hidden="true"><ArrowDown size={22} className="lg:hidden" /><ArrowRight size={22} className="hidden lg:block" /></span>}
                  <div className="tech rounded-lg bg-ink-2 p-5">
                    <Icon size={25} className="text-gold" aria-hidden="true" />
                    <h3 className="mt-3 font-bold">{title}</h3>
                    <ul className="mt-2 space-y-1.5 text-[0.95rem] text-ash">{items.map((t) => <li key={t}>{t}</li>)}</ul>
                  </div>
                </li>
              ))}
            </ol>
          </FadeIn>
        </Section>

        <Section title="Inside the four main features" intro="The code is taken from the project and shortened to the part that matters.">
          <div className="space-y-20">
            {flows.map((f) => (
              <article key={f.id} id={f.id}>
                <FadeIn>
                  <h3 className="heading text-[1.35rem]">{f.title}</h3>
                  <p className="mt-2 max-w-[40rem] text-[1.08rem]">{f.lead}</p>
                </FadeIn>
                <div className="mt-6 grid gap-8 lg:grid-cols-2">
                  <ol className="space-y-4 border-l-2 border-volt pl-6 text-ash">
                    {f.steps.map((s) => <li key={s}>{s}</li>)}
                  </ol>
                  <figure className="min-w-0 self-start rounded-lg bg-ink-2">
                    <figcaption className="px-5 pt-4 text-[0.9rem] text-volt-soft">{f.file}</figcaption>
                    <pre tabIndex={0} className="overflow-x-auto px-5 pb-5 pt-3 text-[0.86rem] leading-[1.7]"><code>{f.code}</code></pre>
                  </figure>
                </div>
                <a href={img(f.image)} target="_blank" rel="noreferrer" className="mt-8 block"><img src={img(f.image)} alt={`${f.alt} (opens full size in a new tab)`} width={1440} height={900} loading="lazy" className="h-auto w-full rounded-lg opacity-90" /></a>
              </article>
            ))}
          </div>
        </Section>

        <Section title="Built for a real road" intro="A bus loses signal, cards get tapped twice and servers slow down. These choices deal with that.">
          <ul className="mx-auto grid max-w-[58rem] gap-x-12 gap-y-9 sm:grid-cols-2">
            {decisions.map(({ Icon, title, text }) => (
              <li key={title}><FadeIn className="tech flex gap-4"><Icon size={26} className="mt-0.5 shrink-0 text-gold" aria-hidden="true" /><div><h3 className="font-bold">{title}</h3><p className="mt-1 text-ash">{text}</p></div></FadeIn></li>
            ))}
          </ul>
        </Section>

        <Section title="One app, three roles" intro="The Flutter app opens a different space for each person. The school uses the web dashboard.">
          <ul className="grid grid-cols-2 gap-x-5 gap-y-9 lg:grid-cols-4">
            {phones.map((p) => (
              <li key={p.image}><figure>
                <img src={img(p.image)} alt={p.alt} width={560} height={1176} loading="lazy" className="h-auto w-full rounded-2xl opacity-90" />
                <figcaption className="mt-3"><span className="font-semibold">{p.title}</span><br /><span className="text-ash">{p.text}</span></figcaption>
              </figure></li>
            ))}
          </ul>
        </Section>
      </main>

      <section className="mt-12 bg-ink-2 px-5 py-20" aria-labelledby="stack">
        <div className="mx-auto max-w-[56rem] text-center">
          <h2 id="stack" className="heading text-[clamp(1.6rem,3.4vw,2.2rem)]">Built with</h2>
          <ul className="mt-10 flex flex-wrap justify-center gap-2.5">
            {project.tech.map((t) => <li key={t} className="tech flex items-center gap-2.5 rounded-lg bg-ink px-3.5 py-2.5"><TechIcon name={t} size={23} />{t}</li>)}
          </ul>
          <div className="mt-11"><CodeButtons /></div>
          <p className="mx-auto mt-8 max-w-[40rem] text-[0.95rem] text-ash">The screens are the real website and app, in French, filled with sample data: every name, score and time is made up. Maps © OpenStreetMap contributors, dark map © CARTO.</p>
        </div>
      </section>
      <footer className="px-5 py-9 text-center text-[0.95rem] text-ash">Made by <a className="text-bone underline underline-offset-4" href="/">{profile.name}</a></footer>
    </MotionConfig>
  )
}
