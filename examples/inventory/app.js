const logo=()=>`<span class="mark">${ico('box',24)}</span>`
const deviceClass=()=>[opts.palette?'green':'',opts.size?'large':'',opts.density?'compact':''].join(' ')

const views = {
  home: m=>dashboard(m,false),
  detail: detail,
  form: form,
  saved: m=>result(m,false),
  queue: m=>dashboard(m,true),
  review: review,
  decided: m=>result(m,true),
  log: historyView
}

const statuses={plan:'입고 예정',review:'검토 대기',approved:'승인 완료',returned:'재확인'}
const seed=()=>[
 {id:'M-1024',name:'고정 클램프',place:'1창고 A구역',time:'09:00',plan:12,status:'plan'},
 {id:'M-1025',name:'절연 튜브',place:'1창고 B구역',time:'10:30',plan:24,status:'plan'},
 {id:'M-1026',name:'조립 브래킷',place:'2창고 A구역',time:'14:00',plan:8,status:'plan'},
 {id:'M-1023',name:'지지 블록',place:'2창고 B구역',time:'08:30',plan:16,qty:15,status:'review',memo:'한 개는 다음 차에 입고 예정'},
 {id:'M-1022',name:'절연 와셔',place:'1창고 B구역',time:'08:00',plan:36,qty:36,status:'approved'}
]

function initial(){return {rows:seed(),admin:false,id:'M-1024',draft:{},demo:false}}
const current=m=>m.rows.find(r=>r.id===m.id)
const waiting=r=>r.status==='review'
const todo=r=>r.status==='plan'||r.status==='returned'
const roleTitle=()=>model.admin?'관리자':'입고 담당자'
const roleControl=()=>button(ico('swap',18)+(model.admin?'입고 담당자로 전환':'관리자로 전환'),'switchRole()','outline switchRole')

function example(i){
 const m=initial(),k=screens[i].key
 m.admin=['queue','review','decided','log'].includes(k)
 if(['saved','queue','review','decided','log'].includes(k))Object.assign(m.rows[0],{qty:12,status:['decided','log'].includes(k)?'approved':'review'})
 return m
}
let model=initial(),live=model

function go(key){
 active=screens.findIndex(s=>s.key===key)
 if(active<0)throw Error('화면 정의 확인 필요 '+key)
 gallery='';closeDialog();render()
}

function startOver(){
 controls.forEach(([k])=>opts[k]=0)
 model=live=initial();go('home')
}

function jump(i){
 const key=screens[i].key
 model=live
 model.admin=['queue','review','decided'].includes(key)||(key==='log'&&model.admin)
 const match={detail:todo,form:todo,saved:waiting,review:waiting,decided:r=>['approved','returned'].includes(r.status)}[key]
 if(match&&!match(current(model))){
  const row=model.rows.find(match)
  if(row)model.id=row.id
  else{model=example(i);model.demo=true}
 }
 go(key);window.scrollTo(0,0)
}

function switchRole(){
 model.admin=!model.admin;go(model.admin?'queue':'home')
}

function openRow(id){
 model.id=id;go(model.admin&&waiting(current(model))?'review':'detail')
}

function startPage(){if(model.demo){live.admin=model.admin;model=live}go(model.admin?'queue':'home')}

function phoneBody(){
 const msg=model.demo?`<button style="background:#fff2cc;text-align:center;padding:8px;font-size:13px" onclick="startPage()">단계 예시 · 내 작업으로 복귀</button>`:''
 return `<div class="screen">${msg}${screens[active].draw(model)}</div>`
}

function bar(title,back){
 return `<header class="bar">${back?tool('left','뒤로',back):logo()}<h1>${escapeText(title)}</h1>${more()}</header>`
}

function tabs(m,on){
 return `<nav class="tabs" aria-label="앱 메뉴"><button ${on?'':'aria-current="page"'} onclick="startPage()">${ico('home',23)}${m.admin?'검토 대기':'홈'}</button>
 <button ${on?'aria-current="page"':''} onclick="go('log')">${ico('clock',23)}처리 이력</button>
 <button onclick="settingsDialog()">${ico('settings',23)}시안 설정</button></nav>`
}

