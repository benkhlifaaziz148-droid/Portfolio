import type { ReactNode } from 'react'

/**
 * Drawn illustrations of each project (not product screenshots).
 * They share a 1200 x 800 frame and crop from the centre.
 */
const ink = '#0f1012', bone = '#ede8dd', volt = '#2e4bff', soft = '#93a2ff', gold = '#dba53f', deep = '#2038cf'
const paper = '#f8f4ea'

function Frame({ bg, children }: { bg: string; children: ReactNode }) {
  return (
    <svg viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" className="block h-full w-full" aria-hidden="true" fontFamily="Space Grotesk Variable" fontWeight={600}>
      <rect width="1200" height="800" fill={bg} />
      {children}
    </svg>
  )
}

function SmartBus() {
  const path = 'M-60 640H210L330 520V330L450 210H640L740 310V560L830 650H1260'
  const blocks = [[60, 60, 210, 200], [60, 320, 210, 140], [60, 720, 210, 90], [390, 390, 270, 190], [390, 660, 330, 150], [400, 20, 200, 110], [660, 20, 180, 190], [900, 700, 300, 100]]
  return (
    <Frame bg={volt}>
      <g fill={deep}>{blocks.map(([x, y, w, h]) => <rect key={`${x}-${y}`} x={x} y={y} width={w} height={h} />)}</g>
      <circle cx="450" cy="210" r="150" fill={bone} fillOpacity=".13" stroke={bone} strokeWidth="3" strokeDasharray="4 14" strokeLinecap="round" />
      <path d={path} fill="none" stroke={ink} strokeOpacity=".22" strokeWidth="40" strokeLinejoin="round" />
      <path d={path} fill="none" stroke={bone} strokeWidth="22" strokeLinejoin="round" />
      {[[210, 640], [330, 425], [450, 210], [640, 210], [740, 440]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="17" fill={volt} stroke={bone} strokeWidth="8" />)}
      <g transform="translate(330 420) rotate(-90)">
        <rect x="-52" y="-25" width="104" height="50" rx="9" fill={gold} />
        <rect x="26" y="-18" width="15" height="36" rx="3" fill={ink} />
        <path d="M-40-12H14M-40 0H14M-40 12H14" stroke={ink} strokeOpacity=".3" strokeWidth="4" />
      </g>
      <g transform="translate(850 130)">
        <rect width="252" height="500" rx="34" fill={ink} />
        <rect x="12" y="12" width="228" height="476" rx="24" fill={bone} />
        <path d="M36 340H90L130 300V210L166 174H216" fill="none" stroke={volt} strokeWidth="10" strokeLinejoin="round" />
        <circle cx="130" cy="252" r="13" fill={gold} stroke={ink} strokeWidth="5" />
        <rect x="26" y="42" width="200" height="88" rx="12" fill={ink} />
        <circle cx="58" cy="86" r="15" fill={volt} /><path d="m51 86 5 6 10-12" stroke={bone} strokeWidth="4" fill="none" />
        <text x="86" y="82" fill={bone} fontSize="23">On board</text>
        <path d="M86 102H196" stroke={bone} strokeOpacity=".4" strokeWidth="6" />
        <path d="M36 400H216M36 426H166" stroke={ink} strokeOpacity=".25" strokeWidth="10" />
      </g>
    </Frame>
  )
}

function Access() {
  const rows = [volt, volt, gold, volt, volt, volt, gold]
  return (
    <Frame bg={paper}>
      <g transform="translate(560 130)">
        <rect width="700" height="560" fill={ink} />
        <path d="M44 62H260" stroke={bone} strokeWidth="18" />
        <g>{rows.map((c, i) => (
          <g key={i} transform={`translate(44 ${122 + i * 58})`}>
            <circle cx="10" cy="10" r="10" fill={c}></circle>
            <path d={`M44 10h${[170, 130, 190, 150, 120, 180, 140][i]}`} stroke={bone} strokeWidth="9" />
            <path d="M290 10h90M430 10h110" stroke={bone} strokeOpacity=".35" strokeWidth="9" />
            <path d="M0 38H600" stroke={bone} strokeOpacity=".14" strokeWidth="2" />
          </g>
        ))}</g>
      </g>
      <g fill="none" stroke={volt} strokeWidth="16" strokeLinecap="round">
        {[90, 150, 210].map((r, i) => (
          <path key={r} d={`M${372 + r * 0.72} ${420 - r * 0.72}A${r} ${r} 0 0 1 ${372 + r * 0.72} ${420 + r * 0.72}`} opacity={0.9 - i * 0.28} />
        ))}
      </g>
      <g transform="rotate(-14 270 430)">
        <rect x="104" y="306" width="370" height="236" rx="20" fill={volt} />
        <rect x="136" y="342" width="70" height="54" rx="8" fill={gold} /><path d="M136 369H206M171 342V396" stroke={ink} strokeOpacity=".5" strokeWidth="3" />
        <path d="M136 466H330M136 498H262" stroke={bone} strokeWidth="12" />
        <circle cx="412" cy="378" r="26" fill="none" stroke={bone} strokeWidth="10" />
      </g>
    </Frame>
  )
}

