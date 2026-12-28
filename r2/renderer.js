/* Artwork and DOM presentation only. No scoring, routing, storage or network. */
const View=(()=>{
  'use strict';
  const find=s=>document.querySelector(s), icon=Icons;
  const {people,kids,pets,risks}=Cast;
  const {levels,zones,zoneIcons,guides,gestures,places,notes}=Scenes;
  function actor(id,pose='front',row=0){
    const a=people[id];
    if(a.sheet){
      const action=pose==='happy'?'joy':pose==='walk'?'walk':'idle';
      return '<span aria-hidden="true" class="actor pet '+action+'" style="--size:'+a.size+';background-image:url(assets/'+a.sheet+');background-position-y:'+row*100/3+'%"></span>';
    }
    const chosen=a.poses.includes(pose)?pose:a.poses[0];
    return '<img class="actor '+id+'" aria-hidden="true" draggable="false" alt="" style="--size:'+a.size+'" src="assets/'+id+'/'+chosen+'.svg">';
  }
  function choices(group){
    const animals=group===pets;
    find('#friends').dataset.kind=animals?'pets':'kids';
    find('#friends').innerHTML=group.map(id=>{
      const {name,description}=people[id];
      return '<button class="friend" data-hero="'+id+'" aria-label="'+(description?description+' ':'')+name+'">'+
      '<span class="portrait">'+actor(id,id==='a'?'tell':'front')+'</span>'+
      '<span class="tag"><span class="badge">'+icon('check')+'</span>'+name+'</span></button>';
    }).join('');
    const thumbs=animals?kids:pets;
    find('#switch-friends').innerHTML='<span class="thumbs">'+thumbs.map(id=>actor(id)).join('')+'</span>'+
      (animals?'어린이 친구':'동물 친구')+icon('reset');
  }
  function player(id,row,walking){
    const p=find('#player');
    const pose=Cast.people[id].sheet?(walking?'walk':'front'):[walking?'walk':'front','side','side','back'][row];
    const key=[id,row,pose].join('-');
    if(p.dataset.pose!==key){p.dataset.pose=key;p.innerHTML=actor(id,pose,row)}
    p.classList.toggle('west',row===1&&!Cast.people[id].sheet);
    p.classList.toggle('walking',walking);
  }
  function backdrop(screen,zone){
    document.body.dataset.place=['map','quiz','retry','success','pairs'].includes(screen)?places[zone]:'park';
  }
  function encounter(mode,hero,step){
    const zone=Math.floor(step/3), [,,label,q,options,,hint,good]=levels[step];
    const retry=mode==='retry',quiz=mode==='quiz',id=retry?guides[step]:hero;
    const pose=retry?'tell':quiz?([5,7].includes(step)?'listen':'curious'):Cast.people[hero].sheet?'happy':gestures[step];
    const partner=step===4?(hero==='a'?'b':'a'):step===5?'owl':step===7?'wolf':null;
    find('#scene').innerHTML=actor(id,pose)+(partner&&!retry?actor(partner,quiz?'listen':'happy'):'');
    find('#chapter').innerHTML=quiz?icon(zoneIcons[zone])+zones[zone]+' <span>'+(step%3+1)+' / 3</span>':retry?icon('say')+people[id].name+'의 힌트':icon('bloom')+'꽃 '+(step+1)+' / 9';
    find('#question').textContent=quiz?q:retry?hint:good;
    const body=find('#response');
    if(quiz){
      body.innerHTML='<div class="two options">'+options.map(([symbol,text],i)=>
        '<button data-choice="'+i+'"><span class="picture">'+icon(symbol)+'</span><span>'+text+'</span></button>').join('')+'</div>';
    }else if(retry){
      body.innerHTML='<button class="action" id="retry">'+icon('reset')+'다시 고르기</button>';
    }else{
      const next=step%3===2?'그림 짝 맞추기':'다음 꽃 찾기';
      body.innerHTML='<div class="earned" role="img" aria-label="모은 꽃 '+(step+1)+'송이">'+
        levels.map((_,i)=>icon(i<=step?'bloom':'flower')).join('')+'</div>'+
        '<button class="action" id="next">'+icon('play')+next+'</button>'+
        (notes[step]?'<button class="paper" id="explain" aria-haspopup="dialog">'+icon('book')+'연기의 해로운 점</button>':'');
    }
  }
  function fact(id){
    find('#fact-art').innerHTML=actor('owl','tell')+actor(id,'focus');
    find('#fact-body').textContent=people[id].harm;
  }
  function end(hero,drops){
    const friends=[...kids,'owl','wolf'];
    if(pets.includes(hero))friends.splice(1,0,hero);
    else if(hero==='b')friends.splice(0,2,'b','a');
    find('#party').innerHTML=friends.map(id=>actor(id,'happy')).join('');
    find('#garden').innerHTML=levels.map(()=>icon('bloom')).join('');
    find('#harvest').innerHTML=icon('bloom')+'꽃 9송이 '+icon('drop')+'물방울 '+drops+'개';
    find('#replay').innerHTML=icon('reset')+'다시 놀기';
  }
  function teacher(n,step){
    const zone=Math.floor(step/3);
    const pages=[
      '<h3>꽃 아홉 송이로 완성하는 정원</h3>'+
      '<ul class="outline">'+[
        ['school','학교','연기 없는 곳 찾기 · 몸 지키기 · 거절하기'],
        ['leaf','공원','멀리 피하기 · 친구와 떠나기 · 도움 청하기'],
        ['home','집','안전한 방 찾기 · 어른에게 알리기 · 쉬기']
      ].map(([glyph,title,text])=>'<li>'+icon(glyph)+'<b>'+title+'</b><span>'+text+'</span></li>').join('')+'</ul>'+
      '<p>꽃을 눌러 한 문제씩 풉니다. 장소마다 세 문제를 풀고 그림 세 쌍을 맞추세요. 물방울은 선택 활동입니다.</p>'+
      '<p class="safe">가족의 흡연 경험은 묻지 마세요. 말하기 어려운 아이는 그림을 가리켜도 됩니다.</p>',
      '<h3>어떻게 말해 볼까요?</h3><div class="zones">'+zones.map((z,i)=>'<button data-rehearse="'+i+'" aria-pressed="'+(zone===i)+'">'+z+'</button>').join('')+
      '</div><div id="rehearsal"></div><p class="safe">다른 사람의 담배 연기를 마시는 것을 간접흡연이라고 해요. 아이는 먼저 피하고, 안전은 어른이 책임져요.</p>',
      '<h3>담배 연기 속 해로운 물질</h3><p>02의 악당은 물질의 작용을 그린 비유입니다. 사람을 악당이라고 부르지 않아요.</p>'+
      '<ul class="risks">'+risks.map(id=>'<li>'+actor(id,'focus')+'<div><b>'+people[id].name+' · '+people[id].prop+'</b><br>'+people[id].harm+'</div></li>').join('')+'</ul>',
      '<h3>캐릭터 이름 미확정</h3><div class="cast">'+['a','b','owl','wolf'].map(id=>actor(id)).join('')+'</div>'+
      '<p>03은 어린이 두 명, 부엉이 선생님, 늑대 아저씨로 해석했습니다. 02와 03은 고객 원화 없이 만든 독립 시안입니다. 고객 채택과 2027년 공식 승인은 확인되지 않았습니다.</p>'+
      '<p class="safe"><b>04 AR 포토존 · 데모 안내</b><br>부엉이와 함께 사진을 찍는 별도 체험입니다. 주소 확정 후 연결 예정이며 여기서는 카메라를 쓰지 않습니다.</p>'
    ];
    find('#teacher-body').innerHTML=pages[n];
    document.querySelectorAll('[data-page]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.page===n)));
    if(n===1){
      const rehearse=z=>{
        document.querySelectorAll('[data-rehearse]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.rehearse===z)));
        find('#rehearsal').innerHTML='<ol>'+levels.slice(z*3,z*3+3).map(l=>'<li><b>'+l[4][l[5]][1]+'</b><br>'+l[8]+'</li>').join('')+'</ol>';
      };
      document.querySelectorAll('[data-rehearse]').forEach(b=>b.onclick=()=>rehearse(+b.dataset.rehearse));
      rehearse(zone);
    }
  }
  return {actor,choices,player,backdrop,encounter,fact,end,teacher};
})();
