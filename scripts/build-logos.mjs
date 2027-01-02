// Extracts only the logos the site uses, in their original colours.
// Run `node scripts/build-logos.mjs` after editing the list.
import { writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import * as simple from 'simple-icons'

const require = createRequire(import.meta.url)
const sets = Object.fromEntries(['logos', 'devicon'].map((s) => [s, require(`@iconify-json/${s}/icons.json`)]))
const full = {
  Python: 'logos:python', FastAPI: 'logos:fastapi-icon', n8n: 'logos:n8n-icon', OpenCV: 'devicon:opencv', Gemini: 'logos:google-gemini-icon',
  JavaScript: 'logos:javascript', 'Node.js': 'logos:nodejs-icon', PHP: 'logos:php', MySQL: 'logos:mysql-icon', MongoDB: 'logos:mongodb-icon', Firebase: 'logos:firebase-icon',
  Flutter: 'logos:flutter-icon', Dart: 'logos:dart', Kotlin: 'logos:kotlin-icon', 'Jetpack Compose': 'devicon:jetpackcompose', 'C/C++': 'logos:c-plusplus', 'Raspberry Pi': 'logos:raspberry-pi', Arduino: 'devicon:arduino', React: 'logos:react', Docker: 'logos:docker-icon', Chroma: 'logos:chroma', Qt: 'logos:qt',
  LinkedIn: 'logos:linkedin-icon',
}
// Single-colour brands. The second value replaces a brand colour too dark to see on charcoal.
const flat = {
  LangChain: ['siLangchain'], LangGraph: ['siLanggraph'], 'Node-RED': ['siNodered', 'c8423f'], ESP32: ['siEspressif'], STM32: ['siStmicroelectronics', '3cb4e6'],
  Symfony: ['siSymfony', 'ede8dd'], SQLite: ['siSqlite', '4aa3d8'], MQTT: ['siMqtt', 'a855c7'], Bluetooth: ['siBluetooth'], NFC: ['siNfc', '4a9bdc'], GitHub: ['siGithub', 'ede8dd'],
}
const out = {}
let n = 0
for (const [name, ref] of Object.entries(full)) {
  const [set, key] = ref.split(':'), data = sets[set], icon = data.icons[key]
  if (!icon) throw new Error(`Missing ${ref}`)
  let { body } = icon
  const p = `l${n++}`
  for (const [, id] of body.matchAll(/id="([^"]+)"/g)) body = body.replaceAll(`id="${id}"`, `id="${p}${id}"`).replaceAll(`#${id})`, `#${p}${id})`).replaceAll(`href="#${id}"`, `href="#${p}${id}"`)
  if (name === 'MySQL') body = body.replaceAll('#00546B', '#4c9ab5').replaceAll('#00546b', '#4c9ab5')
  out[name] = { box: `${icon.left ?? 0} ${icon.top ?? 0} ${icon.width ?? data.width ?? 16} ${icon.height ?? data.height ?? 16}`, body }
}
for (const [name, [key, hex]] of Object.entries(flat)) out[name] = { box: '0 0 24 24', body: `<path fill="#${hex ?? simple[key].hex}" d="${simple[key].path}"/>` }
writeFileSync(new URL('../src/components/logos.json', import.meta.url), JSON.stringify(out, null, 1))
console.log(Object.keys(out).length, 'logos')
