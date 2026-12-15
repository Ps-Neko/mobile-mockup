const logo=()=>`<span class="mark">✳</span>`
const deviceClass=()=>[opts.color?'olive':'',opts.shape?'hard':'',opts.text?'bold':''].join(' ')
const roleControl=()=>'',roleTitle=()=>'수강생'

const views = {
  classes: classes,
  schedule: schedule,
  confirm: confirmBooking,
  complete: complete
}

const catalog=[
 ['판화','종이 위의 정원','서울 성수동','고무판에 식물의 실루엣을 새기고, 두 가지 색으로 나만의 아트 프린트를 찍어 봅니다.',42000,'BLOCK PRINT'],
 ['도예','한 손에 담기는 잔','서울 연희동','손으로 점토를 빚고 숟가락으로 표면을 다듬으며 나만의 작은 찻잔을 완성합니다.',55000,'CERAMICS'],
 ['직조','실로 그리는 풍경','서울 합정동','색실을 고르고 작은 베틀에 한 줄씩 엮어 포근한 벽 장식을 만듭니다.',48000,'WEAVING']
]
let model

function startOver(){Object.assign(opts,{color:0,shape:0,text:0});model={id:0,day:5,time:1,count:2};openScreen('classes')}

function jump(i){active=i;gallery='';closeDialog();render();window.scrollTo(0,0)}

function change(k,i){const y=$('.screen .scroll').scrollTop;model[k]=i;render();$('.screen .scroll').scrollTop=y}

function phoneBody(){return `<div class="screen">${screens[active].draw(model)}</div>`}
const example=()=>({...model})
const money=n=>n.toLocaleString('ko-KR')+'원'
const when=m=>`3월 ${15+m.day}일 (${days[m.day]})`,days=[...'월화수목금토일'],times=['10:00','14:00','17:00']
const price=m=>money(catalog[m.id][4]*m.count)

function flower(x,y,r,c,center,n=10,rot=0){
 return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${r/100})" fill="${c}">${Array.from({length:n},(_,i)=>`<ellipse cy="-50" rx="${135/n+7}" ry="51" transform="rotate(${i*360/n})"/>`).join('')}<circle r="22" fill="${center}"/></g>`
}

function poster(i,cls=''){
 let c='var(--hot)',a='#20211c',w='#fff8dd'
 const art=[
 `<path d="M127 170q105 39 53 173m175-205Q317 225 334 335" stroke="${a}" stroke-width="8" fill="none"/>
 <path fill="${a}" d="M199 304Q51 320 15 214Q143 202 199 304M199 290Q185 189 284 179Q276 251 199 290M329 275Q382 168 483 213Q446 288 329 275M332 311Q307 235 235 258Q257 330 332 311"/>
 ${flower(128,99,140,a,w,12,12)}${flower(363,80,112,w,a,7,24)}
 ${flower(286,316,72,w,a,9,15)}<circle cx="252" cy="48" r="12" fill="${w}"/>`,
 `<path fill="${w}" d="M-10 222 500 127V340H-10Z"/><ellipse cx="207" cy="245" rx="179" ry="35" fill="${a}"/>
 <path d="M127 104Q132 229 184 249H283Q340 225 345 104Z" fill="${c}"/><ellipse cx="236" cy="104" rx="109" ry="37" fill="${w}"/><ellipse cx="236" cy="106" rx="98" ry="28" fill="${a}"/><path d="M334 134Q430 99 389 185Q374 216 312 205" fill="none" stroke="${c}" stroke-width="23"/>
 ${flower(228,188,42,w,a,7)}`,
 `${Array.from({length:18},(_,j)=>`<path d="M-20 ${j*21-80}q118 -105 255 0t270 0" stroke="${[c,w,'#efafcb','#387354'][Math.floor(j/5)]}" fill="none" stroke-width="19"/>`).join('')}${Array.from({length:40},(_,j)=>`<path stroke="#131914" stroke-opacity=".21" stroke-width="3" d="M${j*12} 0v330"/>`).join('')}`]
 return `<div class="poster ${cls}"><svg viewBox="0 0 480 330" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="480" height="330" fill="${[c,'#949bc8',a][i]}"/>${art[i]}</svg></div>`
}

function head(back){
 return `<header class="topline">${back===undefined?'':tool('left','이전 단계',`openScreen('${back}')`)}<span class="wordmark"><svg class="rosette" width="25" height="25" viewBox="0 0 100 100" aria-hidden="true">${flower(50,50,50,'currentColor','currentColor',8)}</svg>MOYA</span><span class="smallcap">SEOUL&nbsp; / &nbsp;2027</span>${more()}</header>`
}

