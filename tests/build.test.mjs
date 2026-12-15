import test from 'node:test'
import assert from 'node:assert/strict'
import { cpSync, existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { build, validate } from '../skills/mobile-mockup/scripts/build.mjs'

const source = new URL('../skills/mobile-mockup/', import.meta.url)

function fixture(t) {
  const dir = mkdtempSync(join(tmpdir(), 'mobile-mockup-'))
  t.after(() => rmSync(dir, { force: true, recursive: true }))
  cpSync(new URL('templates/starter/', source), dir, { recursive: true })
  return dir
}

const starter = () => JSON.parse(readFileSync(new URL('templates/starter/project.json', source), 'utf8'))

test('설정에 빈 안내, 중복 화면, 구별할 수 없는 선택지를 허용하지 않는다', () => {
  const blank = starter()
  blank.screens[0].note = '  '
  assert.throws(() => validate(blank), /screens\[0\].note/)
  const repeated = starter()
  repeated.screens.push(repeated.screens[0])
  assert.throws(() => validate(repeated), /중복 key/)
  const choices = starter()
  choices.controls[0].options = ['크게', ' 크게']
  assert.throws(() => validate(choices), /중복 선택지/)
  assert.throws(() => validate({ ...starter(), screens: [] }), /screens/)
})

test('프로젝트 제목과 설명은 코드로 삽입되지 않는다', t => {
  const dir = fixture(t)
  const spec = starter()
  spec.title = 'A & B </title><script>'
  spec.screens[0].note = '</script><b>안내</b>'
  writeFileSync(join(dir, 'project.json'), JSON.stringify(spec))
  const html = build(dir)
  assert.match(html, /A &amp; B &lt;\/title&gt;&lt;script&gt;/)
  assert.equal(html.match(/<\/?script>/gi).length, 2)
  assert.match(html, /\\u003c\/script>/)
})

test('빌드 중 앱 코드를 실행하지 않으며 문법 오류와 외부 CSS를 거른다', t => {
  const dir = fixture(t)
  const app = join(dir, 'app.js')
  writeFileSync(app, 'throw Error("앱 코드 실행됨")')
  assert.doesNotThrow(() => build(dir))
  writeFileSync(app, 'const foo = ;')
  assert.throws(() => build(dir), SyntaxError)
  writeFileSync(app, 'const views = {}')
  writeFileSync(join(dir, 'app.css'), 'body { background:url(https://example.org/image.png) }')
  assert.throws(() => build(dir), /app.css/)
})

test('설치 폴더만 복사해도 공통 코드와 시작 양식이 모두 포함된다', async t => {
  const dir = join(fixture(t), 'portable')
  cpSync(source, dir, { recursive: true })
  for (const file of ['SKILL.md', 'agents/openai.yaml', 'Mobile-Review.html', 'scripts/mockup.mjs']) {
    assert.ok(existsSync(join(dir, file)), file)
  }
  const local = await import(pathToFileURL(join(dir, 'scripts/build.mjs')))
  const html = local.build(join(dir, 'templates/starter'))
  assert.match(html, /<title>오늘의 회의실/)
  assert.doesNotMatch(html, /<link\b|<script\s+src=|\{\{(?:app|review)\./)
})
