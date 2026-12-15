import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { Script } from 'node:vm'

const foundation = fileURLToPath(new URL('../foundation/', import.meta.url))
const read = (dir, name) => readFileSync(join(dir, name), 'utf8')
  .replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n').trimEnd()

function requireText(value, field) {
  if (typeof value !== 'string' || !value.trim()) throw Error(field + '에 문구가 필요합니다.')
}

function validateList(items, name, fields) {
  if (!Array.isArray(items) || !items.length) throw Error(name + '에 항목이 필요합니다.')
  const keys = new Set()
  for (const [index, item] of items.entries()) {
    const path = name + '[' + index + ']'
    for (const field of ['key', ...fields]) requireText(item?.[field], path + '.' + field)
    if (!/^[a-zA-Z][\w-]*$/.test(item.key)) throw Error(path + '.key 형식을 확인하세요.')
    if (keys.has(item.key)) throw Error(name + ' 중복 key [' + item.key + ']')
    keys.add(item.key)
  }
}

export function validate(spec) {
  for (const name of ['title', 'project', 'notice']) requireText(spec?.[name], name)
  validateList(spec.screens, 'screens', ['group', 'title', 'note'])
  validateList(spec.controls, 'controls', ['label'])
  for (const { key, options } of spec.controls) {
    if (!Array.isArray(options) || options.length < 2) {
      throw Error(key + '에 선택지를 두 개 이상 지정하세요.')
    }
    for (const label of options) requireText(label, key + '.options')
    if (new Set(options.map(label => label.trim())).size !== options.length) {
      throw Error(key + '에 중복 선택지가 있습니다.')
    }
  }
}

// 프로젝트 코드를 실행하지 않고 HTML 한 파일로 조립한다.
export function build(dir) {
  const spec = JSON.parse(read(dir, 'project.json'))
  validate(spec)
  const css = read(dir, 'app.css')
  const js = read(dir, 'app.js')
  if (/<\/style\b|@import\b|url\(\s*['"]?(?!data:|#)[^'"\s]/i.test(css)) {
    throw Error('app.css의 닫는 태그나 외부 자원을 확인하세요. 이미지는 data URL로 넣으세요.')
  }
  if (/<\/script\b|<(?:script|iframe|link)\b|\b(?:src|poster)\s*=\s*['"](?:https?:|\/\/|\.\.?\/)/i.test(js)) {
    throw Error('app.js에서 별도의 스크립트나 외부 자료를 불러올 수 없습니다.')
  }
  const parts = {
    title: spec.title.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;'),
    'project.json': JSON.stringify(spec).replaceAll('<', '\\u003c'),
    'app.css': css,
    'app.js': js,
  }
  for (const file of ['review.css', 'icons.js', 'review.js']) parts[file] = read(foundation, file)
  const html = read(foundation, 'shell.html').replace(/\{\{([\w.]+)\}\}/g, (_, key) => {
    if (!Object.hasOwn(parts, key)) throw Error('shell.html의 알 수 없는 항목 ' + key)
    return parts[key]
  }) + '\n'
  const script = html.match(/<script>([\s\S]+?)<\/script>/)?.[1]
  if (!script) throw Error('shell.html에 스크립트가 없습니다.')
  new Script(script, { filename: 'mobile-mockup.html' })
  return html
}
