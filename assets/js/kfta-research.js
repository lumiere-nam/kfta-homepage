// 웹앱 답은 '동의하고 시작하기'를 누른 사람에게서만, 이름 없이 받는다. 이용 수는 누구인지 모르게 숫자로만 센다.
// ENDPOINT 가 비어 있으면 묻지 않고 바로 시작한다. (주소 뒤에 ?research=preview 를 붙이면 보내지 않고 모양만 본다)
(() => {
  const ENDPOINT = 'https://script.google.com/macros/s/AKfycbwn1BJzLpHy6ozaLV7zFNgAUfCSUcs-nre1QV4T0_KfqCNLCrXZTsRX8OM_eZOLLkI/exec';
  const NOTICE = '3';                       // 안내문 판 번호. 안내문을 바꾸면 올린다.
  const q = new URLSearchParams(location.search);
  const url = window.KFTA_RESEARCH_TEST || ENDPOINT;
  const FROM = ['littly', 'home', 'blog', 'instagram', 'youtube', 'share', 'class'];
  const mem = {};
  const get = k => { try { return sessionStorage.getItem(k) || mem[k] || ''; } catch { return mem[k] || ''; } };
  const put = (k, v) => { mem[k] = v; try { sessionStorage.setItem(k, v); } catch {} };
  if (q.get('research') === 'preview') put('kfta.preview', '1');
  const preview = get('kfta.preview') === '1';
  const on = !!url || preview;
  const live = !!url && (!preview || !!window.KFTA_RESEARCH_TEST);   // 미리보기에서는 아무것도 보내지 않는다
  let from = q.get('from') || (q.get('via') === 'share' ? 'share' : '');
  if (FROM.includes(from)) put('kfta.from', from); else from = get('kfta.from');
  if (!FROM.includes(from)) from = '';
  const ASK = [
    ['age', '나이', ['10대', '20대', '30대', '40대', '50대', '60대', '70세 이상']],
    ['gender', '성별', ['여성', '남성']],
    ['mood', '지금 어떤 마음으로 입고 싶나요?', ['편안하게', '자신 있게', '산뜻하게', '차분하게', '눈에 띄게']]
  ];
  const KEY = 'kfta.join.' + NOTICE;        // 'no' 또는 고른 세 가지 답
  // 시작 전에 한 번 묻는다. 참여하지 않아도 똑같이 시작된다.
  function ask(next) {
    if (!on || get(KEY)) return next();
    const d = document.createElement('dialog'), pick = {};
    d.className = 'krd'; d.setAttribute('aria-labelledby', 'kr-h');
    d.innerHTML = `<form method="dialog"><h2 id="kr-h">색과 마음 연구에 함께해 주세요</h2><p>이름 없이, 세 가지만 고르면 됩니다.${preview && !live ? ' <b>(미리보기: 보내지 않습니다)</b>' : ''}</p>` +
      ASK.map(([k, t, o]) => `<fieldset><legend>${t}</legend><div class="o">${o.map(v => `<button type="button" data-k="${k}" aria-pressed="false">${v}</button>`).join('')}</div></fieldset>`).join('') +
      `<details><summary>무엇을 모으고, 어디에 쓰나요?</summary><ul><li>위 세 가지 답과, 「내 색 찾기」에서 고른 답과 결과 색, 「컬러 클로젯」에서 스타일북에 담은 옷과 색, 써 본 느낌, 참여한 날짜, 들어온 곳을 받습니다.</li><li>두 웹앱의 답을 잇기 위해 무작위 「참여 번호」를 붙입니다. 이 번호로는 누구인지 알 수 없습니다. 수업이나 상담에서 번호를 직접 알려 주시면 그때는 선생님이 누구의 답인지 알게 됩니다.</li><li>결과가 나온 뒤나 스타일북에 담을 때 저절로 보냅니다. 앱마다 한 번입니다. 써 본 느낌은 보내기를 누를 때만 보냅니다.</li><li>이름, 연락처, 얼굴 사진은 받지 않습니다.</li><li>한국패션테라피협회와 운영사 캄온이 연구, 교육과 서비스 만들기, 통계 발표, 데이터 사업에 씁니다. 다른 기관에는 통계나, 참여 번호를 뺀 이름 없는 자료로 제공할 수 있습니다.</li><li>지우고 싶으면 결과 화면의 참여 번호를 카카오채널로 알려 주세요.</li><li>참여하지 않아도 시작·완료·안내 단추를 누른 횟수는 숫자로만 셉니다. 누가 눌렀는지는 남기지 않습니다.</li></ul><a href="research-data.html" target="_blank" rel="noopener">자세한 안내</a></details>
      <button type="button" class="yes" disabled>만 14세 이상이며, 동의하고 시작하기</button><button type="button" class="no">참여하지 않고 시작하기</button></form>`;
    const go = d.querySelector('.yes');
    d.querySelectorAll('[data-k]').forEach(b => b.onclick = () => {
      pick[b.dataset.k] = b.textContent;
      d.querySelectorAll(`[data-k=${b.dataset.k}]`).forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      go.disabled = !ASK.every(([k]) => pick[k]);
    });
    const end = v => { put(KEY, v); d.close(); next(); };
    go.onclick = () => { if (!get('kfta.rid')) put('kfta.rid', newId()); end(JSON.stringify(pick)); };
    d.querySelector('.no').onclick = () => end('no');
    d.addEventListener('close', () => d.remove());
    document.body.append(d); d.showModal(); d.scrollTop = 0;
  }
  // 여섯 자리 무작위 번호. 헷갈리는 글자와, 표가 숫자·날짜로 잘못 읽을 글자(모음, 첫 자리 숫자)를 뺀다.
  function newId() {
    const abc = 'BCDFGHJKMNPQRSTVWXYZ23456789';
    return [...crypto.getRandomValues(new Uint32Array(6))].map((n, i) => abc[n % (i ? 28 : 20)]).join('');
  }
  const joined = () => on && get(KEY) && get(KEY) !== 'no';
  async function send(body) {
    if (!live) { console.log('[미리보기] 보내지 않음', JSON.stringify(body)); return true; }
    try {
      const r = await fetch(url, { method: 'POST', keepalive: true, body: JSON.stringify(body), headers: { 'Content-Type': 'text/plain;charset=utf-8' }, credentials: 'omit', referrerPolicy: 'no-referrer' });
      return (await r.json()).ok === true;
    } catch { return false; }
  }
  const wait = {}, busy = {};
  async function flush(app) {
    const w = wait[app], join = get(KEY);
    if (!w || busy[app] || !joined() || get('kfta.sent.' + app)) return;
    clearTimeout(w.t); busy[app] = true; delete wait[app];
    const ok = await send({ app, notice: NOTICE, from, rid: get('kfta.rid'), ...JSON.parse(join), ...w.data });
    busy[app] = false;
    if (!ok) { wait[app] = wait[app] || w; return; }
    put('kfta.sent.' + app, '1'); put('kfta.wait.' + app, ''); delete wait[app];
    const n = document.createElement('p'); n.className = 'krt'; n.setAttribute('role', 'status'); n.textContent = '연구에 함께해 주셔서 고맙습니다';
    document.body.append(n); setTimeout(() => n.remove(), 3500);
  }
  // 동의한 사람의 결과를 잠시 들고 있다가 보낸다. 그 사이 다시 고르면 새 답으로 바뀐다.
  function hold(app, data, ms = 20000) {
    if (!joined() || get('kfta.sent.' + app)) return;
    clearTimeout(wait[app]?.t); put('kfta.wait.' + app, JSON.stringify(data));
    wait[app] = { data, t: setTimeout(() => flush(app), ms) };
  }
  const all = () => Object.keys(wait).forEach(flush);
  // 보내기 전에 다른 쪽으로 넘어갔으면 여기서 다시 보낸다. 두 번 가도 표에서는 참여 번호가 같은 줄을 고쳐 쓴다.
  ['color', 'closet'].forEach(app => { const v = get('kfta.wait.' + app); if (v) { wait[app] = { data: JSON.parse(v) }; flush(app); } });
  addEventListener('pagehide', all);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') all(); });
  // 이용 수: 이름도 번호도 없이 횟수만. 한 번 들어와서 같은 것은 한 번만 센다.
  function count(what) {
    if (!on || get('kfta.n.' + what)) return;
    put('kfta.n.' + what, '1'); send({ app: 'count', what });
  }
  const GO = [['pf.kakao.com', 'go.kakao'], ['consulting', 'go.consult'], ['academy', 'go.class'], ['contact.html', 'go.contact']];
  document.addEventListener('click', e => {
    const h = e.target.closest?.('a[href]')?.getAttribute('href') || '', g = GO.find(([k]) => h.includes(k));
    if (g) count(g[1]);
  }, true);
  // 써 본 느낌: 참여한 사람에게만, 앱마다 한 번 묻는다.
  const REVIEW = {
    color: '결과가 나와 잘 맞나요?',
    closet: '담은 코디가 마음에 드나요?'
  };
  const MORE = [
    ['help', '옷 고르기가 쉬워질 것 같나요?', ['많이', '조금', '잘 모르겠어요', '아니요']],
    ['want', '더 받아 보고 싶은 것은?', ['자세한 결과지', '상담', '수업', '지금은 괜찮아요']],
    ['pay', '「자세한 결과지」라면 얼마까지 낼 수 있나요?', ['무료만', '1만 원까지', '3만 원까지', '5만 원 이상']]
  ];
  function review(app, host) {
    if (!host || !joined()) return;
    const id = get('kfta.rid'), key = 'kfta.review.' + app, pick = {};
    const num = `<p class="num">내 참여 번호 <b>${id}</b><br><small>수업이나 상담에서 알려 주시면 선생님이 본 색과 견주어 볼 수 있어요.</small></p>`;
    const done = () => { host.innerHTML = `<div class="krv" role="status"><h3>고맙습니다</h3><p>수업·상담 소식은 카카오채널에서 받을 수 있어요.</p><a class="kk" href="https://pf.kakao.com/_vxitxaX" target="_blank" rel="noopener">카카오채널 열기 ↗</a>${num}</div>`; };
    if (get(key)) return done();
    if (host.querySelector('.krv')) return;
    const Q = [['match', REVIEW[app], ['잘 맞아요', '조금 맞아요', '잘 모르겠어요', '안 맞아요']], ...MORE];
    if (app === 'closet') Q[0][2] = ['마음에 들어요', '조금 들어요', '잘 모르겠어요', '안 들어요'];
    host.innerHTML = `<div class="krv"><h3>써 보니 어떠세요?</h3>` + Q.map(([k, t, o]) => `<fieldset><legend>${t}</legend><div class="o">${o.map(v => `<button type="button" data-k="${k}" aria-pressed="false">${v}</button>`).join('')}</div></fieldset>`).join('') + `<button type="button" class="yes" disabled>보내기</button><p class="err" role="status"></p>${num}</div>`;
    const go = host.querySelector('.yes');
    host.querySelectorAll('[data-k]').forEach(b => b.onclick = () => {
      pick[b.dataset.k] = b.textContent;
      host.querySelectorAll(`[data-k=${b.dataset.k}]`).forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      go.disabled = !Q.every(([k]) => pick[k]);
    });
    go.onclick = async () => {
      go.disabled = true;
      if (await send({ app: 'review', of: app, notice: NOTICE, rid: id, ...pick })) { put(key, '1'); done(); }
      else { go.disabled = false; host.querySelector('.err').textContent = '보내지 못했어요. 잠시 뒤 다시 눌러 주세요.'; }
    };
  }
  window.KFTAResearch = { ask, hold, count, review };
})();
