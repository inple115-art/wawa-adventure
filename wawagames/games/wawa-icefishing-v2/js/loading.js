/* ==========================================================================
   《와와의 얼음낚시》 v0.61.7 로딩 화면 (와와의 모험 로딩 화면 스타일)
   - 최소 2초 동안 진행 바가 차오르고, bg_title 로드 + 2초 경과 시 0.35초 페이드아웃
   - 네트워크 지연 시 최대 6초 안전 타임아웃
   - 로딩 중에는 오버레이가 타이틀 버튼 입력을 막는다
   ========================================================================== */
(function () {
  const MIN_MS = 2000;
  const MAX_MS = 6000;
  const FADE_MS = 350;
  const el = document.getElementById('iceLoading');
  if (!el) return;

  const fill = document.getElementById('iceLoadFill');
  const pctEl = document.getElementById('iceLoadPct');
  const msgEl = document.getElementById('iceLoadMsg');
  const titleEl = document.getElementById('iceLoadTitle');
  const wawaEl = document.getElementById('iceLoadWawa');

  const FALLBACK_MSGS = {
    ko: ['얼음 구멍 뚫는 중...', '미끼 다는 중...', '낚시 준비 완료!'],
    en: ['Drilling the ice hole...', 'Baiting the hook...', 'Ready to fish!'],
    ja: ['氷に穴をあけてるよ…', 'エサをつけているよ…', '釣りの準備OK！']
  };

  function lang() {
    try { if (window.ICE_I18N && ICE_I18N.getLang) return ICE_I18N.getLang(); } catch (e) {}
    return 'ko';
  }
  function msgs() {
    try {
      const m = window.ICE_I18N && ICE_I18N.loadMsgs && ICE_I18N.loadMsgs();
      if (Array.isArray(m) && m.length) return m;
    } catch (e) {}
    return FALLBACK_MSGS[lang()] || FALLBACK_MSGS.ko;
  }

  // ---- 핵심 에셋 프리로드 ----
  function savedSpotIds() {
    const ids = [];
    for (const k of ['wawa_icefishing_v2_save_dev_v1', 'wawa_icefishing_v2_save_v1']) {
      try {
        const raw = localStorage.getItem(k);
        if (!raw) continue;
        const s = JSON.parse(raw);
        const id = s && (s.spotId || (s.state && s.state.spotId));
        if (id && /^s\d+$/.test(String(id))) ids.push(String(id));
      } catch (e) {}
    }
    return ids;
  }
  const urls = [
    'assets/v07/bg_title_v07_sunset.webp?v=2.4.1',
    'assets/icon_wawa_icefishing.png',
    'assets/wawa_winter_idle.png?v=2.4.1',
    'assets/wawa_idle_rod_r1.png?v=2.4.1',
    'assets/wawa_sprite.png?v=2.4.1',
    'assets/obj_tent.png?v=2.4.1',
    'assets/obj_brazier.png?v=2.4.1',
    'assets/brazier_oak_unlit.png?v=2.4.1',
    'assets/brazier_w1_burn.png?v=2.4.1',
    'assets/v07/fishing/obj_ice_hole_v07.png?v=2.4.15',
    'assets/bg_above_s1.png?v=2.4.1',
    'assets/bg_above_spot1.png?v=2.4.1',
    'assets/fish/salmon.png'
  ];

  // v0.61.8: 배경과 함께 배경 NPC 애니메이션 시트(spotanim 9장 + 테이블 3장)도 로딩 화면에서 같이 받는다.
  // 렌더러가 만든 Image 객체를 그대로 써서 같은 캐시를 공유한다. 진행 완료 판정(titleReady)에는 영향 없음.
  const savedIds = savedSpotIds();
  try {
    const R = window.ICE_RENDERER;
    if (R && typeof R.preloadAllSpotAnims === 'function') R.preloadAllSpotAnims(savedIds[0]);
  } catch (e) {}
  for (const id of savedIds) {
    const u = 'assets/bg_above_' + id + '.png';
    if (!urls.some(x => x.indexOf('bg_above_' + id + '.png') >= 0)) urls.push(u);
  }

  let titleReady = false;
  let settled = 0;
  const total = urls.length;
  const imgs = [];
  urls.forEach((u) => {
    const im = new Image();
    let done = false;
    const fin = (ok) => {
      if (done) return;
      done = true;
      settled++;
      if (u.indexOf('bg_title') >= 0 && ok) titleReady = true;
    };
    im.onload = () => fin(true);
    im.onerror = () => fin(false);
    im.src = u;
    if (im.complete && im.naturalWidth > 0) fin(true);
    imgs.push(im);
  });
  // bg_title 로드 실패 시에도 무한 대기하지 않도록 실패는 타임아웃에 맡긴다

  let prog = 0;
  let finished = false;
  // 페이지 실행(내비게이션) 시작 기준 — 스크립트 로드 지연과 무관하게 실행 직후부터 2초
  const start = 0;

  function render() {
    const pct = Math.round(prog * 100);
    if (fill) fill.style.width = pct + '%';
    if (pctEl) pctEl.textContent = pct + '%';
    const m = msgs();
    const idx = prog >= 0.999 ? m.length - 1 : Math.min(m.length - 1, Math.floor(prog * m.length));
    if (msgEl) msgEl.textContent = m[idx];
    if (titleEl && window.ICE_I18N && ICE_I18N.t) titleEl.textContent = ICE_I18N.t('gameTitle');
    if (wawaEl && wawaEl.parentElement) {
      const stage = wawaEl.parentElement;
      const w = stage.clientWidth || 1, sw = wawaEl.clientWidth || 0;
      const x = sw / 2 + Math.max(0, w - sw) * prog;
      const hop = Math.abs(Math.sin(prog * Math.PI * 6)) * 5;
      wawaEl.style.left = x + 'px';
      wawaEl.style.transform = 'translateX(-50%) translateY(' + (-hop).toFixed(1) + 'px)';
    }
  }

  function finish() {
    if (finished) return;
    finished = true;
    prog = 1; render();
    {
      el.classList.add('fadeout');
      setTimeout(() => {
        el.classList.add('gone');
        el.setAttribute('aria-hidden', 'true');
      }, FADE_MS);
    }
  }

  function tick(ts) {
    if (finished) return;
    const elapsed = performance.now() - start;
    let target = Math.min(1, elapsed / MIN_MS);
    const ready = titleReady;
    if (!ready) target = Math.min(target, 0.92);
    // 에셋이 빨리 끝나도 2초는 채워서 보여 준다
    prog = Math.max(prog, target);
    if (elapsed >= MIN_MS && ready) prog = 1;
    if (elapsed >= MAX_MS) prog = 1;
    render();
    if ((elapsed >= MIN_MS && ready) || elapsed >= MAX_MS) { finish(); return; }
    requestAnimationFrame(tick);
  }

  // 로딩 중 입력 차단 (오버레이가 덮지만 키보드·포커스도 막는다)
  const block = (e) => {
    if (el.classList.contains('gone')) return;
    if (e.type === 'keydown' && (e.key === 'F5' || e.key === 'F12')) return;
    e.stopPropagation();
    if (e.cancelable && e.type !== 'keydown') e.preventDefault();
  };
  ['pointerdown', 'pointerup', 'mousedown', 'mouseup', 'click', 'touchstart', 'touchend'].forEach(t =>
    el.addEventListener(t, block, { passive: false })
  );
  window.addEventListener('keydown', (e) => {
    if (!el.classList.contains('gone')) { e.stopPropagation(); }
  }, true);

  try { document.documentElement.lang = lang(); } catch (e) {}
  render();
  requestAnimationFrame(tick);
  window.ICE_LOADING = { isActive: () => !el.classList.contains('gone'), get titleReady() { return titleReady; }, get settled() { return settled; }, total };
})();
