/**
 * All site content lives here. Everything is taken from the CV or the brief:
 * keep it that way, and leave a link `null` until it really exists.
 */
export const profile = {
  name: 'Mohamed Aziz Ben Khalifa',
  shortName: 'Aziz Ben Khalifa',
  role: 'AI, full-stack and embedded developer',
  city: 'Tunis',
  timeZone: 'Africa/Tunis',
  /** Set to false to switch the availability indicator off everywhere. */
  available: true,
  email: 'benkhlifaaziz148@gmail.com',
  linkedin: 'https://www.linkedin.com/in/ben-khalifa-mohamed-aziz-4a7aa5247/',
  /** Add your GitHub profile URL and it appears in contact and footer. */
  github: 'https://github.com/benkhlifaaziz148-droid' as string | null,
  /** Any other professional profiles: { label, href } */
  otherLinks: [] as { label: string; href: string }[],
}

export const socialLinks = [
  { label: 'LinkedIn', href: profile.linkedin },
  ...(profile.github ? [{ label: 'GitHub', href: profile.github }] : []),
  ...profile.otherLinks,
]

export const nav = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
]

/** Tools by discipline. Logos are matched by name in components/TechIcon. */
export const stack = [
  { title: 'AI engineering', tools: ['Python', 'FastAPI', 'LLM', 'LangChain', 'LangGraph', 'RAG', 'Agentic AI', 'n8n', 'Gemini', 'OpenCV'] },
  { title: 'Full-stack', tools: ['React', 'JavaScript', 'Node.js', 'PHP', 'MySQL', 'MongoDB', 'Firebase'] },
  { title: 'Mobile', tools: ['Flutter', 'Dart', 'Kotlin', 'Jetpack Compose'] },
  { title: 'Embedded & IoT', tools: ['C/C++', 'ESP32', 'Raspberry Pi', 'STM32', 'Arduino', 'MQTT', 'Bluetooth', 'NFC', 'Node-RED'] },
]

export type Category = 'IoT' | 'Web' | 'AI' | 'Mobile'

export type Project = {
  slug: string
  title: string
  subtitle: string
  context: string
  categories: Category[]
  summary: string
  tech: string[]
  overview: string
  problem: string
  solution: string
  architecture: { label: string; detail: string }[]
  features: string[]
  challenges: string[]
  result: string
  /** Real screenshots, first one on the card. Without them a drawing is shown. */
  images?: { src: string; alt: string }[]
  /** The screenshots after the first are phone screens, shown four in a row. */
  portrait?: boolean
  /** Direct link to the installer. */
  download?: string
  /** The project's own page on this site. */
  page?: string
  /** Shared test account for the live site. Public: never a real person's login. */
  login?: { email: string; password: string }
  repo: string | null
  demo: string | null
}

