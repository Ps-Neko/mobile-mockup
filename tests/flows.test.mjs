import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import { createContext, runInContext } from 'node:vm'
import { build } from '../skills/mobile-mockup/scripts/build.mjs'

const starter = new URL('../skills/mobile-mockup/templates/starter/', import.meta.url)
const demo = file => preview(readFileSync(new URL('../docs/' + file, import.meta.url), 'utf8'))

// Run the bundled demo code and the handlers attached to its rendered controls.
// Simulate state changes and markup, not browser layout.
function preview(source, { desktop = false } = {}) {
  const panel = { showModal() { this.open = true }, close() { this.open = false } }
  const scroll = { scrollTop: 0 }
  const app = { innerHTML: '' }
  const nodes = { '#app': app, '#panel': panel, '#delta': {}, '.screen .scroll': scroll }
  const context = createContext({
    window: { addEventListener() {}, scrollTo() {} },
    document: {
      addEventListener() {},
      querySelector: selector => nodes[selector] ?? null,
      querySelectorAll: () => [],
    },
    matchMedia: () => ({ matches: !desktop, addEventListener() {} }),
  })
  const run = code => runInContext(code, context, { timeout: 2000 })
  for (const [, script] of source.matchAll(/<script>([\s\S]*?)<\/script>/g)) run(script)

  function button(label) {
    const html = panel.open ? panel.innerHTML : app.innerHTML
    for (const [, attrs, body] of html.matchAll(/<button\b([^>]*)>([\s\S]*?)<\/button>/g)) {
      const name = attrs.match(/aria-label="([^"]+)"/)?.[1] ?? body.replace(/<[^>]+>/g, '')
      if (typeof label === 'string' ? name.trim() === label : label.test(name)) return attrs
    }
    assert.fail('Missing button: ' + label)
  }
  function click(label) {
    const attrs = button(label)
    assert.doesNotMatch(attrs, /\bdisabled\b/)
    run(attrs.match(/onclick="([^"]+)"/)[1])
  }
  function input(id, value) {
    const tag = new RegExp('<(?:input|textarea) [^>]*id="' + id + '"[^>]*>').exec(app.innerHTML)
    assert.ok(tag, 'Missing input: ' + id)
    context.field = nodes['#' + id] = {
      value, focus() {}, setAttribute(key, val) { this[key] = val },
    }
    run('(function(){' + tag[0].match(/oninput="([^"]+)"/)[1] + '}).call(field)')
    return context.field
  }
  return { button, click, input, html: () => app.innerHTML }
}

test('회의실 예약 → 시간 변경 → 다른 회의실의 첫 시간으로 초기화', () => {
  const { button, click, html } = preview(build(fileURLToPath(starter)))
  click(/마루/)
  click('15:00')
  click('예약 확정하기')
  assert.match(html(), /마루/)
  assert.match(html(), /15:00/)
  click('시간 변경')
  assert.match(button('15:00'), /aria-pressed="true"/)
  click('13:00')
  click('예약 확정하기')
  assert.match(html(), /13:00/)
  click('회의실 다시 선택')
  click(/여울/)
  assert.match(button('09:00'), /aria-pressed="true"/)
  assert.doesNotMatch(html(), /13:00/)
})

for (const dir of [starter, new URL('../examples/inventory/', import.meta.url), new URL('../examples/studio/', import.meta.url)]) {
  const { project, screens } = JSON.parse(readFileSync(new URL('project.json', dir), 'utf8'))
  test(project + ' · PC 목록의 모든 화면과 검토 설명 일치', () => {
    const { button, click, html } = preview(build(fileURLToPath(dir)), { desktop: true })
    for (const [index, { title, note }] of screens.entries()) {
      const label = String(index + 1).padStart(2, '0') + title
      click(label)
      assert.match(button(label), /aria-pressed="true"/)
      assert.ok(html().includes(note), label)
    }
  })
}

test('입고 수량 검증 → 재확인 → 수정 → 승인 → 처리 이력', () => {
  const { click, input, html } = demo('Mobile-Review.html')
  const item = /고정 클램프/
  click(item)
  click('실제 수량 입력')
  const invalid = input('qty', '0')
  click('입고 등록')
  assert.equal(invalid['aria-invalid'], 'true')
  input('qty', '11')
  input('memo', '<확인> & 검토')
  click('입고 등록')
  assert.match(html(), /입고를 등록했습니다/)
  click('시안 설정')
  click('관리자로 전환')
  click(item)
  assert.match(html(), /-1개/)
  assert.match(html(), /&lt;확인&gt; &amp; 검토/)
  click('재확인 요청')
  click('시안 설정')
  click('입고 담당자로 전환')
  click(item)
  assert.match(html(), /재확인/)
  click('실제 수량 입력')
  assert.match(html(), /value="11"/)
  input('qty', '12')
  input('memo', '수정 완료')
  click('입고 등록')
  click('시안 설정')
  click('관리자로 전환')
  click(item)
  assert.match(html(), /예정 수량과 일치/)
  click('승인')
  click('처리 이력')
  click(item)
  assert.match(html(), /승인 완료/)
  assert.match(html(), /12개/)
  assert.match(html(), /수정 완료/)
})

test('공예 클래스 선택 → 인원 상한 → 예약 변경 → 입장권', () => {
  const { button, click, html } = demo('Studio-Booking.html')
  click('도예')
  click('일정 선택하기')
  click(/월\s*15/)
  click('17:00')
  click('인원 늘리기')
  click('인원 늘리기')
  assert.match(button('인원 늘리기'), /\bdisabled\b/)
  click('예약 내용 확인')
  assert.match(html(), /220,000원/)
  click('일정·인원 변경')
  click('인원 줄이기')
  click('예약 내용 확인')
  click('예약 확정하기')
  assert.match(html(), /한 손에 담기는 잔/)
  assert.match(html(), /3월 15일/)
  assert.match(html(), /17:00/)
  assert.match(html(), /3명/)
  assert.match(html(), /165,000원/)
})

test('검토 설정과 전체 보기는 작업을 유지하고 초기화는 기본값을 복원한다', () => {
  const { click, button, html } = demo('Studio-Booking.html')
  click('직조')
  click('일정 선택하기')
  click('인원 줄이기')
  click('시안 설정')
  click('라임')
  assert.match(button('라임'), /aria-pressed="true"/)
  click('전체 시안 보기')
  assert.match(html(), /예약 완료/)
  click('시안으로 돌아가기')
  assert.match(button('인원 줄이기'), /\bdisabled\b/)
  assert.match(html(), /실로 그리는 풍경/)
  click('시안 설정')
  click('초기화')
  assert.match(button('판화'), /aria-pressed="true"/)
  click('일정 선택하기')
  assert.match(html(), /84,000원/)
})
