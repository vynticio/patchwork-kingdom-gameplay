import { readFileSync, writeFileSync } from 'fs'
const SRC = process.env.HOME + '/Downloads/Patchwork Kingdom - Cinematic Screens (All Eras).html'
const html = readFileSync(SRC, 'utf8')
const m = html.match(/<script type="__bundler\/template">([\s\S]*?)<\/script>/)
if (!m) throw new Error('template script not found')
let tpl = m[1].trim()
if (tpl.startsWith('"')) tpl = JSON.parse(tpl)            // it is a JSON-quoted string
tpl = tpl.replace(/<script src="[0-9a-f-]+"><\/script>/g, '<!-- bundler runtime omitted -->')
writeFileSync('docs/handoff/cinematic-all-eras/source.decoded.html', tpl)
console.log('wrote', tpl.length, 'chars')