function Case({ x, y, z, w = 1, d = 1, h = 1, c }: { x: number; y: number; z: number; w?: number; d?: number; h?: number; c: [string, string, string] }) {
  const u = 118
  const p = (a: number, b: number, e: number) => `${600 + (a - b) * u * 0.866},${470 + (a + b) * u * 0.5 - e * u}`
  const X = x + w, Y = y + d, Z = z + h
  const band = z + h * 0.72
  return (
    <g strokeLinejoin="round" stroke={ink} strokeWidth="4">
      <polygon fill={c[0]} points={[p(x, y, Z), p(X, y, Z), p(X, Y, Z), p(x, Y, Z)].join(' ')} />
      <polygon fill={c[1]} points={[p(x, Y, z), p(X, Y, z), p(X, Y, Z), p(x, Y, Z)].join(' ')} />
      <polygon fill={c[2]} points={[p(X, y, z), p(X, Y, z), p(X, Y, Z), p(X, y, Z)].join(' ')} />
      <polyline fill="none" points={[p(x, Y, band), p(X, Y, band), p(X, y, band)].join(' ')} />
      <polygon fill={paper} strokeWidth="2" points={[p(x + w * 0.2, Y, z + h * 0.2), p(x + w * 0.55, Y, z + h * 0.2), p(x + w * 0.55, Y, z + h * 0.52), p(x + w * 0.2, Y, z + h * 0.52)].join(' ')} />
    </g>
  )
}

function Inventory() {
  const b: [string, string, string] = [paper, '#cfc8b8', '#a9a498'], v: [string, string, string] = ['#5a72ff', volt, deep]
  const g: [string, string, string] = ['#eec06a', gold, '#b07f27'], k: [string, string, string] = ['#3b3e49', '#2a2d36', '#1f2128']
  return (
    <Frame bg="#191a1e">
      <g stroke={bone} strokeOpacity=".13" strokeWidth="2">
        {Array.from({ length: 13 }, (_, i) => <path key={i} d={`M${600 + (i - 6) * 102 - 613} ${470 + (i - 6) * 59 + 354}l1226-708M${600 + (i - 6) * 102 + 613} ${470 - (i - 6) * 59 + 354}l-1226-708`} />)}
      </g>
      <Case x={-2.5} y={-2.5} z={0} w={2} h={1.2} c={k} />
      <Case x={-0.4} y={-2.5} z={0} w={1.6} h={2} c={b} />
      <Case x={-2.5} y={-1.2} z={0} d={1.7} h={1.9} c={v} />
      <Case x={-0.9} y={-0.7} z={0} w={1.5} d={1.2} c={k} />
      <g><Case x={-0.9} y={-0.7} z={1.12} w={1.5} d={1.2} h={0.8} c={g} /></g>
      <Case x={1} y={-0.8} z={0} w={1.2} d={1.3} h={1.1} c={v} />
      <Case x={-0.7} y={1.1} z={0} w={1.7} d={1.1} h={0.75} c={b} />
      <Case x={1.35} y={1.2} z={0} w={0.9} d={0.9} h={0.5} c={g} />
    </Frame>
  )
}

