import { cpSync, mkdirSync, writeFileSync } from 'node:fs'
import { dirname, extname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { build } from './build.mjs'

const starter = fileURLToPath(new URL('../templates/starter/', import.meta.url))
const usage = [
  'node mockup.mjs init <새 폴더>',
  'node mockup.mjs check <프로젝트 폴더>',
  'node mockup.mjs build <프로젝트 폴더> <결과.html> [--replace]',
].join('\n')

function main([command, source, output, flag, ...extra]) {
  if (command === '--help' || !command) return console.log(usage)
  if (!source || extra.length || (flag && flag !== '--replace')) throw Error(usage)
  const dir = resolve(source)
  if (command === 'init' && !output) {
    mkdirSync(dirname(dir), { recursive: true })
    mkdirSync(dir)
    cpSync(starter, dir, { recursive: true })
    return console.log('새 프로젝트 폴더', dir)
  }
  if (command === 'check' && !output) {
    build(dir)
    return console.log('설정과 HTML 조립, 스크립트 문법을 확인했습니다.')
  }
  if (command !== 'build' || !output || extname(output).toLowerCase() !== '.html') throw Error(usage)
  const html = build(dir)
  mkdirSync(dirname(resolve(output)), { recursive: true })
  writeFileSync(output, html, { flag: flag === '--replace' ? 'w' : 'wx' })
  console.log('시안 파일', resolve(output))
}

try {
  main(process.argv.slice(2))
} catch (error) {
  console.error(error instanceof SyntaxError ? error.stack : error.message)
  process.exitCode = 1
}
