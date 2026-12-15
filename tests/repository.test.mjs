import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../', import.meta.url))
const read = path => readFileSync(join(root, path), 'utf8')

test('Codex 플러그인과 직접 설치 경로가 하나의 스킬을 가리킨다', () => {
  const [entry] = JSON.parse(read('.agents/plugins/marketplace.json')).plugins
  assert.deepEqual(entry.source, { source: 'local', path: './' })
  const plugin = JSON.parse(read('.codex-plugin/plugin.json'))
  assert.equal(entry.name, plugin.name)
  const skill = join(plugin.skills, plugin.name, 'SKILL.md')
  assert.equal(resolve(root, skill), join(root, 'skills/mobile-mockup/SKILL.md'))
  assert.equal(read(skill).match(/^name: (.+)$/m)?.[1], plugin.name)
})

test('설명서의 로컬 문서 링크와 미리보기 이미지가 존재한다', () => {
  const files = ['README.md', 'CONTRIBUTING.md']
  const skill = 'skills/mobile-mockup'
  for (const file of readdirSync(join(root, skill), { recursive: true })) {
    if (file.endsWith('.md')) files.push(join(skill, file))
  }
  for (const file of files) {
    for (const [, target] of read(file).matchAll(/\]\((\.\.?\/[^)#]+)(?:#[^)]*)?\)/g)) {
      const path = resolve(root, dirname(file), target)
      assert.ok(path.startsWith(root) && existsSync(path), file + ' → ' + target)
    }
  }
})

test('체험 페이지의 각 탭이 실제 HTML과 연결된다', () => {
  const html = read('docs/index.html')
  const tabs = [...html.matchAll(/<a href="#([\w-]+)"/g)].map(match => match[1])
  assert.deepEqual(tabs.sort(), ['inventory', 'starter', 'studio'])
  for (const id of tabs) {
    const path = html.match(new RegExp('<iframe [^>]*id="' + id + '" data-src="\\./([^"]+)"'))?.[1]
    assert.ok(path && existsSync(join(root, 'docs', path)), id)
    assert.match(read('docs/' + path), /<meta http-equiv="Content-Security-Policy"/)
  }
})
