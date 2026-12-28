// Independent proposals. Display labels describe a role or clothes. Names are unconfirmed.
const Cast = (() => {
  'use strict';
  const kids = ['a','b'], pets = ['tori','lumi','saemi'];
  const people = {
    a: {source:'us03-a', name:'꽃핀 친구', size:1, poses:['front','tell','happy','curious','listen','walk','side','back','stop']},
    b: {source:'us03-b', name:'멜빵 친구', size:1.04, poses:['front','tell','happy','curious','listen','walk','side','back','stop']},
    owl: {source:'us03-owl', reference:'owl-teacher', name:'부엉이 선생님', size:1.12, poses:['front','tell','listen','happy']},
    wolf: {source:'us03-wolf', name:'늑대 아저씨', size:1.26, poses:['tell','listen','happy']},
    tori: {name:'토리', description:'씩씩한 여우', sheet:'tori.png', size:.72},
    lumi: {name:'루미', description:'잘 살피는 토끼', sheet:'lumi.png', size:.72},
    saemi: {name:'새미', description:'도움을 청하는 병아리', sheet:'saemi.png', size:.72},
    nicotine: {name:'니코틴', poses:['focus'], size:.75, prop:'고리', harm:'니코틴은 담배 생각이 고리처럼 자꾸 되돌아오게 해요.'},
    tar: {name:'타르', poses:['focus'], size:.75, prop:'물감', harm:'끈적한 물감 같은 타르에는 폐를 해치는 물질이 섞여 있어요.'},
    co: {name:'일산화탄소', poses:['focus'], size:.75, prop:'자리 도장', harm:'일산화탄소는 산소 자리를 차지해 피가 산소를 나르기 어렵게 해요.'}
  };
  return {kids,pets,people,risks:['tar','nicotine','co'],provisional:true};
})();
