/* 와와 얼음낚시 v2 테스트 패널: 8종 낚싯대/릴 + 3단계 랜딩 + 월드맵 구름 해금 테스트 */
(function () {
  const T = {
    ko: { title: 'v2 TEST', rod: '낚싯대', reel: '릴', land: '랜딩 연출', map: '지도 · 구름 해금', nextMap: '다음 지역 해금 (구름)', allMap: '전체 해금 (12지역)', resetMap: '1지역 리셋', n: '일반', b: '희귀·대물', s: '보스', close: '닫기', note: '게임 시작 후 사용 · 테스트 전환은 v2 세이브에만 저장' },
    en: { title: 'v2 TEST', rod: 'Rod', reel: 'Reel', land: 'Landing', map: 'World Map · Fog', nextMap: 'Unlock Next (Cloud)', allMap: 'Unlock All (12)', resetMap: 'Reset to Area 1', n: 'Normal', b: 'Rare / Big', s: 'Boss', close: 'Close', note: 'Use after starting · test swaps save only to the v2 save' },
    ja: { title: 'v2 TEST', rod: '釣り竿', reel: 'リール', land: 'ランディング', map: '地図・雲解放', nextMap: '次エリア解放（雲演出）', allMap: '全解放（12エリア）', resetMap: '1エリアに戻す', n: '通常', b: 'レア・大物', s: 'ボス', close: '閉じる', note: 'ゲーム開始後に使用 · テスト変更はv2セーブのみ' }
  };
  const lang = () => { try { return (window.ICE_I18N && ICE_I18N.getLang()) || 'ko'; } catch (e) { return 'ko'; } };
  const cab = document.getElementById('cabinet');
  const badge = document.createElement('button');
  badge.type = 'button'; badge.className = 'v2test-badge'; badge.id = 'v2TestBadge'; badge.textContent = 'v2 TEST'; badge.hidden = true; badge.style.display = 'none';
  const panel = document.createElement('div');
  panel.className = 'v2test-panel'; panel.id = 'v2TestPanel'; panel.hidden = true;
  cab.appendChild(badge); cab.appendChild(panel);

  function gearName(kind, i) {
    const db = window.ICE_GEAR_DB;
    const list = kind === 'rod' ? db.RODS : db.REELS;
    const g = list[i - 1];
    return g && g.name ? (g.name[lang()] || g.name.ko) : '';
  }
  function render() {
    const t = T[lang()] || T.ko;
    const st = window.ICE_V2 && window.ICE_V2.state();
    const curMax = (st && st.unlockedMaxOrder) || 1;
    let h = '<div class="v2test-head"><span>' + t.title + '</span><button type="button" class="v2test-close" data-v2="close">' + t.close + '</button></div>';
    h += '<h4>' + t.map + ' (' + curMax + '/12)</h4><div class="v2test-land">';
    h += '<button type="button" data-v2="map_next">' + t.nextMap + '</button>';
    h += '<button type="button" data-v2="map_all">' + t.allMap + '</button>';
    h += '<button type="button" data-v2="map_reset">' + t.resetMap + '</button>';
    h += '</div><h4>' + t.rod + '</h4><div class="v2test-grid">';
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
    else if (k === 'map_next') { api.unlockNextSpot && api.unlockNextSpot(true); panel.hidden = true; }
    else if (k === 'map_all') { api.unlockAllSpots && api.unlockAllSpots(true); panel.hidden = true; }
    else if (k === 'map_reset') { api.resetSpotsToS1 && api.resetSpotsToS1(true); panel.hidden = true; }
    render();
  });
  window.addEventListener('wawa-lang-changed', () => { if (!panel.hidden) render(); });
})();