export const projects: Project[] = [
  {
    slug: 'voicepilot', title: 'VoicePilot AI', subtitle: 'A voice agent that controls your PC',
    context: 'Personal project, 2026', categories: ['AI'],
    summary: 'Speak a request and the agent plans the steps, asks permission and does them on Windows.',
    tech: ['Python', 'LangGraph', 'LangChain', 'Gemini', 'Whisper', 'PySide6', 'SQLite'],
    images: [
      { src: '/projects/voicepilot-1.webp', alt: 'VoicePilot listening to a spoken command' },
      { src: '/projects/voicepilot-2.webp', alt: 'The permissions page, where each ability is switched on or off' },
      { src: '/projects/voicepilot-3.webp', alt: 'An email waiting for approval by voice' },
    ],
    overview: 'A Windows assistant that turns spoken requests into desktop actions: opening apps, searching the web, answering email, writing Word documents and controlling music. It acts only within the permissions you grant.',
    problem: 'A voice assistant is only useful if it can act on your computer, and only safe if it can’t act without your consent.',
    solution: 'A LangGraph agent picks one step, sees its real result, then picks the next. Every step passes the same permission checks, and sensitive ones wait for a spoken yes.',
    architecture: [
      { label: 'Listen', detail: 'Whisper turns speech into text on the PC, with Gemini as an option' },
      { label: 'Think', detail: 'Simple commands are understood locally, complex ones go to the LLM' },
      { label: 'Authorize', detail: 'Permissions are checked, then confirmed out loud when needed' },
      { label: 'Act', detail: 'The step runs from a fixed list of allowed actions, and its result is verified' },
    ],
    features: ['Multi-step requests in natural language', 'Approval by voice for email and other sensitive actions', 'Separate permissions for every app', 'Follow-up commands that remember the context', 'Basic commands work without the online AI'],
    challenges: ['Giving an AI real control of a computer without ever letting it run arbitrary commands.', 'Handling approvals by voice, where only a clear yes may count.'],
    result: 'A working Windows app with its own installer. All 535 automated tests passed in the December 2026 test report.',
    repo: 'https://github.com/benkhlifaaziz148-droid/voicepilot-ai', demo: null,
    download: 'https://github.com/benkhlifaaziz148-droid/voicepilot-ai/releases/latest/download/VoicePilot-AI-Setup.exe',
    page: '/voicepilot.html',
  },
  {
    slug: 'study-connect', title: 'StudyConnect', subtitle: 'A student network with a RAG assistant',
    context: 'Web development module, MPDAM master’s, 2026/2027', categories: ['AI', 'Web'],
    summary: 'Study groups, shared resources, live chat and an AI that answers from the group’s own documents.',
    tech: ['React', 'Symfony', 'FastAPI', 'Gemini', 'Chroma', 'MySQL', 'Mercure', 'Docker'],
    images: [
      { src: '/projects/studyconnect-1.webp', alt: 'The study groups page in StudyConnect' },
      { src: '/projects/studyconnect-2.webp', alt: 'A live group conversation' },
      { src: '/projects/studyconnect-3.webp', alt: 'The shared events calendar' },
    ],
    overview: 'A social network for students at ISET Radès. They form study groups, share course material, chat live and plan events, with an AI assistant that has read their group’s documents.',
    problem: 'Students need a shared place to find a group, keep its documents together and get answers from them.',
    solution: 'One web app for groups, resources, chat and events. The assistant searches only the documents a student has access to, then answers with its sources.',
    architecture: [
      { label: 'Interface', detail: 'React single-page application' },
      { label: 'API', detail: 'Symfony REST API with JWT authentication and MySQL' },
      { label: 'Real time', detail: 'Mercure pushes messages and notifications' },
      { label: 'AI service', detail: 'FastAPI service using Chroma for search and Gemini for answers' },
    ],
    features: ['AI answers with sources from PDF, Word and PowerPoint files', 'Live group chat and notifications', 'Shared resources with tags, likes and comments', 'Events that sync with Google Calendar', 'Admin space for statistics and moderation'],
    challenges: ['Cutting documents into meaningful parts, so the model marks where each one begins but never rewrites the text.', 'Removing access to a document’s content as soon as a student leaves the group.'],
    result: 'All seven feature sprints are complete, along with the AI assistant and admin space, and the site is online.',
    repo: 'https://github.com/benkhlifaaziz148-droid/study-connect', demo: 'https://studyconnect.denmarkeast.cloudapp.azure.com',
  },
  {
    slug: 'smart-bus', title: 'EduBus', subtitle: 'A smart school bus platform',
    context: 'End-of-studies project at Lifeye, 2025 – 2026', categories: ['AI', 'Web', 'Mobile', 'IoT'],
    summary: 'Live GPS, RFID attendance, driver drowsiness detection and AI lessons triggered by location, in one system.',
    tech: ['Raspberry Pi 4', 'SIM808', 'RC522', 'MQTT / HiveMQ', 'PHP', 'MySQL', 'OpenCV', 'Gemini API', 'Flutter'],
    images: [
      { src: '/edubus/img/a-dashboard.webp', alt: 'The EduBus dashboard with sample data: buses on the map and recent alerts' },
      { src: '/edubus/img/a-trip.webp', alt: 'A planned route from Ariana to Carthage on the live map' },
      { src: '/edubus/img/a-presence.webp', alt: 'The attendance page, filled in by card taps, with made-up students' },
      { src: '/edubus/img/a-eco.webp', alt: 'Speeds and driving scores for each driver, with sample data' },
      { src: '/edubus/img/a-geofencing.webp', alt: 'The map of monuments that trigger a lesson and a quiz' },
    ],
    overview: 'A complete IoT ecosystem for the school run. Hardware on the bus, a cloud backend, a mobile app for families and a web dashboard for the school all share the same live picture.',
    problem: 'Once a school bus leaves, parents and staff lose sight of it. They can’t see where it is, who is on board, or whether the driver is alert.',
    solution: 'Put the sensing on the bus and publish every event as it happens. Parents see in the app when a child boards or leaves, the school sees the route live, and the driver is warned before tiredness turns into an incident.',
    architecture: [
      { label: 'On the bus', detail: 'Raspberry Pi 4 with SIM808 GPS, RC522 reader, USB camera and buzzer' },
      { label: 'Transport', detail: 'Positions published over MQTT through HiveMQ' },
      { label: 'Backend', detail: 'PHP and MySQL store routes, attendance and incidents' },
      { label: 'Intelligence', detail: 'OpenCV for drowsiness, Gemini API for lesson content' },
      { label: 'Clients', detail: 'Flutter app and web dashboard' },
    ],
    features: [
      'Real-time GPS tracking in the app and on the dashboard',
      'RFID attendance, with every boarding and exit shown in the parents’ app',
      'Real-time drowsiness detection that sounds a buzzer and logs the incident to an admin alert center',
      'Geofences that trigger quizzes and learning content generated by Gemini',
    ],
    challenges: [
      'Four subsystems with different rhythms, from a continuous camera feed to an occasional card tap, had to work as one product.',
      'A drowsiness alert only matters if it is immediate, so detection and buzzer had to respond in real time.',
      'Location had to become a trigger for content, not only a dot on a map.',
    ],
    result: 'An integrated platform covering embedded hardware, cloud, mobile and web, built as my end-of-studies project.',
    repo: 'https://github.com/benkhlifaaziz148-droid/edubus', demo: null, page: '/edubus/',
  },
  {
    slug: 'masroufi', title: 'Masroufi', subtitle: 'A private expense tracker for Android',
    context: 'Android course project, 2027', categories: ['Mobile'],
    summary: 'Expenses, income, budgets and recurring payments in an offline app that keeps your data on your phone.',
    tech: ['Kotlin', 'Jetpack Compose', 'Room', 'SQLite', 'WorkManager', 'DataStore'],
    portrait: true,
    images: [
      { src: '/masroufi/cover.webp', alt: 'Three Masroufi screens: the overview, the statistics and the budgets' },
      { src: '/masroufi/home.webp', alt: 'The overview, with the balance, monthly totals and budget warnings' },
      { src: '/masroufi/stats.webp', alt: 'A ring chart of the month’s expenses by category' },
      { src: '/masroufi/budgets.webp', alt: 'Budgets by category, some close to their limit' },
      { src: '/masroufi/history.webp', alt: 'The transaction history, grouped by day' },
    ],
    overview: 'An Android app for following daily spending. It records expenses and income, handles the payments that come back every month and shows what is left in each budget. Everything is stored on the phone, with no account or server.',
    problem: 'Small expenses are easy to forget, and many budget apps ask you to send your finances to someone else’s server.',
    solution: 'A fully local app that never asks for internet access. Entries take a few taps, recurring payments record themselves and a notification tells you when a budget is exceeded.',
    architecture: [
      { label: 'Screens', detail: 'Jetpack Compose interface that only displays state, with charts drawn on Canvas' },
      { label: 'ViewModels', detail: 'Keep each screen’s state and validate the forms' },
      { label: 'Repository', detail: 'The single way in to a user’s data, used by every screen' },
      { label: 'Storage', detail: 'Room and SQLite, with one database per user. Settings are in DataStore' },
      { label: 'Background', detail: 'WorkManager records recurring payments, even when the app is closed' },
    ],
    features: ['Monthly budgets with a notification when one is exceeded', 'Weekly, monthly and yearly payments recorded automatically', 'Several accounts, with transfers that don’t distort the totals', 'Statistics by category and a balance curve', 'CSV export, and full backup and restore in JSON', 'Six currencies, and light and dark themes'],
    challenges: ['Recording recurring payments exactly once, even if the phone was off on the due date.', 'Keeping totals exact with a currency that has three decimals, so amounts are whole numbers and never floating point.'],
    result: 'A working app you can install on Android 7.0 or later. All 19 unit tests pass.',
    repo: 'https://github.com/benkhlifaaziz148-droid/Masroufi', demo: null,
    download: '/masroufi/Masroufi.apk', page: '/masroufi/',
  },
  {
    slug: 'rfid-access', title: 'Access & Productivity', subtitle: 'RFID tracking with a live web console',
    context: 'Internship at Dataraise, 2025', categories: ['IoT', 'Web'],
    summary: 'Badge readers on ESP boards feeding a role-based dashboard with logs, statistics and access levels.',
    tech: ['ESP32', 'ESP8266', 'RC522', 'PHP', 'MySQL'],
      overview: 'An access and productivity tracking system. Staff badge in on an RFID reader and the operations team sees logs, statistics and access levels in real time.',
    problem: 'The operations team was tracking access by hand.',
    solution: 'ESP32 and ESP8266 boards with RC522 readers capture each badge. A PHP and MySQL dashboard with user roles turns those events into something the team can read.',
    architecture: [
      { label: 'Badge', detail: 'RFID card read by an RC522 module' },
      { label: 'Controller', detail: 'ESP32 / ESP8266 sends the event over the network' },
      { label: 'Database', detail: 'MySQL stores logs, users and access levels' },
      { label: 'Console', detail: 'PHP dashboard with role management' },
    ],
    features: ['Real-time access logs', 'Statistics view for the operations team', 'Access levels per user', 'Role management inside the dashboard'],
    challenges: [
      'Hardware events and the web interface had to agree on who was allowed where.',
      'The dashboard had to work for people who would never touch the hardware.',
    ],
    result: 'The dashboard removed manual tracking for the operations team.',
    repo: null, demo: null,
  },
  {
    slug: 'inventory', title: 'Event Inventory', subtitle: 'Equipment management for an events company',
    context: 'Internship at Millesima Events, 2024', categories: ['Web'],
    summary: 'A web application to follow stock and equipment, with full authentication and user roles.',
    tech: ['Web application', 'Authentication', 'Role management'],
      overview: 'A web application for managing the inventory and equipment of an events company, with complete authentication and role management.',
    problem: 'Event equipment is always moving. Without one shared record it is hard to know what exists and where it is.',
    solution: 'One application holding the inventory, with each person signing in and seeing what their role allows.',
    architecture: [
      { label: 'Sign-in', detail: 'Complete authentication flow' },
      { label: 'Roles', detail: 'Permissions decide what each user can do' },
      { label: 'Inventory', detail: 'Items and equipment in a single record' },
    ],
    features: ['Inventory and equipment management', 'Complete authentication', 'Role-based permissions'],
    challenges: ['Access rules had to match how a real team shares responsibility for equipment.'],
    result: 'Improved asset tracking for the company. I also helped the technical team supervise and optimize its IT systems.',
    repo: null, demo: null,
  },
  {
    slug: 'beehive', title: 'Connected Beehive', subtitle: 'Remote monitoring for a living system',
    context: 'Personal project', categories: ['IoT', 'Web'],
    summary: 'Temperature, humidity and activity from inside the hive, readable from anywhere.',
    tech: ['ESP32', 'Firebase', 'Environmental sensors'],
      overview: 'A real-time monitor for a beehive. An ESP32 measures temperature, humidity and activity, and an analysis dashboard makes the readings available remotely.',
    problem: 'Opening a hive to check on it disturbs the bees.',
    solution: 'Leave the sensors inside and send the readings out, so the hive can be watched without being touched.',
    architecture: [
      { label: 'Hive', detail: 'Temperature, humidity and activity sensing' },
      { label: 'Controller', detail: 'ESP32 collects and sends readings' },
      { label: 'Cloud', detail: 'Firebase keeps live and past values' },
      { label: 'Dashboard', detail: 'Remote analysis view' },
    ],
    features: ['Real-time temperature and humidity', 'Activity monitoring', 'Analysis dashboard available remotely'],
    challenges: ['Three different signals had to be read together to say something useful about the hive.'],
    result: 'A working chain from sensors in the hive to a dashboard anywhere.',
    repo: null, demo: null,
  },
  {
    slug: 'pulse-monitor', title: 'Pulse Monitor', subtitle: 'Heart-rate monitoring at a distance',
    context: 'Personal project', categories: ['IoT', 'Mobile'],
    summary: 'A small ESP device reads the pulse, and a Flutter app follows it remotely.',
    tech: ['ESP microcontroller', 'Pulse sensor', 'Firebase', 'Flutter'],
      overview: 'A cardiac monitoring device built on an ESP board. Readings are stored in Firebase and followed remotely in a Flutter app.',
    problem: 'Checking someone’s vital signs usually means being in the same room.',
    solution: 'A connected sensor does the reading, the cloud stores it, and a phone shows it wherever the carer is.',
    architecture: [
      { label: 'Finger', detail: 'Pulse sensor picks up the beat' },
      { label: 'Device', detail: 'ESP microcontroller samples and sends' },
      { label: 'Cloud', detail: 'Firebase stores the readings' },
      { label: 'Phone', detail: 'Flutter app for remote follow-up' },
    ],
    features: ['Heart-rate sensing', 'Cloud storage of readings', 'Remote follow-up in a Flutter app'],
    challenges: ['A raw pulse signal is noisy, so it has to be handled carefully before it becomes a number someone reads.'],
    result: 'A complete device-to-phone prototype. It is a learning project, not a certified medical device.',
    repo: null, demo: null,
  },
  {
    slug: 'smart-lock', title: 'RFID Lock', subtitle: 'Authentication as a visual flow',
    context: 'Personal project', categories: ['IoT'],
    summary: 'RFID hardware and a Node-RED automation flow decide together whether the door opens.',
    tech: ['RFID', 'Node-RED'],
      overview: 'A secure authentication and unlocking system that combines RFID hardware with a Node-RED automation flow.',
    problem: 'Hard-coding access rules in firmware makes every change a re-flash.',
    solution: 'Let the hardware read the card and let a Node-RED flow handle the automation, where the logic is visible.',
    architecture: [
      { label: 'Card', detail: 'RFID tag presented at the door' },
      { label: 'Reader', detail: 'RFID hardware reads the identity' },
      { label: 'Flow', detail: 'Node-RED runs the automation' },
      { label: 'Lock', detail: 'Secure unlocking' },
    ],
    features: ['RFID authentication', 'Secure unlocking', 'Automation built as a Node-RED flow'],
    challenges: ['The decision to unlock crosses from hardware to software and back, and has to stay secure on the way.'],
    result: 'A working lock whose logic can be read as a diagram.',
    repo: null, demo: null,
  },
]

