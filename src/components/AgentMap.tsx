import type { ReactNode } from 'react'

const bone = '#ede8dd', volt = '#2e4bff', soft = '#93a2ff', gold = '#dba53f', panel = '#1d1f25'

function Node({ x, y, label, children }: { x: number; y: number; label: string; children: ReactNode }) {
  return (
    <g transform={`translate(${x} ${y})`} className="agent-node">
      <rect x="-37" y="-37" width="74" height="74" rx="18" fill={panel} stroke={soft} strokeOpacity=".45" strokeWidth="2" />
      <g fill="none" stroke={bone} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">{children}</g>
      <text y="62" textAnchor="middle" fontSize="17" fill="#a9a498">{label}</text>
    </g>
  )
}

/** An AI agent at the centre, wired to everything it can reason with or act on. */
export function AgentMap() {
  const wires = ['M240 230V95', 'M240 230 82 165', 'M240 230 398 165', 'M240 230 130 370', 'M240 230 350 370']
  return (
    <svg viewBox="0 0 480 460" className="agent-map h-auto w-full" role="img" aria-label="An AI agent connected to a language model, knowledge, web apps, mobile apps and devices" fontFamily="Space Grotesk Variable">
      <circle cx="240" cy="230" r="118" fill="none" stroke={bone} strokeOpacity=".1" strokeWidth="2" />
      <g fill="none" stroke={volt} strokeWidth="3.5" strokeLinecap="round">{wires.map((d) => <path key={d} d={d} />)}</g>
      <g className="agent-signal" fill="none" stroke={gold} strokeWidth="3.5" strokeLinecap="round">{wires.map((d) => <path key={d} d={d} pathLength={100} />)}</g>
      <g transform="translate(240 230)">
        <rect x="-60" y="-60" width="120" height="120" rx="30" fill={volt} />
        <path d="M0-60v-17" stroke={volt} strokeWidth="7" />
        <path fill={bone} d="M-4-36 5.5-9.5 32 0 5.5 9.5-4 36-13.5 9.5-40 0-13.500-9.5Z" />
        <path fill={gold} d="m27-40 4 11 11 4-11 4-4 11-4-11-11-4 11-4Z" />
      </g>
      <Node x={240} y={58} label=""><path d="M-17-13h34v23H-1l-9 8v-8h-7ZM-8-2H8" /></Node>
      <text x="290" y="64" fontSize="17" fill="#a9a498">LLM</text>
      <Node x={62} y={157} label="Knowledge"><ellipse cy="-11" rx="15" ry="6" /><path d="M-15-11v22c0 8 30 8 30 0v-22M-15 0c0 8 30 8 30 0" /></Node>
      <Node x={418} y={157} label="Web"><path d="m-8-10-10 10 10 10M8-10 18 0 8 10M3-14-3 14" /></Node>
      <Node x={118} y={385} label="Mobile"><rect x="-10" y="-18" width="20" height="36" rx="4" /><path d="M-2 11h4" /></Node>
      <Node x={362} y={385} label="Devices"><rect x="-11" y="-11" width="22" height="22" rx="3" /><path d="M-5-11v-7M5-11v-7M-5 18v-7M5 18v-7M-11-5h-7M-11 5h-7M18-5h-7M18 5h-7" /></Node>
    </svg>
  )
}
