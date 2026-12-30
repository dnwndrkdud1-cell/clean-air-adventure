(() => {
  'use strict';

  const lessons = [
    {
      place: '공원 산책길', icon: 'plane', view: 'park', speaker: '친구',
      line: '저기 벤치 쪽에서 담배 연기가 나. 우리 어디로 갈까?',
      ask: '어떻게 하면 좋을까요?',
      answers: [
        ['연기 없는 길로 가자.', true, '다른 사람이 피운 담배 연기를 들이마시는 걸 간접흡연이라고 해요. 연기가 없는 쪽으로 함께 가요.'],
        ['벤치에 앉아서 기다리자.', false, '잠깐이라도 담배 연기를 마시면 몸에 해로울 수 있어요. 연기가 없는 곳을 찾아볼까요?'],
        ['선생님과 같이 멀리 가자.', true, '잘 생각했어요. 혼자 가기 어려우면 선생님과 함께 연기가 없는 곳으로 옮겨요.']
      ]
    },
    {
      place: '나무 그늘', icon: 'leaf', view: 'grove', speaker: '친구',
      line: '나는 담배를 피우지 않는데, 옆에서 나는 연기도 조심해야 해?',
      ask: '친구에게 뭐라고 할까요?',
      answers: [
        ['냄새가 약하면 괜찮아.', false, '냄새만으로는 알 수 없어요. 연기를 조금만 마셔도 몸에 해로울 수 있어요.'],
        ['응, 우리도 연기를 마실 수 있어.', true, '담배를 피우지 않아도 연기를 마시면 기침이 날 수 있어요. 연기 없는 곳에서 놀아요.']
      ]
    },
    {
      place: '공원 안내판', icon: 'shield', view: 'board', speaker: '친구',
      line: '전자담배에서 나오는 하얀 건 그냥 물방울처럼 보여.',
      ask: '무엇이 들어 있을까요?',
      answers: [
        ['몸에 해로운 물질도 있을 수 있어.', true, '전자담배에서 나오는 작은 알갱이에는 해로운 물질이 들어 있을 수 있어요. 가까이 가지 않아요.'],
        ['깨끗한 물만 들어 있어.', false, '하얗게 보여도 물만 있는 건 아니에요. 몸에 해로운 물질도 섞여 있을 수 있어요.']
      ]
    },
    {
      place: '잔디밭', icon: 'chat', view: 'grove', speaker: '선생님',
      line: '누군가 담배를 권한다고 상상해 봐요. 말 대신 몸짓을 써도 돼요.',
      ask: '어떻게 거절할까요?',
      answers: [
        ['“안 할래요.” 하고 자리를 떠나요.', true, '짧게 거절해도 충분해요. 계속 권하면 자리를 벗어나 믿을 수 있는 어른에게 알려요.'],
        ['일단 받아서 들고 있어요.', false, '무언가를 꼭 받을 필요는 없어요. 말하거나 고개를 저어 내 뜻을 전해 볼까요?'],
        ['고개를 젓고 선생님께 가요.', true, '고개를 젓는 것도 거절이에요. 말하기 어려우면 바로 안전한 곳으로 가도 돼요.']
      ]
    },
    {
      place: '숲속 배움터', icon: 'leaf', view: 'board', speaker: '친구',
      line: '담배 속에 니코틴이 있대. 니코틴이 뭘까?',
      ask: '니코틴은 어떤 물질일까요?',
      answers: [
        ['키가 자라도록 도와줘.', false, '니코틴은 자라는 뇌에 해로울 수 있어요. 자꾸 다시 찾게 만들 수도 있어요.'],
        ['담배를 자꾸 찾게 만들 수 있어.', true, '니코틴 때문에 담배를 끊기 어려울 수 있어요. 끊으려는 사람에게는 응원과 도움이 필요해요.']
      ]
    },
    {
      place: '쉼터 앞', icon: 'help', view: 'park', speaker: '친구',
      line: '저 벤치에서 담배 연기가 나는데, 혼자 지나가기가 걱정돼.',
      ask: '누구에게 도움을 청할까요?',
      answers: [
        ['선생님께 다른 길로 같이 가자고 해.', true, '“선생님, 연기 없는 길로 같이 가 주세요.”처럼 믿을 수 있는 어른에게 부탁해요.'],
        ['혼자서 꾹 참고 지나가.', false, '혼자서 참지 않아도 돼요. 곁에 있는 믿을 만한 어른을 떠올려 봐요.']
      ]
    },
    {
      place: '이야기 마당', icon: 'chat', view: 'grove', speaker: '친구',
      line: '동화 속 집에 담배 연기가 찼어. 창문만 열면 연기가 다 없어질까?',
      ask: '어떤 말을 해 줄까요?',
      answers: [
        ['창문만 열면 다 사라져.', false, '바람이 불어도 담배 연기가 방 안에 남을 수 있어요. 연기 없는 곳으로 옮겨요.'],
        ['연기가 남을 수 있어. 어른께 알리자.', true, '창문을 열어도 연기가 다 없어지지 않아요. 어른에게 도움을 청해 연기 없는 곳으로 가요.']
      ]
    },
    {
      place: '산책길 끝', icon: 'flag', view: 'board', speaker: '선생님',
      line: '친구가 담배 연기 때문에 불편하대요. 함께 할 일을 떠올려 봐요.',
      ask: '어떤 말이 힘이 될까요?',
      answers: [
        ['혼자 가서 따져 봐.', false, '직접 따지러 가까이 가지 않아도 돼요. 친구와 함께 안전한 곳으로 가는 방법을 찾아봐요.'],
        ['연기 없는 곳으로 같이 가자.', true, '친구의 이야기를 듣고 함께 움직여요. 어려우면 믿을 수 있는 어른에게 도움을 청해요.'],
        ['아무 말 없이 참아 봐.', false, '불편하다고 말해도 괜찮아요. 친구가 혼자 참지 않도록 함께 할 수 있는 일은 뭘까요?']
      ]
    }
  ];

  const byId = id => document.getElementById(id);
  const put = (id, text) => { byId(id).textContent = text; };
  const show = (id, visible) => { byId(id).hidden = !visible; };
  const panel = byId('panel');
  const main = byId('main');
  const choices = byId('choices');
  const keyHelp = byId('hints');
  const motionQuery = matchMedia('(prefers-reduced-motion: reduce)');
  const total = lessons.length;
  let index = 0;
  let picked = null;
  let inLab = false;
  let position = 1;
  let teacherOpen = false;
  let reduced = false;
  let shortcuts = true;
  let lockUntil = 0;

  function applyMotion() {
    const still = reduced || motionQuery.matches;
    document.body.classList.toggle('still', still);
    byId('motion').setAttribute('aria-pressed', String(still));
    byId('motion').setAttribute('aria-disabled', String(motionQuery.matches));
    byId('motion').title = motionQuery.matches ? '기기 설정에 따라 움직임을 줄였어요.' : '';
  }
  motionQuery.addEventListener('change', applyMotion);
  applyMotion();

  function completionCount() {
    return index + (picked && picked[1] ? 1 : 0);
  }

  function setFocus(target) {
    const node = byId(target);
    node.focus({ preventScroll: true });
    const box = node.getBoundingClientRect();
    if (box.top < 8 || box.bottom > innerHeight - 8) {
      node.scrollIntoView({ block: 'center' });
    }
  }

  function hints() {
    keyHelp.replaceChildren();
    const text = inLab ? '방향키로 이동 · Esc 돌아가기' : '설명을 읽고 버튼을 눌러요';
    const info = document.createElement('span');
    info.textContent = 'Tab 이동　 Enter 또는 스페이스바 선택';
    const key = document.createElement('span');
    key.textContent = text;
    if (!inLab && !picked && index < total) {
      const toggle = document.createElement('button');
      toggle.id = 'keys';
      toggle.setAttribute('aria-pressed', String(shortcuts));
      toggle.textContent = '숫자키 선택 ' + (shortcuts ? '켜짐' : '꺼짐');
      keyHelp.append(toggle);
    } else {
      keyHelp.append(key);
    }
    keyHelp.append(info);
  }

  function renderArt(s) {
    byId('art').dataset.view = s.view;
    byId('symbol').src = 'icons/' + s.icon + '.svg';
    put('place', s.place);
    main.classList.toggle('lab', inLab);
    main.dataset.position = String(position);
  }

  function render(focus = true) {
    const finished = index === total;
    const step = Math.min(index + 1, total);
    const scene = lessons[step - 1];
    const track = byId('track');
    put('number', String(step).padStart(2, '0'));
    track.setAttribute('aria-valuenow', String(step));
    track.setAttribute('aria-valuetext', finished ? '8장면 완료' : '8장면 중 ' + step + '번째');
    Array.from(track.children).forEach((segment, i) => {
      segment.className = i < completionCount() ? 'passed' : i === index ? 'current' : '';
    });
    show('story', !inLab && !finished && !picked);
    show('choices', !inLab && !finished && !picked);
    show('reply', !inLab && (finished || !!picked));
    show('picked', !!picked);
    show('lab', inLab);
    show('practice', !inLab);
    choices.replaceChildren();
    byId('question').setAttribute('aria-describedby', inLab ? 'notice task' : finished || picked ? 'reason' : 'speaker line');
    keyHelp.hidden = false;
    hints();
    if (inLab) {
      renderArt({view:'park', icon:'plane', place:'그림 합성 · 카메라 없음'});
      put('question', '연기 없는 길 찾기');
      move(0);
      if (focus) setFocus('question');
      return;
    }
    renderArt(finished ? {view:'grove', icon:'flag', place:'산책 완료'} : scene);
    if (finished) {
      put('question', '여덟 장면을 모두 마쳤어요!');
      put('reason', '담배는 거절해요. 연기가 없는 곳으로 가요. 어려울 때는 믿을 수 있는 어른에게 도움을 청해요.');
      put('next', '다시 놀기');
    } else if (picked) {
      put('question', picked[1] ? '좋은 생각이에요!' : '다시 생각해 봐요');
      put('picked', '내가 고른 답　' + picked[0]);
      put('reason', picked[2]);
      put('next', picked[1] ? (index === total - 1 ? '마무리하기' : '다음 장면') : '다시 고르기');
    } else {
      put('speaker', scene.speaker);
      put('line', '“' + scene.line + '”');
      put('question', scene.ask);
      scene.answers.forEach(([label], i) => {
        const btn = document.createElement('button');
        btn.dataset.choice = String(i + 1);
        const number = document.createElement('span');
        number.textContent = String(i + 1);
        const words = document.createElement('span');
        words.textContent = label;
        btn.append(number, ' ', words);
        choices.append(btn);
      });
    }
    if (focus) {
      setFocus(picked || finished ? 'next' : 'question');
      if (!picked && !finished) put('status', '전체 8장면 중 ' + step + '번째 장면');
    }
  }

  function move(change) {
    position = Math.max(0, Math.min(position + change, 2));
    main.dataset.position = String(position);
    put('where', [
      '왼쪽 · 연기가 있는 벤치예요. 오른쪽으로 이동해 봐요.',
      '가운데 · 왼쪽은 연기가 나는 벤치, 오른쪽은 연기 없는 길이에요.',
      '오른쪽 · 연기 없는 길에 도착했어요! 어른과 함께 이 길로 가요.'
    ][position]);
    byId('left').setAttribute('aria-disabled', String(position === 0));
    byId('right').setAttribute('aria-disabled', String(position === 2));
  }

  function showPanel(confirming) {
    put('panelTitle', confirming ? '처음부터 다시 시작할까요?' : '교사 모드 · 5분 수업');
    put('paused', '잠시 멈췄어요. 8장면 중 ' + completionCount() + '개 완료');
    show('guide', !confirming);
    show('confirm', confirming);
    if (!panel.open) panel.showModal();
    panel.scrollTop = 0;
    setFocus(confirming ? 'cancel' : panel.scrollHeight > panel.clientHeight ? 'panelTitle' : 'resume');
  }

  function cancelReset() {
    if (teacherOpen && !byId('confirm').hidden) {
      showPanel(false);
      setFocus('teacherReset');
    } else {
      panel.close();
    }
  }

  function dispatch(btn) {
    if (!btn || btn.getAttribute('aria-disabled') === 'true') return;
    if (panel.open !== panel.contains(btn)) return;
    const id = btn.id;
    const now = performance.now();
    const moving = id === 'left' || id === 'right';
    if (btn.hasAttribute('data-choice') || ['next','restart','practice','back'].includes(id)) {
      if (now < lockUntil) return;
      lockUntil = now + 310;
    }
    if (btn.hasAttribute('data-choice') && !picked && !inLab && index < total) {
      picked = lessons[index].answers[Number(btn.dataset.choice) - 1];
      render();
    } else if (id === 'next' && !inLab) {
      if (index === total) index = 0;
      else if (picked && picked[1]) index++;
      picked = null;
      render();
    } else if (id === 'practice' || id === 'back') {
      inLab = id === 'practice';
      position = 1;
      render();
      if (!inLab && !picked && index < total) setFocus('practice');
    } else if (moving && inLab) {
      move(id === 'left' ? -1 : 1);
    } else if (id === 'teacher' || id === 'reset') {
      teacherOpen = id === 'teacher';
      showPanel(!teacherOpen);
    } else if (id === 'teacherReset') {
      showPanel(true);
    } else if (id === 'resume' || id === 'cancel') {
      cancelReset();
    } else if (id === 'restart') {
      panel.close();
      index = 0;
      picked = null;
      inLab = false;
      render();
    } else if (id === 'size') {
      btn.setAttribute('aria-pressed', String(document.documentElement.classList.toggle('large')));
    } else if (id === 'motion') {
      reduced = !reduced;
      applyMotion();
    } else if (id === 'keys') {
      shortcuts = !shortcuts;
      hints();
      setFocus('keys');
    }
  }

  panel.addEventListener('cancel', event => {
    event.preventDefault();
    cancelReset();
  });
  document.addEventListener('click', event => dispatch(event.target.closest('button')));
  document.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.isComposing) return;
    const key = event.key;
    if (event.repeat && ['Enter', ' ', 'Escape', '1', '2', '3', 'ArrowLeft', 'ArrowRight'].includes(key)) {
      event.preventDefault();
      return;
    }
    if (panel.open) return;
    if (inLab && ['ArrowLeft','ArrowRight'].includes(key)) {
      event.preventDefault();
      move(key === 'ArrowLeft' ? -1 : 1);
    } else if (inLab && key === 'Escape') {
      dispatch(byId('back'));
    } else if (!inLab && !picked && shortcuts && /^[123]$/.test(key)) {
      event.preventDefault();
      dispatch(choices.children[Number(key) - 1]);
    }
  });
  render(false);
})();