function boxArt(){
 const crate=(x,y,c1,c2,c3)=>`<g transform="translate(${x} ${y})"><path d="M0 16 33 0l33 16-33 16Z" fill="${c1}"/><path d="M0 16v36l33 16V32Z" fill="${c2}"/><path d="M66 16v36L33 68V32Z" fill="${c3}"/><path d="m13 9 7-3 33 16v12l-7 3V25Z" fill="#fff" opacity=".62"/><path d="m6 42 17 8m-17-2 12 6" stroke="#fff" stroke-width="2" opacity=".9"/></g>`
 return `<svg class="art" viewBox="0 0 160 152" aria-hidden="true"><path d="M4 111 80 73l76 38-76 38Z" fill="#afccf8" opacity=".12"/>${crate(7,49,'#e9f5ff','#7fabd9','#5884b8')}${crate(77,49,'#eaf6ff','#8cb6e1','#618ebf')}${crate(42,66,'#fff3b6','var(--signal)','#cb9743')}${crate(42,4,'#f7fcff','#b2d3ed','#789dcc')}</svg>`
}

function delta(r,n=r.qty){
 if(n==null||n==='')return '수량을 입력하세요.'
 const diff=Number(n)-r.plan
 return !diff?'예정 수량과 일치합니다.':`예정보다 ${Math.abs(diff)}개 ${diff>0?'많습니다.':'적습니다.'}`
}
const badge=r=>`<span class="badge ${r.status}">${statuses[r.status]}</span>`

function entry(r,where){
 const sub=where==='home'?`${r.time} · ${r.place}`:where==='queue'?`${r.id} · 예정 ${r.plan}개`:`${r.id} · ${r.qty}개 등록`
 const tag=where==='home'&&r.status==='plan'?`<span class="badge">${r.plan}개</span>`:where==='queue'?`<span class="badge ${r.qty!==r.plan?'review':''}">${r.qty}개${r.qty===r.plan?'':' · 차이 '+Math.abs(r.qty-r.plan)+'개'}</span>`:badge(r)
 return `<button class="start" onclick="openRow('${r.id}')"><span class="glyph">${ico('box',23)}</span><span><b>${r.name}</b><small>${sub}</small></span>${tag}${ico('right',16)}</button>`
}

function list(rows,where){
 return `<div class="card">${rows.map(r=>entry(r,where)).join('')||'<p class="empty">현재 처리할 항목이 없습니다.</p>'}</div>`
}
const tiny='<p class="tiny">시안용 예시 데이터 · 실제 전송 없음</p>'

function dashboard(m,admin){
 const rows=m.rows.filter(admin?waiting:todo),n=m.rows.filter(waiting).length,end=m.rows.filter(r=>r.status==='approved').length
 if(!admin)rows.sort((a,b)=>a.time.localeCompare(b.time))
 return `${bar(project)}<div class="scroll pad"><section class="banner">${boxArt()}
 <div class="label">${ico('pin',16)}자재 창고 · ${admin?'관리자':'입고 담당자'}</div>
 <h2>${admin?'검토할 입고가':'오늘 받을 자재가'}<br><strong>${rows.length}건</strong> 있습니다</h2>
 <div class="totals"><span>전체 <b>${m.rows.length}</b></span><span>검토 대기 <b>${n}</b></span><span>승인 완료 <b>${end}</b></span></div></section>
 <h3 class="section">${admin?'검토 대기':'입고 예정'}<small>${admin?'실제 입고 수량':'예정 시간순'}</small></h3>${list(rows,admin?'queue':'home')}
 <h3 class="section">${admin?'검토 완료·재확인':'최근 기록'}</h3>${list(m.rows.filter(r=>r.status!=='plan'&&!rows.includes(r)).slice(0,2),'log')}${tiny}</div>${tabs(m,false)}`
}

function historyView(m){
 return `${bar('처리 이력','startPage()')}<div class="scroll pad"><h3 class="section" style="margin-top:2px">입고 기록<small>상태별 최신값</small></h3>${list(m.rows.filter(r=>r.status!=='plan'),'log')}${tiny}</div>${tabs(m,true)}`
}


function info(r,showQty=true){
 const line=(k,v)=>`<div class="line"><dt>${k}</dt><dd>${v}</dd></div>`
 return `<section class="card detail"><div class="flexBetween">${badge(r)}<small>${r.id}</small></div>
 <h2>${r.name}</h2><dl>${line('입고 장소',r.place)}${line('예정 시간',r.time)}${line('예정 수량',`${r.plan}개`)}
 ${showQty&&r.qty!=null?`${line('실제 수량',`<strong>${r.qty}개</strong>`)}${line('수량 차이',`${r.qty-r.plan>0?'+':''}${r.qty-r.plan}개`)}`:''}</dl>
 ${showQty&&r.memo?`<div class="split"><small>담당자 메모</small><p style="white-space:pre-wrap;margin-top:5px">${escapeText(r.memo)}</p></div>`:''}</section>`
}