function footer(a,b,fn){
 return `<div class="foot"><button class="cta" onclick="${fn}"><span>${a}</span><span>${b}${ico('right',18)}</span></button></div>`
}
const page=(top,body,foot)=>`${top}<div class="scroll inner">${body}</div>${foot}`

function classes(m){
 const [cat,title,place,desc,p,en]=catalog[m.id]
 return page(head(),`<div class="between"><div class="smallcap">WORKSHOP SERIES</div><b class="smallcap">01 — 03</b></div><h2>주말의 공예실</h2>
 <div class="studioOpts">${catalog.map(([tag],i)=>`<button aria-pressed="${i===m.id}" onclick="change('id',${i})">${tag}</button>`).join('')}</div>
 ${poster(m.id,'heroArt')}
 <div class="cover"><div class="between smallcap"><span>NO. ${number(m.id)} &nbsp;/&nbsp; ${en}</span><span>${place}</span></div>
 <h3>${title}</h3><p class="sub">${desc}</p></div>
 <div class="priceLine between"><span class="sub">90분 · 재료비 포함</span><b>${money(p)} <small>/ 인</small></b></div>`,footer('일정 선택하기','',`openScreen('schedule')`))
}

function schedule(m){
 const [cat,title,place,desc,p]=catalog[m.id]
 const pick=(arr,key,f)=>arr.map((v,i)=>`<button class="${key==='day'?'day':''}" aria-pressed="${m[key]===i}" onclick="change('${key}',${i})">${f(v,i)}</button>`).join('')
 return page(head('classes'),`<div class="smallcap">BOOK A WORKSHOP</div><h2>언제 오시나요?</h2>
 <div class="mini">${poster(m.id)}<div><b>${title}</b><span class="sub">${place} · 90분</span></div></div>
 <div class="piece"><div class="plabel"><b>2027년 3월</b><span class="sub">수업일 선택</span></div><div class="cal">${pick(days,'day',(v,i)=>`<span>${v}</span><b>${15+i}</b>`)}</div></div>
 <div class="piece"><div class="plabel"><b>시작 시간</b></div><div class="times">${pick(times,'time',v=>v)}</div></div>
 <div class="piece between"><div><b>참여 인원</b><div class="sub">최대 4명</div></div><div class="counter"><button aria-label="인원 줄이기" onclick="change('count',${m.count-1})" ${m.count===1?'disabled':''}>${ico('minus')}</button><b>${m.count}명</b><button aria-label="인원 늘리기" onclick="change('count',${m.count+1})" ${m.count===4?'disabled':''}>${ico('plus')}</button></div></div>
 <div class="between total"><div class="sub">${money(p)} × ${m.count}명</div><b>${price(m)}</b></div>`,footer('예약 내용 확인','',`openScreen('confirm')`))
}
const line=(k,v)=>`<div class="between"><span class="sub">${k}</span><b>${v}</b></div>`

function confirmBooking(m){
 const [cat,title,place,desc,p]=catalog[m.id]
 return page(head('schedule'),`<div class="smallcap">YOUR BOOKING</div><h2>예약 내용을<br>확인해 주세요.</h2>
 ${poster(m.id,'reviewArt')}<section class="paper"><h3>${title}</h3>${line('장소',place)}${line('일정',when(m)+' · '+times[m.time])}${line('인원',m.count+'명')}</section>
 <div class="between"><button class="edit" onclick="openScreen('classes')">클래스 변경</button><button class="edit" onclick="openScreen('schedule')">일정·인원 변경</button></div>
 <div class="between priceBlock total"><b>총 참가비</b><h3>${price(m)}</h3></div><p class="tiny">재료비가 포함된 금액입니다. 시안에서는 실제 예약과 결제가 진행되지 않습니다.</p>`,footer('예약 확정하기','',`openScreen('complete')`))
}

function complete(m){
 const [cat,title,place,desc,p,en]=catalog[m.id]
 return `<div class="done">${page(head(),`<div class="smallcap">BOOKING CONFIRMED</div><h2>예약이<br>완료됐어요!</h2>
 <section class="pass"><div class="passBody"><div class="between"><span class="smallcap">ADMIT &nbsp;${number(m.count-1)}</span><span class="smallcap">${en}</span></div>
 <h3>${title}</h3>${line('날짜',when(m))}${line('시작 시간',times[m.time])}${line('장소',place)}${line('인원',m.count+'명')}${line('총 참가비',price(m))}</div>
 <div class="stub"><div class="code" aria-hidden="true"></div><div class="between"><span class="smallcap">MY–03${m.day+15}–0${m.id+1}</span><b class="smallcap">SAMPLE</b></div></div></section>
 <p style="text-align:center;font-size:.83em;font-weight:630;margin-top:15px">시안용 입장권입니다. 실제로 사용할 수 없습니다.</p>`,footer('클래스 다시 보기','',`openScreen('classes')`))}</div>`
}
