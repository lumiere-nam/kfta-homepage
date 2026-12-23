// 웹앱 이용 자료를 '참여하기'를 누른 사람에게서만, 이름 없이 받는다.
// ENDPOINT 가 비어 있으면 참여 칸이 아예 나오지 않는다. (주소 뒤에 ?research=preview 를 붙이면 보내지 않고 모양만 본다)
(() => {
  const ENDPOINT = '';
  const NOTICE = '1';                       // 안내문 판 번호. 안내문을 바꾸면 올린다.
  const q = new URLSearchParams(location.search);
  const preview = q.get('research') === 'preview';
  const url = window.KFTA_RESEARCH_TEST || ENDPOINT;
  const FROM = ['littly', 'home', 'blog', 'instagram', 'youtube', 'share', 'class'];
  let from = q.get('from') || (q.get('via') === 'share' ? 'share' : '');
  try {
    if (FROM.includes(from)) sessionStorage.setItem('kfta.from', from);
    else from = sessionStorage.getItem('kfta.from') || '';
  } catch {}
  if (!FROM.includes(from)) from = '';
  const ASK = [
    ['age', '나이', ['14~19세', '20대', '30대', '40대', '50대', '60대', '70세 이상']],
    ['gender', '성별', ['여성', '남성', '답하지 않음']],
    ['mood', '지금 어떤 마음으로 입고 싶나요?', ['편안하게', '자신 있게', '산뜻하게', '차분하게', '눈에 띄게']]
  ];
  const css = `.kr{max-width:610px;margin:28px auto;padding:26px 22px;background:#fbf1de;color:#21151a;text-align:left;font-size:16px;line-height:1.6;word-break:keep-all;border-top:8px solid #f2b01e}
.kr h3{font-size:22px;font-weight:900;line-height:1.35;margin:0 0 6px}.kr p{font-size:16px!important;margin:0 0 14px;color:inherit}.kr fieldset{border:0;padding:0;margin:0 0 16px;min-width:0}.kr legend{font-weight:800;margin-bottom:8px;padding:0}
.kr .o{display:flex;flex-wrap:wrap;gap:8px}.kr .o button{width:auto;min-height:44px;margin:0;padding:8px 15px;border:2px solid #21151a;border-radius:0;background:#fff;color:#21151a;font:inherit;font-weight:700;cursor:pointer}.kr .o button[aria-pressed=true]{background:#0f6f74;border-color:#0f6f74;color:#fff}
.kr details{margin:0 0 16px;font-size:15px}.kr summary{cursor:pointer;font-weight:700;text-decoration:underline;text-underline-offset:4px}.kr ul{margin:8px 0 0;padding-left:20px}
.kr .s{display:block;width:100%;margin:0;min-height:54px;border:0;border-radius:0;background:#f2b01e;color:#21151a;font:inherit;font-size:19px;font-weight:900;cursor:pointer}.kr .s:disabled{opacity:.45;cursor:default}.kr .n{margin:10px 0 0!important;font-weight:700}.kr button:focus-visible{outline:3px solid #d5222c;outline-offset:2px}`;
  let sent = {};
  async function send(data) {
    if (preview && !window.KFTA_RESEARCH_TEST) return true;
    const c = new AbortController(), t = setTimeout(() => c.abort(), 15000);
    try {
      const r = await fetch(url, { method: 'POST', body: JSON.stringify(data), headers: { 'Content-Type': 'text/plain;charset=utf-8' }, credentials: 'omit', referrerPolicy: 'no-referrer', signal: c.signal });
      return (await r.json()).ok === true;
    } catch { return false; } finally { clearTimeout(t); }
  }
  // where: 이 칸을 넣을 자리 바로 앞 요소 / app: color·closet / get: 결과를 돌려주는 함수
  function mount(where, app, get) {
    if (!where || (!url && !preview)) return;
    document.querySelectorAll('.kr').forEach(e => e.remove());
    if (sent[app]) return;
    if (!document.getElementById('kr-css')) { const s = document.createElement('style'); s.id = 'kr-css'; s.textContent = css; document.head.append(s); }
    const box = document.createElement('section'), pick = {};
    box.className = 'kr'; box.setAttribute('aria-labelledby', 'kr-h');
    box.innerHTML = `<h3 id="kr-h">색과 마음 연구에 함께해 주세요</h3><p>이름 없이, 세 가지만 고르면 됩니다.${preview && !url ? ' <b>(미리보기: 보내지 않습니다)</b>' : ''}</p>` +
      ASK.map(([k, t, o]) => `<fieldset><legend>${t}</legend><div class="o">${o.map(v => `<button type="button" data-k="${k}" aria-pressed="false">${v}</button>`).join('')}</div></fieldset>`).join('') +
      `<details><summary>무엇을 모으고, 어디에 쓰나요?</summary><ul><li>${app === 'color' ? '고른 답과 결과 색' : '고른 옷과 색'}, 위 세 가지 답, 참여한 날짜, 들어온 곳을 받습니다.</li><li>이름, 연락처, 얼굴 사진은 받지 않습니다.</li><li>한국패션테라피협회와 운영사 캄온이 연구, 교육과 서비스 만들기, 통계 발표, 데이터 사업에 씁니다. 다른 기관에 통계나 이름 없는 자료로 제공할 수 있습니다.</li><li>누가 보냈는지 알 수 없어, 보낸 뒤에는 내 것만 골라 지울 수 없습니다.</li><li>참여하지 않아도 모든 기능을 그대로 쓸 수 있습니다.</li></ul><a href="research-data.html" target="_blank" rel="noopener">자세한 안내</a></details>
      <button type="button" class="s" disabled>만 14세 이상이며, 동의하고 참여하기</button><p class="n" role="status"></p>`;
    const go = box.querySelector('.s'), note = box.querySelector('.n');
    box.querySelectorAll('[data-k]').forEach(b => b.onclick = () => {
      pick[b.dataset.k] = b.textContent;
      box.querySelectorAll(`[data-k=${b.dataset.k}]`).forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      go.disabled = !ASK.every(([k]) => pick[k]);
    });
    go.onclick = async () => {
      go.disabled = true; note.textContent = '보내는 중입니다.';
      if (await send({ app, notice: NOTICE, from, ...pick, ...get() })) {
        sent[app] = true;
        box.innerHTML = '<h3>고맙습니다</h3><p style="margin:0" role="status">보내 주신 답은 색과 마음을 연구하는 데 쓰겠습니다.</p>';
      } else { go.disabled = false; note.textContent = '보내지 못했습니다. 잠시 뒤 다시 눌러 주세요.'; }
    };
    where.insertAdjacentElement('beforebegin', box);
  }
  window.KFTAResearch = { mount };
})();