function detail(m){
 const r=current(m),todoNow=todo(r)&&!m.admin
 return `${bar('입고 상세',todo(r)&&!m.admin?'startPage()':"go('log')")}
 <div class="scroll pad">${info(r)}${r.status==='returned'?'<p class="hint">관리자가 수량 재확인을 요청했습니다. 수량을 확인한 뒤 다시 등록해 주세요.</p>':''}${tiny}</div>
 <div class="bottom">${todoNow?button('실제 수량 입력',"go('form')",'gold'):button('처리 이력 보기',"go('log')",'primary')}</div>`
}

function form(m){
 const r=current(m),draft=m.draft[r.id]||{},n=draft.qty??r.qty??r.plan
 return `${bar('수량 입력',"go('detail')")}<div class="scroll pad">${info(r,false)}
 <section class="card detail"><label for="qty">실제 입고 수량 (개)</label>
 <div class="stepper">${tool('minus','수량 줄이기','bump(-1)')}<input id="qty" inputmode="numeric" maxlength="5" autocomplete="off" value="${escapeText(n)}" oninput="updateQty(this.value)">${tool('plus','수량 늘리기','bump(1)')}</div>
 <p class="delta ${Number(n)!==r.plan?'warn':''}" id="delta" aria-live="polite">${valid(n)?delta(r,n):'1~99,999 사이의 정수를 입력하세요.'}</p></section>
 ${opts.memo?'':`<section class="card detail"><label for="memo">메모 <small>선택</small></label><textarea placeholder="수량 차이 등 전달할 내용을 적어 주세요." id="memo" maxlength="150" rows="3" oninput="draftOf().memo=this.value">${escapeText(draft.memo??r.memo)}</textarea></section>`}
 ${tiny}</div><div class="bottom">${button('입고 등록','saveReceipt()','gold')}</div>`
}

function draftOf(){return model.draft[model.id]??={}}

function valid(n){return /^\d{1,5}$/.test(n)&&Number(n)>0}

function updateQty(n){
 draftOf().qty=n
 const r=current(model),p=$('#delta')
 p.className='delta'+(!valid(n)||Number(n)!==r.plan?' warn':'')
 p.textContent=valid(n)?delta(r,n):'1~99,999 사이의 정수를 입력하세요.'
 $('#qty').setAttribute('aria-invalid',String(!valid(n)))
}

function bump(d){
 let node=$('#qty')
 node.value=Math.max(1,Math.min(99999,(valid(node.value)?Number(node.value):0)+d))
 updateQty(node.value)
}

function updateRow(r,status){
 r.status=status
 model.rows=[r,...model.rows.filter(x=>x.id!==r.id)]
}

function saveReceipt(){
 const r=current(model),q=$('#qty')
 if(!q||model.admin||!todo(r))return
 if(!valid(q.value)){updateQty(q.value);q.focus();return}
 r.qty=Number(q.value)
 if(!opts.memo)r.memo=$('#memo').value.trim()
 delete model.draft[r.id];updateRow(r,'review');go('saved')
}

function review(m){
 const r=current(m)
 return `${bar('수량 검토',"go('queue')")}<div class="scroll pad">${info(r)}
 <div class="card detail"><b class="inline">${ico(r.plan===r.qty?'check':'warning',20)}${delta(r)}</b>
 <p class="hint">재확인을 요청하면 담당자가 수량을 수정해 다시 등록할 수 있습니다.</p></div>${tiny}</div>
 <div class="bottom">${button('재확인 요청',"decide('returned')")}${button('승인',"decide('approved')",'primary')}</div>`
}

function decide(status){
 const r=current(model)
 if(!model.admin||!waiting(r))return
 updateRow(r,status);go('decided')
}

function result(m,reviewed){
 const r=current(m),returned=r.status==='returned'
 const title=reviewed?(returned?'수량 재확인을 요청했습니다':'입고를 승인했습니다'):'입고를 등록했습니다'
 return `${bar(reviewed?'검토 결과':'등록 결과','startPage()')}<div class="scroll pad">
 <div class="result"><span class="round">${ico(returned?'refresh':'check',34)}</span><h2>${title}</h2>
 <p>${reviewed?(returned?'담당자의 입고 예정 목록으로 돌아갑니다.':'처리 이력에서 결과를 확인할 수 있습니다.'):'관리자의 검토를 기다리고 있습니다.'}</p></div>${info(r)}${tiny}</div>
 <div class="bottom">${button('처리 이력',"go('log')")}${button(reviewed?'검토 목록':'홈으로','startPage()','primary')}</div>`
}