export type Entry = {
  id: string; kind: 'Education' | 'Internship' | 'Final project'
  title: string; place: string; dates: string
  points: string[]
}

/** Shown in this order. */
export const timeline: Entry[] = [
  {
    id: 'lifeye', kind: 'Final project', title: 'EduBus, smart bus platform', place: 'Lifeye, Tunis',
    dates: '2025 – 2026',
    points: ['Designed a complete IoT ecosystem: live GPS, RFID attendance, drowsiness detection and AI geofencing.', 'Connected on-board hardware to a cloud backend, a Flutter app and a web dashboard.'],
  },
  {
    id: 'dataraise', kind: 'Internship', title: 'Embedded systems developer', place: 'Dataraise, Tunis',
    dates: 'Jan – Feb 2025',
    points: ['Built an RFID access and productivity tracker on ESP32 and ESP8266 with a live web interface.', 'Developed a PHP and MySQL dashboard with user roles that removed manual tracking for the operations team.'],
  },
  {
    id: 'millesima', kind: 'Internship', title: 'IT & web developer', place: 'Millesima Events, Tunis',
    dates: 'Jan – Feb 2024',
    points: ['Built an inventory and equipment web application with full authentication and role management.', 'Helped the technical team supervise and optimize the company’s IT systems.'],
  },
  {
    id: 'iset', kind: 'Education', title: 'Applied bachelor’s in information technology', place: 'ISET Radès, Tunis',
    dates: '2023 – 2026',
    points: ['Specialized in embedded and mobile systems.', 'Graduated in 2026.'],
  },
]
