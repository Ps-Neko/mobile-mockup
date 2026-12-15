// project.json의 화면 순서와 설정을 모든 검토 화면에서 공유한다.
const { project, notice } = spec
const opts = Object.create(null)
const controls = spec.controls.map(({ key, label, options }) => [key, label, options])
const screenTitle = () => screens[active].title
const $=s=>document.querySelector(s)
const escapeText=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const number=i=>String(i+1).padStart(2,'0')
const atPhone=matchMedia('(max-width:680px)')
const frame=html=>`<div class="bezel"><div class="device ${deviceClass()}">${html}</div></div>`
const button=(label,fn,cls='outline')=>`<button type="button" class="${cls}" onclick="${fn}">${label}</button>`
const tool=(key,label,action)=>`<button type="button" class="iconBtn" aria-label="${label}" onclick="${action}">${ico(key,22)}</button>`
const more=()=>tool('settings','시안 설정','settingsDialog()')
let gallery='',active=0

// 앱 안에서 이동할 때는 화면 순서가 달라져도 유지되는 key를 쓴다.
function openScreen(key) {
  const index = screens.findIndex(screen => screen.key === key)
  if (index < 0) throw Error('화면 정의 확인 필요 ' + key)
  jump(index)
}

function preferences(){
 return `<div class="flexBetween"><h3>${ico('sliders',18)} 세부 조정</h3>${button('초기화','startOver()','')}</div>
 <div class="choices">${controls.map(([key,title,labels])=>`<div><b>${escapeText(title)}</b><div role="group" aria-label="${escapeText(title)}" class="segment">${labels.map((label,i)=>`<button aria-pressed="${opts[key]===i}" onclick="choose('${key}',${i})">${escapeText(label)}</button>`).join('')}</div></div>`).join('')}</div>`
}

function choose(k,i){
 opts[k]=i
 const y=$('.device .scroll')?.scrollTop||0
 const open=$('#panel').open
 render()
 if($('.device .scroll'))$('.device .scroll').scrollTop=y
 if(open)settingsDialog()
}

function settingsDialog(){
 const p=$('#panel'),v=screens[active]
 p.innerHTML=`<div class="flexBetween"><h2 id="panelTitle">${number(active)}　${escapeText(v.title)}</h2>${tool('close','닫기',"closeDialog()")}</div>
 <p>${escapeText(v.note)}</p>${preferences()}${roleControl()}
 ${button(`${ico('grid',17)}전체 시안 보기`,'showGallery()')}<p>${escapeText(notice)}</p>
 ${button('시안으로 돌아가기','closeDialog()','primary')}`
 if(!p.open)p.showModal()
}

function closeDialog(){$('#panel').close()}

function showGallery(group=screens[active].group){
 closeDialog();gallery=group;render();window.scrollTo(0,0)
}

function hideGallery(){gallery='';render();window.scrollTo(0,0)}

function deck(){
 const groups=[...new Set(screens.map(s=>s.group))]
 return `<main class="gallery"><div class="deckHead"><div><div class="inline">${logo()}${escapeText(project)}</div><h1>모바일 세부 조정안</h1></div>
 ${button(ico('left',16)+'시안으로 돌아가기','hideGallery()')}</div>
 <div class="deckTabs">${groups.map((g,i)=>`<button aria-pressed="${g===gallery}" onclick="showGallery(screens[${screens.findIndex(s=>s.group===g)}].group)">${escapeText(g)}</button>`).join('')}</div>
 <div class="deckGrid">${screens.map((v,i)=>v.group!==gallery?'':`<section class="tile" tabindex="0" role="button" aria-label="${number(i)} ${escapeText(v.title)} 열기" onclick="jump(${i})" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();this.click()}"><div><span>${number(i)}</span>${escapeText(v.title)}${ico('expand',16)}</div>
 ${frame(`<div class="screen" inert>${v.draw(example(i))}</div>`)}</section>`).join('')}</div>
 <footer>화면을 누르면 해당 단계를 조작할 수 있습니다. 전체 보기에는 예시 데이터가 표시됩니다.</footer></main>`
}

function workbench(){
 const v=screens[active],current=screenTitle()
 return `<div class="workbench">
 <aside class="leftMenu"><div class="reviewLogo">${logo()}<div><b>${escapeText(project)}</b><small>모바일 세부 조정안</small></div></div>
 <button class="allScreens" onclick="showGallery()">${ico('grid',17)}전체 시안 보기 ${ico('right',15)}</button>
 <nav class="jumpList" aria-label="화면 목록">${screens.map((s,i)=>`${screens[i-1]?.group!==s.group?`<h4>${escapeText(s.group)}</h4>`:''}<button aria-pressed="${active===i}" onclick="jump(${i})"><span>${number(i)}</span>${escapeText(s.title)}</button>`).join('')}</nav></aside>
 <main class="stage">${frame(phoneBody())}
 <div class="arrowbar">${tool('left','이전 시안','step(-1)')}${button(`${number(active)}　${escapeText(current)}　/　${screens.length}`,'showGallery()','')}${tool('right','다음 시안','step(1)')}</div></main>
 <aside class="rightMenu"><div class="noteCard"><span class="reviewLabel">${escapeText(roleTitle())} · ${number(active)}</span><h2>${escapeText(current)}</h2><p>${escapeText(v.note)}</p></div>
 <section class="tune">${preferences()}</section>${roleControl()}<p class="demoHint">${escapeText(notice)}</p></aside></div>`
}

function fit(){
 document.querySelectorAll('.bezel').forEach(b=>{
  const zoom=gallery?b.clientWidth/390:Math.min(1.08,Math.max(468,innerHeight-100)/844,(b.parentElement.clientWidth-24)/390)
  if(!gallery)b.style.width=390*zoom+'px'
  b.style.height=844*zoom+'px'
  b.firstElementChild.style.transform=`scale(${zoom})`
 })
}

function render(){
 let l=$('.jumpList')?.scrollTop||0,r=$('.rightMenu')?.scrollTop||0
 $('#app').innerHTML=gallery?deck():atPhone.matches?`<main class="inHand"><div class="device ${deviceClass()}">${phoneBody()}</div></main>`:workbench()
 fit()
 if($('.jumpList')){
  const n=$('.jumpList'),a=n.querySelector('[aria-pressed=true]')
  n.scrollTop=l;$('.rightMenu').scrollTop=r
  const b=a.getBoundingClientRect(),c=n.getBoundingClientRect()
  if(b.top<c.top)n.scrollTop+=b.top-c.top
  if(b.bottom>c.bottom)n.scrollTop+=b.bottom-c.bottom
 }
 if(gallery)$('.deckTabs [aria-pressed=true]')?.scrollIntoView({block:'nearest',inline:'nearest'})
}

function step(d){jump((active+d+screens.length)%screens.length)}
window.addEventListener('resize',fit)
atPhone.addEventListener('change',render)
document.addEventListener('keydown',e=>{
 if($('#panel').open||e.altKey||e.ctrlKey||e.metaKey||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return
 if(e.key==='Escape'&&gallery)hideGallery()
 if(!gallery&&!atPhone.matches&&['ArrowLeft','ArrowRight'].includes(e.key))step(e.key==='ArrowLeft'?-1:1)
})
