// 새 디자인의 움직임: 옷 갈아입기, 긴 글 접기, 스르륵 나타나기
(function () {
  const $ = (q, r) => Array.from((r || document).querySelectorAll(q));
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  function fold(nodes, label, mid) {
    if (!nodes.length) return;
    const d = document.createElement('details'), s = document.createElement('summary');
    d.className = 'art-more' + (mid ? ' mid' : ''); s.textContent = label; d.append(s);
    nodes[0].before(d); nodes.forEach(n => d.append(n));
  }
  // 1) 옷 갈아입기: 사람마다 그림 네 벌 가운데 하나
  $('.dress').forEach(box => {
    const b = $('button', box), now = b.map(() => 0);
    const wear = (i, k) => { now[i] = k; b[i].style.backgroundImage = `url(assets/art/hero${k || ''}.webp)`; b[i].classList.remove('hop'); void b[i].offsetWidth; b[i].classList.add('hop'); };
    addEventListener('load', () => [1, 2, 3].forEach(k => { new Image().src = `assets/art/hero${k}.webp`; }));
    b.forEach((x, i) => x.addEventListener('click', () => wear(i, (now[i] + 1) % 4)));
    const all = document.getElementById('dressAll');
    if (all) all.addEventListener('click', () => b.forEach((x, i) => setTimeout(() => wear(i, (now[i] + 1 + Math.floor(Math.random() * 3)) % 4), calm ? 0 : i * 110)));
  });
  // 단계 상자가 틀 밖에 떨어져 있으면 안으로 모으기
  $('.art-steps').forEach(x => { let n; while ((n = x.nextElementSibling) && /^\s*STEP/.test(n.textContent)) x.append(n); });
  // 2) 긴 글은 첫 문단만 보이고 나머지는 접기
  $('.art-solo').forEach(x => fold($(':scope > p', x).filter(p => !p.classList.contains('text-kftaRed')).slice(1), '이야기 더 읽기'));
  $('.art-row > div').forEach(x => fold($(':scope > p', x).slice(1).filter(() => $(':scope > p', x).length > 2), '비전 모두 읽기'));
  $('.art-greet').forEach(x => fold($(':scope > p', x).slice(1), '인사말 모두 읽기'));
  $('.art-career').forEach(x => fold([x], '약력 모두 보기', true));
  // 접힌 곳 안으로 가는 주소면 펼치기
  const open = () => { let e = null; try { e = location.hash && document.querySelector(location.hash); } catch (x) {} while (e) { if (e.tagName === 'DETAILS') e.open = true; e = e.parentElement; } };
  open(); addEventListener('hashchange', open);
  if (calm) return;
  // 3) 띠 그림이 마우스를 따라 살짝 움직이기
  $('.art-band').forEach(x => x.addEventListener('mousemove', e => x.style.setProperty('--mx', (0.5 - e.clientX / innerWidth) * 5 + '%')));
  // 4) 아래로 내리면 카드가 하나씩 나타나기
  if (!('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -6% 0px' });
  $('.art-tile,.art-level,.art-steps>*').forEach((x, i) => { if (x.getBoundingClientRect().top > innerHeight) { x.classList.add('art-in'); x.style.transitionDelay = (i % 4) * 70 + 'ms'; io.observe(x); setTimeout(() => x.classList.add('on'), 6000); } });
})();
