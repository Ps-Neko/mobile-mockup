// 방마다 짝수 좌석 수와 예약 가능한 시작 시간을 지정한다.
const rooms = [
  { name: '여울', floor: '2층', seats: 4, equipment: '화이트보드', times: ['09:00', '11:00', '14:00'] },
  { name: '마루', floor: '3층', seats: 8, equipment: '화상 회의 장비', times: ['10:00', '13:00', '15:00'] }
]
let model
const logo = () => `<span class="mark">${ico('clock', 24)}</span>`
const roleTitle = () => '예약자'
const roleControl = () => ''
const deviceClass = () => [opts.size ? 'large' : '', opts.color ? 'blue' : ''].join(' ')
const example = () => ({ ...model })
const phoneBody = () => `<div class="screen">${screens[active].draw(model)}</div>`

function startOver() {
  controls.forEach(([key]) => opts[key] = 0)
  model = { room: 0, slot: 0 }
  openScreen('room')
}

function jump(i) {
  active = i
  gallery = ''
  closeDialog()
  render()
  window.scrollTo(0, 0)
}

function selectRoom(index) {
  if (index !== model.room) model = { room: index, slot: 0 }
  openScreen('time')
}

function selectTime(index) {
  model.slot = index
  render()
  $('.device .slots [aria-pressed=true]')?.focus()
}

function page(heading, body, actions = '', back = '') {
  return `<header class="bar">
    ${back ? tool('left', '뒤로', back) : logo()}<h1>${escapeText(project)}</h1>${more()}
  </header>
  <div class="scroll">
    <p class="duration">오늘 · 1시간 이용</p>
    <h2>${heading}</h2>${body}
  </div>
  <footer>${actions}<small>시안용 예시 · 실제 예약은 진행되지 않습니다.</small></footer>`
}

function roomInfo(room) {
  return `<span class="plan" aria-hidden="true">${'<i></i>'.repeat(room.seats / 2)}</span>
    <span><strong>${escapeText(room.name)} · ${escapeText(room.floor)}</strong>
    <small>${room.seats}인실 · ${escapeText(room.equipment)}</small></span>`
}

const views = {
  room() {
    return page('어디서 회의하세요?', rooms.map((room, i) =>
      `<button class="card room" onclick="selectRoom(${i})">
        ${roomInfo(room)}${ico('right')}
      </button>`).join(''))
  },

  time(m) {
    const room = rooms[m.room]
    const slots = room.times.map((time, i) =>
      `<button aria-pressed="${m.slot === i}" onclick="selectTime(${i})">${escapeText(time)}</button>`).join('')
    return page('언제 시작할까요?',
      `<div class="card room">${roomInfo(room)}</div>
      <div class="slots" role="group" aria-label="시작 시간">${slots}</div>`,
      `<p>${escapeText(room.name)} · 오늘 ${escapeText(room.times[m.slot])} 시작</p>` +
      button('예약 확정하기', "openScreen('done')", 'primary'), "openScreen('room')")
  },

  done(m) {
    const room = rooms[m.room]
    return page('예약이 완료됐어요',
      `<div class="card room">${roomInfo(room)}</div>
      <p class="confirmed">${ico('check')} 오늘 ${escapeText(room.times[m.slot])} 시작</p>`,
      button('시간 변경', "openScreen('time')", 'primary') +
      button('회의실 다시 선택', "openScreen('room')", 'textBtn'))
  }
}