function Beehive() {
  const cells: ReactNode[] = []
  const r = 92
  for (let row = -1; row < 7; row++) for (let col = -1; col < 9; col++) {
    const x = col * r * 1.732 + (row % 2 ? r * 0.866 : 0), y = row * r * 1.5 + 10
    const heat = Math.max(0, 1 - Math.hypot(x - 600, y - 400) / 560)
    const pts = Array.from({ length: 6 }, (_, k) => `${x + Math.sin((k * Math.PI) / 3) * (r - 7)},${y + Math.cos((k * Math.PI) / 3) * (r - 7)}`).join(' ')
    cells.push(
      <polygon key={`${row}-${col}`} points={pts} fill={heat > 0.72 ? ink : '#7a4c08'} fillOpacity={0.08 + heat * 0.8}>
      </polygon>)
  }
  return (
    <Frame bg={gold}>
      {cells}
      <g transform="translate(600 402)">
        <path d="M-90-54h-70M-90-18h-70M-90 18h-70M-90 54h-70M90-54h70M90-18h70M90 18h70M90 54h70" stroke={bone} strokeWidth="9" />
        <rect x="-92" y="-92" width="184" height="184" rx="8" fill={bone} />
        <path d="M-56 30C-34 30-34-34-8-34S16 26 56 6" stroke={volt} strokeWidth="11" fill="none" strokeLinecap="round" />
        <circle cx="56" cy="6" r="11" fill={ink} />
      </g>
      {[[250, 190], [930, 250], [830, 640], [330, 610]].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <g>
            <ellipse rx="13" ry="24" cx="-9" cy="-16" transform="rotate(-38)" fill={paper} fillOpacity=".85" /><ellipse rx="13" ry="24" cx="9" cy="-16" transform="rotate(38)" fill={paper} fillOpacity=".85" />
            <ellipse rx="25" ry="15" fill={ink} /><path d="M-6-14V14M7-13V13" stroke={gold} strokeWidth="6" />
          </g>
        </g>
      ))}
    </Frame>
  )
}

function Pulse() {
  const beat = 'h90l22-34 22 34h34l20 30 40-300 46 420 34-150h44l30-52 32 52h106'
  const d = `M-60 430${beat}${beat}${beat}`
  return (
    <Frame bg={ink}>
      <g stroke={bone} strokeOpacity=".09" strokeWidth="2">
        {Array.from({ length: 25 }, (_, i) => <path key={i} d={`M${i * 50} 0V800`} />)}{Array.from({ length: 17 }, (_, i) => <path key={i} d={`M0 ${i * 50}H1200`} />)}
      </g>
      <path d={d} fill="none" stroke={volt} strokeWidth="13" strokeLinejoin="round" />
      <path d={d} fill="none" stroke={bone} strokeWidth="13" strokeLinejoin="round" strokeLinecap="round" pathLength={100} strokeDasharray="13 87">
      </path>
    </Frame>
  )
}

function Lock() {
  const node = (x: number, y: number, w: number, label: string, c: string) => (
    <g transform={`translate(${x} ${y})`}>
      <rect width={w} height="86" rx="10" fill={bone} /><rect width="62" height="86" rx="10" fill={c} /><rect x="50" width="12" height="86" fill={c} />
      <text x="84" y="54" fontSize="32" fill={ink}>{label}</text>
      <rect x={w - 11} y="32" width="22" height="22" rx="5" fill={ink} stroke={bone} strokeWidth="4" />
    </g>
  )
  const wires = ['M330 243C420 243 390 403 480 403', 'M330 563C420 563 390 403 480 403', 'M700 403C770 403 760 403 830 403']
  return (
    <Frame bg={volt}>
      <g fill={deep}>{Array.from({ length: 24 * 16 }, (_, i) => <circle key={i} cx={25 + (i % 24) * 50} cy={25 + Math.floor(i / 24) * 50} r="4" />)}</g>
      <g fill="none" stroke={ink} strokeWidth="12">{wires.map((d) => <path key={d} d={d} />)}</g>
      <g fill="none" stroke={bone} strokeWidth="5">{wires.map((d) => <path key={d} d={d} strokeDasharray="5 9" />)}</g>
      {node(110, 200, 220, 'Card', gold)}{node(110, 520, 220, 'Rule', soft)}{node(480, 360, 230, 'Check', gold)}
      <g transform="translate(830 250)">
        <path d="M62 130V68a78 78 0 0 1 156 0v62" fill="none" stroke={bone} strokeWidth="38" />
        <rect y="122" width="280" height="230" rx="18" fill={ink} />
        <circle cx="140" cy="222" r="27" fill={gold} /><path d="M140 222V286" stroke={gold} strokeWidth="20" strokeLinecap="round" />
      </g>
    </Frame>
  )
}

const visuals: Record<string, () => ReactNode> = {
  'smart-bus': SmartBus, 'rfid-access': Access, inventory: Inventory, beehive: Beehive, 'pulse-monitor': Pulse, 'smart-lock': Lock,
}

export function ProjectVisual({ slug }: { slug: string }) {
  const Visual = visuals[slug]
  return <Visual />
}
