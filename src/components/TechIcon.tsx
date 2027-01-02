import { AudioLines, CalendarClock, Database, HeartPulse, SlidersHorizontal, KeyRound, MapPin, Nfc, Radio, ShieldCheck, Smartphone, Globe, Brain, Cpu, Thermometer, type LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import logos from './logos.json'

/** Concepts without an official logo get a drawn icon in the site's palette. */
const drawn: Record<string, ReactNode> = {
  LLM: (
    <g fill="none" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path stroke="#93a2ff" d="M4 4.5h16a1.5 1.5 0 0 1 1.5 1.5v9.5A1.5 1.5 0 0 1 20 17h-8l-4.5 4v-4H4a1.5 1.5 0 0 1-1.5-1.5V6A1.5 1.5 0 0 1 4 4.5Z" />
      <path fill="#dba53f" stroke="none" d="m12 6.6 1.1 3 3 1.1-3 1.1-1.1 3-1.1-3-3-1.1 3-1.1Z" />
    </g>
  ),
  RAG: (
    <g fill="none" strokeWidth="1.9" strokeLinecap="round">
      <g stroke="#93a2ff"><ellipse cx="10" cy="5" rx="7.5" ry="2.8" /><path d="M2.5 5v12c0 1.5 3 2.8 7 2.8M17.5 5v4.5M2.5 11c0 1.5 3 2.8 7 2.8" /></g>
      <g stroke="#dba53f"><circle cx="16" cy="15.5" r="3.7" /><path d="m18.8 18.3 3 3" /></g>
    </g>
  ),
  'Agentic AI': (
    <g fill="none" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path stroke="#93a2ff" d="M6 8h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2ZM12 8V4.5M1.5 12.5v3M22.5 12.5v3M9.5 16.8h5" />
      <g fill="#dba53f"><circle cx="12" cy="3.2" r="1.6" /><circle cx="8.8" cy="12.8" r="1.4" /><circle cx="15.2" cy="12.8" r="1.4" /></g>
    </g>
  ),
}

/** Hardware parts and concepts: a clear symbol in a palette colour. */
const symbols: Record<string, [LucideIcon, string]> = {
  SIM808: [MapPin, '#ef6a5b'], RC522: [Nfc, '#4a9bdc'], RFID: [Nfc, '#4a9bdc'], Mercure: [Radio, '#a78bfa'], Whisper: [AudioLines, '#5fd0a8'],
  Room: [Database, '#5fc3e8'], WorkManager: [CalendarClock, '#dba53f'], DataStore: [SlidersHorizontal, '#a78bfa'],
  Authentication: [KeyRound, '#dba53f'], 'Role management': [ShieldCheck, '#5fd0a8'], 'Web application': [Globe, '#93a2ff'],
  'Environmental sensors': [Thermometer, '#ef6a5b'], 'Pulse sensor': [HeartPulse, '#ef6a5b'],
  AI: [Brain, '#93a2ff'], Web: [Globe, '#5fc3e8'], Mobile: [Smartphone, '#5fd0a8'], IoT: [Cpu, '#dba53f'],
}
/** Names that share a logo. */
const alias: Record<string, string> = {
  'Raspberry Pi 4': 'Raspberry Pi', 'MQTT / HiveMQ': 'MQTT', 'Gemini API': 'Gemini', ESP8266: 'ESP32', 'ESP microcontroller': 'ESP32', PySide6: 'Qt',
}

export function TechIcon({ name, size = 38 }: { name: string; size?: number }) {
  if (symbols[name]) {
    const [Symbol, color] = symbols[name]
    return <Symbol size={size} color={color} strokeWidth={1.9} aria-hidden="true" />
  }
  if (drawn[name]) return <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">{drawn[name]}</svg>
  const logo = (logos as Record<string, { box: string; body: string }>)[alias[name] ?? name]
  // The markup comes from our own generated file, never from user input.
  return logo ? <svg viewBox={logo.box} width={size} height={size} aria-hidden="true" dangerouslySetInnerHTML={{ __html: logo.body }} /> : null
}
