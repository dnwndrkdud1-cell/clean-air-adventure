(() => {
'use strict';
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const icon=Icons,{levels,zones,zoneIcons,obstacles,smokeAt,pairs}=Scenes;
const directions={up:[0,-1,'위'],left:[-1,0,'왼쪽'],down:[0,1,'아래'],right:[1,0,'오른쪽']};
let group=Cast.kids;
let hero=group[0],step=0,mode='select',zone=0,x=6,y=6,row=0;
let walking=false, queue=[],timer=0,dew=false,drops=0, voice=null,sound=false;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let calm=reduced.matches;
const status=s=>{$('#status').textContent=s};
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
$('#teacher').innerHTML=View.actor('owl')+'교사용';
$('#teacher-avatar').innerHTML=View.actor('owl','tell');
$('#directions').innerHTML=Object.entries(directions).map(([k,v])=>
  '<button class="square" data-dir="'+k+'" aria-label="'+v[2]+(v[2].endsWith('쪽')?'으로':'로')+' 한 칸">'+icon('arrow')+'</button>').join('');
$('#steps').innerHTML=[
  ['bloom','꽃을 누르거나 방향키로 걸어가요.'],
  ['drop','물방울은 모으지 않아도 돼요.'],
  ['say','두 그림 중 하나를 골라요.'],
  ['reset','힌트를 보고 다시 골라도 돼요.'],
  ['leaf','카드에서 같은 그림을 찾아요.'],
  ['pause','움직임을 줄일 수 있어요.']
].map(([symbol,s])=>'<li>'+icon(symbol)+'<span>'+s+'</span></li>').join('');
function setGroup(next,focus=false){
  group=next;View.choices(group);select(group[0],focus);
}
$('#switch-friends').onclick=()=>{
  setGroup(group===Cast.kids?Cast.pets:Cast.kids,true);
  tone([392,523]);status((group===Cast.pets?'동물':'어린이')+' 친구를 골라요.');
};
$('#friends').onclick=e=>{
  const button=e.target.closest('button[data-hero]');
  if(!button)return;
  select(button.dataset.hero);tone([440,659]);
};
function select(id,focus=false){
  hero=id;
  for(const b of all('.friend')){
    const on=b.dataset.hero===id;
    b.setAttribute('aria-pressed',String(on));
    if(on&&focus)b.focus();
  }
}
function screen(next){
  document.body.dataset.screen=mode=next;
  document.body.dataset.step=String(step);
  const question=['quiz','retry','success'].includes(next);
  $('#select').hidden=next!=='select';$('#adventure').hidden=next!=='map';
  $('#encounter').hidden=!question;$('#end').hidden=next!=='end';
  $('#matching').hidden=next!=='pairs';
  $('#reset').hidden=next==='select'||next==='end';
  View.backdrop(next,Math.floor(step/3));
  window.scrollTo(0,0);
}
function openPanel(id){
  halt();$(id).showModal();$(id).scrollTop=0;
}
$('#teacher').onclick=()=>{View.teacher(0,step);openPanel('#teachers')};
all('[data-page]').forEach(b=>b.onclick=()=>View.teacher(+b.dataset.page,step));
$('#close-teacher').onclick=()=>$('#teachers').close();
$('#close-fact').onclick=()=>$('#fact').close();
$('#help').onclick=()=>openPanel('#instructions');
$('#close-help').onclick=()=>$('#instructions').close();
$('#reset').onclick=()=>openPanel('#confirm');
$('#cancel-reset').onclick=()=>$('#confirm').close();
$('#confirm-reset').onclick=()=>{$('#confirm').close();home()};
$('#replay').onclick=home;
function home(){
  halt();step=0;zone=0;drops=0;dew=false;screen('select');setGroup(Cast.kids,true);status('처음부터 다시 놀아요.');
}
function begin(){
  step=0;drops=0;showMap();tone([392,523,659])
}
$('#start').onclick=begin;

function locate(el,u,v){
  el.style.left=(u+.5)*100/13+'%';el.style.top=(v+.5)*100/8+'%';
}
function face(){
  const p=$('#player');locate(p,x,y);p.dataset.x=x;p.dataset.y=y;
  View.player(hero,row,walking);
}
function water(){
  $('#water').innerHTML=icon('drop')+'<span class="sr">물방울 </span>'+drops;
  $('#dews').hidden=dew;
}
function showMap(){
  screen('map');zone=Math.floor(step/3);
  if(step%3===0){x=6;y=6}
  row=0;dew=false;
  const [goal,drop,label]=levels[step];
  $('#place').innerHTML=icon(zoneIcons[zone])+zones[zone]+'<small>'+(step%3+1)+' / 3</small>';
  $('#progress').innerHTML=icon('bloom')+'<span><span class="sr">꽃 </span>'+step+' / 9</span>';
  $('#coach').innerHTML=View.actor(Scenes.guides[step],'tell');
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
    status('빈 길이나 꽃을 눌러요.');return
  }
  halt();queue=path;stride()
}
function stride(){
  if(mode!=='map')return;
  const [goal,drop]=levels[step];
  if(!dew&&x===drop[0]&&y===drop[1]){dew=true;drops++;water();status("물방울을 모았어요.");tone([660,988])}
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
  screen(type);View.encounter(type,hero,step);
  if(type==='quiz'){
    all('[data-choice]').forEach(b=>b.onclick=()=>{
      const ok=Number(b.dataset.choice)===levels[step][5];
      if(ok)tone([523,659,784]);encounter(ok?'success':'retry')
    });
  }else if(type==='retry'){
    $('#retry').onclick=()=>encounter('quiz');
  }else{
    $('#next').onclick=()=>{if(step%3===2)pairGame();else{step++;showMap()}};
    if($('#explain'))$('#explain').onclick=()=>{View.fact(Scenes.notes[step]);openPanel('#fact')};
  }
  const head=$('#question');
  head.setAttribute('aria-describedby','chapter');head.focus({preventScroll:true});
}
function pairGame(){
  screen('pairs');
  const pack=[0,1,2,0,1,2],symbols=pairs[zone];
  for(let i=5;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [pack[i],pack[j]]=[pack[j],pack[i]]
  }
  const note=$('#pair-note'),next=$('#pair-go');
  let first=-1,matched=0,locked=false;
  const score=()=>{
    const e=$('#match-score');
    e.setAttribute('aria-label','세 쌍 중 '+matched+'쌍 완성');
    e.innerHTML=symbols.map((_,i)=>icon(i<matched?'bloom':'flower')).join('');
  };
  score();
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
      note.textContent='다른 그림을 다시 찾아볼까요?';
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
    first=-1;matched++;score();note.textContent=phrase;tone([523,784]);
    if(matched!==3){focusCard();return}
    $('#match-title').textContent='세 쌍 완성!';
    next.hidden=false;next.innerHTML=icon('play')+['공원으로 가기','집으로 가기','정원 보러 가기'][zone];
    next.onclick=()=>{if(step===8)finish();else{step++;showMap()}};
    next.focus({preventScroll:true})
  }
  cards.forEach((card,i)=>card.onclick=()=>flip(i));
  $('#match-title').textContent='그림 짝 맞추기';
  $('#match-title').focus({preventScroll:true})
}
function finish(){
  screen('end');tone([523,659,784,1047]);View.end(hero,drops);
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
      e.preventDefault();const ids=group;
      select(ids[(ids.indexOf(hero)+(k==='ArrowRight'?1:ids.length-1))%ids.length],true);tone([523]);
      $('#start').focus({preventScroll:true})
    }else if(k==='Enter'&&e.target===document.body){
      e.preventDefault();begin()
    }
  }else if(mode==='quiz'&&(k==='ArrowLeft'||k==='ArrowRight')){
    e.preventDefault();all('[data-choice]')[k==='ArrowLeft'?0:1].focus()
  }
});
setGroup(group);
})();
