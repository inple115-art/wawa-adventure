/* 와와 얼음낚시 v2 테스트 패널: 8종 낚싯대/릴 자유 전환 + 3단계 랜딩 즉시 재생 (인게임 DOM 패널, 네이티브 다이얼로그 없음) */
(function () {
  const T = {
    ko: { title: 'v2 TEST', rod: '낚싯대', reel: '릴', land: '랜딩 연출', n: '일반', b: '희귀·대물', s: '보스', close: '닫기', note: '게임 시작 후 사용 · 테스트 전환은 v2 세이브에만 저장' },
    en: { title: 'v2 TEST', rod: 'Rod', reel: 'Reel', land: 'Landing', n: 'Normal', b: 'Rare / Big', s: 'Boss', close: 'Close', note: 'Use after starting · test swaps save only to the v2 save' },
    ja: { title: 'v2 TEST', rod: '釣り竿', reel: 'リール', land: 'ランディング', n: '通常', b: 'レア・大物', s: 'ボス', close: '閉じる', note: 'ゲーム開始後に使用 · テスト変更はv2セーブのみ' }
  };
  const lang = () => { try { return (window.ICE_I18N && ICE_I18N.getLang()) || 'ko'; } catch (e) { return 'ko'; } };
  const cab = document.getElementById('cabinet');
  const badge = document.createElement('button');
  badge.type = 'button'; badge.className = 'v2test-badge'; badge.id = 'v2TestBadge'; badge.textContent = 'v2 TEST';
  const panel = document.createElement('div');
  panel.className = 'v2test-panel'; panel.id = 'v2TestPanel'; panel.hidden = true;
  cab.appendChild(badge); cab.appendChild(panel);

  function gearName(kind, i) {
    const db = window.ICE_GEAR_DB;
    const list = kind === 'rod' ? db.RODS : db.REELS;
    const g = list[i - 1];
    const nm = g && g.name ? (g.name[lang()] || g.name.ko) : '';
    return nm;
  }
  function render() {
    const t = T[lang()] || T.ko;
    const st = window.ICE_V2 && window.ICE_V2.state();
    let h = '<div class="v2test-head"><span>' + t.title + '</span><button type="button" class="v2test-close" data-v2="close">' + t.close + '</button></div>';
    h += '<h4>' + t.rod + '</h4><div class="v2test-grid">';
    for (let i = 1; i <= 8; i++) h += '<button type="button" data-v2="rod" data-id="r' + i + '" class="' + (st && st.rodId === 'r' + i ? 'on' : '') + '">r' + i + '<br>' + gearName('rod', i) + '</button>';
    h += '</div><h4>' + t.reel + '</h4><div class="v2test-grid">';
    for (let i = 1; i <= 8; i++) h += '<button type="button" data-v2="reel" data-id="rl' + i + '" class="' + (st && st.reelId === 'rl' + i ? 'on' : '') + '">rl' + i + '<br>' + gearName('reel', i) + '</button>';
    h += '</div><h4>' + t.land + '</h4><div class="v2test-land">';
    h += '<button type="button" data-v2="land" data-id="normal">' + t.n + '</button>';
    h += '<button type="button" data-v2="land" data-id="big">' + t.b + '</button>';
    h += '<button type="button" data-v2="land" data-id="boss">' + t.s + '</button>';
    h += '</div><div class="v2test-note">' + t.note + '</div>';
    panel.innerHTML = h;
  }
  badge.addEventListener('click', () => { panel.hidden = !panel.hidden; if (!panel.hidden) render(); });
  panel.addEventListener('click', (e) => {
    const b = e.target.closest('button[data-v2]');
    if (!b) return;
    const k = b.dataset.v2;
    if (k === 'close') { panel.hidden = true; return; }
    const api = window.ICE_V2;
    if (!api) return;
    if (k === 'rod') api.setRod(b.dataset.id);
    else if (k === 'reel') api.setReel(b.dataset.id);
    else if (k === 'land') { api.playLanding(b.dataset.id); panel.hidden = true; }
    render();
  });
  window.addEventListener('wawa-lang-changed', () => { if (!panel.hidden) render(); });
})();
