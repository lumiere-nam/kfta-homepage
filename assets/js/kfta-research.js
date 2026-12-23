// 웹앱 답을 '동의하고 시작하기'를 누른 사람에게서만, 이름 없이 받는다.
// ENDPOINT 가 비어 있으면 묻지 않고 바로 시작한다. (주소 뒤에 ?research=preview 를 붙이면 보내지 않고 모양만 본다)
(() => {
  const ENDPOINT = '';
  const NOTICE = '2';                       // 안내문 판 번호. 안내문을 바꾸면 올린다.
  const q = new URLSearchParams(location.search);
  const preview = q.get('research') === 'preview';
  const url = window.KFTA_RESEARCH_TEST || ENDPOINT;
  const on = !!url || preview;
  const FROM = ['littly', 'home', 'blog', 'instagram', 'youtube', 'share', 'class'];
  const mem = {};
  const get = k => { try { return sessionStorage.getItem(k) || mem[k] || ''; } catch { return mem[k] || ''; } };
  const put = (k, v) => { mem[k] = v; try { sessionStorage.setItem(k, v); } catch {} };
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
    d.innerHTML = `<form method="dialog"><h2 id="kr-h">색과 마음 연구에 함께해 주세요</h2><p>이름 없이, 세 가지만 고르면 됩니다.${preview && !url ? ' <b>(미리보기: 보내지 않습니다)</b>' : ''}</p>` +
      ASK.map(([k, t, o]) => `<fieldset><legend>${t}</legend><div class="o">${o.map(v => `<button type="button" data-k="${k}" aria-pressed="false">${v}</button>`).join('')}</div></fieldset>`).join('') +
      `<details><summary>무엇을 모으고, 어디에 쓰나요?</summary><ul><li>위 세 가지 답과, 「내 색 찾기」에서 고른 답과 결과 색, 「컬러 클로젯」에서 스타일북에 담은 옷과 색, 참여한 날짜, 들어온 곳을 받습니다.</li><li>결과가 나온 뒤나 스타일북에 담을 때 저절로 보냅니다. 앱마다 한 번입니다.</li><li>이름, 연락처, 얼굴 사진은 받지 않습니다.</li><li>한국패션테라피협회와 운영사 캄온이 연구, 교육과 서비스 만들기, 통계 발표, 데이터 사업에 씁니다. 다른 기관에 통계나 이름 없는 자료로 제공할 수 있습니다.</li><li>누가 보냈는지 알 수 없어, 보낸 뒤에는 내 것만 골라 지울 수 없습니다.</li></ul><a href="research-data.html" target="_blank" rel="noopener">자세한 안내</a></details>
      <button type="button" class="yes" disabled>만 14세 이상이며, 동의하고 시작하기</button><button type="button" class="no">참여하지 않고 시작하기</button></form>`;
    const go = d.querySelector('.yes');
    d.querySelectorAll('[data-k]').forEach(b => b.onclick = () => {
      pick[b.dataset.k] = b.textContent;
      d.querySelectorAll(`[data-k=${b.dataset.k}]`).forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      go.disabled = !ASK.every(([k]) => pick[k]);
    });
    const end = v => { put(KEY, v); d.close(); next(); };
    go.onclick = () => end(JSON.stringify(pick));
    d.querySelector('.no').onclick = () => end('no');
    d.addEventListener('close', () => d.remove());
    document.body.append(d); d.showModal(); d.scrollTop = 0;
  }
  const wait = {}, busy = {};
  async function flush(app) {
    const w = wait[app], join = get(KEY);
    if (!w || busy[app] || !join || join === 'no' || get('kfta.sent.' + app)) return;
    clearTimeout(w.t); busy[app] = true; delete wait[app];
    let ok = preview && !url;
    if (!ok) try {
      const r = await fetch(url, { method: 'POST', keepalive: true, body: JSON.stringify({ app, notice: NOTICE, from, ...JSON.parse(join), ...w.data }), headers: { 'Content-Type': 'text/plain;charset=utf-8' }, credentials: 'omit', referrerPolicy: 'no-referrer' });
      ok = (await r.json()).ok === true;
    } catch {}
    busy[app] = false;
    if (!ok) { wait[app] = wait[app] || w; return; }
    put('kfta.sent.' + app, '1'); delete wait[app];
    const n = document.createElement('p'); n.className = 'krt'; n.setAttribute('role', 'status'); n.textContent = '연구에 함께해 주셔서 고맙습니다';
    document.body.append(n); setTimeout(() => n.remove(), 3500);
  }
  // 동의한 사람의 결과를 잠시 들고 있다가 보낸다. 그 사이 다시 고르면 새 답으로 바뀐다.
  function hold(app, data, ms = 20000) {
    if (!on || !get(KEY) || get(KEY) === 'no' || get('kfta.sent.' + app)) return;
    clearTimeout(wait[app]?.t);
    wait[app] = { data, t: setTimeout(() => flush(app), ms) };
  }
  const all = () => Object.keys(wait).forEach(flush);
  addEventListener('pagehide', all);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') all(); });
  window.KFTAResearch = { ask, hold };
})();
