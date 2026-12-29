import { Check, Copy, KeyRound } from 'lucide-react'
import { useState } from 'react'

/** A shared test account, with one-click copy for each field. */
export function DemoLogin({ email, password }: { email: string; password: string }) {
  const [copied, setCopied] = useState('')
  const copy = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(label)
      setTimeout(() => setCopied(''), 2000)
    } catch { /* The value stays visible and selectable. */ }
  }
  return (
    <section className="mt-6 rounded-lg bg-ink p-5" aria-labelledby="demo-login">
      <h3 id="demo-login" className="flex items-center gap-2.5 font-bold"><KeyRound size={19} className="text-gold" aria-hidden="true" />Try it with the test account</h3>
      <dl className="mt-3 space-y-3 sm:space-y-1">
        {[['Email', email], ['Password', password]].map(([label, value]) => (
          <div key={label} className="grid grid-cols-[1fr_auto] items-center gap-x-3 sm:grid-cols-[5rem_1fr_auto]">
            <dt className="col-start-1 text-[0.9rem] text-ash sm:text-base">{label}</dt>
            <dd className="col-start-1 min-w-0 select-all break-all sm:col-start-2">{value}</dd>
            <dd className="col-start-2 row-span-2 row-start-1 sm:col-start-3 sm:row-span-1"><button type="button" onClick={() => copy(label, value)} aria-label={copied === label ? `${label} copied` : `Copy ${label.toLowerCase()}`} className="grid h-11 w-11 place-items-center rounded-md text-ash transition-colors hover:bg-ink-2 hover:text-bone">{copied === label ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}</button></dd>
          </div>
        ))}
      </dl>
      <p className="mt-2 text-[0.9rem] text-ash">Everyone shares this account, so please don’t add personal information.</p>
    </section>
  )
}
