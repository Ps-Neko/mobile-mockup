import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { build } from '../skills/mobile-mockup/scripts/build.mjs'

const root = new URL('../', import.meta.url)
const targets = {
  'examples/inventory': ['docs/Mobile-Review.html', 'skills/mobile-mockup/Mobile-Review.html'],
  'examples/studio': ['docs/Studio-Booking.html'],
  'skills/mobile-mockup/templates/starter': ['docs/Meeting-Room.html'],
}
const check = process.argv[2] === '--check'
if (process.argv.length !== (check ? 3 : 2)) throw Error('node scripts/demos.mjs [--check]')

for (const [dir, paths] of Object.entries(targets)) {
  const html = build(fileURLToPath(new URL(dir, root)))
  for (const path of paths) {
    const file = new URL(path, root)
    if (check) {
      if (readFileSync(file, 'utf8').replaceAll('\r\n', '\n') !== html) {
        console.error(path + ' 갱신 필요. node scripts/demos.mjs 를 실행하세요.')
        process.exitCode = 1
      } else console.log('일치', path)
    } else {
      writeFileSync(file, html)
      console.log('생성', path)
    }
  }
}
