(() => {
'use strict';
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const paths={
  play:'M5 2h4v2h3v2h3v2h3v2h3v4h-3v2h-3v2h-3v2H9v2H5z',
  check:'M2 11h4v3h3v2h1v-3h2v-2h2V9h2V7h2V5h4v5h-2v2h-2v2h-2v2h-2v2h-2v2H8v-2H6v-2H4v-2H2z',
  arrow:'M2 10h3V7h3V4h3V2h2v2h3v3h3v3h3v4h-7v8H9v-8H2z',
  help:'M5 7V4h3V2h9v2h2v2h2v5h-3v2h-3v3h-5v-5h3V9h3V6H9v3H5zM10 18h5v4h-5z',
  volume:'M2 8h5V6h3V4h3V2h2v20h-2v-2h-3v-2H7v-2H2z',
  mute:'M16 8h2v2h2V8h2v3h-2v2h2v3h-2v-2h-2v2h-2v-3h2v-2h-2z',
  waves:'M17 8h2v8h-2zM20 5h2v3h1v8h-1v3h-2z',
  pause:'M5 3h5v18H5zM14 3h5v18h-5z',
  reset:'M2 3h3v3h2V4h3V2h8v2h3v3h2v10h-2v3h-4v2H7v-2H4v-4h4v2h8v-2h3V8h-3V6h-5v2H8v2h4v3H2z',
  leaf:'M20 2h2v10h-2v5h-4v3H8l-4 3-2-2 4-4V9h2V7h4V5h5V3h3z',
  drop:'M10 1h4v4h2v3h2v2h2v3h1v6h-2v2h-3v2H8v-2H5v-2H3v-6h1v-3h2V8h2V5h2z',
  flower:'M8 1h8v2h2v4h4v2h2v6h-2v2h-4v4h-2v2H8v-2H6v-4H2v-2H0V9h2V7h4V3h2z',
  heart:'M2 5h2V3h6v2h4V3h6v2h2v10h-3v2h-3v3h-3v2h-2v-2H8v-3H5v-2H2z',
  shield:'M10 1h4v2h4v2h4v10h-2v3h-3v2h-3v2h-4v-2H7v-2H4v-3H2V5h4V3h4z',
  palm:'M4 13V5h3v6h1V2h3v9h1V1h3v10h1V4h3v10l2-2h2v5h-2v2h-2v2h-3v2H8v-2H6v-2H4v-2H2v-4z',
  cloud:'M2 10h3V6h4V4h7v3h3v3h3v3h2v4h-3v2H4v-2H0v-5h2z',
  talk:'M2 3h20v2h2v12h-2v2H11l-6 4v-4H2v-2H0V5h2z',
  house:'M1 10h3V8h2V6h3V4h2V2h2v2h2v2h3v2h2v2h3v3h-3v9h-6v-7h-4v7H4v-9H1z',
  cross:'M9 1h6v8h8v6h-8v8H9v-8H1V9h8z',
  moon:'M8 1h8v2h-4v3h-2v7h2v3h3v2h5v-2h2v3h-2v2h-3v2H8v-2H5v-3H2V7h3V4h3z',
  person:'M8 1h8v2h2v6h-2v2H8V9H6V3h2zM6 13h12v2h3v7H3v-7h3z',
  book:'M2 2h8v2h4V2h8v18h-8v2h-4v-2H2z'
};
const shape=(name,color='currentColor')=>'<path fill="'+color+'" d="'+paths[name]+'"/>';
const fill=(d,color)=>'<path d="'+d+'" fill="'+color+'"/>';
const icon=(name)=>{
  const navy='#233651', white='#fffbe6',green='#35a869',gold='#ffb03e';
  const person=(x,s)=>'<g transform="translate('+x+' '+(22-22*s)+') scale('+s+')">'+shape('person',navy)+fill('M8 4h8v4h-2v1h-4V8H8z','#ffcd91')+fill('M7 15h10v2h2v3H5v-3h2z',green)+'</g>';
  const special={
    drop:shape('drop',navy)+fill('M11 5h2v3h2v3h2v2h2v5h-2v2H7v-2H5v-5h2v-2h2V8h2z','#48c6ff')+fill('M7 14h3v4H7z',white),
    bloom:shape('flower',navy)+fill('M9 3h6v2h1v4h5v6h-5v4h-1v2H9v-2H8v-4H3V9h5V5h1z','#ff8c94')+fill('M9 9h6v6H9z','#ffe05e'),
    leaf:shape('leaf',navy)+fill('M19 5h1v7h-2v4h-3v2H9v-2H8V9h4V7h5V6h2z','#8bdd65')+fill('M7 15h3v-2h2v-2h2V9h2v3h-2v2h-2v2h-2v2H7z',navy),
    sound:shape('volume')+shape('waves'),mute:shape('volume')+shape('mute','#c94c38'),
    smoke:shape('cloud','#737693')+fill('M5 12h3V8h6v2h3v2h3v4H5z','#bcc1d9'),
    wait:shape('pause','#735b9b'),stop:shape('palm','#bd6025')+fill('M7 13h10v6H7z','#ffc159'),
    both:shape('shield','#347594')+fill('M11 5h2v8h-2zM11 15h2v2h-2z',white),
    unsure:shape('help','#716692'),
    love:shape('heart','#e85b6d')+fill('M5 6h4v3H5z',white),
    away:'<g transform="rotate(90 12 12)">'+shape('arrow','#197969')+'</g>',
    say:shape('talk','#26789b')+fill('M4 9h3v3H4zM10 9h3v3h-3zM16 9h3v3h-3z',white),
    alone:person(2,.83),adult:person(-2,.96)+person(11,.58),
    sleep:shape('moon',gold),care:shape('cross','#d95265'),home:shape('house','#c25844'),school:shape('book','#3179a2')+fill('M11 6h2v13h-2z',white)
  };
  return '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" shape-rendering="crispEdges">'+(special[name]||shape(name))+'</svg>'
};
const heroes={
  tori:['토리','씩씩해요','여우'],lumi:['루미','잘 살펴요','토끼'],saemi:['새미','도움을 청해요','병아리']
};
const zones=['학교','공원','집'], zoneIcons=['school','leaf','home'];
// Grid goal, optional dew, heading, situation, two choices, key, feedback, practice.
const levels=[
  [[2,3],[4,5],'맑은 공기를 찾아요','어디에서 놀까요?',
    [['leaf','연기 없는 뜰'],['smoke','담배 연기 옆']],0,
    '담배 연기가 없는 곳에서 놀면 내 몸을 지킬 수 있어요.',
    '연기 없는 곳을 잘 찾았어요!','연기 없이 놀 만한 곳을 말해 봐요.'],
  [[10,5],[8,3],'몸을 지켜요','담배와 전자담배 중\n무엇이 몸에 해로울까요?',
    [['unsure','담배만 해로워요'],['both','둘 다 해로워요']],1,
    '전자담배에도 우리 몸에 해로운 물질이 있어요.',
    '담배도 전자담배도 몸에 해로워요.','손가락 두 개로 ‘둘 다’를 나타내 봐요.'],
  [[6,3],[6,5],'싫을 땐 말해요','누가 담배를 권해요.\n뭐라고 할까요?',
    [['wait','나중에요'],['stop','아니요, 싫어요!']],1,
    '싫을 때는 “아니요”라고 말해도 괜찮아요.',
    '내 마음을 씩씩하게 말했어요!','손바닥을 펴고 “아니요” 해 봐요.'],
  [[10,3],[8,5],'연기에서 멀어져요','놀이터에 담배 연기가 나요.\n어떻게 할까요?',
    [['away','멀리 피할래요'],['wait','그대로 있을래요']],0,
    '다른 사람의 담배 연기를 마셔도 몸에 해로워요. 연기에서 멀어져요.',
    '다른 사람의 담배 연기를 마시는 걸 간접흡연이라고 해요.','연기 없는 곳으로 한 걸음 옮겨 봐요.'],
  [[2,5],[5,3],'친구와 함께해요','친구와 있는데 전자담배를\n권해요. 어떻게 할까요?',
    [['unsure','가까이서 볼래요'],['stop','싫어요. 같이 가자!']],1,
    '전자담배도 몸에 해로워요. 거절하고 친구와 함께 자리를 떠나요.',
    '거절하고 친구와 함께 자리를 떠났어요!','친구에게 “같이 가자!”라고 해 봐요.'],
  [[6,3],[3,5],'도움을 청해요','자꾸 담배를 권해요.\n누구에게 말할까요?',
    [['adult','선생님께 말해요'],['alone','혼자 참아요']],0,
    '혼자 참지 않아도 돼요. 믿을 수 있는 어른에게 도움을 청해요.',
    '선생님처럼 믿을 수 있는 어른에게 알려요.','“도와주세요”라고 말해 봐요.'],
  [[2,4],[4,5],'안전한 곳을 찾아요','집 안에 담배 연기가 들어와요.\n어떻게 할까요?',
    [['smoke','연기 옆에 있어요'],['away','연기 없는 방에 가요']],1,
    '연기 옆에 있으면 간접흡연을 할 수 있어요. 안전한 방으로 옮겨요.',
    '연기 없는 방으로 잘 옮겼어요!','왜 자리를 옮겼는지 말해 봐요.'],
  [[10,3],[6,5],'어른에게 알려요','안전한 방으로 왔어요.\n이제 어떻게 할까요?',
    [['adult','보호자께 알려요'],['alone','혼자 해결해요']],0,
    '혼자 해결할 필요가 없어요. 나를 돌봐 주는 어른에게 알려요.',
    '믿을 수 있는 어른이 도와줄 거예요.','“연기가 들어와요. 도와주세요!” 해 봐요.'],
  [[6,5],[8,3],'내 몸을 아껴요','목이 마르고 피곤해요.\n내 몸을 어떻게 돌볼까요?',
    [['drop','물 마시고 쉬어요'],['wait','참고 계속 놀아요']],0,
    '내 몸이 힘들다는 신호를 들어 봐요. 잠깐 쉬어도 좋아요.',
    '물도 마시고 푹 쉬며 내 몸을 아껴요.','오늘 할 건강한 일을 하나 말해 봐요.']
];
const directions={up:[0,-1,'위'],left:[-1,0,'왼쪽'],down:[0,1,'아래'],right:[1,0,'오른쪽']};
const obstacles=[
 [[4,4],[8,4],[3,6],[9,6],[1,2],[11,2]],
 [[3,4],[4,4],[8,4],[9,4],[4,6],[8,6]],
 [[4,4],[7,4],[9,4],[3,6],[9,6],[1,2],[11,2]]
];
const smokeAt=[[10,4],null,null,[2,4],null,null,[10,4],null,null];
let hero='tori',step=0,mode='select',zone=0,x=6,y=6,row=0;
let walking=false, queue=[],timer=0,dew=false,drops=0, voice=null,sound=false;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let calm=reduced.matches;
const landscape=$('#landscape');
const status=s=>{$('#status').textContent=s};
function sprite(id,action='idle'){
  return '<span class="sprite '+id+' '+action+'" aria-hidden="true"></span>';
}
function tone(notes) {
  if(!sound||!voice)return;
  notes.forEach((n,i)=>{
    const osc=voice.createOscillator(),gain=voice.createGain(),t=voice.currentTime+i*.115;
    osc.type='triangle';osc.frequency.value=n;
    gain.gain.setValueAtTime(0,t);gain.gain.linearRampToValueAtTime(.075,t+.012);
    gain.gain.exponentialRampToValueAtTime(.0001,t+.21);
    osc.connect(gain);gain.connect(voice.destination);osc.start(t);osc.stop(t+.23)
  });
}
function motion(v) {
  calm=v;document.body.classList.toggle('calm',calm);
  $('#motion').setAttribute('aria-pressed',String(calm));
  $('#motion').innerHTML=icon(calm?'play':'pause');
  $('#motion').title=calm?'움직임 켜기':'움직임 줄이기';
}
$('#motion').onclick=()=>{motion(!calm);status(calm?'움직임을 줄였어요.':'움직임을 켰어요.')};
reduced.addEventListener('change',e=>motion(e.matches));motion(calm);
$('#sound').innerHTML=icon('mute');
$('#sound').onclick=()=>{
  try{
    if(!voice)voice=new AudioContext();
    if(voice.state==='suspended')voice.resume().catch(()=>status('소리를 켤 수 없어요.'));
    sound=!sound;$('#sound').setAttribute('aria-pressed',String(sound));
    $('#sound').innerHTML=icon(sound?'sound':'mute');
    $('#sound').title=sound?'효과음 끄기':'효과음 켜기';tone([523,659]);
  }catch{ status('이 기기에서는 소리 없이 놀아요.') }
};
$('#reset').innerHTML=icon('reset');$('#help').innerHTML=icon('help');
$('#start').innerHTML=icon('play')+'모험 시작';
$('#friends').innerHTML=Object.entries(heroes).map(([id,[name,quality,species]])=>
  '<button class="friend" data-hero="'+id+'" aria-label="'+species+' '+name+', '+quality+'">'+
  '<span class="badge">'+icon('check')+'</span><span class="portrait">'+sprite(id)+'</span>'+
  '<strong>'+name+'</strong><span class="quality">'+quality+'</span></button>').join('');
$('#directions').innerHTML=Object.entries(directions).map(([k,v])=>
  '<button class="square" data-dir="'+k+'" aria-label="'+v[2]+(v[2].endsWith('쪽')?'으로':'로')+' 한 칸">'+icon('arrow')+'</button>').join('');
$('#steps').innerHTML=[
  ['bloom','꽃을 누르거나 방향키로 걸어가요.'],
  ['drop','물방울도 모아 봐요. 놓쳐도 괜찮아요.'],
  ['say','두 그림 중 하나를 골라요. 다시 해도 돼요.'],
  ['leaf','같은 그림끼리 짝을 지어 봐요. 꽃 아홉 송이로 정원을 완성해요.'],
  ['pause','움직임을 줄일 수 있어요. 시간은 넉넉해요.']
].map(([symbol,s])=>'<li>'+icon(symbol)+'<span>'+s+'</span></li>').join('');
function select(id,focus=false){
  hero=id;
  for(const b of all('.friend')){
    const on=b.dataset.hero===id;
    b.setAttribute('aria-pressed',String(on));
    if(on&&focus)b.focus();
  }
}
all('.friend').forEach(b=>b.onclick=()=>{
  select(b.dataset.hero);tone([440,659]);
  if(!calm){
    const s=b.querySelector('.sprite');
    s.classList.remove('joy');void s.offsetWidth;s.classList.add('joy');
    setTimeout(()=>s.classList.remove('joy'),670)
  }
});
function screen(next){
  document.body.dataset.screen=mode=next;
  document.body.dataset.step=String(step);
  const question=['quiz','retry','success'].includes(next);
  $('#select').hidden=next!=='select';$('#adventure').hidden=next!=='map';
  $('#encounter').hidden=!question;$('#end').hidden=next!=='end';
  $('#matching').hidden=next!=='pairs';
  $('#reset').hidden=next==='select'||next==='end';
  window.scrollTo(0,0);
}
function openPanel(id){
  halt();$(id).showModal();
}
$('#help').onclick=()=>openPanel('#instructions');
$('#close-help').onclick=()=>$('#instructions').close();
$('#reset').onclick=()=>openPanel('#confirm');
$('#cancel-reset').onclick=()=>$('#confirm').close();
$('#confirm-reset').onclick=()=>{$('#confirm').close();home()};
$('#replay').onclick=home;
function home(){
  halt();step=0;zone=0;drops=0;dew=false;screen('select');select('tori',true);status('처음부터 다시 놀아요.');
}
function begin(){
  step=0;drops=0;showMap();tone([392,523,659])
}
$('#start').onclick=begin;

function locate(el,u,v){
  el.style.left=(u+.5)*100/13+'%';el.style.top=(v+.5)*100/8+'%';
}
function face(){
  const p=$('#player');
  locate(p,x,y);p.dataset.x=x;p.dataset.y=y;
  const s=p.firstElementChild;
  s.className='sprite '+hero+(walking?' walk':' idle');
  s.style.backgroundPositionY=row*100/3+'%';
}
function water(){
  const el=$('#water');
  el.innerHTML=icon('drop')+(dew?'물방울을 모았어요!':'물방울도 찾아볼까요?');
  $('#dews').hidden=dew;
}
function showMap(){
  screen('map');zone=Math.floor(step/3);
  if(step%3===0){x=6;y=6}
  row=0;dew=false;
  const [goal,drop,label]=levels[step];
  $('#place').innerHTML=icon(zoneIcons[zone])+zones[zone]+'<small>'+(zone+1)+' / 3</small>';
  $('#progress').innerHTML=icon('bloom')+'<span>꽃 '+step+' / 9</span>';
  $('#goal').textContent=label;
  $('#guide').textContent='꽃을 누르거나 걸어가요.';
  const t=$('#target');
  t.innerHTML=icon('bloom');locate(t,...goal);
  t.setAttribute('aria-label',label+'. 꽃으로 걸어가기');
  const d=$('#dews');d.innerHTML='<button aria-label="물방울로 걸어가기">'+icon('drop')+'</button>';
  d.firstElementChild.onclick=()=>travel(...drop);
  locate(d,...drop);water();face();
  Art.plot($('#tiles'),zone,obstacles[zone],smokeAt[step]);
  t.focus({preventScroll:true});
  status(zones[zone]+'에서 '+label+'. 방향키로 걷거나 꽃을 눌러요. 꽃 '+step+'송이.');
}
function pass(a,b){
  if(a<1||a>11||b<3||b>6)return false;
  if(a===smokeAt[step]?.[0]&&b===smokeAt[step]?.[1])return false;
  return !obstacles[zone].some(([u,v])=>u===a&&v===b);
}
function pathTo(u,v){
  const work=[[x,y,[]]],seen=new Set([y*13+x]);
  for(let i=0;i<work.length;i++){
    const [a,b,path]=work[i];
    if(u===a&&v===b)return path;
    for(const [k,[dx,dy]] of Object.entries(directions)){
      const p=a+dx,q=b+dy,id=q*13+p;
      if(!seen.has(id)&&pass(p,q)){
        work.push([p,q,path.concat(k)]);seen.add(id)
      }
    }
  }
  return null;
}
function halt(){
  clearTimeout(timer);queue=[];walking=false;
  if(mode==='map')face()
}
function travel(u,v){
  if(mode!=='map')return;
  const path=pathTo(u,v);
  if(path===null){
    $('#guide').textContent='빈 길이나 꽃을 눌러요.';
    status('막힌 곳이에요. 빈 길이나 꽃을 눌러요.');return
  }
  halt();queue=path;stride()
}
function stride(){
  if(mode!=='map')return;
  const [goal,drop]=levels[step];
  if(!dew&&x===drop[0]&&y===drop[1]){dew=true;drops++;water();tone([660,988])}
  if(x===goal[0]&&y===goal[1]){
    halt();tone([523,784]);encounter('quiz');return
  }
  if(!queue.length){
    walking=false;face();
    const dx=goal[0]-x,dy=goal[1]-y;
    status('꽃까지 '+(dx?(dx>0?'오른쪽 ':'왼쪽 ')+Math.abs(dx)+'칸 ':'')+
      (dy?(dy>0?'아래 ':'위 ')+Math.abs(dy)+'칸':'')+'. 장애물은 돌아가요.');return
  }
  const dir=queue.shift(),[a,b]=directions[dir];
  row={down:0,left:1,right:2,up:3}[dir];
  if(!pass(x+a,y+b)){
    const smoke=smokeAt[step];
    $('#guide').textContent=smoke&&smoke[0]===x+a&&smoke[1]===y+b?'연기에서 멀어져요.':'다른 길로 가 볼까요?';
    status($('#guide').textContent);halt();return
  }
  $('#guide').textContent='꽃을 누르거나 걸어가요.';
  x+=a;y+=b;walking=true;face();
  timer=setTimeout(stride,calm?0:140)
}
function go(dir){
  if(mode!=='map'||document.querySelector('dialog[open]'))return;
  if(walking&&queue.length===0){
    queue.push(dir);return
  }
  halt();queue=[dir];stride()
}
all('[data-dir]').forEach(b=>b.onclick=()=>go(b.dataset.dir));
$('#target').onclick=()=>travel(...levels[step][0]);
$('#field').addEventListener('click',e=>{
  if(e.target.closest('button'))return;
  const r=$('#field').getBoundingClientRect();
  travel(Math.floor((e.clientX-r.left)*13/r.width),Math.floor((e.clientY-r.top)*8/r.height))
});
function encounter(type){
  screen(type);
  const [,,label,q,choices,key,hint,good,practice]=levels[step];
  const scene=$('#scene'),head=$('#question'),body=$('#response');
  scene.innerHTML=sprite(hero,type==='success'?'joy':'idle')+
    '<div>'+icon(zoneIcons[zone])+zones[zone]+' · '+(step%3+1)+'/3</div>';
  if(type==='quiz'){
    head.textContent=q;
    body.innerHTML='<div class="two options">'+choices.map(([symbol,text],i)=>
      '<button data-choice="'+i+'">'+icon(symbol)+'<span>'+text+'</span></button>').join('')+'</div>';
    all('[data-choice]').forEach(b=>b.onclick=()=>{
      const ok=Number(b.dataset.choice)===key;
      if(ok)tone([523,659,784]);encounter(ok?'success':'retry')
    })
  }else if(type==='retry'){
    head.textContent='천천히 생각해 봐요';
    body.innerHTML='<p>'+hint+'</p><button class="action" id="retry">'+icon('reset')+'다시 해 보기</button>';
    $('#retry').onclick=()=>encounter('quiz');
  }else{
    head.textContent=good;
    const next=step%3===2?'그림 짝 맞추기':'다음 꽃 찾기';
    body.innerHTML='<p class="try">'+icon('say')+practice+'</p><div class="earned" aria-label="모은 꽃 '+(step+1)+'송이">'+
      Array.from({length:9},(_,i)=>icon(i<=step?'bloom':'flower')).join('')+'</div>'+
      '<button class="action" id="next">'+icon('play')+next+'</button>';
    $('#next').onclick=()=>{if(step%3===2)pairGame();else{step++;showMap()}}
  }
  head.setAttribute('aria-describedby','response');head.focus({preventScroll:true});
}
// Three short recall games. A mismatched pair stays open until the player is ready.
const pairs=[
  [['leaf','나뭇잎','연기 없는 곳에서 놀아요.'],['love','하트','내 몸은 소중해요.'],['stop','손바닥','“아니요, 싫어요!”라고 말해요.']],
  [['away','화살표','담배 연기에서 멀어져요.'],['say','말풍선','친구에게 “같이 가자!” 해요.'],['adult','어른과 아이','선생님께 도움을 청해요.']],
  [['home','집','연기 없는 방으로 가요.'],['drop','물방울','목이 마르면 물을 마셔요.'],['sleep','달','피곤할 때는 푹 쉬어요.']]
];
function pairGame(){
  screen('pairs');
  const pack=[0,1,2,0,1,2],symbols=pairs[zone];
  for(let i=5;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [pack[i],pack[j]]=[pack[j],pack[i]]
  }
  const note=$('#pair-note'),next=$('#pair-go');
  let first=-1,matched=0,locked=false;
  next.hidden=true;
  const prompt=()=>note.textContent='카드 두 장을 열어 봐요.';
  prompt();
  $('#cards').innerHTML=pack.map((_,i)=>'<button class="card" aria-label="'+(i+1)+'번 카드 열기">'+icon('help')+'</button>').join('');
  const cards=all('.card');
  const focusCard=()=>cards.find(b=>!b.disabled&&!b.hasAttribute('aria-pressed'))?.focus({preventScroll:true});
  function hide(i){
    const b=cards[i];b.innerHTML=icon('help');b.removeAttribute('aria-pressed');
    b.setAttribute('aria-label',(i+1)+'번 카드 열기')
  }
  function flip(i){
    if(locked||i===first||cards[i].disabled)return;
    const [symbol,name,phrase]=symbols[pack[i]];
    const b=cards[i];b.setAttribute('aria-pressed','true');
    b.innerHTML=icon(symbol);b.setAttribute('aria-label',(i+1)+'번 '+name);
    if(first<0){
      note.textContent=name+' 그림을 하나 더 찾아요.';first=i;tone([494]);return
    }
    if(pack[first]!==pack[i]){
      note.textContent='서로 다른 그림이에요. 다시 해 봐요.';
      locked=true;next.hidden=false;next.innerHTML=icon('reset')+'다시 찾기';
      next.onclick=()=>{
        hide(i);hide(first);first=-1;locked=false;next.hidden=true;prompt();focusCard()
      };
      next.focus({preventScroll:true});return
    }
    for(const k of [i,first]){
      cards[k].disabled=true;cards[k].innerHTML+=icon('check');
      cards[k].setAttribute('aria-label',name+' 짝 완성')
    }
    first=-1;matched++;note.textContent=phrase;tone([523,784]);
    if(matched!==3){focusCard();return}
    $('#match-title').textContent='세 쌍을 다 찾았어요!';
    next.hidden=false;next.innerHTML=icon('play')+['공원으로 가기','집으로 가기','정원 보러 가기'][zone];
    next.onclick=()=>{if(step===8)finish();else{step++;showMap()}};
    next.focus({preventScroll:true})
  }
  cards.forEach((card,i)=>card.onclick=()=>flip(i));
  $('#match-title').textContent='같은 그림을 찾아요!';
  $('#match-title').focus({preventScroll:true})
}
function finish(){
  screen('end');tone([523,659,784,1047]);
  Art.garden($('#bloom'));
  $('#party').innerHTML=Object.keys(heroes).map(id=>sprite(id,'joy')).join('');
  $('#harvest').innerHTML=icon('bloom')+' 꽃 9송이'+(drops?'　'+icon('drop')+' 물방울 '+drops+'개':'');
  $('#finish').focus({preventScroll:true});
  status('꽃 아홉 송이로 맑은숨 정원을 완성했어요! 물방울 '+drops+'개를 모았어요.');
}
document.addEventListener('keydown',e=>{
  if(e.altKey||e.metaKey||e.ctrlKey||$('dialog[open]'))return;
  const k=e.key;
  if((k==='Enter'||k===' ')&&e.repeat){e.preventDefault();return}
  if(mode==='map'){
    const dir=({ArrowUp:'up',ArrowLeft:'left',ArrowRight:'right',ArrowDown:'down',w:'up',a:'left',s:'down',d:'right'})[k];
    if(dir){
      e.preventDefault();if(!e.repeat||!walking)go(dir)
    }
  }else if(mode==='select'){
    if(k==='ArrowLeft'||k==='ArrowRight'){
      e.preventDefault();const ids=Object.keys(heroes);
      select(ids[(ids.indexOf(hero)+(k==='ArrowRight'?1:2))%3],true);tone([523]);
      $('#start').focus({preventScroll:true})
    }else if(k==='Enter'&&e.target===document.body){
      e.preventDefault();begin()
    }
  }else if(mode==='quiz'&&(k==='ArrowLeft'||k==='ArrowRight')){
    e.preventDefault();all('[data-choice]')[k==='ArrowLeft'?0:1].focus()
  }
});
Art.logo($('#logo'));Art.meadow(landscape);
let resize;
window.addEventListener('resize',()=>{
  clearTimeout(resize);resize=setTimeout(()=>Art.meadow(landscape),100)
});
select(hero);
})();
