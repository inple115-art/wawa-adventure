/* ==========================================================================
   《와와의 얼음낚시》 모던 픽셀아트 캔버스 렌더러 v0.1 (논리 해상도 360x540, nearest-neighbor)
   - 타이틀 / 빙판 대기(투명 픽셀 텐트·얼음구멍·도구별 찍기/드릴/레이저 깨기·기무라 쭈그려 앉기·12지점 분위기)
   - 1:2 수중 단면(삼각 광원 없음, 툭툭 입질->확 물기 HIT!) / 4표정 힘겨루기 / 스킬 발동 배너
   ========================================================================== */
window.ICE_RENDERER = (function () {
  const W = 360;
  const BASE_H = 540;
  let H = 540;
  let topPad = 0;
  let botPad = 0;
  let canvas, ctx;

  const snow = Array.from({ length: 54 }, () => ({
    x: Math.random() * W,
    y: Math.random() * H,
    s: Math.random() < 0.7 ? 2 : 3,
    vx: -8 - Math.random() * 14,
    vy: 18 + Math.random() * 26
  }));
  const bubbles = Array.from({ length: 18 }, () => ({
    x: 20 + Math.random() * (W - 40),
    y: 220 + Math.random() * 300,
    r: Math.random() < 0.6 ? 2 : 3,
    vy: -14 - Math.random() * 20
  }));
  let particles = [];
  let floatTexts = [];
  let shakeTime = 0;
  let shakeAmp = 0;
  let animTime = 0;
  let skillBanner = null; // { text, color, timer, maxTimer }

  // 클릭 히트박스 (논리 좌표)
  const TENT_RECT = { x: 12, y: 234, w: 112, h: 106 };
  // v0.3.8 대기 화면 지역별 배치 (진규 위치 수정툴 JSON place_t2142). 랜딩 장면 텐트·구멍·와와는 기존 그대로.
  const ABOVE_TENT_POS = {
    s1: { x: 35, y: 300 }, s2: { x: 35, y: 300 }, s3: { x: 35, y: 300 }, s4: { x: 35, y: 300 },
    s5: { x: 35, y: 300 }, s6: { x: 35, y: 300 }, s7: { x: 35, y: 300 }, s8: { x: 35, y: 300 },
    s9: { x: 35, y: 300 }, s10: { x: 35, y: 300 }
  };
  // 11·12지역 텐트만 10% 크게 (112 -> 123). 아래 중앙 기준으로 키워 바닥이 뜨지 않게 좌상단 보정.
  const TENT_BIG = { s9: 1.1, s10: 1.1 };
  function tentRectFor(spot) {
    if (spot && spot.id === 's3') return { x: 44, y: 232, w: 116, h: 124, size: 116 };
    if (isPaintedLate(spot)) return { x: 5, y: 185, w: 135, h: 140, size: 135 };
    const p = (spot && ABOVE_TENT_POS[spot.id]) || TENT_RECT;
    const k = (spot && TENT_BIG[spot.id]) || 1;
    if (k === 1) return { x: p.x, y: p.y, w: TENT_RECT.w, h: TENT_RECT.h, size: 112 };
    const size = Math.round(112 * k);
    const x = Math.round(p.x + 56 - size / 2);
    const y = p.y + 112 - size;
    return { x, y, w: Math.round(TENT_RECT.w * k), h: Math.round(TENT_RECT.h * k), size };
  }
  // 대기 화면 얼음구멍: 전부 x 190, y 425, h 66 / 너비 s7만 96, 나머지 95
  function holeRectFor(spot) {
    // 1지역: 새 배경에 그려진 구멍 중심 (720x1280 기준 (466,1008) → 논리 (233, 454), topPad 50 기준)
    if (spot && (isS1New(spot) || isPaintedLate(spot))) return { x: 233 - 47.5, y: 454 - 33, w: 95, h: 66 };
    const w = spot && spot.id === 's7' ? 96 : 95;
    return { x: 190, y: 425, w, h: 66 };
  }
  // 1지역 새 배경(720x1280, 9:16): 승인 배치 — 와와 왼쪽, 낚싯대 끝이 구멍 중심 바로 위
  const S1_NEW = { top: -50, h: 640, wawaX: 133, wawaY: 405 };
  const S1_WARMTH_RECT = { x: 4, y: 470, w: 56, h: 62 };
  // 4~12지역: 새 9:16 배경에 텐트와 NPC를 함께 그렸다. 와와·얼음 구멍 위치는 기존 배치 유지.
  const PAINTED_LATE_SPOTS = { s4: true, s5: true, s6b: true, s6: true, s8u: true, s7: true, s8: true, s9: true, s10: true };
  function isPaintedLate(spot) { return !!(spot && PAINTED_LATE_SPOTS[spot.id]); }
  function isS1New(spot) { return !!(spot && (spot.id === 's1' || spot.id === 's2' || spot.id === 's3')); }
  function warmthRectFor(spot) { return isS1New(spot) ? S1_WARMTH_RECT : WARMTH_RECT; }
  // 9:16 배경을 장면 좌표 top=-50부터 640 높이로 그리고, 그보다 긴 화면은 위·아래 가장자리 줄로 이어 붙인다.
  function s3TentOwned(st, spot) {
    // 3지역 텐트는 지역 요구 등급(T1)을 갖췄을 때. 개발 모드는 지역 텐트를 보여 준다.
    const isDev = !!(window.ICE_STORAGE && typeof window.ICE_STORAGE.isDevMode === 'function' && window.ICE_STORAGE.isDevMode());
    const reqTier = (spot && spot.reqTent) || 1;
    const spotTier = isDev ? reqTier : Math.min((st && st.tentTier) || 1, reqTier);
    return spotTier >= reqTier;
  }
  function drawS1NewBackground(spot, clockSec, st) {
    let bgKey = 'bg_above_' + ((spot && spot.id) || 's1');
    if (spot && spot.id === 's3' && s3TentOwned(st, spot)) bgKey = 'bg_above_s3_tent';
    const bg = window.ICE_ASSETS.getScene(bgKey) || window.ICE_ASSETS.getScene('bg_above_' + ((spot && spot.id) || 's1'));
    if (!bg) { ctx.fillStyle = '#0b192c'; ctx.fillRect(0, -topPad, W, H); return; }
    const y0 = S1_NEW.top, y1 = S1_NEW.top + S1_NEW.h;
    drawTimedBackground(bg, spot, clockSec, 0, y0, W, S1_NEW.h);
    const pack = timeVariants(spot, bg);
    const iw = bg.naturalWidth || bg.width, ih = bg.naturalHeight || bg.height;
    const bl = timeBlend(clockSec || 0);
    const KY = S1_NEW.h / ih; // 논리 단위 / 원본 px
    const band = (variant, top, lenLogical, seg) => {
      const src = pack && pack[variant] ? pack[variant] : bg;
      const bandSrc = Math.min(ih, Math.round((top ? 60 : 170) * ih / 1280));
      const srcLen = Math.min(bandSrc, lenLogical / KY);
      const flip = seg % 2 === 0;
      let sy;
      if (!top) sy = flip ? ih - srcLen : ih - bandSrc;
      else sy = flip ? 0 : bandSrc - srcLen;
      return { src, sy, srcLen, flip };
    };
    const drawSeg = (variant, top, lenLogical, seg, dy, dh, alpha) => {
      const q = band(variant, top, lenLogical, seg);
      ctx.save();
      if (alpha < 1) ctx.globalAlpha = alpha;
      let ddy = dy;
      if (q.flip) { ctx.translate(0, dy + dh); ctx.scale(1, -1); ddy = 0; }
      ctx.drawImage(q.src, 0, q.sy, iw, q.srcLen, 0, ddy, W, dh);
      ctx.restore();
    };
    const fillEdge = (top, ya, yb) => {
      if (yb - ya <= 0.001) return;
      const bandDst = Math.min(ih, Math.round((top ? 60 : 170) * ih / 1280)) * KY;
      let filled = 0, seg = 0;
      const total = yb - ya;
      while (filled < total - 0.001) {
        const len = Math.min(bandDst, total - filled);
        // 아래: 첫 구간은 배경 아래 끝에서 반전해 이어 붙임. 위: 배경 위 끝에서 반전.
        const dy = top ? (yb - filled - len) : (ya + filled);
        const eps = seg === 0 ? 0 : 1;
        const d0 = top ? dy - (seg === 0 ? 0 : 1) : dy - (seg === 0 ? 0 : 1);
        drawSeg(bl.a, top, len, seg, d0, len + eps, 1);
        if (bl.t > 0.001 && bl.a !== bl.b) drawSeg(bl.b, top, len, seg, d0, len + eps, bl.t);
        filled += len;
        seg++;
      }
    };
    fillEdge(true, -topPad, y0);
    fillEdge(false, y1, BASE_H + botPad);
  }
  // 대기 화면 와와 중심
  const ABOVE_WAWA = { x: 175, y: 405 };
  const KIMURA_RECT = { x: 268, y: 122, w: 54, h: 125 };
  // 1~10지역 NPC는 가까이 세우지 않고 먼 호숫가/오두막 쪽 원경에 작게 배치
  const NPC_RECT = { x: 276, y: 206, w: 42, h: 54 };
  // 리메이크 배경 내 NPC/민가/쪽지 실좌표에 맞춘 히트박스·말풍선 기준
  const NPC_POS = {
    s1: { x: 202, y: 201 },
    s2: { x: 100, y: 83 },
    s3: { x: 268, y: 224 },
    s4: { x: 244, y: 188 },
    s5: { x: 232, y: 165 },
    s6: { x: 266, y: 135 },
    s7: { x: 236, y: 185 },
    s8: { x: 284, y: 224 },
    s9: { x: 274, y: 122 },
    s10: { x: 292, y: 292 },
    s6b: { x: 234, y: 178 },
    s8u: { x: 224, y: 160 },
  };
  // 배경 자체에 NPC·민가·쪽지가 그려진 지역은 중복 스프라이트를 겹치지 않고 말풍선만 표시한다.
  const BAKED_NPC_SPOTS = { s6b: true, s8u: true, s1: true, s2: true, s3: true, s4: true, s5: true, s6: true, s7: true, s8: true, s9: true, s10: true };
  function isSingleLightSpot(spot) {
    return !!(spot && spot.id === 's10');
  }
  function npcRectFor(spot) {
    const p = (spot && NPC_POS[spot.id]) || NPC_RECT;
    return { x: p.x, y: p.y, w: NPC_RECT.w, h: NPC_RECT.h };
  }
  // 1번 나루터 뒤쪽 오른쪽 오두막 (곰아저씨가 빙어 3마리 뒤 들어가는 곳)
  const HUT_RECT = { x: 125, y: 205, w: 68, h: 76 }; // 1지역 낚시가게 문
  let npcView = null;
  const WARMTH_RECT = { x: 96, y: 416, w: 60, h: 66 }; // T2+ 화로대: 와와 가까이 배치
  const HOLE_RECT = { x: 186, y: 374, w: 96, h: 66 };

  // 논리 좌표(360 x H)는 그대로 두고, 캔버스 실제 해상도만 최소 2배(720x1280), 고해상도 화면은 devicePixelRatio만큼 최대 3배로 올린다.
  let viewScale = 2;
  function pickViewScale() {
    const dpr = (typeof window !== 'undefined' && window.devicePixelRatio) || 1;
    return Math.min(3, Math.max(2, dpr));
  }
  function applyCanvasResolution() {
    if (!canvas) return;
    viewScale = pickViewScale();
    const bw = Math.round(W * viewScale);
    const bh = Math.round(H * viewScale);
    if (canvas.width !== bw || canvas.height !== bh) {
      canvas.width = bw;
      canvas.height = bh;
      ctx = canvas.getContext('2d');
    }
    // 백킹 스토어를 바꾸면 변환이 초기화되므로 매번 논리 좌표 기준으로 다시 건다.
    ctx.setTransform(canvas.width / W, 0, 0, canvas.height / H, 0, 0);
  }
  // v0.7 고해상도 에셋(720px 이상 원본)은 부드럽게, 예전 저해상도 도트는 그대로 또렷하게
  function smoothFor(img) {
    const w = img ? (img.naturalWidth || img.width || 0) : 0;
    const hi = w >= 700;
    ctx.imageSmoothingEnabled = hi;
    if (hi) ctx.imageSmoothingQuality = 'high';
  }

  function init(canvasEl) {
    // v0.61.7: 배경 에셋과 함께 배경 NPC 애니메이션 시트도 초기 로딩 때 미리 받는다
    try { preloadAllSpotAnims(); } catch (e) {}
    canvas = canvasEl;
    ctx = canvas.getContext('2d');
    applyCanvasResolution();
    ctx.imageSmoothingEnabled = false;
  }

  // 스테이지가 360:540보다 길면 논리 높이를 늘려 위·아래 빈 띠를 없앤다. 장면 좌표는 그대로 두고 topPad만큼 내린다.
  function setViewHeight(logicalH) {
    const next = Math.max(BASE_H, Math.round(logicalH) || BASE_H);
    if (next === H && canvas && canvas.height === Math.round(next * pickViewScale())) return false;
    H = next;
    const extra = H - BASE_H;
    topPad = Math.floor(extra / 2);
    botPad = extra - topPad;
    if (canvas) {
      applyCanvasResolution();
      ctx.imageSmoothingEnabled = false;
    }
    return true;
  }

  function sceneBgFor(screen, spot) {
    const A = window.ICE_ASSETS;
    if (!A) return null;
    if (screen === 'title') return A.getScene('bg_title');
    if (screen === 'underwater') return A.getScene('bg_underwater_spot1');
    const id = spot && spot.id;
    return (id && A.getScene('bg_above_' + id)) || A.getScene('bg_above_spot1');
  }

  function paintViewPads(screen, spot, clockSec) {
    if (topPad <= 0 && botPad <= 0) return;
    if (screen !== 'title' && screen !== 'underwater' && (isS1New(spot) || isPaintedLate(spot))) return;
    const img = sceneBgFor(screen, spot);
    ctx.imageSmoothingEnabled = false;
    if (!img) {
      ctx.fillStyle = screen === 'underwater' ? '#031e33' : '#4097de';
      if (topPad > 0) ctx.fillRect(0, 0, W, topPad);
      if (botPad > 0) ctx.fillRect(0, topPad + BASE_H, W, botPad);
      return;
    }
    const iw = img.naturalWidth || img.width;
    const ih = img.naturalHeight || img.height;
    const timed = screen !== 'title' && !isSingleLightSpot(spot);
    const clock = clockSec || 0;
    const keySpot = screen === 'underwater' ? { id: 'underwater' } : spot;
    const drawPad = (sx, sy, sw, sh, dx, dy, dw, dh) => {
      if (!timed) { ctx.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh); return; }
      const pack = timeVariants(keySpot, img);
      if (!pack) { ctx.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh); return; }
      const bl = timeBlend(clock);
      ctx.drawImage(pack[bl.a], sx, sy, sw, sh, dx, dy, dw, dh);
      if (bl.t > 0.001 && bl.a !== bl.b) {
        ctx.save();
        ctx.globalAlpha = bl.t;
        ctx.drawImage(pack[bl.b], sx, sy, sw, sh, dx, dy, dw, dh);
        ctx.restore();
      }
    };
    // 위·아래 여백은 얇은 줄을 늘리지 않고, 배경 가장자리 띠를 원래 배율(장면과 같은 배율)로 세로 반전해 이어 붙인다.
    // 여백이 띠보다 길면 반전/정방향을 번갈아 거울처럼 이어 붙여 이음새가 튀지 않게 한다.
    const kx = W / iw;
    const ky = BASE_H / ih;
    const drawPiece = (sy, sh, dy, dh, flip) => {
      if (sh <= 0 || dh <= 0) return;
      ctx.save();
      if (flip) {
        ctx.translate(0, dy + dh);
        ctx.scale(1, -1);
        dy = 0;
      }
      drawPad(0, sy, iw, sh, 0, dy, W, dh);
      ctx.restore();
    };
    const extendEdge = (pad, edge) => {
      if (pad <= 0) return;
      // 가장자리 띠: 위는 하늘 쪽 18줄, 아래는 빙판 쪽 170줄 (원본 픽셀 기준)
      const bandSrc = Math.min(ih, Math.round((edge === 'top' ? 18 : 170) * ih / BASE_H));
      const bandDst = bandSrc * ky;
      let filled = 0;
      let seg = 0;
      while (filled < pad - 0.001) {
        const len = Math.min(bandDst, pad - filled);
        const srcLen = len / ky;
        const flip = seg % 2 === 0;
        let sy;
        if (edge === 'bottom') {
          // 첫 구간(반전): 배경 맨 아래 줄이 장면 아래 끝에 붙는다. 다음 구간(정방향)은 띠 위쪽에서 다시 내려온다.
          sy = flip ? ih - srcLen : ih - bandSrc;
          const dy = topPad + BASE_H + filled - (seg === 0 ? 0 : 1);
          drawPiece(sy, srcLen, dy, len + (seg === 0 ? 0 : 1), flip);
        } else {
          sy = flip ? 0 : bandSrc - srcLen;
          const dyEnd = topPad - filled + (seg === 0 ? 0 : 1);
          drawPiece(sy, srcLen, dyEnd - len - (seg === 0 ? 0 : 1), len + (seg === 0 ? 0 : 1), flip);
        }
        filled += len;
        seg++;
      }
    };
    // 위 여백은 가장자리 띠를 거울처럼 반복하지 않는다. 맨 윗줄의 하늘색을 위로 이어, 구름·산이 반복되거나 뒤집히지 않게 한다.
    if (topPad > 0) paintTopSky(screen, spot, clock, img, timed, keySpot);
    extendEdge(botPad, 'bottom');
  }

  const topSkyCache = new Map();
  function medianOf(arr) {
    const a = arr.slice().sort((x, y) => x - y);
    return a[Math.floor(a.length / 2)];
  }
  function cleanedTopRow(srcCanvas) {
    const w = srcCanvas.width;
    const c = document.createElement('canvas');
    c.width = w;
    c.height = 1;
    const cctx = c.getContext('2d');
    cctx.drawImage(srcCanvas, 0, 0, w, 1, 0, 0, w, 1);
    let data;
    try { data = cctx.getImageData(0, 0, w, 1); } catch (e) { return c; }
    const px = data.data;
    const rs = [], gs = [], bs = [];
    for (let x = 0; x < w; x++) {
      rs.push(px[x * 4]); gs.push(px[x * 4 + 1]); bs.push(px[x * 4 + 2]);
    }
    const mr = medianOf(rs), mg = medianOf(gs), mb = medianOf(bs);
    const dist = [];
    let close = 0;
    for (let x = 0; x < w; x++) {
      const d = Math.abs(px[x * 4] - mr) + Math.abs(px[x * 4 + 1] - mg) + Math.abs(px[x * 4 + 2] - mb);
      dist.push(d);
      if (d < 42) close++;
    }
    // 구름·천장 무늬가 세로 줄무늬로 늘어나지 않게, 윗줄은 가장자리 대표색 하나로 맞춘다.
    for (let x = 0; x < w; x++) {
      px[x * 4] = mr; px[x * 4 + 1] = mg; px[x * 4 + 2] = mb;
    }
    cctx.putImageData(data, 0, 0);
    return c;
  }
  function topSkyStrip(keySpot, img, timed, variant) {
    const key = (timed ? spotKeyOf(keySpot) : 'raw') + ':' + variant;
    const hit = topSkyCache.get(key);
    if (hit && hit.src === img) return hit.canvas;
    let src = img;
    if (timed) {
      const pack = timeVariants(keySpot, img);
      if (pack && pack[variant]) src = pack[variant];
    }
    const canvasStrip = cleanedTopRow(src);
    topSkyCache.set(key, { src: img, canvas: canvasStrip });
    return canvasStrip;
  }
  function paintTopSky(screen, spot, clock, img, timed, keySpot) {
    ctx.imageSmoothingEnabled = false;
    if (!timed) {
      const strip = topSkyStrip(keySpot, img, false, 'raw');
      ctx.drawImage(strip, 0, 0, strip.width, 1, 0, 0, W, topPad);
      return;
    }
    const pack = timeVariants(keySpot, img);
    if (!pack) {
      const strip = topSkyStrip(keySpot, img, false, 'raw');
      ctx.drawImage(strip, 0, 0, strip.width, 1, 0, 0, W, topPad);
      return;
    }
    const bl = timeBlend(clock);
    const a = topSkyStrip(keySpot, img, true, bl.a);
    ctx.drawImage(a, 0, 0, a.width, 1, 0, 0, W, topPad);
    if (bl.t > 0.001 && bl.a !== bl.b) {
      const b = topSkyStrip(keySpot, img, true, bl.b);
      ctx.save();
      ctx.globalAlpha = bl.t;
      ctx.drawImage(b, 0, 0, b.width, 1, 0, 0, W, topPad);
      ctx.restore();
    }
  }

  function triggerShake(amp = 4, sec = 0.22) {
    shakeAmp = Math.max(shakeAmp, amp);
    shakeTime = Math.max(shakeTime, sec);
  }

  function spawnParticles(x, y, color, count = 14, speed = 110, opts = {}) {
    const gravity = opts.gravity !== undefined ? opts.gravity : 260;
    const minSize = opts.small ? 2 : 3;
    const maxSize = opts.small ? 3 : 5;
    for (let i = 0; i < count; i++) {
      const a = opts.spray
        ? -Math.PI * 0.15 - Math.random() * Math.PI * 0.7
        : Math.random() * Math.PI * 2;
      const sp = speed * (0.35 + Math.random() * 0.75);
      particles.push({
        x: x + (Math.random() - 0.5) * (opts.spread || 8),
        y: y + (Math.random() - 0.5) * (opts.spread || 6),
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp - (opts.spray ? 25 : 35),
        gravity,
        life: 0.35 + Math.random() * 0.45,
        maxLife: 0.85,
        size: Math.random() < 0.5 ? minSize : maxSize,
        color,
        shard: !!opts.shard,
        rot: Math.random() * Math.PI,
        spin: (Math.random() - 0.5) * 10
      });
    }
  }

  function spawnFloatText(x, y, text, color = '#fde047') {
    floatTexts.push({ x, y, text, color, life: 0.85, maxLife: 0.85 });
  }

  function triggerSkillBanner(text, color = '#fde047') {
    skillBanner = { text, color, timer: 1.35, maxTimer: 1.35 };
  }

  function lerp(a, b, t) { return a + (b - a) * t; }
  function lerpRGB(c1, c2, t) {
    const r = Math.round(lerp(c1[0], c2[0], t));
    const g = Math.round(lerp(c1[1], c2[1], t));
    const b = Math.round(lerp(c1[2], c2[2], t));
    return `rgb(${r},${g},${b})`;
  }

  function getSkyPalette(clockSec) {
    const C = window.ICE_BALANCE.CLOCK;
    const dayTop = [92, 152, 214], dayBot = [196, 228, 248];
    const sunTop = [94, 72, 134],  sunBot = [242, 152, 98];
    const ngtTop = [18, 28, 56],   ngtBot = [46, 68, 108];
    const dwnTop = [64, 78, 128],  dwnBot = [218, 168, 158];

    if (clockSec < C.PHASE_DAY_END) {
      const t = Math.max(0, (clockSec - (C.PHASE_DAY_END - 40)) / 40);
      return { top: lerpRGB(dayTop, sunTop, t), bot: lerpRGB(dayBot, sunBot, t), nightAmt: t * 0.25 };
    }
    if (clockSec < C.PHASE_SUNSET_END) {
      const t = (clockSec - C.PHASE_DAY_END) / (C.PHASE_SUNSET_END - C.PHASE_DAY_END);
      return { top: lerpRGB(sunTop, ngtTop, t), bot: lerpRGB(sunBot, ngtBot, t), nightAmt: 0.25 + t * 0.75 };
    }
    const daySec = C.DAY_TOTAL_SEC;
    const s = ((clockSec % daySec) + daySec) % daySec;
    if (s >= daySec - 16 || s < 12) {
      const dist = s >= daySec - 16 ? (s - (daySec - 16)) : (s + 16);
      const t = Math.max(0, Math.min(1, dist / 28));
      return { top: lerpRGB(ngtTop, dayTop, t), bot: lerpRGB(ngtBot, dayBot, t), nightAmt: Math.max(0, 1 - t) };
    }
    return { top: `rgb(${ngtTop.join(',')})`, bot: `rgb(${ngtBot.join(',')})`, nightAmt: 1.0 };
  }

  function drawPixelBands(y0, h, colTop, colBot, bands = 6) {
    const bh = Math.ceil(h / bands);
    const parse = s => s.match(/\d+/g).map(Number);
    const c1 = parse(colTop), c2 = parse(colBot);
    for (let i = 0; i < bands; i++) {
      ctx.fillStyle = lerpRGB(c1, c2, i / Math.max(1, bands - 1));
      ctx.fillRect(0, y0 + i * bh, W, bh + 1);
    }
  }

  function drawMountains(yBase, nightAmt, theme) {
    const colFar = nightAmt > 0.5 ? '#26395c' : '#8aaac8';
    const colMid = nightAmt > 0.5 ? '#1c2b48' : '#6b8eb2';
    const colSnow = nightAmt > 0.5 ? '#8ca4c4' : '#e8f4fc';
    const peaks = [
      [0, 56, 95], [60, 78, 120], [150, 62, 110], [230, 86, 130], [310, 58, 90]
    ];
    for (const [px, ph, pw] of peaks) {
      for (let row = 0; row < ph; row += 4) {
        const w = Math.round((row / ph) * pw);
        const x = Math.round(px + (pw - w) / 2);
        ctx.fillStyle = row < ph * 0.34 ? colSnow : colFar;
        ctx.fillRect(x, yBase - ph + row, w, 4);
      }
    }
    ctx.fillStyle = colMid;
    ctx.fillRect(0, yBase - 14, W, 16);
  }

  function drawStars(nightAmt, maxY) {
    if (nightAmt < 0.3) return;
    ctx.save();
    ctx.globalAlpha = Math.min(1, (nightAmt - 0.3) * 1.4);
    for (let i = 0; i < 26; i++) {
      const sx = (i * 53 + 17) % W;
      const sy = 16 + ((i * 29) % Math.max(20, maxY - 24));
      const twinkle = Math.sin(animTime * 3 + i) > 0 ? 2 : 1;
      ctx.fillStyle = i % 5 === 0 ? '#fff2a8' : '#e6f2ff';
      ctx.fillRect(sx, sy, twinkle, twinkle);
    }
    ctx.restore();
  }

  // ===== 12지점별 시각 분위기 차별화 (1~3 맑은 설원 / 4~6 산악 눈보라 / 7~9 오로라·빙산 / 10~12 심연 빙하동굴) =====
  function drawSpotAtmosphere(spot, maxH, isUnderwater) {
    const order = spot ? (spot.order || 1) : 1;
    ctx.save();
    if (order >= 4 && order <= 6) {
      // 산악 피오르드 / 눈보라 지대
      ctx.fillStyle = isUnderwater ? 'rgba(12, 46, 72, 0.16)' : 'rgba(42, 68, 98, 0.14)';
      ctx.fillRect(0, 0, W, maxH);
      if (!isUnderwater) {
        // 좌우 암벽 실루엣
        ctx.fillStyle = 'rgba(28, 42, 62, 0.45)';
        ctx.fillRect(0, 145, 18, 95);
        ctx.fillRect(W - 18, 150, 18, 90);
      }
    } else if (order >= 7 && order <= 9) {
      // 극지 빙하 & 오로라 지대
      ctx.fillStyle = isUnderwater ? 'rgba(10, 34, 82, 0.24)' : 'rgba(18, 46, 94, 0.24)';
      ctx.fillRect(0, 0, W, maxH);
      if (!isUnderwater) {
        // 픽셀 오로라 리본
        for (let i = 0; i < 18; i++) {
          const ax = i * 20;
          const ay = 36 + Math.round(Math.sin(animTime * 1.4 + i * 0.45) * 14);
          ctx.fillStyle = i % 2 === 0 ? 'rgba(52, 211, 153, 0.26)' : 'rgba(56, 189, 248, 0.22)';
          ctx.fillRect(ax, ay, 22, 18);
          ctx.fillStyle = 'rgba(167, 243, 208, 0.16)';
          ctx.fillRect(ax, ay + 14, 22, 10);
        }
      }
    } else if (spot && spot.theme === 'cave') {
      // 12 얼음 동굴 / 신비의 옹달샘 / 심연의 얼음 동굴
      ctx.fillStyle = isUnderwater ? 'rgba(8, 18, 54, 0.34)' : 'rgba(14, 26, 66, 0.36)';
      ctx.fillRect(0, 0, W, maxH);
      if (!isUnderwater) {
        if (spot.theme === 'cave') {
          // 심연의 얼음 동굴 천장 & 발광 수정 고드름
          ctx.fillStyle = '#0e1d36';
          ctx.fillRect(0, 0, W, 38);
          for (let x = 8; x < W; x += 26) {
            const h = 14 + ((x * 17) % 26);
            ctx.fillStyle = '#1e3a5f';
            ctx.fillRect(x, 34, 12, h);
            ctx.fillStyle = '#38bdf8';
            ctx.fillRect(x + 3, 34, 4, h - 4);
            ctx.fillStyle = '#bae6fd';
            ctx.fillRect(x + 4, 34, 2, Math.max(4, h - 10));
          }
        } else if (spot.theme === 'spring') {
          // 신비의 옹달샘: 은은한 청록빛 신비 안개
          const glow = 0.14 + Math.sin(animTime * 2.2) * 0.05;
          ctx.fillStyle = `rgba(56, 220, 232, ${glow.toFixed(3)})`;
          ctx.fillRect(0, 260, W, 180);
        }
      } else if (spot.theme === 'cave') {
        // 수중 심연 발광 수정
        for (let i = 0; i < 4; i++) {
          const cx = 36 + i * 96;
          const pulse = 0.45 + Math.sin(animTime * 3 + i) * 0.25;
          ctx.fillStyle = `rgba(56, 189, 248, ${pulse.toFixed(2)})`;
          ctx.fillRect(cx, H - 36, 8, 22);
          ctx.fillStyle = '#e0f2fe';
          ctx.fillRect(cx + 2, H - 32, 3, 12);
        }
      }
    }
    ctx.restore();
  }

  // ===== 픽셀 텐트 오브젝트 (obj_tent.png + 등급 배지/야간 랜턴 글로우) =====
  function drawTent(tier, nightAmt, x, y, size = 112) {
    const t = Math.min(5, Math.max(1, tier || 1));
    const key = t <= 1 ? 'tent' : ('tent_t' + t);
    const im = window.ICE_ASSETS.getObj(key) || window.ICE_ASSETS.getObj('tent');
    const drawW = size, drawH = size;
    const k = size / 112;
    // 부드러운 바닥 접지 그림자
    ctx.fillStyle = 'rgba(14, 34, 62, 0.28)';
    ctx.beginPath();
    ctx.ellipse(x + drawW * 0.5, y + drawH * 0.84, 44 * k, 10 * k, 0, 0, Math.PI * 2);
    ctx.fill();

    if (im) {
      ctx.imageSmoothingEnabled = false;
      // 입구가 와와·호수 쪽(오른쪽)을 보도록 좌우 반전
      ctx.save();
      ctx.translate(Math.round(x) + drawW, Math.round(y));
      ctx.scale(-1, 1);
      ctx.drawImage(im, 0, 0, drawW, drawH);
      ctx.restore();
      // 야간 따뜻한 랜턴 불빛 번짐
      if (nightAmt > 0.3) {
        ctx.save();
        ctx.globalAlpha = Math.min(0.45, nightAmt * 0.45);
        ctx.fillStyle = '#ffb844';
        ctx.beginPath();
        ctx.ellipse(x + drawW - 48 * k, y + 84 * k, 26 * k, 10 * k, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      // 업그레이드 텐트 등급 미니 배지 (T2~T5)
      if (t >= 2) {
        const tierCols = ['#94a3b8', '#38bdf8', '#fb923c', '#a78bfa', '#facc15', '#f43f5e'];
        drawPixelBadge(x + 8 * k, y + 12 * k, 'T' + t, tierCols[t - 1], '#1b120c', 26);
      }
    } else {
      ctx.fillStyle = '#1e1610';
      ctx.fillRect(x + 12, y + 26, 80, 56);
      ctx.fillStyle = '#b88862';
      ctx.fillRect(x + 16, y + 30, 72, 48);
    }
  }

  // ===== v0.3.8 숨쉬기: 발은 고정, 상체(몸통 위쪽)만 아주 살짝 늘었다 줄었다 =====
  // 스프라이트를 아래쪽(다리·발)과 위쪽(상체)으로 나눠, 아래쪽은 그대로 두고 위쪽만 위로 lift px 늘려 그린다.
  // 위아래 이동이 아니라 늘어남이라 발 위치는 변하지 않는다. nearest-neighbor 유지.
  function breathLift(speed, phase) {
    return (0.5 + 0.5 * Math.sin(animTime * speed + (phase || 0))) >= 0.5 ? 1 : 0;
  }
  function drawBreathSprite(im, dx, dy, dw, dh, lift, footFrac) {
    dx = Math.round(dx); dy = Math.round(dy);
    smoothFor(im);
    // 기본 자세 그대로 (발 포함)
    ctx.drawImage(im, dx, dy, dw, dh);
    if (!lift) return;
    // 들이쉴 때: 발·다리(아래 footFrac)는 그대로 두고, 그 위 상체만 1px 위로 올린 그림을 상체 영역에만 덮어 그림.
    // 경계 줄이 한 줄 복제되어 상체가 살짝 늘어난 느낌이 나고, 발 픽셀은 전혀 바뀌지 않는다.
    const footH = Math.max(2, Math.round(dh * footFrac));
    const splitY = dy + dh - footH;
    ctx.save();
    ctx.beginPath();
    ctx.rect(dx, dy - lift, dw, splitY - (dy - lift));
    ctx.clip();
    ctx.drawImage(im, dx, dy - lift, dw, dh);
    ctx.restore();
  }

  const HOLD_ROD_SPR = {};
  const HOLD_REEL_SPR = {};
  const HOLD_BASE = new Image();
  HOLD_BASE.src = 'assets/wawa_idle_nrod.png?v=2.4.1';
  (function loadHoldGear() {
    for (let i = 1; i <= 8; i++) {
      const rod = new Image();
      rod.src = 'assets/rods/rod_held_r' + i + '.png?v=2.4.1';
      HOLD_ROD_SPR['r' + i] = rod;
      const reel = new Image();
      reel.src = 'assets/shop/reel_rl' + i + '.png?v=2.4.1';
      HOLD_REEL_SPR['rl' + i] = reel;
    }
  })();

  function drawHeldRodAndReel(ndx, ndy, ds, rodTier, reelTier) {
    const rod = HOLD_ROD_SPR['r' + rodTier];
    const reel = HOLD_REEL_SPR['rl' + reelTier];
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    if (rod && rod.complete && rod.naturalWidth) {
      ctx.drawImage(rod, ndx, ndy, rod.naturalWidth * ds, rod.naturalHeight * ds);
    }
    if (reel && reel.complete && reel.naturalWidth) {
      const dw = 32 * ds;
      const dh = 32 * ds;
      ctx.drawImage(reel, ndx + 100 * ds, ndy + 80 * ds, dw, dh);
    }
    ctx.restore();
  }

  function drawWawa(x, y, scale = 1, rodBend = 0, idleRodId = 0, idleReelId = 0) {
    const winterIm = window.ICE_ASSETS.getChar('wawaWinter');
    const im = winterIm || window.ICE_ASSETS.getChar('wawa');
    let drawnV07 = false;
    // 코끝 바로 앞. 기본값은 예전 오프셋이고, 스프라이트를 그리면 그 스프라이트의 코 위치로 바꾼다.
    let mouthX = x + 18 * scale;
    let mouthY = y - 12 * scale;
    const drawW = Math.round((winterIm ? 96 : 52) * scale);
    const drawH = Math.round((winterIm ? 96 : 70) * scale);
    ctx.fillStyle = 'rgba(14, 34, 62, 0.28)';
    ctx.beginPath();
    ctx.ellipse(Math.round(x), Math.round(y + drawH * 0.44), Math.round(drawW * 0.28), 6, 0, 0, Math.PI * 2);
    ctx.fill();
    if (im) {
      ctx.imageSmoothingEnabled = false;
      const rodIm = idleRodId ? HOLD_BASE : null;
      // v07 모듈 와와는 예전 대체 스프라이트(HOLD_BASE) 로드 여부와 상관없이 쓴다.
      const v07Ready = !!(idleRodId && winterIm && window.ICE_V07);
      if (v07Ready || (rodIm && rodIm.complete && rodIm.naturalWidth && winterIm)) {
        const ds = drawW / 160;
        const ndx = x - drawW / 2;
        const ndy = y - drawH / 2 - 8 * ds;
        // v2: 모듈형 와와 (빈손 바디 + 장착 낚싯대 + 앞발 오버레이) + 상위 3종 라이브 이펙트
        const v07ok = window.ICE_V07 && window.ICE_V07.drawIdleWawa(ctx, ndx, ndy, ds, idleRodId, breathLift(1.7), drawBreathSprite, animTime, rodBend > 0.08 ? rodBend : 0);
        if (v07ok) {
          drawnV07 = true;
          // v07 합성본(1152x864)에서 코끝은 대략 (625, 322). 그 바로 앞.
          const ms = ds * (148 / 712);
          const dx = ndx + 92 * ds - 443 * ms;
          const dy = ndy + 162 * ds - 781 * ms;
          mouthX = dx + 630 * ms;
          mouthY = dy + 330 * ms;
        } else {
          drawBreathSprite(rodIm, ndx, ndy, rodIm.naturalWidth * ds, rodIm.naturalHeight * ds, breathLift(1.7), 0.25);
          drawHeldRodAndReel(ndx, ndy, ds, idleRodId, idleReelId || 1);
          // 대체 스프라이트(238x168): 오른쪽을 보는 코 앞
          mouthX = ndx + 150 * ds;
          mouthY = ndy + 62 * ds;
        }
      } else {
        const ix = x - drawW / 2, iy = y - drawH / 2;
        drawBreathSprite(im, ix, iy, drawW, drawH, breathLift(1.7), 0.26);
        // 겨울 와와(160x160)는 오른쪽을 본다. 코끝 바로 앞.
        mouthX = ix + drawW * (96 / 160);
        mouthY = iy + drawH * (74 / 160);
      }
    }
    // 입김: 그려진 와와의 코/입 바로 앞에서 오른쪽(앞쪽)으로 퍼진다. 위치·크기는 그린 스프라이트 기준이라 와와를 옮겨도 따라간다.
    // 몸통 숨쉬기(breathLift 1.7, 한 주기 약 3.7초)와 같은 박자. 들이쉴 때 몸이 올라가고, 내쉴 때 입김이 나온다.
    const breathCycle = (animTime * 1.7) / (Math.PI * 2);
    const puffPhase = breathCycle - Math.floor(breathCycle);
    const PUFF_START = 0.5;
    const PUFF_VISIBLE = 0.40;
    if (puffPhase >= PUFF_START && puffPhase < PUFF_START + PUFF_VISIBLE) {
      const u = (puffPhase - PUFF_START) / PUFF_VISIBLE;
      ctx.save();
      ctx.globalAlpha = Math.min(0.85, (1 - u) * 1.1);
      ctx.fillStyle = '#eef8ff';
      const drift = u * 16 * scale;
      const px = Math.round(mouthX + 2 * scale + drift);
      const py = Math.round(mouthY + 1 * scale - u * 5 * scale);
      const grow = u > 0.45 ? 1 : 0;
      ctx.fillRect(px, py, 5 + grow, 4 + grow);
      ctx.fillRect(px + 4 + grow, py - 3, 4 + grow, 3 + grow);
      ctx.restore();
    }
    // 예전 도트 휨 덧그림: v07 와와가 그려졌으면 겹쳐 그리지 않는다.
    if (winterIm && rodBend > 0.08 && !drawnV07) {
      const tipX = Math.round(x + drawW * 0.42);
      const tipY = Math.round(y - drawH * 0.05);
      ctx.strokeStyle = '#7c4c26';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(tipX - 8, tipY + 6);
      ctx.quadraticCurveTo(tipX + 10, tipY - 8 + rodBend * 14, tipX + 18, tipY + rodBend * 22);
      ctx.stroke();
    }
  }

  // ===== S11~S12 기무라 (배경 리메이크에 직접 반영, 담배 연기만 실시간 연출) =====
  function drawKimura(x, y) {
    for (let i = 0; i < 3; i++) {
      const sm = (animTime * 0.85 + i * 0.33) % 1;
      ctx.save();
      ctx.globalAlpha = (1 - sm) * 0.72;
      ctx.fillStyle = i % 2 === 0 ? '#e2e8f0' : '#cbd5e1';
      const sx = Math.round(x + 22 - sm * 9 + Math.sin(animTime * 4 + i) * 2.5);
      const sy = Math.round(y + 34 - sm * 24);
      ctx.fillRect(sx, sy, 3 + (sm > 0.5 ? 1 : 0), 3);
      ctx.restore();
    }
  }


  // ===== S1~S10 원경 NPC (멀리 집/호숫가 쪽에 작게 배치 + 말풍선 힌트) =====
  function drawQuestBubble(bx, by, mark) {
    if (!mark) return;
    const w = mark === '...' ? 20 : 16;
    ctx.fillStyle = '#1b120c';
    ctx.fillRect(bx - 1, by - 1, w + 2, 13);
    ctx.fillStyle = mark === '?' ? '#fde047' : mark === '!' ? '#fef3c7' : '#fef3c7';
    ctx.fillRect(bx, by, w, 11);
    ctx.fillStyle = '#1b120c';
    ctx.font = 'bold 10px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(mark, bx + w / 2, by + 6);
    ctx.textBaseline = 'alphabetic';
  }

  function drawSpotNpc(spot, x, y) {
    // 12지역 얼음 동굴에는 NPC가 없다.
    if (spot && spot.id === 's10' && isPaintedLate(spot)) return;
    // 2026-12-31 진규 지시: 3지역 대기 화면에서 너구리는 일단 숨긴다.
    if (spot && spot.id === 's3') return;
    // 곰은 1지역 배경에 그려져 있으므로, 오두막으로 이동한 뒤에도 같은 그림 위에 말풍선을 띄운다.
    if (npcView && npcView.hideNpc && spot && spot.id === 's1') {
      drawQuestBubble(Math.round(x + NPC_RECT.w * 0.5 - 8), Math.round(y - 12), npcView.hutBubble);
      return;
    }
    const w = NPC_RECT.w, h = NPC_RECT.h;
    const isBaked = !!(spot && BAKED_NPC_SPOTS[spot.id]);
    if (!isBaked) {
      const im = window.ICE_ASSETS.getNpc(spot.id);
      if (!im) return;
      ctx.fillStyle = 'rgba(14, 34, 62, 0.24)';
      ctx.beginPath();
      ctx.ellipse(x + w * 0.5, y + h - 3, Math.round(w * 0.36), 4, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.save();
      ctx.imageSmoothingEnabled = false;
      drawBreathSprite(im, x, y, w, h, breathLift(1.5, 1.1), 0.24);
      ctx.restore();
    }
    // 말풍선: ! 받을 수 있음 / ... 진행 중 / ? 완료 보고 (없으면 표시 안 함)
    const mark = npcView ? npcView.bubble : '...';
    let bx = isBaked ? Math.round(x + w * 0.5 - 8) : Math.round(x + w - 12);
    let by = isBaked ? Math.round(y - 12) : Math.round(y - 6);
    // v0.6 3지역 너구리는 작업대 (148, 184) 위치로 옮겨져 말풍선도 머리 위에 맞춘다.
    if (spot && spot.id === 's3') { bx = 196; by = 170; }
    drawQuestBubble(bx, by, mark);
  }

  function drawHutBubble() {
    if (!npcView || !npcView.hutBubble) return;
    drawQuestBubble(HUT_RECT.x + HUT_RECT.w - 22, HUT_RECT.y - 12, npcView.hutBubble);
  }

  // ===== 와와 옆 보온 오브젝트 (돌판+돌받침, T1 없음 / T2 모닥불 / T3 드럼통 / T4+ 난로) =====
  function drawSideWarmth(tentTier, hasWarmBuff, nightAmt, x, y, w, h, fuelId, showFuelHint) {
    // 화로대: 모든 단계(T1~T6)에서 불 없는 참나무 장작 화로(brazier_oak_unlit.png)만 그린다.
    // 불꽃 애니·불빛 글로우·코드 불꽃·녹은 물광 반사는 그리지 않고, 바닥 그림자만 남긴다.
    const oak = window.ICE_ASSETS.getObj('brazier_oak_unlit');
    const cx = x + w * 0.5;
    const baseY = y + h * 0.86;

    ctx.save();
    ctx.fillStyle = 'rgba(12, 22, 36, 0.28)';
    ctx.beginPath();
    ctx.ellipse(cx, baseY + 1, w * 0.40, 7, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    if (oak) {
      // 기존 참나무 화로 시트와 같은 크기·바닥 정렬
      const fw = oak.naturalWidth;
      const fh = oak.naturalHeight;
      const scale = w / 713;
      const dx = (x + w * 0.5) - 431 * scale;
      const dy = (y + h) - 980 * scale;
      ctx.save();
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(oak, Math.round(dx), Math.round(dy), Math.round(fw * scale), Math.round(fh * scale));
      ctx.restore();
    }
  }

  // 모든 지역이 함께 쓰는 뚫린 얼음 구멍. 구멍 안쪽 중심은 720x1280 배경 기준 (466,1010).
  function drawSharedIceHole(cx, cy, scale) {
    const im = window.ICE_ASSETS.getObj('iceHole');
    const k = scale || 1;
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    if (im) {
      ctx.drawImage(im, cx - (466 - 354) * 0.5 * k, cy - (1010 - 946) * 0.5 * k, 228 * 0.5 * k, 134 * 0.5 * k);
    } else {
      ctx.fillStyle = '#0f2848';
      ctx.beginPath();
      ctx.ellipse(cx, cy, 32 * k, 13 * k, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // ===== 빙판 위 얼음 구멍 & 도구별(찍기 / 드릴 / 레이저) 실시간 깨기 연출 =====
  function drawIceSpot(st, spot, iceFx) {
    const HR = holeRectFor(spot);
    const cx = HR.x + HR.w / 2;
    const cy = HR.y + HR.h / 2;
    // 모든 대기 배경은 닫힌 얼음. 얼음을 깬 뒤에만 공용 구멍 그림을 그린다.
    const baked = isS1New(spot) || isPaintedLate(spot);

    if (st.holeOpen) {
      drawSharedIceHole(cx, cy, 1);
      return;
    }

    // 아직 안 뚫린 빙판 상태: 맑은 얼음 위 깨기 포인트 + 진행도별 균열 + 터치 안내!
    const maxMm = spot ? spot.mm : 10;
    const remMm = Math.max(0, Math.min(maxMm, st.holeRemMm !== undefined ? st.holeRemMm : maxMm));
    const pct = 1 - remMm / Math.max(1, maxMm);
    const pulse = 0.55 + Math.sin(animTime * 5) * 0.35;

    // 1) 타원형 터치 하이라이트 링. 파임이 시작되면 단계 그림이 보이게 링은 뺀다.
    ctx.save();
    if (pct < 0.01) {
      ctx.strokeStyle = `rgba(253, 224, 71, ${pulse.toFixed(2)})`;
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 4]);
      ctx.beginPath();
      ctx.ellipse(cx, cy, 38, 18, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // 1~3지역: 완전히 깨지기 전에는 열린 물 없이 얼음 균열만 그린다.
    if (pct >= 0.01 && baked) {
      const stage = pct < 0.25 ? 1 : pct < 0.50 ? 2 : pct < 0.75 ? 3 : 4;
      const cracks = [
        [[0,0],[-12,-3],[-22,1],[-32,-4]],
        [[0,0],[10,2],[20,-2],[31,3]],
        [[0,0],[-4,7],[-13,12],[-16,17]],
        [[0,0],[5,-6],[14,-11],[17,-16]],
        [[-12,-3],[-15,-10],[-23,-14]],
        [[10,2],[13,9],[24,14],[30,13]]
      ];
      const n = Math.min(cracks.length, stage + (stage >= 3 ? 2 : 0));
      ctx.strokeStyle = 'rgba(43, 91, 137, 0.72)';
      ctx.lineWidth = 1;
      ctx.lineJoin = 'round';
      for (let i = 0; i < n; i++) {
        ctx.beginPath();
        cracks[i].forEach((p, j) => {
          const px = Math.round(cx + p[0] * (0.55 + stage * 0.15));
          const py = Math.round(cy + p[1] * (0.55 + stage * 0.15));
          if (j === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        });
        ctx.stroke();
      }
    }

    // 진행도별 5단계 파임. 1~4단계는 ice_dig_1~4, 같은 구멍 사각형에 중심을 맞춰 그린다.
    // 1~24% / 25~49% / 50~74% / 75~99%. 100% 완성은 holeOpen에서 obj_ice_hole.
    if (pct >= 0.01 && !baked) {
      const stage = pct < 0.25 ? 1 : pct < 0.50 ? 2 : pct < 0.75 ? 3 : 4;
      const dig = window.ICE_ASSETS.getObj('iceDig' + stage);
      if (dig) {
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(dig, HR.x, HR.y, HR.w, HR.h);
      }
    }

    ctx.restore();

    // 3) 도구별 실시간 깨기 액션 애니메이션!
    if (iceFx && iceFx.timer > 0) {
      const strikeId = iceFx.toolId || 't1';
      // 곡괭이·브레이커는 와와보다 앞에 그려야 뒤로 치켜든 머리가 몸에 가리지 않는다.
      if (strikeId !== 't4' && strikeId !== 't8') drawToolStrikeAnim(cx, cy, iceFx);
    }

    // 4) "👇 여기를 터치해 얼음 깨기!" 직관 안내 배너 + 남은 두께(mm) 게이지
    const I = window.ICE_I18N;
    const toolId = st.toolId || 't1';
    const isDrillTool = toolId === 't5' || toolId === 't6';
    const bounceY = Math.round(Math.sin(animTime * 6) * 3);
    const label = I ? I.t(isDrillTool ? 'tapDrillPrompt' : 'tapIcePrompt') : '👇 Tap here to break the ice!';
    const striking = !!(iceFx && iceFx.timer > 0);

    if (!striking) {
    ctx.save();
    ctx.font = 'bold 11px "Pretendard", "Noto Sans KR", monospace';
    ctx.textAlign = 'center';
    const tw = Math.min(220, Math.ceil(ctx.measureText(label).width) + 16);
    const bx = Math.max(8, Math.min(W - tw - 8, Math.round(cx - tw / 2)));
    const by = HR.y - 34 + bounceY;
    ctx.fillStyle = '#1b120c';
    ctx.fillRect(bx - 2, by - 2, tw + 4, 24);
    ctx.fillStyle = '#facc15';
    ctx.fillRect(bx, by, tw, 20);
    ctx.fillStyle = '#1b120c';
    ctx.fillText(label, bx + tw / 2, by + 14);
    ctx.restore();
    }

    // 남은 얼음 두께 세로 바. 구멍 오른쪽(와와 반대편). 처음엔 위에서 아래까지 꽉 차고, 깎일수록 위쪽 면이 내려간다.
    const barW = 14, barH = 58;
    // 얼음 깨기는 구멍 중심을 2.7배로 확대한다. 확대 화면 오른쪽 밖으로 테두리가 잘리지 않게 둔다.
    const barX = Math.round(HR.x + HR.w + 1);
    const barY = Math.round(cy - barH / 2);
    const fillH = Math.round(barH * (1 - pct));
    ctx.fillStyle = '#1b120c';
    ctx.fillRect(barX - 2, barY - 2, barW + 4, barH + 4);
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(barX, barY, barW, barH);
    if (fillH > 0) {
      ctx.fillStyle = pct > 0.65 ? '#38bdf8' : '#7dd3fc';
      ctx.fillRect(barX, barY + (barH - fillH), barW, fillH);
    }
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 8px monospace';
    ctx.textAlign = 'center';
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#1b120c';
    const mmLabel = `${Math.ceil(remMm)}mm`;
    ctx.textAlign = 'right';
    const labelX = barX + barW + 1;
    ctx.strokeText(mmLabel, labelX, barY + barH + 12);
    ctx.fillText(mmLabel, labelX, barY + barH + 12);
    ctx.textAlign = 'center';
  }

  // 도구별 전용 픽셀 애니메이션: 찍기(위아래 푹푹) vs 드릴(고속 빙글빙글 회전) vs 레이저
  // v0.5.2 공구 타격 연출: 새로 그린 공구 스프라이트 사용, 공구별 모션
  const TOOL_STRIKE_SPR = {};
  (function loadToolStrikeSprites() {
    for (let i = 1; i <= 8; i++) {
      const im = new Image();
      im.src = 'assets/shop/tool_strike_t' + i + '.png?v=2.4.1';
      TOOL_STRIKE_SPR['t' + i] = im;
    }
    // 아이스오거 6단계: 전용 타격 그림이 아직 없어 기존 오거 타격 그림을 함께 쓴다 (T1~T3 수동 오거, T4~T6 전동 오거)
    for (let i = 1; i <= 3; i++) TOOL_STRIKE_SPR['t' + i] = TOOL_STRIKE_SPR.t5;
    for (let i = 4; i <= 6; i++) TOOL_STRIKE_SPR['t' + i] = TOOL_STRIKE_SPR.t6;
  })();
  // 곡괭이·빙하 브레이커는 대각선 원본(tool_t4/tool_t8)을 쓴다.
  // 손잡이 끝과 뾰족한 앞날 끝(픽셀).
  const PICK_SPR = {};
  const PICK_ANCHOR = {
    t4: { gx: 18.0, gy: 152.5, tx: 143.5, ty: 89.0 },
    t8: { gx: 18.6, gy: 153.9, tx: 139.0, ty: 83.0 }
  };
  (function loadPickSprites() {
    ['t4', 't8'].forEach((id) => {
      const im = new Image();
      im.src = 'assets/shop/tool_' + id + '.png?v=2.4.1';
      PICK_SPR[id] = im;
    });
  })();
  const easeOutC = (u) => 1 - Math.pow(1 - Math.max(0, Math.min(1, u)), 3);
  const easeInC = (u) => { const c = Math.max(0, Math.min(1, u)); return c * c * c; };
  const easeIO = (u) => { const c = Math.max(0, Math.min(1, u)); return c * c * (3 - 2 * c); };

  // 작업 끝이 (tx, ty)에 오고, 작업 끝 -> 손잡이 방향이 angle(라디안, 0 = 수직 위)만큼 기울도록 그린다.
  function drawStrikeToolSprite(id, tx, ty, angle, size) {
    const im = TOOL_STRIKE_SPR[id];
    if (!im || !im.complete || !im.naturalWidth) return false;
    const dh = size;
    const dw = size * (im.naturalWidth / im.naturalHeight);
    ctx.save();
    ctx.translate(tx, ty);
    ctx.rotate(angle);
    ctx.imageSmoothingEnabled = false;
    // 작업 끝이 이미지 아래쪽. 아래 중앙을 (tx, ty)에 맞춘다.
    ctx.drawImage(im, -dw / 2, -dh, dw, dh);
    ctx.restore();
    return true;
  }


  // 손잡이 끝(이미지 위쪽 중앙)을 피벗으로 회전. angle 0이면 작업 끝이 피벗 바로 아래.
  function drawStrikeToolFromHandle(id, hx, hy, angle, size) {
    const im = TOOL_STRIKE_SPR[id];
    if (!im || !im.complete || !im.naturalWidth) return false;
    const dh = size;
    const dw = size * (im.naturalWidth / im.naturalHeight);
    ctx.save();
    ctx.translate(hx, hy);
    ctx.rotate(angle);
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(im, -dw / 2, 0, dw, dh);
    ctx.restore();
    return true;
  }


  function drawPickFromGrip(id, hx, hy, angle, scale) {
    const im = PICK_SPR[id];
    const a = PICK_ANCHOR[id];
    if (!im || !im.complete || !im.naturalWidth || !a) return false;
    ctx.save();
    ctx.translate(hx, hy);
    ctx.rotate(angle);
    ctx.scale(scale, scale);
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(im, -a.gx, -a.gy);
    ctx.restore();
    return true;
  }

  function handleForTip(tipX, tipY, angle, size) {
    // 피벗에서 작업 끝까지: 회전 후 (-size*sin(angle), size*cos(angle))
    return {
      x: tipX + size * Math.sin(angle),
      y: tipY - size * Math.cos(angle)
    };
  }

  function drawIceShard(x, y, size, rot, shade) {
    ctx.save();
    ctx.translate(Math.round(x), Math.round(y));
    ctx.rotate(rot);
    // 하늘/시안 몸통 + 흰 하이라이트. 검은 테두리 없음.
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.moveTo(0, -size);
    ctx.lineTo(size * 0.7, -size * 0.18);
    ctx.lineTo(size * 0.42, size);
    ctx.lineTo(-size * 0.55, size * 0.62);
    ctx.lineTo(-size * 0.78, -size * 0.22);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = shade && shade !== '#ffffff' && shade !== '#e0f2fe' ? shade : '#7dd3fc';
    ctx.beginPath();
    ctx.moveTo(0, -size * 0.78);
    ctx.lineTo(size * 0.42, -size * 0.1);
    ctx.lineTo(size * 0.18, size * 0.62);
    ctx.lineTo(-size * 0.38, size * 0.38);
    ctx.lineTo(-size * 0.48, -size * 0.12);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.moveTo(-size * 0.08, -size * 0.7);
    ctx.lineTo(size * 0.18, -size * 0.12);
    ctx.lineTo(-size * 0.16, size * 0.18);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawImpactBurst(cx, cy, u, crit) {
    const fade = Math.max(0, 1 - u);
    ctx.save();
    ctx.globalAlpha = 0.95 * fade;
    ctx.strokeStyle = crit ? '#fde047' : '#e0f7ff';
    ctx.lineWidth = crit ? 3 : 2;
    ctx.beginPath();
    ctx.ellipse(cx, cy, 8 + u * 34, 3 + u * 13, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = crit ? '#67e8f9' : '#ffffff';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(cx, cy, 4 + u * 20, 2 + u * 8, 0, 0, Math.PI * 2);
    ctx.stroke();
    const rays = crit ? 10 : 7;
    for (let i = 0; i < rays; i++) {
      const ang = -Math.PI + (i / (rays - 1)) * Math.PI;
      const len = (crit ? 16 : 11) + (i % 3) * 4 + u * 10;
      const x1 = cx + Math.cos(ang) * 6;
      const y1 = cy + Math.sin(ang) * 3;
      const x2 = cx + Math.cos(ang) * len;
      const y2 = cy + Math.sin(ang) * len * 0.55;
      ctx.strokeStyle = crit && i % 2 === 0 ? '#fde047' : '#f0fbff';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(Math.round(x1), Math.round(y1));
      ctx.lineTo(Math.round(x2), Math.round(y2));
      ctx.stroke();
      ctx.fillStyle = crit && i % 2 ? '#67e8f9' : '#ffffff';
      ctx.fillRect(Math.round(x2) - 1, Math.round(y2) - 1, 2, 2);
    }
    ctx.restore();
  }

  function drawIceChips(cx, cy, p, start, cols, count, spread) {
    if (p < start) return;
    const u = Math.min(1, (p - start) / Math.max(0.01, 1 - start));
    for (let i = 0; i < count; i++) {
      const dir = (i / (count - 1 || 1)) * 2 - 1;
      const vx = dir * spread * (0.85 + 0.35 * ((i * 7) % 3) / 2);
      const x = cx + dir * 10 + vx * (0.25 + u);
      const y = cy - 4 - (16 + (i % 3) * 7) * (0.2 + u) + 36 * u * u;
      const size = (i % 3 === 0 ? 5.2 : i % 3 === 1 ? 3.4 : 4.2) * (1 - u * 0.15);
      drawIceShard(x, y, size, (i * 0.9) + u * (i % 2 ? 5 : -4), cols[i % cols.length]);
    }
    // 고운 눈·얼음 가루
    for (let i = 0; i < count + 6; i++) {
      const dir = ((i * 5) % 11) / 5 - 1;
      const x = cx + dir * (spread + 8) * u * (0.45 + (i % 4) * 0.18);
      const y = cy - (8 + (i % 5) * 5) * u + 26 * u * u - (i % 3);
      ctx.globalAlpha = Math.max(0.15, 1 - u * 0.75);
      ctx.fillStyle = i % 2 ? '#ffffff' : '#dbeafe';
      const s = i % 3 === 0 ? 2 : 1;
      ctx.fillRect(Math.round(x), Math.round(y), s, s);
    }
    ctx.globalAlpha = 1;
  }


  function plotPix(x, y, s, color, alpha) {
    ctx.globalAlpha = alpha == null ? 1 : alpha;
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x), Math.round(y), s, s);
  }

  function plotPixelLine(x0, y0, x1, y1, color, alpha, thick) {
    let x = Math.round(x0), y = Math.round(y0);
    const xEnd = Math.round(x1), yEnd = Math.round(y1);
    const dx = Math.abs(xEnd - x), dy = Math.abs(yEnd - y);
    const sx = x < xEnd ? 1 : -1, sy = y < yEnd ? 1 : -1;
    let err = dx - dy;
    const t = thick || 1;
    for (let n = 0; n < 80; n++) {
      plotPix(x, y, t, color, alpha);
      if (x === xEnd && y === yEnd) break;
      const e2 = err * 2;
      if (e2 > -dy) { err -= dy; x += sx; }
      if (e2 < dx) { err += dx; y += sy; }
    }
  }

  function plotPixelEllipse(cx, cy, rx, ry, color, alpha) {
    const steps = Math.max(18, Math.round((rx + ry) * 2.2));
    for (let i = 0; i < steps; i++) {
      const a = (i / steps) * Math.PI * 2;
      plotPix(cx + Math.cos(a) * rx, cy + Math.sin(a) * ry, 1, color, alpha);
    }
  }

  function drawPixelSpark(x, y, arm, color, alpha) {
    const ix = Math.round(x), iy = Math.round(y);
    plotPix(ix, iy, 1, '#ffffff', alpha);
    for (let k = 1; k <= arm; k++) {
      plotPix(ix + k, iy, 1, color, alpha);
      plotPix(ix - k, iy, 1, color, alpha);
      plotPix(ix, iy + k, 1, color, alpha);
      plotPix(ix, iy - k, 1, color, alpha);
    }
  }

  function tipOffset(anchor, angle, scale) {
    const dx = anchor.tx - anchor.gx;
    const dy = anchor.ty - anchor.gy;
    const c = Math.cos(angle), s = Math.sin(angle);
    return { x: (dx * c - dy * s) * scale, y: (dx * s + dy * c) * scale };
  }

  // t8 전용: 시안+백색 픽셀 슬래시 호
  function drawBreakerSlash(pivot, anchor, scale, fromA, toA) {
    if (toA <= fromA + 0.02) return;
    const steps = 28;
    let prev = null;
    for (let i = 0; i <= steps; i++) {
      const u = i / steps;
      const a = fromA + (toA - fromA) * u;
      const off = tipOffset(anchor, a, scale);
      // 날 바깥쪽으로 살짝 띄워 궤적이 스프라이트에 묻히지 않게 한다.
      const rx = off.x, ry = off.y;
      const rl = Math.hypot(rx, ry) || 1;
      const x = pivot.x + rx + (rx / rl) * 5;
      const y = pivot.y + ry + (ry / rl) * 5;
      const fade = 0.35 + 0.65 * u;
      if (prev) {
        plotPixelLine(prev.x, prev.y, x, y, '#38bdf8', 0.9 * fade, 2);
        plotPixelLine(prev.x, prev.y - 1, x, y - 1, '#a5f3fc', 0.95 * fade, 1);
        plotPixelLine(prev.x + 1, prev.y - 1, x + 1, y - 1, '#ffffff', fade, 1);
      }
      prev = { x, y };
    }
  }

  function drawBreakerImpact(cx, cy, u) {
    const fade = Math.max(0, 1 - u * 1.15);
    if (fade <= 0) return;
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    // 이중 충격파 링: 안쪽 백금/시안, 바깥 깊은 빙하청색
    const innerR = 5 + u * 22;
    const outerR = 9 + u * 36;
    plotPixelEllipse(cx, cy, innerR, innerR * 0.48, '#e0f2fe', 0.95 * fade);
    plotPixelEllipse(cx, cy, innerR + 1, (innerR + 1) * 0.48, '#67e8f9', 0.8 * fade);
    plotPixelEllipse(cx, cy, outerR, outerR * 0.46, '#0369a1', 0.9 * fade);
    plotPixelEllipse(cx, cy, outerR + 1, (outerR + 1) * 0.46, '#0c4a6e', 0.7 * fade);

    // 6갈래 방사형 얼음 균열
    if (u < 0.55) {
      const crackFade = Math.max(0, 1 - u / 0.55);
      const cracks = [
        [-1.00, -0.18, 22],
        [-0.62, -0.72, 18],
        [0.15, -0.95, 16],
        [0.78, -0.55, 20],
        [0.96, 0.22, 18],
        [-0.35, 0.78, 15]
      ];
      cracks.forEach((c, i) => {
        const len = c[2] * (0.55 + u * 0.9);
        const x2 = cx + c[0] * len;
        const y2 = cy + c[1] * len * 0.72;
        plotPixelLine(cx, cy, x2, y2, i % 2 ? '#f8fdff' : '#67e8f9', crackFade, 2);
        plotPix(x2, y2, 1, '#ffffff', crackFade);
      });
    }

    // 큰 다면체 크리스탈 파편
    const crystals = 9;
    for (let i = 0; i < crystals; i++) {
      const dir = (i / (crystals - 1)) * 2 - 1;
      const x = cx + dir * (8 + u * 34) + ((i % 3) - 1) * 3;
      const y = cy - 6 - (18 + (i % 4) * 6) * u + 28 * u * u;
      const size = (i % 2 === 0 ? 7.5 : 5.6) * (1 - u * 0.12);
      ctx.globalAlpha = Math.max(0.2, 1 - u * 0.7);
      drawIceShard(x, y, size, i * 0.7 + u * (i % 2 ? 3 : -3), i % 3 === 0 ? '#a5f3fc' : '#38bdf8');
      plotPix(x, y - size * 0.3, 1, '#ffffff', Math.max(0.2, 1 - u));
    }

    // 4각 픽셀 스파크
    for (let i = 0; i < 8; i++) {
      const dir = (i / 7) * 2 - 1;
      const x = cx + dir * (12 + u * 30);
      const y = cy - 10 - (14 + (i % 3) * 8) * u + 18 * u * u;
      const tw = (Math.floor(u * 18) + i) % 2 === 0;
      drawPixelSpark(x, y, tw ? 2 : 1, i % 2 ? '#a5f3fc' : '#ffffff', Math.max(0.15, 1 - u * 0.85));
    }
    // 십자 성광은 파편 위에 마지막에 그린다.
    const arm = Math.round(12 + (1 - u) * 16);
    const flash = Math.max(0, 1 - u * 1.05);
    for (let k = -arm; k <= arm; k++) {
      const edge = Math.abs(k) > arm - 2;
      plotPix(cx + k, cy - 1, 2, edge ? '#67e8f9' : '#ffffff', flash);
      plotPix(cx - 1, cy + k, 2, edge ? '#a5f3fc' : '#ffffff', flash);
    }
    plotPix(cx - 1, cy - 1, 3, '#ffffff', flash);
    // 짧은 대각 성광
    const darm = Math.round(arm * 0.55);
    for (let k = 1; k <= darm; k++) {
      plotPix(cx + k, cy + k, 1, '#a5f3fc', flash * 0.85);
      plotPix(cx - k, cy - k, 1, '#a5f3fc', flash * 0.85);
      plotPix(cx + k, cy - k, 1, '#38bdf8', flash * 0.8);
      plotPix(cx - k, cy + k, 1, '#38bdf8', flash * 0.8);
    }

    ctx.restore();
  }

  function drawToolStrikeAnim(cx, cy, fx) {
    const p = 1 - Math.max(0, fx.timer / fx.maxTimer); // 0 -> 1
    const id = fx.toolId || 't1';
    ctx.save();
    ctx.imageSmoothingEnabled = false;

    if (fx.mode === 'drill') {
      // 오거: 날이 얼음에 박힌 채 고속 회전 — 좌우 흔들림 + 나선이 도는 느낌 + 얼음가루
      const sink = easeOutC(Math.min(1, p * 1.6)) * 8;
      const jitterX = Math.sin(animTime * 90) * 1.2;
      const wob = Math.sin(animTime * 45) * 0.035;
      const size = id === 't6' ? 70 : 66;
      drawStrikeToolSprite(id, cx + jitterX, cy + 4 + sink, wob, size);
      // 회전 표시: 날 주변 도는 하이라이트
      const ph = animTime * 30;
      ctx.fillStyle = 'rgba(255,255,255,0.9)';
      for (let k = 0; k < 3; k++) {
        const a = ph + k * Math.PI * 2 / 3;
        const ex = cx + jitterX + Math.cos(a) * 9;
        if (Math.sin(a) > -0.2) ctx.fillRect(Math.round(ex), Math.round(cy - 12 - k * 5 + ((animTime * 60) % 5)), 2, 2);
      }
      ctx.strokeStyle = 'rgba(224, 242, 254, 0.9)';
      ctx.lineWidth = 2;
      const rSpin = 12 + ((Math.floor(animTime * 40) % 4) * 3);
      ctx.beginPath();
      ctx.ellipse(cx + jitterX, cy + 2, rSpin, Math.round(rSpin * 0.45), 0, 0, Math.PI * 2);
      ctx.stroke();
      drawIceChips(cx, cy, p, 0.1, ['#e0f2fe', '#ffffff', '#bae6fd'], 7, 26);
    } else if (fx.mode === 'laser') {
      // 레이저 커터: 화면 위에서 굵은 위성 공격 빔이 얼음으로 떨어진다
      const impactY = cy + 2;
      const grow = Math.min(1, p / 0.18);
      const fade = p > 0.82 ? Math.max(0, 1 - (p - 0.82) / 0.18) : 1;
      const pulse = 0.86 + Math.sin(animTime * 28) * 0.14;
      const beamW = 26 * pulse;
      const topY = -8;
      const botY = topY + (impactY - topY) * grow;
      ctx.save();
      ctx.globalAlpha = 0.95 * fade;
      const bh = Math.max(0, botY - topY);
      const glow = ctx.createLinearGradient(cx - beamW * 1.7, 0, cx + beamW * 1.7, 0);
      glow.addColorStop(0, 'rgba(126, 34, 206, 0)');
      glow.addColorStop(0.22, 'rgba(168, 85, 247, 0.38)');
      glow.addColorStop(0.38, 'rgba(56, 189, 248, 0.72)');
      glow.addColorStop(0.5, 'rgba(255, 255, 255, 0.98)');
      glow.addColorStop(0.62, 'rgba(56, 189, 248, 0.72)');
      glow.addColorStop(0.78, 'rgba(168, 85, 247, 0.38)');
      glow.addColorStop(1, 'rgba(126, 34, 206, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(cx - beamW * 1.7, topY, beamW * 3.4, bh);
      ctx.fillStyle = 'rgba(255,255,255,0.95)';
      ctx.fillRect(Math.round(cx - 1), topY, 3, bh);
      if (grow >= 1) {
        const u = Math.min(1, (p - 0.18) / 0.7);
        ctx.globalAlpha = (1 - u * 0.35) * fade;
        ctx.strokeStyle = '#e9d5ff';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.ellipse(cx, impactY, 12 + u * 34, 5 + u * 14, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.ellipse(cx, impactY, 6 + u * 20, 3 + u * 8, 0, 0, Math.PI * 2);
        ctx.stroke();
        drawImpactBurst(cx, impactY, u, !!fx.crit);
        // 불꽃
        for (let i = 0; i < 8; i++) {
          const dir = (i / 7) * 2 - 1;
          const x = cx + dir * (10 + i * 3) * (0.3 + u);
          const y = impactY - (10 + (i % 3) * 8) * u + 18 * u * u;
          ctx.fillStyle = i % 2 ? '#fde047' : '#fb923c';
          ctx.fillRect(Math.round(x), Math.round(y), 2, 2);
        }
        // 김
        for (let i = 0; i < 5; i++) {
          const x = cx - 16 + i * 8 + Math.sin(animTime * 6 + i) * 2;
          const y = impactY - 8 - u * (16 + i * 3);
          ctx.globalAlpha = 0.55 * fade * (1 - u * 0.4);
          ctx.fillStyle = '#f8fdff';
          ctx.beginPath();
          ctx.ellipse(x, y, 3.2, 2.2, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#bae6fd';
          ctx.fillRect(Math.round(x) - 1, Math.round(y), 2, 1);
        }
      }
      ctx.restore();
      if (grow >= 1 && !fx._impact) {
        fx._impact = true;
        triggerShake(4, 0.22);
      }
      drawIceChips(cx, impactY, p, 0.2, ['#e0f2fe', '#ffffff', '#c4b5fd', '#fde68a'], 8, 30);
    } else if (id === 't4' || id === 't8') {
      // 진규 스케치: 좌우 반전 없음. 손잡이 끝을 구멍 왼쪽에 고정하고 시계 방향으로 돈다.
      // 1) 왼쪽 위  2) 수직  3) 오른쪽 위  4) 자루가 거의 수평, 오른쪽 아래 뾰족한 날이 구멍 중앙.
      const heavy = id === 't8';
      const anchor = PICK_ANCHOR[id];
      const D = Math.PI / 180;
      // 캔버스 rotate 양수 = 시계 방향. 원본 스프라이트는 손잡이 왼쪽 아래, 머리 오른쪽 위.
      const windA = -58 * D;
      const apexA = -27 * D;
      const downA = 4 * D;
      const hitA = (id === 't8' ? 40 : 36) * D;
      const scale = 0.26;
      const dx = anchor.tx - anchor.gx;
      const dy = anchor.ty - anchor.gy;
      const cHit = Math.cos(hitA), sHit = Math.sin(hitA);
      const tipRX = (dx * cHit - dy * sHit) * scale;
      const tipRY = (dx * sHit + dy * cHit) * scale;
      // 임팩트 때 뾰족한 날 끝이 정확히 (cx, cy)에 오도록 피벗을 역산한다.
      const pivot = { x: cx - tipRX, y: cy - tipRY };
      // 임팩트(T_HIT)는 스윙 진행률 0.36 = 약 130ms (engine.js STAB_IMPACT_P 와 동일). 들어올리기 구간을 압축해 빠릿하게.
      const T_WIND = 0.064, T_HOLD1 = 0.138, T_APEX = 0.212, T_HOLD2 = 0.254, T_DOWN = 0.307, T_HIT = 0.36, T_STOP = 0.60, T_REBOUND = 0.80;
      let angle;
      if (p < T_WIND) {
        const u = easeIO(p / T_WIND);
        angle = windA;
      } else if (p < T_HOLD1) {
        angle = windA;
      } else if (p < T_APEX) {
        const u = easeIO((p - T_HOLD1) / (T_APEX - T_HOLD1));
        angle = windA + (apexA - windA) * u;
      } else if (p < T_HOLD2) {
        angle = apexA;
      } else if (p < T_DOWN) {
        const u = easeIO((p - T_HOLD2) / (T_DOWN - T_HOLD2));
        angle = apexA + (downA - apexA) * u;
      } else if (p < T_HIT) {
        const u = easeInC((p - T_DOWN) / (T_HIT - T_DOWN));
        angle = downA + (hitA - downA) * u;
      } else if (p < T_STOP) {
        angle = hitA;
      } else if (p < T_REBOUND) {
        const u = easeIO((p - T_STOP) / (T_REBOUND - T_STOP));
        angle = hitA + (apexA - hitA) * 0.18 * Math.sin(u * Math.PI);
      } else {
        const u = easeIO((p - T_REBOUND) / (1 - T_REBOUND));
        const back = hitA + (windA - hitA) * 0.22;
        angle = back + (windA - back) * u;
      }

      if (p >= T_HOLD2 && p < T_HIT + 0.04) {
        ctx.save();
        if (heavy) {
          // 슬래시는 도구 위에 그린다.
        } else {
          for (let k = 1; k <= 3; k++) {
            const ghost = angle - (angle - apexA) * (k * 0.14);
            ctx.globalAlpha = 0.22 / k;
            drawPickFromGrip(id, pivot.x, pivot.y, ghost, scale);
          }
        }
        ctx.restore();
      }
      drawPickFromGrip(id, pivot.x, pivot.y, angle, scale);
      if (heavy && p >= T_HOLD2 && p < T_HIT + 0.06) {
        ctx.save();
        drawBreakerSlash(pivot, anchor, scale, apexA, Math.min(angle, hitA));
        ctx.restore();
      }

      if (p >= T_HIT) {
        if (!fx._impact) {
          fx._impact = true;
          triggerShake(heavy ? 7 : 3, heavy ? 0.32 : 0.16);
        }
        const u = Math.min(1, (p - T_HIT) / (1 - T_HIT));
        if (heavy) {
          drawBreakerImpact(cx, cy, u);
        } else {
          ctx.save();
          ctx.globalAlpha = 1 - u;
          ctx.strokeStyle = '#e0f7ff';
          ctx.lineWidth = 2;
          ctx.beginPath(); ctx.ellipse(cx, cy, 8 + u * 26, 4 + u * 11, 0, 0, Math.PI * 2); ctx.stroke();
          ctx.restore();
          drawIceChips(cx, cy, p, T_HIT, ['#e0f2fe', '#ffffff', '#bae6fd'], 8, 28);
        }
        if (!heavy && u < 0.55) drawImpactBurst(cx, cy, u, !!fx.crit);
      }
    } else {
      // 포크(t1)·모종삽(t2)·끌(t3): 날은 항상 수직 아래, 위에서 아래로 직선 찍기
      // 임팩트(S_HIT)는 스윙 진행률 0.36 = 약 130ms (engine.js STAB_IMPACT_P 와 동일).
      const S_UP = 0.17, S_HIT = 0.36;
      let ty;
      if (p < S_UP) {
        const u = easeIO(p / S_UP);
        ty = cy - 22 - 10 * u;
      } else if (p < S_HIT) {
        const u = easeInC((p - S_UP) / (S_HIT - S_UP));
        ty = cy - 32 + 34 * u;
      } else {
        const u = (p - S_HIT) / (1 - S_HIT);
        ty = cy + 2 - Math.sin(Math.min(1, u) * Math.PI) * 8;
      }
      const size = id === 't3' ? 64 : id === 't2' ? 62 : 60;
      drawStrikeToolSprite(id, cx, ty, 0, size);
      if (p >= S_HIT && p < S_HIT + 0.28) {
        const u = Math.min(1, (p - S_HIT) / 0.28);
        drawImpactBurst(cx, cy, u, !!fx.crit);
      }
      drawIceChips(cx, cy, p, S_HIT, ['#e0f2fe', '#ffffff', '#bae6fd'], 6, 22);
    }
    ctx.restore();
  }

  function drawSnowAndParticles(dt, clipH = H, windMult = 1) {
    ctx.fillStyle = '#ffffff';
    for (const s of snow) {
      s.x += s.vx * windMult * dt;
      s.y += s.vy * dt;
      if (s.y > clipH) { s.y = -4; s.x = Math.random() * W; }
      if (s.x < -4) s.x = W + 2;
      if (s.y < clipH) ctx.fillRect(Math.round(s.x), Math.round(s.y), s.s, s.s);
    }
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.life -= dt;
      if (p.life <= 0) { particles.splice(i, 1); continue; }
      p.vy += (p.gravity !== undefined ? p.gravity : 260) * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      if (p.shard) {
        ctx.save();
        ctx.translate(Math.round(p.x), Math.round(p.y));
        ctx.rotate(p.rot || 0);
        const s = Math.max(2, p.size);
        ctx.fillStyle = '#7dd3fc';
        ctx.beginPath();
        ctx.moveTo(0, -s);
        ctx.lineTo(s * 0.7, 0);
        ctx.lineTo(0, s * 0.85);
        ctx.lineTo(-s * 0.55, 0);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = p.color || '#ffffff';
        ctx.fillRect(-1, -Math.round(s * 0.45), 2, Math.max(2, Math.round(s * 0.7)));
        ctx.restore();
        p.rot = (p.rot || 0) + (p.spin || 0) * dt;
      } else {
        ctx.fillStyle = p.color;
        ctx.fillRect(Math.round(p.x), Math.round(p.y), p.size, p.size);
      }
    }
    for (let i = floatTexts.length - 1; i >= 0; i--) {
      const ft = floatTexts[i];
      ft.life -= dt;
      ft.y -= 28 * dt;
      if (ft.life <= 0) { floatTexts.splice(i, 1); continue; }
      ctx.save();
      ctx.globalAlpha = Math.min(1, ft.life / 0.3);
      ctx.font = 'bold 14px monospace';
      ctx.textAlign = 'center';
      ctx.lineWidth = 4;
      ctx.strokeStyle = '#1b120c';
      ctx.strokeText(ft.text, Math.round(ft.x), Math.round(ft.y));
      ctx.fillStyle = ft.color;
      ctx.fillText(ft.text, Math.round(ft.x), Math.round(ft.y));
      ctx.restore();
    }
    if (skillBanner && skillBanner.timer > 0) {
      skillBanner.timer -= dt;
      const a = Math.min(1, skillBanner.timer / 0.3);
      ctx.save();
      ctx.globalAlpha = a;
      ctx.fillStyle = '#1b120c';
      ctx.fillRect(42, 134, W - 84, 34);
      ctx.fillStyle = skillBanner.color || '#fde047';
      ctx.fillRect(45, 137, W - 90, 28);
      ctx.fillStyle = '#1b120c';
      ctx.font = 'bold 14px "Pretendard", "Noto Sans KR", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(skillBanner.text, W / 2, 156);
      ctx.restore();
    }
  }

  // 시간대 4버전: 낮 → 노을 → 밤(유지) → 새벽 → 낮. 경계에서 두 버전을 섞어 끊기지 않게 한다.
  const todCache = new Map();

  function spotKeyOf(spot) {
    return (spot && spot.id) || 's1';
  }

  function dayifySunsetBase(data, w, h) {
    // 2지역 원본은 노을이다. 낮만 시안 s2_day_try12처럼 푸른 하늘로 돌리고, 얼음 위 노을 반사는 걷어 낸다.
    const clamp = (v) => Math.max(0, Math.min(255, v));
    const sy = h / 540;
    for (let y = 0; y < h; y++) {
      const yy = y / sy;
      const wsky = Math.max(0, Math.min(1, (300 - yy) / 70));
      const wice = Math.max(0, Math.min(1, (yy - 230) / 30)) * Math.max(0, Math.min(1, (430 - yy) / 40));
      for (let x = 0; x < w; x++) {
        const i = (y * w + x) * 4;
        const r = data[i], g = data[i + 1], b = data[i + 2];
        let rr = r, gg = g, bb = b;
        if (wice > 0) {
          const ir = 1.763 * r - 2.347 * g + 2.104 * b - 117.1;
          const ig = 0.404 * r - 0.164 * g + 0.871 * b - 24.049;
          const ib = -0.314 * r + 0.900 * g + 0.325 * b + 19.158;
          rr = r * (1 - wice) + ir * wice;
          gg = g * (1 - wice) + ig * wice;
          bb = b * (1 - wice) + ib * wice;
        }
        if (wsky > 0) {
          const sr = -0.273 * r + 1.926 * g - 0.621 * b + 0.247 * yy - 152.109;
          const sg = 0.092 * r + 1.395 * g - 0.210 * b + 0.164 * yy - 146.517;
          const sb = 0.070 * r + 0.340 * g + 0.061 * b + 0.104 * yy + 112.673;
          rr = rr * (1 - wsky) + sr * wsky;
          gg = gg * (1 - wsky) + sg * wsky;
          bb = bb * (1 - wsky) + sb * wsky;
        }
        data[i] = clamp(rr);
        data[i + 1] = clamp(gg);
        data[i + 2] = clamp(bb);
      }
    }
  }

  function gradePixels(src, mode, gentle) {
    const out = new Uint8ClampedArray(src.length);
    for (let i = 0; i < src.length; i += 4) {
      let r = src[i] / 255, g = src[i + 1] / 255, b = src[i + 2] / 255;
      if (mode === 'sunset') {
        const mr = gentle ? 1.04 : 1.08, mg = gentle ? 0.90 : 0.78, mb = gentle ? 0.80 : 0.62;
        r = r * mr + 0.10 * Math.pow(r, 1.4);
        g = g * mg + 0.03 * Math.pow(g, 1.4);
        b = b * mb - 0.02 * Math.pow(b, 1.4);
      } else if (mode === 'night') {
        const mr = gentle ? 0.62 : 0.42, mg = gentle ? 0.68 : 0.50, mb = gentle ? 0.88 : 0.78;
        r = r * mr + 0.01 * (1 - r);
        g = g * mg + 0.02 * (1 - g);
        b = b * mb + 0.06 * (1 - b);
      } else if (mode === 'dawn') {
        const mr = gentle ? 0.92 : 0.86, mg = gentle ? 0.88 : 0.78, mb = gentle ? 1.0 : 0.98;
        r = r * mr + 0.06;
        g = g * mg + 0.03;
        b = b * mb + 0.08;
      }
      out[i] = Math.max(0, Math.min(255, r * 255));
      out[i + 1] = Math.max(0, Math.min(255, g * 255));
      out[i + 2] = Math.max(0, Math.min(255, b * 255));
      out[i + 3] = src[i + 3];
    }
    return out;
  }

  function canvasFromPixels(pixels, w, h) {
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    const cctx = c.getContext('2d');
    const img = cctx.createImageData(w, h);
    img.data.set(pixels);
    cctx.putImageData(img, 0, 0);
    return c;
  }

  function timeVariants(spot, img) {
    const key = spotKeyOf(spot);
    // 12지역(얼음 동굴)은 낮/노을/밤 전환 없이 단일 조명 고정
    if (key === 's10') return null;
    // 1~11지역은 0px 정렬된 전용 낮/노을/밤 에셋을 직접 사용 (이중 틴트 없음)
    // 3지역 새 배경은 낮만 있음. 예전 노을/밤 그림으로 바뀌지 않게 낮 그림을 유지한다.
    if (key === 's3' || PAINTED_LATE_SPOTS[key]) {
      return { src: img, day: img, sunset: img, night: img, dawn: img };
    }
    if (/^s([1-9]|6b|8u)$/.test(key) && window.ICE_ASSETS) {
      const sunImg = window.ICE_ASSETS.getScene('bg_above_' + key + '_sunset');
      const ngtImg = window.ICE_ASSETS.getScene('bg_above_' + key + '_night');
      const pack = {
        src: img,
        day: img,
        sunset: sunImg || img,
        night: ngtImg || img,
        dawn: img
      };
      if (sunImg && ngtImg) todCache.set(key, pack);
      return pack;
    }
    const hit = todCache.get(key);
    if (hit && hit.src === img) return hit;
    const w = img.naturalWidth || img.width;
    const h = img.naturalHeight || img.height;
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    const cctx = c.getContext('2d');
    cctx.drawImage(img, 0, 0);
    let data;
    try {
      data = cctx.getImageData(0, 0, w, h);
    } catch (e) {
      return null;
    }
    const base = new Uint8ClampedArray(data.data);
    const pack = {
      src: img,
      day: canvasFromPixels(base, w, h),
      sunset: canvasFromPixels(gradePixels(base, 'sunset', false), w, h),
      night: canvasFromPixels(gradePixels(base, 'night', false), w, h),
      dawn: canvasFromPixels(gradePixels(base, 'dawn', false), w, h)
    };
    todCache.set(key, pack);
    return pack;
  }

  function timeBlend(clockSec) {
    const C = (window.ICE_BALANCE && window.ICE_BALANCE.CLOCK) || {};
    const daySec = C.DAY_TOTAL_SEC || 450;
    const dayEnd = C.PHASE_DAY_END || 210;
    const sunEnd = C.PHASE_SUNSET_END || 255;
    const nightEnd = C.PHASE_NIGHT_END || 420;
    const s = ((clockSec % daySec) + daySec) % daySec;
    const smooth = (t) => t * t * (3 - 2 * t);
    // 낮 유지 → 낮 끝에서 노을로 → 노을에서 밤으로 → 밤 유지 → 밤 끝에서 새벽 → 새벽에서 낮
    if (s < dayEnd - 36) return { a: 'day', b: 'day', t: 0 };
    if (s < dayEnd + 8) {
      const t = smooth((s - (dayEnd - 36)) / 44);
      return { a: 'day', b: 'sunset', t };
    }
    if (s < sunEnd - 16) return { a: 'sunset', b: 'sunset', t: 0 };
    if (s < sunEnd) {
      const t = smooth((s - (sunEnd - 16)) / 16);
      return { a: 'sunset', b: 'night', t };
    }
    // 밤은 아침 6시까지 유지하고, 6시 근처에서 새벽 없이 낮으로 넘어간다.
    if (s >= daySec - 16) {
      const t = smooth((s - (daySec - 16)) / 28);
      return { a: 'night', b: 'day', t };
    }
    if (s < 12) {
      const t = smooth((s + 16) / 28);
      return { a: 'night', b: 'day', t };
    }
    if (s < daySec - 16) return { a: 'night', b: 'night', t: 0 };
    return { a: 'night', b: 'night', t: 0 };
  }

  function drawTimedBackground(img, spot, clockSec, dx, dy, dw, dh) {
    const pack = timeVariants(spot, img);
    if (!pack) {
      smoothFor(img);
      ctx.drawImage(img, dx, dy, dw, dh);
      return;
    }
    const bl = timeBlend(clockSec);
    smoothFor(pack[bl.a] || img);
    ctx.drawImage(pack[bl.a], dx, dy, dw, dh);
    if (bl.t > 0.001 && bl.a !== bl.b) {
      ctx.save();
      ctx.globalAlpha = bl.t;
      ctx.drawImage(pack[bl.b], dx, dy, dw, dh);
      ctx.restore();
    }
  }

  function drawTimeTint(clockSec, maxH) {
    // 배경 자체를 시간대 버전으로 바꿔 그리므로, 예전 색 덮개는 쓰지 않는다.
  }

  // ===== 1. A급 도트 타이틀 화면 =====
  function renderTitle(dt) {
    const bg = window.ICE_ASSETS.getScene('bg_title');
    if (bg) {
      smoothFor(bg);
      // 승인된 인트로는 9:16. 화면 전체를 덮도록 가운데를 맞춰 그린다. 그림 속 와와가 있으므로 따로 그리지 않는다.
      const iw = bg.naturalWidth || bg.width;
      const ih = bg.naturalHeight || bg.height;
      const viewH = H;
      const scale = Math.max(W / iw, viewH / ih);
      const dw = iw * scale;
      const dh = ih * scale;
      const dx = (W - dw) / 2;
      const dy = -topPad + (viewH - dh) / 2;
      ctx.drawImage(bg, dx, dy, dw, dh);
    } else {
      // v0.61.6: 구식 저해상도 코드 배경 폴백 제거 — 이미지 로드 전에는 단색만
      ctx.fillStyle = '#0b192c';
      ctx.fillRect(0, -topPad, W, H);
    }
    drawSnowAndParticles(dt, H, 1);
  }

  // ===== v0.6 지역 배경 NPC 애니메이션 (3 너구리, 5 토끼, 6 불여우, 11·12 키무라 담배 연기) =====
  const SPOT_ANIM_IMG = {};
  const SPOT_ANIM_VER = '?v=2.4.1';
  // v0.61.8: 배경 NPC 애니메이션은 개별 프레임 PNG 대신 가로 1장짜리 스프라이트 시트에서 잘라 그린다.
  // 시트 9장 + 정적 테이블 3장 = 12장만 받으면 전 스팟·전 시간대 프레임이 모두 준비된다.
  const SPOT_ANIM_SHEETS = {
    s3: ['s3_raccoon_sheet']
  };
  const SPOT_ANIM_SHEET_DEF = {
    s3_raccoon_sheet: { layer: 's3_raccoon', frames: ['f1_raise', 'f2_hit', 'f3_rebound', 'f4_wipe_start', 'f5_wipe_sweat', 'f6_rest'] },
    s5_rabbit_sheet: { layer: 's5_rabbit', frames: ['f1_idle', 'f2_lift', 'f3_sip', 'f4_aaah'] },
    s12_kimura_sheet: { layer: 's12_kimura', frames: ['f1_idle', 'f2_inhale', 'f3_take_out', 'f4_exhale_start', 'f5_smoke_rise', 'f6_smoke_spread', 'f7_smoke_disperse', 'f8_put_back'] }
  };
  (() => {
    const s6f = ['f1_idle', 'f2_inhale1', 'f3_inhale2', 'f4_sneeze', 'f5_puff', 'f6_scatter', 'f7_sniff', 'f8_settle'];
    const kim = ['f1_idle', 'f2_inhale', 'f3_take_out', 'f4_exhale_start', 'f5_smoke_rise', 'f6_smoke_spread', 'f7_smoke_disperse', 'f8_put_back'];
    for (const t of ['day', 'sunset', 'night']) {
      SPOT_ANIM_SHEET_DEF['s6_fox_' + t + '_sheet'] = { layer: 's6_fox', frames: s6f };
      SPOT_ANIM_SHEET_DEF['s11_kimura_' + t + '_sheet'] = { layer: 's11_kimura', frames: kim };
      SPOT_ANIM_SHEET_DEF['s3_table_' + t] = { layer: 's3_table', frames: ['static'] };
    }
  })();
  // 레이어별 마지막으로 정상적으로 그려진 시트 조각 { im, fi, n } (로딩 중 직전 프레임 유지용)
  const _spotAnimLastGood = {};
  const _spotAnimPreloaded = {};

  function spotAnimLayerKey(name) {
    if (name.indexOf('s3_raccoon_') === 0) return 's3_raccoon';
    if (name.indexOf('s3_table_') === 0) return 's3_table';
    if (name.indexOf('s5_rabbit_') === 0) return 's5_rabbit';
    if (name.indexOf('s6_fox_') === 0) return 's6_fox';
    if (name.indexOf('s11_kimura_') === 0) return 's11_kimura';
    if (name.indexOf('s12_kimura_') === 0) return 's12_kimura';
    return name;
  }
  // 기존 프레임 이름 → { sheet: 시트 파일명, fi: 시트 안 프레임 번호, n: 시트 프레임 수 }
  function spotAnimLocate(name) {
    const key = spotAnimLayerKey(name);
    let sheet, frame;
    if (key === 's3_table') { sheet = name; frame = 'static'; }
    else if (key === 's3_raccoon') { sheet = 's3_raccoon_sheet'; frame = name.slice('s3_raccoon_'.length); }
    else if (key === 's5_rabbit') { sheet = 's5_rabbit_sheet'; frame = name.slice('s5_rabbit_'.length); }
    else if (key === 's12_kimura') { sheet = 's12_kimura_sheet'; frame = name.slice('s12_kimura_'.length); }
    else if (key === 's6_fox' || key === 's11_kimura') {
      const m = name.slice(key.length + 1).match(/^(day|sunset|night)_(.+)$/);
      sheet = key + '_' + (m ? m[1] : 'day') + '_sheet';
      frame = m ? m[2] : 'f1_idle';
    } else return null;
    const def = SPOT_ANIM_SHEET_DEF[sheet];
    if (!def) return null;
    const fi = Math.max(0, def.frames.indexOf(frame));
    return { sheet, fi, n: def.frames.length, layer: key };
  }
  function spotAnimDefaultName(name) {
    const key = spotAnimLayerKey(name);
    if (key === 's3_raccoon') return 's3_raccoon_f1_raise';
    if (key === 's5_rabbit') return 's5_rabbit_f1_idle';
    if (key === 's12_kimura') return 's12_kimura_f1_idle';
    if (key === 's3_table') {
      const tod = name.slice('s3_table_'.length);
      return 's3_table_' + (tod === 'sunset' || tod === 'night' ? tod : 'day');
    }
    if (key === 's6_fox' || key === 's11_kimura') {
      const m = name.match(/_(day|sunset|night)_/);
      return key + '_' + (m ? m[1] : 'day') + '_f1_idle';
    }
    return name;
  }
  // 시트 로드 시작만 하고 Image 객체를 돌려준다 (완료 여부와 무관)
  function spotAnimLoadSheet(sheet) {
    let im = SPOT_ANIM_IMG[sheet];
    if (!im) {
      im = new Image();
      im.decoding = 'async';
      im.src = 'assets/spotanim/' + sheet + '.png' + SPOT_ANIM_VER;
      SPOT_ANIM_IMG[sheet] = im;
    }
    return im;
  }
  // 프레임 이름에 해당하는 시트를 돌려준다 (기존 호출부 호환)
  function spotAnimLoad(name) {
    const loc = spotAnimLocate(name);
    return loc ? spotAnimLoadSheet(loc.sheet) : null;
  }
  function spotAnimReady(im) {
    return !!(im && im.complete && im.naturalWidth > 0);
  }
  // 해당 스팟의 시트(전 시간대)를 백그라운드로 미리 받는다
  function preloadSpotAnims(spotId) {
    const list = SPOT_ANIM_SHEETS[spotId];
    if (!list) return 0;
    if (!_spotAnimPreloaded[spotId]) {
      _spotAnimPreloaded[spotId] = true;
      for (const n of list) spotAnimLoadSheet(n);
    }
    return list.length;
  }
  function preloadAllSpotAnims(priorityId) {
    if (priorityId) preloadSpotAnims(priorityId);
    for (const id of Object.keys(SPOT_ANIM_SHEETS)) preloadSpotAnims(id);
  }
  function spotAnimPreloadStatus() {
    const out = {};
    for (const [id, list] of Object.entries(SPOT_ANIM_SHEETS)) {
      out[id] = { total: list.length, loaded: list.filter(n => spotAnimReady(SPOT_ANIM_IMG[n])).length, started: !!_spotAnimPreloaded[id], files: list.slice() };
    }
    return out;
  }
  // 요청 프레임의 시트가 아직 안 왔으면 직전 정상 조각 → 기본(f1) 시트 순으로 대신 돌려준다
  function spotAnimPiece(name) {
    const loc = spotAnimLocate(name);
    if (!loc) return null;
    const im = spotAnimLoadSheet(loc.sheet);
    if (spotAnimReady(im)) return { im, fi: loc.fi, n: loc.n };
    const last = _spotAnimLastGood[loc.layer];
    if (last && spotAnimReady(last.im)) return last;
    const def = spotAnimDefaultName(name);
    if (def !== name) {
      const dl = spotAnimLocate(def);
      const d = dl && spotAnimLoadSheet(dl.sheet);
      if (dl && spotAnimReady(d)) return { im: d, fi: dl.fi, n: dl.n };
    }
    // 같은 레이어의 다른 시간대 시트라도 로드돼 있으면 그 첫 프레임을 쓴다
    for (const [sheet, o] of Object.entries(SPOT_ANIM_IMG)) {
      const d = SPOT_ANIM_SHEET_DEF[sheet];
      if (d && d.layer === loc.layer && spotAnimReady(o)) return { im: o, fi: 0, n: d.frames.length };
    }
    return null;
  }
  function drawSpotAnimPiece(p, x, y, alpha) {
    const fw = p.im.naturalWidth / p.n;
    const fh = p.im.naturalHeight;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(p.im, p.fi * fw, 0, fw, fh, x, y, fw, fh);
    ctx.restore();
  }

  function seqIndex(tMs, seq) {
    let total = 0;
    for (const s of seq) total += s[1];
    let t = ((tMs % total) + total) % total;
    for (const s of seq) {
      if (t < s[1]) return s[0];
      t -= s[1];
    }
    return seq[seq.length - 1][0];
  }
  const S3_SEQ = [[0, 300], [1, 220], [2, 280], [0, 300], [1, 220], [2, 280], [0, 300], [1, 220], [2, 280], [3, 480], [4, 600], [5, 420]];
  const S3_FRAMES = ['f1_raise', 'f2_hit', 'f3_rebound', 'f4_wipe_start', 'f5_wipe_sweat', 'f6_rest'];
  const S5_SEQ = [[0, 2000], [1, 500], [2, 800], [3, 900], [0, 800]];
  const S5_FRAMES = ['f1_idle', 'f2_lift', 'f3_sip', 'f4_aaah'];
  const S6_SEQ = [[0, 10000], [1, 180], [2, 220], [3, 140], [4, 200], [5, 220], [6, 380], [7, 260]];
  const S6_FRAMES = ['f1_idle', 'f2_inhale1', 'f3_inhale2', 'f4_sneeze', 'f5_puff', 'f6_scatter', 'f7_sniff', 'f8_settle'];
  const KIM_SEQ = [[0, 1000], [1, 480], [2, 400], [3, 340], [4, 560], [5, 500], [6, 440], [7, 380]];
  const KIM_FRAMES = ['f1_idle', 'f2_inhale', 'f3_take_out', 'f4_exhale_start', 'f5_smoke_rise', 'f6_smoke_spread', 'f7_smoke_disperse', 'f8_put_back'];

  function drawAnimLayer(name, x, y, alpha) {
    const p = spotAnimPiece(name);
    if (!p || alpha <= 0.001) return false;
    drawSpotAnimPiece(p, x, y, alpha);
    _spotAnimLastGood[spotAnimLayerKey(name)] = p;
    return true;
  }
  // 크로스페이드용: 요청한 그 프레임의 시트 자체가 로드됐을 때만 그린다 (대체 프레임을 반투명으로 겹치지 않게)
  function drawAnimLayerExact(name, x, y, alpha) {
    const loc = spotAnimLocate(name);
    const im = loc && spotAnimLoadSheet(loc.sheet);
    if (!loc || !spotAnimReady(im) || alpha <= 0.001) return false;
    drawSpotAnimPiece({ im, fi: loc.fi, n: loc.n }, x, y, alpha);
    return true;
  }

  // 스팟의 레이어 목록. todLayer=true면 시간대별 파일이 따로 있다.
  function spotAnimLayers(spotId, tod, tMs) {
    if (PAINTED_LATE_SPOTS[spotId]) return []; // 새 배경에 NPC가 그려져 있어 기존 NPC 애니메이션은 겹쳐 그리지 않는다.
    if (spotId === 's3') {
      // 2026-12-31: 3지역 너구리·작업대 애니메이션 숨김 (새 수초지대 배경)
      return [];
      const fi = seqIndex(tMs, S3_SEQ);
      return [
        { name: 's3_raccoon_' + S3_FRAMES[fi], x: 148, y: 184, todLayer: false },
        { name: 's3_table_' + tod, x: 122, y: 284, todLayer: true }
      ];
    }
    if (spotId === 's5') {
      const fi = seqIndex(tMs, S5_SEQ);
      return [{ name: 's5_rabbit_' + S5_FRAMES[fi], x: 230, y: 228, todLayer: false }];
    }
    if (spotId === 's6') {
      const fi = seqIndex(tMs, S6_SEQ);
      return [{ name: 's6_fox_' + tod + '_' + S6_FRAMES[fi], x: 0, y: 0, todLayer: true }];
    }
    if (spotId === 's11') {
      const fi = seqIndex(tMs, KIM_SEQ);
      return [{ name: 's11_kimura_' + tod + '_' + KIM_FRAMES[fi], x: 246, y: 167, todLayer: true }];
    }
    if (spotId === 's12') {
      const fi = seqIndex(tMs, KIM_SEQ);
      return [{ name: 's12_kimura_' + KIM_FRAMES[fi], x: 240, y: 140, todLayer: false }];
    }
    return [];
  }

  // tod: 'day' | 'sunset' | 'night'. 시간대별 파일이 없는 레이어는 공용 파일을 쓴다.
  function drawSpotAnimTod(spotId, tod, alpha, tMs) {
    if (alpha <= 0.001) return;
    for (const L of spotAnimLayers(spotId, tod, tMs)) drawAnimLayer(L.name, L.x, L.y, alpha);
  }

  // 시간대 크로스페이드: 새 시간대 프레임이 아직 덜 로드됐으면 기존 시간대를 그대로(불투명도 1) 유지한다.
  function drawSpotAnimBlend(spotId, todA, todB, t, tMs) {
    const A = spotAnimLayers(spotId, todA, tMs);
    const B = spotAnimLayers(spotId, todB, tMs);
    for (let i = 0; i < A.length; i++) {
      const la = A[i], lb = B[i];
      if (!la.todLayer || !lb || la.name === lb.name) {
        drawAnimLayer(la.name, la.x, la.y, 1);
        continue;
      }
      const aReady = spotAnimReady(spotAnimLoad(la.name));
      const bReady = spotAnimReady(spotAnimLoad(lb.name));
      if (aReady && bReady) {
        drawAnimLayer(la.name, la.x, la.y, 1);
        drawAnimLayerExact(lb.name, lb.x, lb.y, t);
      } else if (aReady) {
        drawAnimLayer(la.name, la.x, la.y, 1);
      } else if (bReady) {
        drawAnimLayer(lb.name, lb.x, lb.y, 1);
      } else {
        // 둘 다 아직이면 직전 정상 프레임(또는 기본 프레임)을 불투명하게
        drawAnimLayer(la.name, la.x, la.y, 1);
      }
    }
  }

  function drawSpotAnim(spot, clockSec) {
    if (!spot) return;
    const id = spot.id;
    if (!SPOT_ANIM_SHEETS[id]) return;
    // 지역 진입/전환 후 첫 호출 때 해당 스팟 시트(전 시간대)를 즉시 프리로드
    preloadSpotAnims(id);
    const tMs = animTime * 1000;
    if (id === 's10') {
      drawSpotAnimTod(id, 'day', 1, tMs);
      return;
    }
    const bl = timeBlend(clockSec || 0);
    if (bl.t > 0.001 && bl.a !== bl.b) {
      drawSpotAnimBlend(id, bl.a, bl.b, bl.t, tMs);
    } else {
      drawSpotAnimTod(id, bl.a, 1, tMs);
    }
  }

  // ===== 2. 얼음 위 대기 화면 (Above-Ice) =====
  function renderAbove(dt, st, spot, iceFx) {
    const singleLight = isSingleLightSpot(spot);
    const pal = getSkyPalette(st.clockSec);
    const effNight = singleLight ? 0 : pal.nightAmt;
    const s1New = isS1New(spot);
    const bg = window.ICE_ASSETS.getScene('bg_above_' + spot.id) || window.ICE_ASSETS.getScene('bg_above_spot1');
    if (s1New || isPaintedLate(spot)) {
      drawS1NewBackground(spot, st.clockSec, st);
    } else if (bg) {
      ctx.imageSmoothingEnabled = false;
      if (singleLight) {
        ctx.drawImage(bg, 0, 0, W, BASE_H);
      } else {
        drawTimedBackground(bg, spot, st.clockSec, 0, 0, W, BASE_H);
        drawStars(effNight * 0.65, 165);
      }
    } else {
      // v0.61.6: 구식 저해상도 코드 배경 폴백 제거 — 이미지 로드 전에는 단색만
      ctx.fillStyle = '#0b192c';
      ctx.fillRect(0, -topPad, W, H);
    }

    drawSpotAnim(spot, st.clockSec);

    // 지역별 고정 텐트 & 옆 화로 단계 (1~2 없음, 3~4 T1, 5~6 T2, 7~8 T3, 9~10 T4, 11~12 T5 — 들고 다니지 않음)
    const isDev = !!(window.ICE_STORAGE && typeof window.ICE_STORAGE.isDevMode === 'function' && window.ICE_STORAGE.isDevMode());
    const reqTier = (spot && spot.reqTent) || 1;
    const spotTier = isDev ? reqTier : Math.min(st.tentTier || 1, reqTier);
    if (!s1New && !isPaintedLate(spot)) { const tr = tentRectFor(spot); drawTent(spotTier, effNight, tr.x, tr.y, tr.size || 112); }

    // 와와 옆 빈 공간 보온 오브젝트 (돌판+돌받침, 그 지역 텐트 단계 spot.reqTent를 따름 — 이전 지역 복귀 시 해당 지역 화로 유지)
    if (spotTier >= 2 && !isPaintedLate(spot)) { const wr = warmthRectFor(spot); drawSideWarmth(spotTier, st.warmthBuffSec > 0, effNight, wr.x, wr.y, wr.w, wr.h, st.brazierFuelId, true); }

    // 스팟별 상주 NPC (S11~S12 기무라, S1~S10 각 지역 NPC) — 1·2지역은 배경에 그린 NPC 위에 말풍선만 표시
    if (spot.hasKimura) {
      // 기무라는 새 배경에 그려져 있다. 퀘스트 말풍선만 표시한다.
      if (isPaintedLate(spot)) drawSpotNpc(spot, npcRectFor(spot).x, npcRectFor(spot).y);
    } else {
      drawSpotNpc(spot, npcRectFor(spot).x, npcRectFor(spot).y);
    }

    // 얼음 구멍 & 도구별 실시간 깨기 포인트
    drawIceSpot(st, spot, iceFx);

    // 와와 (빙판 중앙)
    drawWawa((s1New || isPaintedLate(spot)) ? S1_NEW.wawaX : ABOVE_WAWA.x, (s1New || isPaintedLate(spot)) ? S1_NEW.wawaY : ABOVE_WAWA.y, 1.12, st.holeOpen ? 0 : -1, Math.min(8, Math.max(1, parseInt(String(st.rodId || 'r1').replace(/\D/g, ''), 10) || 1)), Math.min(8, Math.max(1, parseInt(String(st.reelId || 'rl1').replace(/\D/g, ''), 10) || 1)));

    // 곡괭이·빙하 브레이커 스윙은 와와 앞에 그린다.
    if (!st.holeOpen && iceFx && iceFx.timer > 0 && (iceFx.toolId === 't4' || iceFx.toolId === 't8')) {
      const HRp = holeRectFor(spot);
      drawToolStrikeAnim(HRp.x + HRp.w / 2, HRp.y + HRp.h / 2, iceFx);
    }

    // 얼음 깨기 안내는 와와보다 나중에 그려 영어·일본어처럼 긴 문구가 몸에 가리지 않게 한다.
    if (!s1New && !st.holeOpen && !(iceFx && iceFx.timer > 0)) {
      const HR = holeRectFor(spot);
      const cx = HR.x + HR.w / 2;
      const I = window.ICE_I18N;
      const toolId = st.toolId || 't1';
      const isDrillTool = toolId === 't5' || toolId === 't6';
      const bounceY = Math.round(Math.sin(animTime * 6) * 3);
      const label = I ? I.t(isDrillTool ? 'tapDrillPrompt' : 'tapIcePrompt') : '👇 Tap here to break the ice!';
      ctx.save();
      ctx.font = 'bold 11px "Pretendard", "Noto Sans KR", monospace';
      ctx.textAlign = 'center';
      const tw = Math.min(220, Math.ceil(ctx.measureText(label).width) + 16);
      const bx = Math.max(8, Math.min(W - tw - 8, Math.round(cx - tw / 2)));
      const by = HR.y - 34 + bounceY;
      ctx.fillStyle = '#1b120c';
      ctx.fillRect(bx - 2, by - 2, tw + 4, 24);
      ctx.fillStyle = '#facc15';
      ctx.fillRect(bx, by, tw, 20);
      ctx.fillStyle = '#1b120c';
      ctx.fillText(label, bx + tw / 2, by + 14);
      ctx.restore();
    }

    const windMult = (spot && spot.order >= 4 && spot.order <= 9) ? 2.1 : 1.0;
    drawSnowAndParticles(dt, H, windMult);
  }

  // ===== 3. (구 2단 타이밍 화면은 폴백 유지) =====
  function renderIceBreak(dt, st, spot, ib, iceFx) {
    const HR = holeRectFor(spot);
    const cx = HR.x + HR.w / 2;
    const cy = HR.y + HR.h / 2;
    const zoom = 2.7;
    ctx.fillStyle = '#8ec8e4';
    ctx.fillRect(0, -topPad, W, H);
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, -topPad, W, H);
    ctx.clip();
    ctx.translate(W / 2, BASE_H / 2);
    ctx.scale(zoom, zoom);
    ctx.translate(-cx, -cy);
    renderAbove(dt, st, spot, iceFx);
    ctx.restore();

    const barW = 220, barH = 16;
    const bx = (W - barW) / 2;
    const by = BASE_H + botPad - 150;
    ctx.fillStyle = '#1b120c';
    ctx.fillRect(bx - 4, by - 4, barW + 8, barH + 8);
    ctx.fillStyle = '#3b2a1e';
    ctx.fillRect(bx, by, barW, barH);
    const zone = 0.16;
    ctx.fillStyle = '#facc15';
    ctx.fillRect(bx + barW * (0.5 - zone / 2), by, barW * zone, barH);
    const px = bx + barW * Math.max(0, Math.min(1, (ib && ib.posX) || 0));
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(Math.round(px) - 2, by - 5, 4, barH + 10);

    const I = window.ICE_I18N;
    const msg = I ? I.t('icePromptX') : '';
    if (msg) {
      ctx.font = 'bold 12px "Pretendard", "Noto Sans KR", monospace';
      ctx.textAlign = 'center';
      ctx.lineWidth = 4;
      ctx.strokeStyle = '#1b120c';
      ctx.strokeText(msg, W / 2, by - 12);
      ctx.fillStyle = '#fde68a';
      ctx.fillText(msg, W / 2, by - 12);
    }
    const rem = Math.max(0, Math.ceil(typeof st.holeRemMm === 'number' ? st.holeRemMm : (spot ? spot.mm : 0)));
    ctx.font = 'bold 14px monospace';
    ctx.strokeText(rem + 'mm', W / 2, by + barH + 22);
    ctx.fillStyle = '#e0f2fe';
    ctx.fillText(rem + 'mm', W / 2, by + barH + 22);
  }

  // ===== 4. 1:2 수중 단면 (입질 대기 & 4표정 힘겨루기) — 삼각 광원 없음! =====
  const UW_NEW_WAWA_Y = 88;
  const UW_NEW_WAWA_SCALE = 0.815;
  // 새 수중 배경: 눈 덮인 지면 앞 가장자리 (화면 y≈356 → 논리 128)
  const SNOW_GROUND_EDGE_Y = 130.5; // 720x1280 기준 눈 턱 y≈361 ((130.5+50)*2=361)
  let hitLogoIm = null, biteLogoStart = -1, biteLogoLast = -1;
  function hitLogoImage() {
    if (!hitLogoIm) { hitLogoIm = new Image(); hitLogoIm.src = 'assets/v07/fishing/hit_logo_v07.png?v=2.4.1'; }
    return hitLogoIm;
  }
  let bobberIm = null;
  function bobberImage() {
    if (!bobberIm) { bobberIm = new Image(); bobberIm.src = 'assets/v07/fishing/bobber_v07.png?v=2.4.1'; }
    return bobberIm;
  }
  const baitImgs = {};
  function baitImage(id) {
    if (!baitImgs[id]) { const im = new Image(); im.src = 'assets/items/bait_' + id + '.png'; baitImgs[id] = im; }
    return baitImgs[id];
  }
  // 바늘 + 장착 미끼(b1~b6) 실제 아이템 이미지. 미끼가 없으면 빈 바늘만.
  function drawHookAndBait(hookX, hookY, st, biting) {
    const castId = window.ICE_CAST_BAIT;
    const id = castId || (st && st.baitId);
    const count = castId ? 1 : (st && st.baits ? (st.baits[id] || 0) : 0);
    const im = id && count > 0 ? baitImage(id) : null;
    ctx.save();
    if (im && im.complete && im.naturalWidth) {
      const sz = 11;
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(im, hookX - sz / 2, hookY - 1, sz, sz);
    }
    // 작은 바늘: 줄 끝에서 아래로 내려가 J자로 휜다
    ctx.strokeStyle = biting ? '#fef3c7' : '#d6dde6';
    ctx.lineWidth = 0.9;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(hookX, hookY - 3);
    ctx.lineTo(hookX, hookY + 2);
    ctx.quadraticCurveTo(hookX, hookY + 5, hookX - 2.6, hookY + 4.2);
    ctx.lineTo(hookX - 3.2, hookY + 2.6);
    ctx.stroke();
    ctx.restore();
  }
  // 곧게 편 낚싯대 끝의 논리 좌표. ICE_V07.drawIdleWawa 와 같은 배치·같은 초리 끝 기준.
  const UW_ROD_TIP_A = { 1: 637.7, 2: 631.0, 3: 629.9, 4: 630.7, 5: 642.4, 6: 645.2, 7: 638.8, 8: 636.0 };
  function uwRodTip(x, y, scale, tier) {
    const drawW = Math.round(96 * scale);
    const drawH = Math.round(96 * scale);
    const ds = drawW / 160;
    const ndx = x - drawW / 2;
    const ndy = y - drawH / 2 - 8 * ds;
    const ms = ds * (148 / 712);
    const dx = ndx + 92 * ds - 443 * ms;
    const dy = ndy + 162 * ds - 781 * ms;
    const L = Math.hypot(1110 - 560, 191 - 529);
    const a = UW_ROD_TIP_A[tier] || L;
    const tx = 560 + (1110 - 560) * a / L;
    const ty = 529 + (191 - 529) * a / L;
    return { x: Math.round(dx) + tx * ms, y: Math.round(dy) + ty * ms };
  }

  function renderUnderwater(dt, st, spot, uw, fight) {
    const splitY = 152.5; // 720x1280 기준 얼음 아랫면 y≈405 ((152.5+50)*2=405)
    const pal = getSkyPalette(st.clockSec);
    const useNewUw = isS1New(spot);
    const bgU = useNewUw
      ? (window.ICE_ASSETS.getScene('bg_underwater_s1_v2') || window.ICE_ASSETS.getScene('bg_underwater_spot1'))
      : window.ICE_ASSETS.getScene('bg_underwater_spot1');
    if (bgU && useNewUw) {
      smoothFor(bgU);
      ctx.fillStyle = '#182428';
      ctx.fillRect(0, -topPad, W, H);
      ctx.drawImage(bgU, 0, S1_NEW.top, W, S1_NEW.h);
      if (pal.nightAmt > 0.05) {
        ctx.fillStyle = 'rgba(8, 16, 36, ' + (pal.nightAmt * 0.38).toFixed(2) + ')';
        ctx.fillRect(0, -topPad, W, splitY + topPad);
        drawStars(pal.nightAmt * 0.7, 96);
      }
    } else if (bgU) {
      ctx.imageSmoothingEnabled = false;
      drawTimedBackground(bgU, { id: 'underwater' }, st.clockSec, 0, 0, W, BASE_H);
      drawSpotAtmosphere(spot, H, true);
      drawStars(pal.nightAmt, 108);
    } else {
      ctx.fillStyle = '#0b192c';
      ctx.fillRect(0, -topPad, W, H);
    }

    // 얼음 두께 시각 표시 (구 배경 전용; 새 하이비트 낚시 배경에는 겹치지 않음)
    if (spot && !useNewUw) {
      const thickPx = Math.min(26, Math.max(6, Math.round(spot.mm * 0.24)));
      ctx.fillStyle = 'rgba(186, 230, 253, 0.35)';
      ctx.fillRect(0, splitY - thickPx, 154, thickPx);
      ctx.fillRect(206, splitY - thickPx, W - 206, thickPx);
    }

    const bend = fight ? Math.min(1, fight.tension / 90 + (fight.reeling ? 0.25 : 0)) : (uw.biting ? 0.45 : 0);
    const uwRodTier = Math.min(8, Math.max(1, parseInt(String(st.rodId || 'r1').replace(/\D/g, ''), 10) || 1));
    const uwReelTier = Math.min(8, Math.max(1, parseInt(String(st.reelId || 'rl1').replace(/\D/g, ''), 10) || 1));
    let uwWawaX = 128;
    if (useNewUw) {
      // 시안처럼 발이 눈 덮인 얼음 윗면 위에 서도록 15 논리px 올린다.
      // 가로 위치: 곧게 편 낚싯대 끝이 구멍 중심(x=180)에 오도록 낚싯대별로 맞춘다.
      uwWawaX = 128 + (180 - uwRodTip(128, UW_NEW_WAWA_Y, UW_NEW_WAWA_SCALE, uwRodTier).x) + 1.1;
      drawWawa(uwWawaX, UW_NEW_WAWA_Y, UW_NEW_WAWA_SCALE, bend, uwRodTier, uwReelTier);
    } else {
      drawWawa(124, 96, 0.64, bend, uwRodTier, uwReelTier);
    }

    // 기포
    ctx.fillStyle = 'rgba(180, 232, 255, 0.35)';
    for (const b of bubbles) {
      b.y += b.vy * dt;
      if (b.y < splitY + 8) { b.y = H - 20; b.x = 20 + Math.random() * (W - 40); }
      ctx.fillRect(Math.round(b.x), Math.round(b.y), b.r, b.r);
    }

    const pulling = fight && (fight.state === 'dart_l' || fight.state === 'dart_r');
    const pullT = pulling ? (fight.pullElapsed || 0) : 0;
    const twitchX = (!fight && uw.hookTwitch > 0) ? Math.sin(animTime * 46) * 4 * (uw.hookTwitch / 0.22) : 0;
    const chompX = (!fight && uw.biting) ? (uw.hookPullX || 0) + Math.sin(animTime * 34) * 5 : 0;
    const chompY = (!fight && uw.biting) ? (uw.hookPullY || 10) + Math.abs(Math.sin(animTime * 24)) * 5 : 0;
    // 째기 시작 때 줄이 옆으로 6px 튀거나 흔들림 폭이 갑자기 커지지 않게, 같은 흔들림을 이어 쓴다.
    // 째기 때 물고기가 줄을 끌고 그 방향으로 옆으로 헤엄친다. 째기가 끝나면 가운데로 돌아온다.
    let dartSide = 0;
    if (fight) {
      const dartingNow = fight.state === 'dart_l' || fight.state === 'dart_r';
      const dirNow = fight.state === 'dart_l' ? -1 : fight.state === 'dart_r' ? 1 : 0;
      const wantSide = dartingNow ? dirNow * 86 : 0;
      if (typeof fight.dartSide !== 'number') fight.dartSide = 0;
      const sideStep = Math.min(0.05, Math.max(0.001, dt || 0.016));
      fight.dartSide += (wantSide - fight.dartSide) * Math.min(1, sideStep * 3.6);
      dartSide = fight.dartSide;
    }
    // 끌려오는 동안 바늘이 좌우로 천천히 흔들린다. 시각 효과만 바꾸며 게임 수치는 그대로다.
    let reelBlend = 0;
    if (fight) {
      const visualDt = Math.min(0.05, Math.max(0, dt || 0));
      const reelingNow = !!fight.reeling && !pulling;
      if (typeof fight.reelVisualBlend !== 'number') {
        fight.reelVisualBlend = 0;
        fight.reelVisualTime = 0;
      }
      fight.reelVisualBlend += ((reelingNow ? 1 : 0) - fight.reelVisualBlend) * (1 - Math.exp(-visualDt * 5));
      if (reelingNow) fight.reelVisualTime += visualDt;
      reelBlend = fight.reelVisualBlend;
    }
    let swimZig = 0;
    if (fight) {
      advanceFightPhase(fight.state);
      const visualDt = Math.min(0.05, Math.max(0, dt || 0));
      const limpNow = !pulling && (fight.state === 'exhausted' || (!!fight.reeling && fight.state === 'groggy'));
      if (typeof fight.limpT !== 'number') fight.limpT = 0;
      fight.limpT = Math.max(0, Math.min(1, fight.limpT + (limpNow ? 1 : -1) * visualDt / 0.4));
      const lt = fight.limpT;
      fight.limpBlend = lt * lt * (3 - 2 * lt);
      const limp = fight.limpBlend;

      const energyTarget = fight.state === 'exhausted' ? 0.5
        : fight.state === 'groggy' ? 0.5 + (0.08 - 0.5) * limp : 1;
      if (typeof fight.swimEnergy !== 'number') fight.swimEnergy = energyTarget;
      fight.swimEnergy += (energyTarget - fight.swimEnergy) * (1 - Math.exp(-visualDt * 9));

      const moving = fight.reeling || pulling;
      const targetAmp = (moving ? 5.5 : 3.5);
      if (typeof fight.swimZigAmp !== 'number') fight.swimZigAmp = targetAmp;
      fight.swimZigAmp += (targetAmp - fight.swimZigAmp) * (1 - Math.exp(-visualDt * 6));
      // 꼬리 박자와 같은 짧은 좌우 지그재그. 꺾이는 끝만 둥글게 이어 준다.
      const energy = Math.min(1, fight.swimEnergy);
      swimZig = Math.asin(0.85 * Math.sin(fightPhase)) / Math.asin(0.85)
        * fight.swimZigAmp * energy * (1 - limp);
    }
    const limpBlend = fight ? (fight.limpBlend || 0) : 0;
    const reelSway = fight ? Math.sin(fight.reelVisualTime * 2.25) * 22 * (1 - limpBlend) : 0;
    const baseHookX = 180 + twitchX + chompX + reelSway * reelBlend + dartSide;
    const hookX = baseHookX + swimZig;
    const maxUwY = useNewUw ? 423 : (BASE_H + botPad - 28);
    const hookY = fight
      ? Math.round(splitY + 20 + (fight.distance / 100) * (useNewUw ? 225 : 280))
      : Math.min(maxUwY, Math.round(uw.hookY + chompY + (uw.hookTwitch > 0 ? 3 : 0)));

    // 개편: 포획 후 찌 빠진 대기 — 낚시줄·찌·바늘을 그리지 않는다
    const lineOut = !fight && uw.linePhase === 'standby';
    if (!lineOut) {
    ctx.strokeStyle = fight && fight.tension > 75 ? '#ef4444' : (pulling || uw.biting) ? '#fde047' : '#e2f2ff';
    ctx.lineWidth = useNewUw ? ((pulling || uw.biting) ? 1 : 0.8) : ((pulling || uw.biting) ? 3 : 2);
    ctx.beginPath();
    if (useNewUw) {
      // 줄은 실제로 그려진 낚싯대 끝에서 시작한다(입질·파이팅으로 휘어도 따라간다).
      const drawnTip = window.ICE_V07 && window.ICE_V07.getIdleTip ? window.ICE_V07.getIdleTip() : null;
      const tip = drawnTip || uwRodTip(uwWawaX, UW_NEW_WAWA_Y, UW_NEW_WAWA_SCALE, uwRodTier);
      ctx.moveTo(tip.x, tip.y);
    } else {
      ctx.moveTo(156, 94 + bend * 14);
    }
    ctx.lineTo(180, splitY);
    ctx.lineTo(hookX, hookY);
    ctx.stroke();

    // 풍덩 입수 연출 (낚시 시작 직후)
    if (uw.plungeTimer && uw.plungeTimer > 0) {
      const p = 1 - Math.min(1, uw.plungeTimer / 0.5);
      ctx.save();
      ctx.globalAlpha = Math.max(0, 1 - p);
      ctx.strokeStyle = '#e0f2fe';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.ellipse(180, splitY + 4, 14 + p * 38, 6 + p * 14, 0, 0, Math.PI * 2);
      ctx.stroke();
      for (let k = -3; k <= 3; k++) {
        const dx = k * (8 + p * 12);
        const dy = -Math.sin(p * Math.PI) * (24 - Math.abs(k) * 3);
        ctx.fillStyle = k % 2 ? '#ffffff' : '#7dd3fc';
        ctx.fillRect(Math.round(180 + dx), Math.round(splitY + dy), 4, 4);
      }
      ctx.restore();
    }
    const bobDip = uw.biting ? 9 + Math.round(Math.sin(animTime * 28) * 2) : (uw.hookTwitch > 0 ? 3 : 0);
    const bobIm = useNewUw ? bobberImage() : null;
    if (bobIm && bobIm.complete && bobIm.naturalWidth) {
      // 새 하이비트 찌 (위치·움직임은 그대로)
      const bh = 15, bw = bh * bobIm.naturalWidth / bobIm.naturalHeight;
      ctx.save();
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(bobIm, 180 - bw / 2, splitY - 7 + bobDip, bw, bh);
      ctx.restore();
    } else {
      ctx.fillStyle = uw.biting ? '#ef4444' : '#f97316';
      ctx.fillRect(176, splitY - 6 + bobDip, 8, 12);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(176, splitY - 6 + bobDip, 8, 5);
    }
    }

    if (!fight) {
      if (uw.ripples && uw.ripples.length) {
        for (const rp of uw.ripples) {
          const alpha = Math.max(0, rp.life / rp.maxLife);
          ctx.save();
          ctx.globalAlpha = alpha * 0.85;
          ctx.strokeStyle = rp.big ? '#fde047' : '#bae6fd';
          ctx.lineWidth = rp.big ? 2 : 1.5;
          const r = rp.r + (1 - alpha) * (rp.big ? 28 : 14);
          ctx.beginPath();
          ctx.ellipse(Math.round(rp.x), Math.round(rp.y), r, r * 0.55, 0, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }
      }
      for (const s of uw.silhouettes) drawSilhouette(s, hookX, hookY);
      if (!lineOut) {
      if (useNewUw) {
        drawHookAndBait(hookX, hookY, st, uw.biting);
      } else {
        ctx.fillStyle = uw.biting ? '#fde047' : '#f87171';
        ctx.fillRect(Math.round(hookX - 3), Math.round(hookY - 3), 6, 6);
        ctx.fillStyle = '#1b120c';
        ctx.fillRect(Math.round(hookX - 1), Math.round(hookY + 3), 2, 3);
      }
      }
      if (uw.biting) {
        // 입질 표시: 새로 그린 'HIT ! !' 로고 이미지, 튀어나오는 연출
        if (biteLogoStart < 0 || animTime < biteLogoLast - 0.2) biteLogoStart = animTime;
        biteLogoLast = animTime;
        const age = Math.max(0, animTime - biteLogoStart);
        let pop;
        if (age < 0.12) pop = 0.2 + (age / 0.12) * 1.15;
        else if (age < 0.22) pop = 1.35 - ((age - 0.12) / 0.10) * 0.45;
        else if (age < 0.32) pop = 0.9 + ((age - 0.22) / 0.10) * 0.1;
        else pop = 1;
        const pulse = 1 + Math.sin(animTime * 14) * 0.04;
        const logo = hitLogoImage();
        ctx.save();
        ctx.translate(180, splitY + 84);
        ctx.scale(pop * pulse, pop * pulse);
        if (logo.complete && logo.naturalWidth) {
          const lw = 118, lh = lw * logo.naturalHeight / logo.naturalWidth;
          const prev = ctx.imageSmoothingEnabled;
          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = 'high';
          ctx.drawImage(logo, -lw / 2, -lh / 2, lw, lh);
          ctx.imageSmoothingEnabled = prev;
        }
        ctx.restore();
      } else {
        biteLogoStart = -1;
      }
      drawDepthGauge(uw, spot, hookY);
    } else {
      const fish = fight.fish;
      const pullDir = fight.state === 'dart_l' ? -1 : fight.state === 'dart_r' ? 1 : 0;
      const thrash = pulling ? Math.sin(animTime * 18) : (fight.state === 'angry' ? Math.sin(animTime * 28) * 0.6 : 0);
      // 걸린 입을 줄 끝(바늘)에 고정. 몸은 관성으로 흔들리며 따라오고, 째기 때 좌표가 튀지 않는다.
      const tow = stepHookedFish(fight, dt, baseHookX, hookY, pullDir, fish);
      // 기존 자세는 유지하고, 꼬리 박자에 맞춰 입을 축으로 몸 전체를 작게 까딱인다.
      const swimState = fight.state;
      const desiredRock = (swimState === 'angry' ? 6.5 : 5.5) * Math.min(1, fight.swimEnergy) * (1 - (fight.limpBlend || 0));
      if (typeof fight.rockDeg !== 'number') fight.rockDeg = desiredRock;
      fight.rockDeg += (desiredRock - fight.rockDeg) * (1 - Math.exp(-Math.min(0.05, Math.max(0, dt || 0)) * 12));
      const rock = -Math.sin(fightPhase) * fight.rockDeg * Math.PI / 180 * tow.face;
      const rx = tow.cx - baseHookX, ry = tow.cy - hookY;
      tow.cx = hookX + Math.cos(rock) * rx - Math.sin(rock) * ry;
      tow.cy = hookY + Math.sin(rock) * rx + Math.cos(rock) * ry;
      tow.ang = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, tow.ang + rock));
      let fx = tow.cx;
      let fy = tow.cy;
      const spr = window.ICE_ASSETS.getFishCanvas(fish);
      const sz = fightFishSpriteSize(fish, spr);

      // 상태별 시각 오라/스피드선
      if (fight.state === 'angry') {
        const aPulse = 0.35 + Math.sin(animTime * 18) * 0.25;
        ctx.strokeStyle = `rgba(239, 68, 68, ${aPulse.toFixed(2)})`;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.ellipse(fx, fy, sz * 0.58, sz * 0.44, 0, 0, Math.PI * 2);
        ctx.stroke();
      } else if (pulling) {
        // 좌우 질주 스피드선
        ctx.fillStyle = '#fde047';
        for (let k = -1; k <= 1; k++) {
          const lx = fx - pullDir * (sz * 0.5 + 8 + ((Math.floor(animTime * 30 + k * 7) % 14)));
          ctx.fillRect(Math.round(lx), fy + k * 12, 16, 2);
        }
      }

      // 그로기여도 입은 바늘에 붙어 있는다.
      let grogAng = tow.ang;
      fight.grogPhys = null;

      const isBossFish = fish.type === 'boss' || !!fish.bossStage;
      if (isBossFish) {
        // 보스: 금테 대신 붉은 테 + 작은 붉은 후광
        const pulse = 0.5 + 0.5 * Math.sin(animTime * 5);
        ctx.save();
        ctx.globalAlpha = 0.22 + 0.12 * pulse;
        ctx.fillStyle = '#ef4444';
        ctx.beginPath();
        ctx.ellipse(fx, fy, sz * 0.62, sz * 0.46, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      if (fish.type === 'hidden') {
        drawRareSparkles(ctx, fx, fy, sz * 0.48, sz * 0.34, animTime);
      }

      const mouthOff = fishMouthOffset(spr, sz);
      ctx.save();
      ctx.translate(hookX, hookY);
      ctx.rotate(tow.ang);
      ctx.scale(tow.face, 1);
      ctx.translate(-mouthOff, -fishMouthOffsetY(spr, sz));
      const swimSpr = isBossFish ? getBossRedOutlinedFish(spr) : spr;
      currentLimp = fight.limpBlend || 0;
      drawSwimFish(swimSpr, sz, fight.state, fight.swimEnergy);
      ctx.restore();

      // 바늘 표시: 줄 끝과 입이 만나는 점
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(hookX - 2, hookY - 2, 4, 4);

      // 그로기: 아주 작은 별이 옆으로 튕기고, 머리 위에 스프링 스턴
      if (fight.state === 'groggy') {
        const headY = fy - sz * 0.55;
        for (let k = 0; k < 4; k++) {
          const dir = k % 2 === 0 ? -1 : 1;
          const phase = (animTime * 2.8 + k * 0.31) % 1;
          const sx = Math.round(fx + dir * (8 + phase * 26));
          const bounce = Math.abs(Math.sin(phase * Math.PI * 2));
          const sy = Math.round(headY + 6 - bounce * 8);
          ctx.fillStyle = '#1b120c';
          ctx.fillRect(sx - 2, sy - 1, 5, 3);
          ctx.fillRect(sx - 1, sy - 2, 3, 5);
          ctx.fillStyle = '#fde047';
          ctx.fillRect(sx - 1, sy, 3, 1);
          ctx.fillRect(sx, sy - 1, 1, 3);
        }
        // 참고 나선 느낌만 살린 새 그림. 위가 넓고 아래로 좁아지는 느슨한 스프링.
        const turns = 2.45;
        const steps = 56;
        const spin = animTime * 2.4;
        const squash = 1 + Math.sin(animTime * 9) * 0.16;
        const topY = headY - 24;
        const drop = 20 * squash;
        const strokeSpiral = (color, width) => {
          ctx.strokeStyle = color;
          ctx.lineWidth = width;
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          ctx.beginPath();
          for (let i = 0; i <= steps; i++) {
            const u = i / steps;
            const ang = spin + u * turns * Math.PI * 2 - 0.4;
            const rx = 14 - u * 9.5;
            const ry = 4.6 - u * 2.6;
            const x = fx + Math.cos(ang) * rx + Math.sin(u * 5.5) * 0.6;
            const y = topY + u * drop + Math.sin(ang) * ry;
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.stroke();
        };
        strokeSpiral('#1b120c', 3.2);
        strokeSpiral('#fde047', 1.5);
      }

      // 째기 중: DART 배지 대신 물고기 바로 위에 빨간 방향 삼각형 (흰 테두리 없음)
      // 째기는 화살표만 추가. 기존 FIGHT 표시는 그대로 둔다.
      // 상태 글씨·네모 박스 제거. 물고기가 버티는(angry) 동안에만 옆에 화난 아이콘.
      if (fight.state === 'angry') drawAngryIcon(fx, fy, sz);
      if (pulling) drawDartTriangle(fx, fy - sz / 2 - 32, fight.state === 'dart_l' ? -1 : 1);

      // 보스/희귀 마크 (왕관과 절대 중첩 금지)
      if (fish.type === 'boss') {
        drawPixelBadge(fx - 22, fy + sz / 2 + 4, 'BOSS', '#dc2626', '#ffffff');
      } else if (fish.type === 'hidden') {
        drawPixelBadge(fx - 22, fy + sz / 2 + 4, '✨', '#eab308', '#1e1610');
      }

      if (pulling) {
        // 하단 찬스 바: 얇게, 경과 초 눈금 없음. 왼→오 초록 0.5초 / 노랑 1.0초 / 빨강 0.5초 (합 2초)
        const CB = (window.ICE_BALANCE && window.ICE_BALANCE.FIGHT.CHANCE_BAR) || { GREEN_END: 0.5, YELLOW_END: 1.5, RED_END: 2.0 };
        // 그로기(찬스) 바: 더 작고 얇게, 물고기 바로 아래. 물고기 위치 fx, fy를 따라 동기화.
        const bw = 64, bh = 3;
        const bx = Math.round(Math.max(6, Math.min(W - bw - 6, fx - bw / 2)));
        const by = Math.round(fy + sz / 2 + 5);
        ctx.fillStyle = 'rgba(15, 23, 42, 0.72)';
        ctx.fillRect(bx - 3, by - 3, bw + 6, bh + 6);
        const zones = [
          [0, CB.GREEN_END, '#22c55e'],
          [CB.GREEN_END, CB.YELLOW_END, '#facc15'],
          [CB.YELLOW_END, CB.RED_END, '#ef4444']
        ];
        for (const [s0, s1, col] of zones) {
          ctx.fillStyle = col;
          ctx.globalAlpha = 0.55;
          ctx.fillRect(bx + Math.round(bw * s0 / CB.RED_END), by, Math.round(bw * (s1 - s0) / CB.RED_END), bh);
          ctx.globalAlpha = 1;
        }
        const prog = Math.min(1, pullT / CB.RED_END);
        const mx = bx + Math.round(bw * prog);
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(mx - 1, by - 3, 3, bh + 6);
      }

      if (fight.feedbackTimer > 0 && fight.feedbackText) {
        ctx.font = 'bold 20px monospace'; ctx.textAlign = 'center';
        ctx.lineWidth = 4; ctx.strokeStyle = '#1b120c';
        ctx.strokeText(fight.feedbackText, 180, splitY + 86);
        ctx.fillStyle = fight.feedbackColor || '#fde047';
        ctx.fillText(fight.feedbackText, 180, splitY + 86);
      }
    }

    // 눈은 눈 덮인 지면 윗면 위에서만. 얼음 단면·물속에는 내리지 않는다.
    drawSnowAndParticles(dt, useNewUw ? SNOW_GROUND_EDGE_Y : splitY - 46, 1);
  }

  function drawDepthGauge(uw, spot, baitY) {
    // 새 스타일 수심 바: 나무·먹선 프레임. 바 시작 = 0m(미끼 최상단), 끝 = 최대 수심(미끼 최하단).
    const base = (window.ICE_BALANCE && window.ICE_BALANCE.DEPTH) || { HOOK_TOP_Y: 194, HOOK_BOTTOM_Y: 492, MAX_DEPTH_M: 12 };
    const newUw = isS1New(spot);
    const D = newUw
      ? { HOOK_TOP_Y: 162.5, HOOK_BOTTOM_Y: 423, MAX_DEPTH_M: base.MAX_DEPTH_M }
      : Object.assign({}, base, { HOOK_BOTTOM_Y: base.HOOK_BOTTOM_Y + botPad });
    const I = window.ICE_I18N;
    const gy0 = D.HOOK_TOP_Y, gy1 = D.HOOK_BOTTOM_Y;
    const yRef = (typeof baitY === 'number') ? baitY : uw.hookY;
    const ratio = Math.max(0, Math.min(1, (yRef - gy0) / (gy1 - gy0)));
    const bw = 8;
    const gx = W - 8 - bw;
    const dropping = uw.linePhase === 'dropping';
    ctx.fillStyle = '#1b120c'; ctx.fillRect(gx - 4, gy0 - 4, bw + 8, gy1 - gy0 + 8);
    ctx.fillStyle = '#6a4327'; ctx.fillRect(gx - 3, gy0 - 3, bw + 6, gy1 - gy0 + 6);
    ctx.fillStyle = '#9a6a3c'; ctx.fillRect(gx - 3, gy0 - 3, bw + 6, 1); ctx.fillRect(gx - 3, gy0 - 3, 1, gy1 - gy0 + 6);
    ctx.fillStyle = '#4a2c18'; ctx.fillRect(gx - 3, gy1 + 2, bw + 6, 1); ctx.fillRect(gx + bw + 2, gy0 - 3, 1, gy1 - gy0 + 6);
    ctx.fillStyle = '#0b1626'; ctx.fillRect(gx - 1, gy0 - 1, bw + 2, gy1 - gy0 + 2);
    ctx.fillStyle = '#13263d'; ctx.fillRect(gx, gy0, bw, gy1 - gy0);
    const fh = (gy1 - gy0) * ratio;
    if (fh > 0) {
      ctx.fillStyle = dropping ? '#f2b32e' : '#2f9be0'; ctx.fillRect(gx, gy0, bw, fh);
      ctx.fillStyle = dropping ? '#ffe07a' : '#7fd3ff'; ctx.fillRect(gx, gy0, 2, fh);
    }
    for (let k = 0; k <= 4; k++) {
      const ty = Math.round(gy0 + (gy1 - gy0) * k / 4);
      ctx.fillStyle = '#fbe7bf'; ctx.fillRect(gx - 6, ty, 3, 1);
    }
    const my = gy0 + (gy1 - gy0) * ratio;
    const mTop = Math.round(my) - 3;
    ctx.fillStyle = '#1b120c'; ctx.fillRect(gx - 8, mTop, bw + 12, 6);
    ctx.fillStyle = '#f2a33a'; ctx.fillRect(gx - 7, mTop + 1, bw + 10, 4);
    ctx.fillStyle = '#fbe7bf'; ctx.fillRect(gx - 7, mTop + 1, bw + 10, 1);
    ctx.fillStyle = '#ffffff'; ctx.fillRect(gx - 1, Math.round(my) - 1, bw + 2, 2);
    const m = (ratio * D.MAX_DEPTH_M).toFixed(1);
    const label = (I ? I.t('depthLabel') + ' ' : '') + m + (I ? I.t('depthUnit') : 'm');
    ctx.font = 'bold 11px monospace'; ctx.textAlign = 'right';
    const tw = Math.ceil(ctx.measureText(label).width) + 10;
    const ly = Math.max(gy0 + 12, Math.min(gy1 - 2, my + 5));
    const lx = gx - 10;
    ctx.fillStyle = '#1b120c'; ctx.fillRect(lx - tw - 1, ly - 13, tw + 2, 17);
    ctx.fillStyle = '#6a4327'; ctx.fillRect(lx - tw, ly - 12, tw, 15);
    ctx.fillStyle = '#3b2414'; ctx.fillRect(lx - tw, ly + 1, tw, 2);
    ctx.fillStyle = dropping ? '#ffe07a' : '#fbe7bf';
    ctx.fillText(label, lx - 5, ly);
    // 수심에 맞춘 가로 점선은 진규 요청으로 제거 (수심 바·숫자·낚싯줄은 그대로)
  }

  // 수중 실루엣 스프라이트 (T-199): 소형(가늘고 작은 빙어형) / 중형(통통한 붕어·배스형) / 대형(길고 묵직한 가물치·연어형)
  // 가로 4프레임 시트, 꼬리만 살짝 흔들린다. 스프라이트 1px = 논리 0.5px (720 캔버스에서 1:1).
  const SIL_SHEETS = {};
  const SIL_FRAMES = 4;
  const SIL_PAD = 4; // 시트 스프라이트 px 여백
  function silSheet(kind) {
    let e = SIL_SHEETS[kind];
    if (!e) {
      const im = new Image();
      const edge = new Image(); edge.src = 'assets/v07/fishing/sil_swim_' + kind + '_edge.png?v=2.4.1';
      const edgeY = new Image(); edgeY.src = 'assets/v07/fishing/sil_swim_' + kind + '_edge_yellow.png?v=2.4.1';
      im.src = 'assets/v07/fishing/sil_swim_' + kind + '.png?v=2.4.1';
      e = SIL_SHEETS[kind] = { im, edge, edgeY };
    }
    return e;
  }
  // 크기 단계별 모양: 기존 크기 규칙(36/44/48/54)과 같은 분류를 따른다. 어종이 드러나지 않게 단계별 공통 모양만 쓴다.
  function silhouetteKind(sil) {
    return sil === 'large' ? 'large' : (sil === 'mid' || sil === 'weird') ? 'mid' : 'small';
  }
  let silBossDetectorCheck = null;
  let silBigCheck = null;

  // 대어 반짝임: 실제 화면 크기에서 한눈에 보이도록 또렷한 십자 별 + 몸을 스치는 은은한 광택.
  // 흰색~연한 금빛이라 희귀 노란 테두리·보스 빨간 테두리와 구분된다. 눈 근처는 피한다.
  const silSheenCache = new Map();
  function silSheen(kind, frame, im, fw, fh, phase) {
    const key = kind + ':' + frame + ':' + phase;
    const hit = silSheenCache.get(key);
    if (hit) return hit;
    const c = document.createElement('canvas');
    c.width = fw; c.height = fh;
    const g = c.getContext('2d');
    g.drawImage(im, frame * fw, 0, fw, fh, 0, 0, fw, fh);
    g.globalCompositeOperation = 'source-in';
    // 왼쪽(꼬리)에서 오른쪽(머리)으로 지나가는 대각선 광택 띠
    const cx = -fw * 0.2 + (phase / 24) * fw * 1.4;
    const band = fw * 0.16;
    g.save();
    g.translate(cx, fh / 2);
    g.rotate(-0.45);
    const grd = g.createLinearGradient(-band, 0, band, 0);
    grd.addColorStop(0, 'rgba(255, 246, 210, 0)');
    grd.addColorStop(0.5, 'rgba(255, 250, 225, 0.55)');
    grd.addColorStop(1, 'rgba(255, 246, 210, 0)');
    g.fillStyle = grd;
    g.fillRect(-band, -fh, band * 2, fh * 2);
    g.restore();
    silSheenCache.set(key, c);
    if (silSheenCache.size > 300) silSheenCache.clear();
    return c;
  }

  // 십자 별: 가운데 흰 점 + 가로/세로 팔. arm은 논리 px.
  function drawSparkStar(x, y, arm, alpha) {
    if (alpha <= 0.03) return;
    x = Math.round(x); y = Math.round(y);
    ctx.save();
    ctx.globalAlpha *= alpha;
    ctx.fillStyle = 'rgba(255, 236, 170, 0.85)';
    ctx.fillRect(x - arm, y, arm * 2 + 1, 1);
    ctx.fillRect(x, y - arm, 1, arm * 2 + 1);
    if (arm >= 3) {
      ctx.fillStyle = 'rgba(255, 244, 200, 0.55)';
      ctx.fillRect(x - 1, y - 1, 3, 3);
    }
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(x, y, 1, 1);
    ctx.restore();
  }

  function drawBigSparkle(s, kind, frame, im, fw, fh, dx, dy, dw, dh, bodyW, bodyH, ex, ey, es) {
    // 광택
    const phase = Math.floor(((animTime * 0.55 + (s.y || 0) * 0.013) % 1) * 24);
    const sheen = silSheen(kind, frame, im, fw, fh, phase);
    ctx.save();
    ctx.globalAlpha *= 0.85;
    ctx.drawImage(sheen, frame * fw, 0, fw, fh, dx, dy, dw, dh);
    ctx.restore();
    // 별 위치: 몸 위/아래 가장자리 바깥 조금, 등, 꼬리 쪽. 머리(눈) 쪽은 제외.
    const hw = bodyW * 0.5, hh = bodyH * 0.5;
    const anchors = [
      [-0.30 * hw, -hh - 1.5, 3],
      [-0.55 * hw, hh + 1.5, 2.5],
      [0.05 * hw, -0.35 * hh, 3],
      [-0.95 * hw, -0.15 * hh, 2.5],
    ];
    const n = kind === 'small' ? 3 : 4;
    const base = (s.y || 0) * 0.37 + (s.x || 0) * 0.11;
    const armScale = kind === 'small' ? 0.85 : 1;
    for (let i = 0; i < n; i++) {
      const [ax, ay, arm] = anchors[i];
      // 각 별은 1.6초 주기로 커졌다 작아지고, 위상을 어긋나게 해서 항상 한두 개는 또렷하다.
      const t = (animTime / 1.6 + i * 0.37 + base) % 1;
      const pulse = Math.max(0, Math.sin(t * Math.PI * 2));
      const alpha = 0.25 + 0.75 * pulse;
      const a2 = Math.max(1, Math.round(arm * armScale * (0.55 + 0.45 * pulse)));
      // 눈과 겹치면 건너뛴다
      if (Math.abs(ax - (ex + es / 2)) < es + a2 + 1 && Math.abs(ay - (ey + es / 2)) < es + a2 + 1) continue;
      drawSparkStar(ax, ay, a2, alpha);
    }
  }

  function drawSilhouette(s, hookX, hookY) {
    const baseW = s.sil === 'large' ? 54 : s.sil === 'weird' ? 48 : s.sil === 'mid' ? 44 : 36;
    const baseH = s.sil === 'large' ? 19 : s.sil === 'weird' ? 17 : s.sil === 'mid' ? 16 : 13;
    const isGold = s.crown === 'gold';
    const isBoss = s.fish.type === 'boss' || !!s.fish.bossStage;
    const isHidden = s.fish.type === 'hidden';
    const isJackpot = s.fish.type === 'jackpot';
    // 크기: 기본 모양·기본 크기는 승인본 그대로. 1.2배는 금관(crown === 'gold') 대어에만.
    const sizeMult = (s.sizeVar || 1) * (isGold ? 1.2 : 1.0);
    // 대어: 금관(crown === 'gold') 개체만 실루엣 반짝임
    const isDae = isGold;
    const w = Math.round(baseW * sizeMult);
    const h = Math.round(baseH * sizeMult);

    const isChomp = s.aiState === 'chomp';
    const isNibble = s.aiState === 'nibble';
    const x = isChomp ? Math.round((hookX || s.x) - s.dir * (w * 0.44)) : Math.round(s.x);
    const y = isChomp ? Math.round((hookY || s.y) + Math.sin(animTime * 34) * 3) : Math.round(s.y);

    ctx.save();
    ctx.translate(x, y);
    if (s.dir < 0) ctx.scale(-1, 1);
    if (isChomp) ctx.rotate(Math.sin(animTime * 36) * 0.20);
    else if (isNibble && s.nudgePulse > 0) ctx.rotate(-0.08 * s.nudgePulse);

    const hw = w * 0.5;
    const hh = h * 0.5;

    // 새 실루엣: 전체 크기 약 75%, 단계 간 비율은 기존 그대로. 몸통은 고정, 꼬리만 시트 프레임으로 살짝 움직인다.
    const SIL_SCALE = 0.66; // 기존 75%에서 다시 약 80%로 축소 (파이팅 크기는 별개)
    const kind = silhouetteKind(s.sil);
    const sheet = silSheet(kind);
    const im = sheet.im;
    const ready = im && im.complete && im.naturalWidth > 0;
    const fw = ready ? im.naturalWidth / SIL_FRAMES : 0;
    const fh = ready ? im.naturalHeight : 0;
    const contentW = (fw - SIL_PAD * 2) / 2; // 논리 px
    const k = contentW ? (w * SIL_SCALE) / contentW : 1;
    const dw = fw / 2 * k;
    const dh = fh / 2 * k;
    const bodyW = w * SIL_SCALE;
    const bodyH = ready ? ((fh - SIL_PAD * 2) / 2) * k : h * SIL_SCALE;
    const wagRate = isChomp ? 18 : isNibble ? 11 : (kind === 'small' ? 7 : kind === 'mid' ? 5.6 : 4.6);
    const frame = Math.floor(animTime * wagRate + (s.y || 0) * 0.37) % SIL_FRAMES;

    // 몸통 채우기 (보스는 보스답게 더 어둡게) — 기존 투명도로 물속 그림자 느낌 유지
    const bodyAlpha = isBoss
      ? (isChomp ? 0.97 : 0.94)
      : isChomp ? 0.94 : isHidden ? 0.85 : 0.74;

    if (ready) {
      const prevSmooth = ctx.imageSmoothingEnabled;
      ctx.imageSmoothingEnabled = false;
      const dx = -dw / 2, dy = -dh / 2;
      // 보스 실루엣: 붉은 테 + 작은 붉은 후광
      if (isBoss && sheet.edge.complete && sheet.edge.naturalWidth > 0) {
        ctx.save();
        ctx.shadowColor = 'rgba(239, 68, 68, 0.85)';
        ctx.shadowBlur = 7;
        ctx.drawImage(sheet.edge, frame * fw, 0, fw, fh, dx, dy, dw, dh);
        ctx.restore();
      } else if (isHidden && sheet.edgeY.complete && sheet.edgeY.naturalWidth > 0) {
        // 희귀: 얇은 노란 테두리
        ctx.drawImage(sheet.edgeY, frame * fw, 0, fw, fh, dx, dy, dw, dh);
      }
      ctx.save();
      ctx.globalAlpha *= bodyAlpha;
      ctx.drawImage(im, frame * fw, 0, fw, fh, dx, dy, dw, dh);
      ctx.restore();
      ctx.imageSmoothingEnabled = prevSmooth;
    }

    const bhw = bodyW * 0.5;
    const bhh = bodyH * 0.5;

    // 입질 / 콱! 이펙트
    if (isChomp) {
      ctx.fillStyle = '#fef08a';
      ctx.fillRect(Math.round(bhw - 1), -4, 5, 2);
      ctx.fillRect(Math.round(bhw - 1), 2, 5, 2);
    } else if (isNibble && s.nudgePulse > 0.3) {
      ctx.fillStyle = '#bae6fd';
      ctx.fillRect(Math.round(bhw), -2, 3, 3);
    }

    // 눈빛 색상 규칙 (대어는 자기 등급 눈 색 유지):
    // - 보스: 빨간 눈 + 빨간 테두리
    // - 희귀: 노란 눈 + 얇은 노란 테두리
    // - 일반: 하늘빛이 살짝 도는 에메랄드/아쿠아 눈, 은은한 빛
    const eyeCol = isBoss ? '#ef4444' : isHidden ? '#fde047' : '#4fe3c8';
    const ex = Math.round(bhw - Math.max(5, bodyW * 0.20));
    const ey = Math.round(-bhh * 0.22);
    const es = kind === 'small' ? 2 : 3;
    if (!isBoss && !isHidden) {
      // 은은한 아쿠아 빛: 눈 둘레 1px 옅은 하늘빛
      const glow = 0.28 + 0.12 * Math.sin(animTime * 2.2 + (s.y || 0) * 0.1);
      ctx.fillStyle = 'rgba(125, 230, 220, ' + glow.toFixed(3) + ')';
      ctx.fillRect(ex - 1, ey, 1, es);
      ctx.fillRect(ex + es, ey, 1, es);
      ctx.fillRect(ex, ey - 1, es, 1);
      ctx.fillRect(ex, ey + es, es, 1);
    }
    ctx.fillStyle = eyeCol;
    ctx.fillRect(ex, ey, es, es);
    if (isBoss || isHidden) {
      ctx.fillStyle = isBoss ? '#fecaca' : '#fffbeb';
      ctx.fillRect(ex, ey, 1, 1);
    } else {
      ctx.fillStyle = '#d8fff6';
      ctx.fillRect(ex, ey, 1, 1);
    }
    // 대어(금관): 십자 별 반짝임 + 몸을 스치는 광택. 눈은 가리지 않는다.
    if (isDae && ready) {
      const prevSmooth2 = ctx.imageSmoothingEnabled;
      ctx.imageSmoothingEnabled = false;
      drawBigSparkle(s, kind, frame, im, fw, fh, -dw / 2, -dh / 2, dw, dh, bodyW, bodyH, ex, ey, es);
      ctx.imageSmoothingEnabled = prevSmooth2;
    }
    ctx.restore();

    // BOSS 글자는 현재 지역 보스 탐지기 효과가 켜져 있을 때만 표시
    if (s.fish.type === 'boss' && silBossDetectorCheck && silBossDetectorCheck()) {
      drawPixelBadge(x - 18, y - Math.round(bodyH / 2) - 18, 'BOSS', '#dc2626', '#ffffff');
    }
  }

  // 파이팅 중에는 몸통을 고정하고 뒤쪽 약 30%(꼬리)만 끝으로 갈수록 살짝 움직인다.
  const fightFishCache = new WeakMap();
  // v0.7 어종별 실제 몸길이·입 위치 자동 측정 캐시 (투명 여백 제외)
  const fishMetricsCache = new Map();
  function fishMetrics(spr) {
    if (!spr || !spr.width) return { bodyFrac: 0.82, thickFrac: 0.42, mouthXFrac: 0.90, mouthYFrac: 0.52 };
    const key = spr.src || spr;
    let m = fishMetricsCache.get(key);
    if (m) return m;
    m = { bodyFrac: 0.82, thickFrac: 0.42, mouthXFrac: 0.90, mouthYFrac: 0.52 };
    try {
      const w = spr.naturalWidth || spr.width;
      const h = spr.naturalHeight || spr.height;
      const c = document.createElement('canvas');
      c.width = w; c.height = h;
      const g = c.getContext('2d', { willReadFrequently: true });
      g.drawImage(spr, 0, 0, w, h);
      const data = g.getImageData(0, 0, w, h).data;
      let left = w, right = -1, top = h, bot = -1;
      for (let y = 0; y < h; y++) {
        const row = y * w * 4;
        for (let x = 0; x < w; x++) {
          if (data[row + x * 4 + 3] > 20) {
            if (x < left) left = x;
            if (x > right) right = x;
            if (y < top) top = y;
            if (y > bot) bot = y;
          }
        }
      }
      if (right >= left && bot >= top) {
        const bodyW = right - left + 1;
        const bodyH = bot - top + 1;
        m.bodyFrac = Math.max(0.25, bodyW / w);
        m.thickFrac = Math.max(0.15, bodyH / h);
        // 가는 수염(메기 등)을 건너뛰고 실제 입 위치의 오른쪽 끝 열을 찾는다.
        const minPx = Math.max(4, Math.floor(bodyH * 0.14));
        let mx = right, my = (top + bot) * 0.5;
        for (let x = right; x >= left; x--) {
          const ys = [];
          for (let y = top; y <= bot; y++) {
            if (data[(y * w + x) * 4 + 3] > 20) ys.push(y);
          }
          if (ys.length >= minPx) {
            mx = x;
            my = ys[Math.floor(ys.length * 0.5)];
            break;
          }
        }
        m.mouthXFrac = (mx + 0.5) / w;
        m.mouthYFrac = (my + 0.5) / h;
      }
    } catch (e) {}
    fishMetricsCache.set(key, m);
    return m;
  }

  function fishSilTier(fish) {
    const s = fish && fish.sil;
    if (s === 'xlarge') return 'xlarge';
    if (s === 'large') return 'large';
    if (s === 'small') return 'small';
    return 'mid';
  }

  // 물속 파이팅 크기: 소형 몸길이(투명 여백 제외) 기준 중형 1.2배, 대형 1.4배
  const FIGHT_SMALL_BODY = 42;
  function fightFishSpriteSize(fish, spr) {
    const tier = fishSilTier(fish);
    const mult = (tier === 'large' || tier === 'xlarge') ? 1.4 : tier === 'small' ? 1.0 : 1.2;
    const m = fishMetrics(spr);
    return Math.round((FIGHT_SMALL_BODY * mult) / m.bodyFrac);
  }

  // 희귀 어종 은은한 4각 픽셀 반짝임
  function drawRareSparkles(c, cx, cy, rx, ry, t) {
    c.save();
    for (let i = 0; i < 3; i++) {
      const ph = (t * 0.85 + i * 0.37) % 1;
      const tw = Math.sin(ph * Math.PI);
      if (tw <= 0.08) continue;
      const ang = i * 2.15 + Math.floor(t * 0.85 + i * 0.37) * 0.9;
      const sx = Math.round(cx + Math.cos(ang) * rx * (0.72 + (i % 2) * 0.28));
      const sy = Math.round(cy + Math.sin(ang) * ry * (0.72 + ((i + 1) % 2) * 0.28));
      const r = Math.max(2, Math.round(3.5 * tw));
      c.globalAlpha = 0.25 + 0.65 * tw;
      c.fillStyle = '#fff8c8';
      c.fillRect(sx - 1, sy - r, 2, r * 2 + 1);
      c.fillRect(sx - r, sy - 1, r * 2 + 1, 2);
      c.fillStyle = '#ffffff';
      c.fillRect(sx - 1, sy - 1, 2, 2);
    }
    c.restore();
  }

  let fightTailOut = null;
  let fightPhase = 0;
  let fightPhaseTime = 0;

  function getCachedFightFish(spr, sz) {
    const tr = ctx.getTransform();
    const scale = Math.hypot(tr.a, tr.b) || canvas.width / W || 2;
    // 방향 전환 중 좌우로 눌리는 동안에도 원래 표시 크기의 캐시를 사용한다.
    const px = Math.max(1, Math.round(sz * Math.max(1, canvas.width / W)));
    let entry = fightFishCache.get(spr);
    if (entry && entry.px === px) return entry;

    const c = document.createElement('canvas');
    c.width = px;
    c.height = px;
    const g = c.getContext('2d', { willReadFrequently: true });
    g.imageSmoothingEnabled = true;
    g.imageSmoothingQuality = 'high';

    // 한 번에 크게 줄이면 자글거릴 수 있어 단계적으로 고품질 축소한다.
    let src = spr, sw = spr.naturalWidth || spr.width, sh = spr.naturalHeight || spr.height;
    while (sw > px * 2 && sh > px * 2) {
      const mid = document.createElement('canvas');
      mid.width = Math.ceil(sw / 2);
      mid.height = Math.ceil(sh / 2);
      const mg = mid.getContext('2d');
      mg.imageSmoothingEnabled = true;
      mg.imageSmoothingQuality = 'high';
      mg.drawImage(src, 0, 0, sw, sh, 0, 0, mid.width, mid.height);
      src = mid; sw = mid.width; sh = mid.height;
    }
    g.drawImage(src, 0, 0, sw, sh, 0, 0, px, px);
    const data = g.getImageData(0, 0, px, px);
    let left = 0, right = px - 1;
    const hasColumn = x => {
      for (let y = 0; y < px; y++) if (data.data[(y * px + x) * 4 + 3] > 8) return true;
      return false;
    };
    while (left < px - 1 && !hasColumn(left)) left++;
    while (right > left && !hasColumn(right)) right--;
    entry = { px, canvas: c, data, left, right, tailRoot: left + (right + 1 - left) * 0.30 };
    fightFishCache.set(spr, entry);
    return entry;
  }

  function advanceFightPhase(state) {
    if (fightPhaseTime === animTime) return;
    const speed = state === 'angry' ? 16 : (state === 'dart_l' || state === 'dart_r') ? 13 : (state === 'groggy' || state === 'exhausted') ? 4 : 8;
    const elapsed = Math.max(0, Math.min(0.05, animTime - fightPhaseTime));
    fightPhaseTime = animTime;
    fightPhase += elapsed * speed;
  }

  let currentLimp = 0;
  function drawSwimFish(spr, sz, state, energy) {
    if (!spr || !spr.width) return;
    advanceFightPhase(state);
    const speed = state === 'angry' ? 16 : (state === 'dart_l' || state === 'dart_r') ? 13 : (state === 'groggy' || state === 'exhausted') ? 4 : 8;
    const tailAmp = typeof energy === 'number' ? energy : (state === 'groggy' ? 0.5 : 1);
    const entry = getCachedFightFish(spr, sz);
    const px = entry.px;
    const pad = Math.max(2, Math.ceil(sz ? px / sz * 2 : 2));
    if (!fightTailOut) fightTailOut = document.createElement('canvas');
    const out = fightTailOut;
    if (out.width !== px || out.height !== px + pad * 2) {
      out.width = px;
      out.height = px + pad * 2;
    }
    const og = out.getContext('2d', { willReadFrequently: true });
    const dst = og.createImageData(px, out.height);
    const d = dst.data, src = entry.data.data;
    const oh = out.height;
    const wave = Math.sin(fightPhase);
    const ampPx = tailAmp * px / sz;

    // 머리는 고정하고, 꼬리를 찰 때마다 뒤쪽 몸통만 화면 안팎으로 휘는 듯 길이를 줄인다.
    // 세로 방향의 S자 물결은 추가하지 않는다.
    const visibleLen = Math.max(1, entry.right + 1 - entry.left);
    const anchor = entry.left + visibleLen * 0.72;
    const rearLen = Math.max(1, anchor - entry.left);
    const beat = wave * wave;
    const compress = 0.28 * beat * tailAmp * (1 - currentLimp);
    const forwardX = x => {
      if (x >= anchor) return x;
      const v = (anchor - x) / rearLen;
      const integral = v < 1 ? v * v * v - 0.5 * v * v * v * v : 0.5 + (v - 1);
      return x + compress * rearLen * integral;
    };

    for (let x = 0; x < px; x++) {
      const destX = x + 0.5;
      let sourceX = destX;
      if (compress > 0 && destX < anchor) {
        let lo = 0, hi = anchor;
        // 왼쪽 투명 여백 밖의 원본은 필요 없다.
        if (forwardX(0) <= destX) {
          for (let n = 0; n < 12; n++) {
            const mid = (lo + hi) * 0.5;
            if (forwardX(mid) < destX) lo = mid; else hi = mid;
          }
          sourceX = (lo + hi) * 0.5;
        } else {
          sourceX = -1;
        }
      }
      if (sourceX < 0) continue;
      const sx0 = sourceX - 0.5;
      const xi = Math.floor(sx0);
      const xf = sx0 - xi;
      const u = Math.max(0, Math.min(1, (entry.tailRoot - sourceX) / Math.max(1, entry.tailRoot - entry.left)));
      const off = wave * ampPx * u * u * (3 - 2 * u);
      const rear = Math.max(0, Math.min(1, (anchor - sourceX) / rearLen));
      const rearWeight = rear * rear * (3 - 2 * rear);
      const shade = 1 + rearWeight * (0.14 * wave - 0.07 * beat) * tailAmp * (1 - currentLimp);

      for (let y = 0; y < px + pad * 2; y++) {
        const sy0 = y - pad - off;
        if (sy0 <= -1 || sy0 >= px) continue;
        const yi = Math.floor(sy0);
        const yf = sy0 - yi;
        let rr = 0, gg = 0, bb = 0, aa = 0;
        for (let j = 0; j < 2; j++) {
          const yy = yi + j;
          if (yy < 0 || yy >= px) continue;
          const wy = j === 0 ? 1 - yf : yf;
          for (let k = 0; k < 2; k++) {
            const xx = xi + k;
            if (xx < 0 || xx >= px) continue;
            const w = wy * (k === 0 ? 1 - xf : xf);
            if (w <= 0) continue;
            const si = (yy * px + xx) * 4;
            const al = src[si + 3] * w;
            aa += al;
            rr += src[si] * al;
            gg += src[si + 1] * al;
            bb += src[si + 2] * al;
          }
        }
        if (aa > 0) {
          const di = (y * px + x) * 4;
          d[di] = rr / aa * shade;
          d[di + 1] = gg / aa * shade;
          d[di + 2] = bb / aa * shade;
          d[di + 3] = aa;
        }
      }
    }
    og.putImageData(dst, 0, 0);
    ctx.save();
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    const unit = sz / px;
    ctx.drawImage(out, -sz / 2, -sz / 2 - pad * unit, sz, oh * unit);
    ctx.restore();
  }

  // 줄 끝(바늘)에 입이 걸린 물고기. 바늘을 따라 올라오고, 방향과 흔들림은 스프링으로 이어진다.

  // 스프라이트는 오른쪽이 머리. 투명 여백을 뺀 오른쪽 끝(입)을 줄 끝 바늘에 맞춘다.
  function fishMouthOffset(spr, sz) {
    if (!spr || !spr.width) return sz * 0.40;
    return (fishMetrics(spr).mouthXFrac - 0.5) * sz;
  }

  function fishMouthOffsetY(spr, sz) {
    if (!spr || !spr.width) return 0;
    return (fishMetrics(spr).mouthYFrac - 0.5) * sz;
  }

  function stepHookedFish(fight, dt, hookX, hookY, pullDir, fish) {
    const sprNow = window.ICE_ASSETS && window.ICE_ASSETS.getFishCanvas ? window.ICE_ASSETS.getFishCanvas(fish) : null;
    const sz = fightFishSpriteSize(fish, sprNow);
    const mouth = fishMouthOffset(sprNow, sz);
    let p = fight.tow;
    if (!p) p = fight.tow = {
      face: 1, ang: 0.12, vel: 0, prevHookY: hookY, prevHookX: hookX,
      turnFrom: 1, turnTo: 1, turnT: 1
    };
    const step = Math.min(0.05, Math.max(0.001, dt || 0.016));
    const darting = fight.state === 'dart_l' || fight.state === 'dart_r';
    const reelingNow = !!fight.reeling && !darting;

    const limpReeling = !darting && (fight.state === 'exhausted' || (reelingNow && fight.state === 'groggy'));
    if (reelingNow && !p.wasReeling) {
      p.reelTime = 0;
      p.reelDir = limpReeling && p.limpDir ? p.limpDir : (p.turnTo < 0 ? -1 : 1);
      p.nextTurn = 1.0;
    }
    if (limpReeling && !p.wasLimp) {
      // 힘이 빠지면 가장 가까운 방향을 유지한 채 고개를 위로 돌린다.
      p.limpDir = Math.abs(p.face) > 0.05 ? (p.face < 0 ? -1 : 1) : p.turnTo;
      p.reelDir = p.limpDir;
    }
    if (!limpReeling && p.wasLimp) {
      p.reelDir = p.limpDir || p.reelDir || 1;
      p.nextTurn = (p.reelTime || 0) + 0.85;
    }
    if (reelingNow) {
      p.reelTime += step;
      if (!limpReeling && p.reelTime >= p.nextTurn) {
        p.reelDir = -p.reelDir;
        p.nextTurn += 1.55;
      }
    }
    p.wasReeling = reelingNow;
    p.wasLimp = limpReeling;

    const wantFace = darting ? (fight.state === 'dart_l' ? -1 : 1)
      : limpReeling ? p.limpDir
      : reelingNow ? p.reelDir
      : (fight.limpBlend > 0.05 && p.limpDir) ? p.limpDir : 1;
    if (wantFace !== p.turnTo) {
      p.turnFrom = p.face;
      p.turnTo = wantFace;
      p.turnT = 0;
    }
    if (p.turnT < 1) {
      p.turnT = Math.min(1, p.turnT + step / (limpReeling ? 0.3 : reelingNow ? 0.65 : 0.35));
      const t = p.turnT;
      const eased = t * t * (3 - 2 * t);
      p.face = p.turnFrom + (p.turnTo - p.turnFrom) * eased;
    }

    const hookVy = (hookY - p.prevHookY) / step;
    const hookVx = (hookX - p.prevHookX) / step;
    p.prevHookY = hookY;
    p.prevHookX = hookX;

    let target = 0.14 + Math.sin(animTime * 3.1) * 0.06;
    if (darting) target = pullDir * 0.38;
    else if (reelingNow || limpReeling) {
      // 힘이 남아 있으면 수평에 가깝게 옆으로 버티고, 그로기일 때만 수직으로 매달린다.
      const activeTilt = (16 + Math.sin((p.reelTime || 0) * 3.2) * 4) * Math.PI / 180;
      const limp = fight.limpBlend || 0;
      const vertical = -(p.limpDir || (p.face < 0 ? -1 : 1)) * Math.PI / 2;
      target = -p.face * activeTilt * (1 - limp) + vertical * limp;
    }
    else if (fight.state === 'angry') target = 0.06 + Math.sin(animTime * 12) * 0.14;
    else if (fight.state === 'groggy') target = 0.48 + Math.sin(animTime * 2.2) * 0.07;
    if ((!fight.reeling && !limpReeling) || darting) {
      target += Math.max(-0.22, Math.min(0.32, hookVy * 0.0035));
      target += Math.max(-0.16, Math.min(0.16, -hookVx * 0.0025));
    }

    if (reelingNow || limpReeling || p.reelRelease) {
      // 끌려오는 자세로 부드럽게 전환하고, 회전 시 방향과 각도가 어긋나지 않게 한다.
      const follow = 1 - Math.exp(-step * 12);
      p.ang += (target - p.ang) * follow;
      p.vel = 0;
      p.reelRelease = !reelingNow && !limpReeling && Math.abs(target - p.ang) > 0.08;
    } else {
      p.vel += (-36 * (p.ang - target) - 7.0 * p.vel) * step;
      p.ang += p.vel * step;
    }
    // 수직까지만 회전시켜 배가 위로 뒤집히지 않게 한다.
    const lim = Math.PI / 2;
    p.ang = Math.max(-lim, Math.min(lim, p.ang));

    const localX = -mouth * p.face;
    const localY = -fishMouthOffsetY(sprNow, sz);
    const cx = hookX + Math.cos(p.ang) * localX - Math.sin(p.ang) * localY;
    const cy = hookY + Math.sin(p.ang) * localX + Math.cos(p.ang) * localY;
    return { cx: cx, cy: cy, ang: p.ang, face: p.face };
  }

  function drawDartTriangle(x, y, dir) {
    // 째기 방향: 빨간 삼각형 세 개를 가로로 나란히, 물고기가 가는 쪽을 가리킴. 물고기 좌표를 따라 같이 움직임.
    ctx.save();
    ctx.translate(Math.round(x), Math.round(y));
    ctx.scale(dir, 1);
    ctx.fillStyle = '#ef4444';
    for (let i = 0; i < 3; i++) {
      const ox = -i * 18;
      ctx.beginPath();
      ctx.moveTo(10 + ox, 0);
      ctx.lineTo(-6 + ox, -8);
      ctx.lineTo(-6 + ox, 8);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  // 그로기 끌림: 중력 + 줄 길이 제약. 구멍(위) 쪽으로 줄이 짧아지며 대각선으로 끌려온다
  function stepGroggyPhysics(fight, dt, hookX, hookY, baseX, baseY) {
    const anchorX = 180;
    const anchorY = 176;
    let p = fight.grogPhys;
    if (!p) {
      p = fight.grogPhys = { x: baseX + 34, y: baseY + 10, vx: 40, vy: 20, side: 1 };
    }
    const lineLen = Math.max(36, Math.hypot(hookX - anchorX, hookY - anchorY) + 18);
    // 중력
    p.vy += 210 * dt;
    // 끌림: 줄이 당기는 방향으로 약하게
    const dx = anchorX - p.x;
    const dy = anchorY - p.y;
    const dist = Math.hypot(dx, dy) || 1;
    const pull = fight.reeling ? 70 : 28;
    p.vx += (dx / dist) * pull * dt;
    p.vy += (dy / dist) * pull * dt;
    // 옆으로 처지는 대각선 느낌
    p.vx += p.side * 70 * dt;
    p.vx *= Math.pow(0.12, dt);
    p.vy *= Math.pow(0.18, dt);
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    // 줄 길이 제약
    const ddx = p.x - anchorX;
    const ddy = p.y - anchorY;
    const d = Math.hypot(ddx, ddy) || 1;
    if (d > lineLen) {
      p.x = anchorX + ddx / d * lineLen;
      p.y = anchorY + ddy / d * lineLen;
      const nx = ddx / d, ny = ddy / d;
      const vn = p.vx * nx + p.vy * ny;
      if (vn > 0) { p.vx -= vn * nx; p.vy -= vn * ny; }
    }
    p.x = Math.max(28, Math.min(332, p.x));
    p.y = Math.max(anchorY + 28, Math.min(330, p.y));
    const ang = Math.atan2(p.y - anchorY, p.x - anchorX) - Math.PI / 2;
    return { x: p.x, y: p.y, ang: Math.max(-0.9, Math.min(0.9, ang * 0.55)) };
  }

  let angryIm = null;
  function drawAngryIcon(fx, fy, sz) {
    if (!angryIm) { angryIm = new Image(); angryIm.src = 'assets/v07/fishing/angry_icon_v07.png?v=2.4.1'; }
    if (!angryIm.complete || !angryIm.naturalWidth) return;
    const beat = 1 + Math.sin(animTime * 9) * 0.09;
    const iw = 20 * beat, ih = iw * angryIm.naturalHeight / angryIm.naturalWidth;
    let ix = fx + sz / 2 + 4;
    if (ix + iw > W - 30) ix = fx - sz / 2 - 4 - iw;
    const iy = fy - sz / 2 - ih * 0.35;
    const prev = ctx.imageSmoothingEnabled;
    ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(angryIm, ix, iy, iw, ih);
    ctx.imageSmoothingEnabled = prev;
  }

  function drawFightExpression(x, y, fight) {
    let bg = '#334155', fg = '#e2e8f0', txt = '😤 FIGHT';
    if (fight.state === 'angry') { bg = '#b91c1c'; fg = '#fef08a'; txt = '💢 BRACE!'; }
    else if (fight.state === 'groggy') { return; }
    else if (fight.state === 'dart_l' || fight.state === 'dart_r') { bg = '#334155'; fg = '#e2e8f0'; txt = '😤 FIGHT'; }
    drawPixelBadge(Math.max(16, Math.min(W - 108, x - 44)), Math.max(184, y - 10), txt, bg, fg, 92);
  }

  function drawPixelBadge(x, y, text, bg, fg, w = 44) {
    ctx.fillStyle = '#1e1610';
    ctx.fillRect(x - 2, y - 2, w + 4, 18);
    ctx.fillStyle = bg;
    ctx.fillRect(x, y, w, 14);
    ctx.fillStyle = fg;
    ctx.font = 'bold 10px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(text, x + w / 2, y + 10);
  }


  // ===== 5. 포획 랜딩 연출 (v3 기반 + 월척·보스 고정 길이 C자 휨·낮은 손·큰 구멍·보스 붉은 테두리/후광) =====
  const LAND_GRIPS = {
    idle:        [70, 77],
    pull_mild:   [72, 69],
    pull_hard:   [72, 74],
    heave_up:    [82, 39],
    catch_happy: [77, 68]
  };
  const LAND_CFG = {
    normal: { total: 1.80, tPull: 0.25, tHard: 99.0, tEmerge: 0.65, snapDur: 0.22, tHappy: 0.95, bendMax: 0.28, apex: 102, wag: 2.2, shake: 0.0 },
    // 희귀·월척·대물: 일반의 1.5배 느리게 (2.70 / 1.80)
    big:    { total: 2.70, tPull: 0.30, tHard: 0.62, tEmerge: 1.30, snapDur: 0.40, tHappy: 1.78, bendMax: 1.00, apex: 112, wag: 3.4, shake: 1.0 },
    // 보스: 일반의 2배 이상 느리게 (3.80 / 1.80 ≈ 2.11)
    boss:   { total: 3.80, tPull: 0.36, tHard: 0.78, tEmerge: 2.05, snapDur: 0.52, tHappy: 2.70, bendMax: 1.14, apex: 120, wag: 4.4, shake: 2.0 }
  };
  const bossOutlineCache = new WeakMap();

  function getBossRedOutlinedFish(spr) {
    if (!spr || !spr.width || !spr.height) return spr;
    const cached = bossOutlineCache.get(spr);
    if (cached) return cached;
    const pad = 2;
    const c = document.createElement('canvas');
    c.width = spr.width + pad * 2;
    c.height = spr.height + pad * 2;
    const g = c.getContext('2d');
    g.imageSmoothingEnabled = false;
    const mask = document.createElement('canvas');
    mask.width = spr.width;
    mask.height = spr.height;
    const mg = mask.getContext('2d');
    mg.imageSmoothingEnabled = false;
    mg.drawImage(spr, 0, 0);
    mg.globalCompositeOperation = 'source-in';
    mg.fillStyle = '#dc2626';
    mg.fillRect(0, 0, mask.width, mask.height);
    for (let dy = -2; dy <= 2; dy++) {
      for (let dx = -2; dx <= 2; dx++) {
        if (dx === 0 && dy === 0) continue;
        if (Math.abs(dx) + Math.abs(dy) <= 3) {
          g.drawImage(mask, pad + dx, pad + dy);
        }
      }
    }
    g.drawImage(spr, pad, pad);
    bossOutlineCache.set(spr, c);
    return c;
  }

  function computeLandingRodPts(gx, gy, bend, liftUp, vibDeg) {
    const ROD_LEN = 76;
    const N = 38;
    const ds = ROD_LEN / N;
    let theta0Deg, dthetaDeg, power;
    if (bend >= 0) {
      const u = Math.max(0, Math.min(1.2, bend));
      const k = Math.min(1, u);
      const baseAngle = -38 - 14 * Math.max(0, Math.min(1, liftUp));
      theta0Deg = baseAngle + (-62 - baseAngle) * k + vibDeg * 0.25;
      dthetaDeg = 116 * u + vibDeg * 1.1;
      power = 1.12;
    } else {
      const k = -bend;
      theta0Deg = -38 - 14 * Math.max(0, Math.min(1, liftUp)) - 5 * k;
      dthetaDeg = -14 * k;
      power = 1.25;
    }
    const th0 = (theta0Deg * Math.PI) / 180;
    const dth = (dthetaDeg * Math.PI) / 180;
    const pts = [[gx, gy]];
    let x = gx, y = gy;
    for (let i = 0; i < N; i++) {
      const frac = (i + 0.5) / N;
      const th = th0 + dth * Math.pow(frac, power);
      x += ds * Math.cos(th);
      y += ds * Math.sin(th);
      pts.push([x, y]);
    }
    return pts;
  }

  // v0.5.2 랜딩 낚싯대: 장착 낚싯대(r1~r8)·릴(rl1~rl8) 반영, 그립·릴·테이퍼 블랭크·가이드·톱가이드
  const LAND_ROD_PAL = {
    1: { dark: '#7a4824', main: '#d6a84e', hi: '#f0ce78', grip: '#6b3f1e', gripHi: '#9a6432', wrap: '#5c3a1c' },
    2: { dark: '#465c40', main: '#e8d678', hi: '#faf0b4', grip: '#3a4a34', gripHi: '#5e7856', wrap: '#2c3a28' },
    3: { dark: '#1c1c20', main: '#3a3e46', hi: '#969aa2', grip: '#23252b', gripHi: '#4a4e58', wrap: '#141418' },
    4: { dark: '#3e4a5c', main: '#96a8ba', hi: '#d6e2ec', grip: '#2c3442', gripHi: '#56647a', wrap: '#232a36' },
    5: { dark: '#244878', main: '#569cd6', hi: '#b0dcf6', grip: '#1c3458', gripHi: '#3a6aa0', wrap: '#162a48' },
    6: { dark: '#7896b0', main: '#dcecf6', hi: '#ffffff', grip: '#4a6278', gripHi: '#8fb0c8', wrap: '#3a4e60' },
    7: { dark: '#1c6078', main: '#5ccedc', hi: '#bef6fa', grip: '#164a5e', gripHi: '#3a9ab0', wrap: '#103a4a' },
    8: { dark: '#48246e', main: '#9c5cce', hi: '#78e6b0', grip: '#341a50', gripHi: '#6e3e9a', wrap: '#28143e' }
  };
  const LAND_REEL_PAL = {
    1: { main: '#b07a3a', dark: '#5c3a1c', hi: '#d6a860', knob: '#c44034' },
    2: { main: '#d6c460', dark: '#786e30', hi: '#f0e496', knob: '#c44034' },
    3: { main: '#343840', dark: '#18181c', hi: '#6e747e', knob: '#c44034' },
    4: { main: '#92a4b8', dark: '#465466', hi: '#d6e2ec', knob: '#c44034' },
    5: { main: '#4892ce', dark: '#204676', hi: '#a0d6f2', knob: '#c44034' },
    6: { main: '#d6e8f4', dark: '#789cb8', hi: '#ffffff', knob: '#c44034' },
    7: { main: '#4ec4d6', dark: '#1c647c', hi: '#baf4f8', knob: '#c44034' },
    8: { main: '#9656c6', dark: '#46246c', hi: '#7ee2b0', knob: '#7ee2b0' }
  };
  function gearTierOf(id, fallback) {
    const n = parseInt(String(id || '').replace(/\D/g, ''), 10);
    return Math.min(8, Math.max(1, n || fallback || 1));
  }

  const LAND_ROD_SPR = {};
  (function loadLandRodSprites() {
    for (let i = 1; i <= 8; i++) {
      const im = new Image();
      im.src = 'assets/rods/rod_land_r' + i + '.png?v=2.4.1';
      LAND_ROD_SPR['r' + i] = im;
    }
  })();

  // 랜딩: 릴·가이드 없이 장착 낚싯대 본체만 곡선을 따라 그린다. 낚싯줄은 호출부에서 팁부터 그린다.
  function drawLandingRod(pts, st, t) {
    if (!pts || pts.length < 2) return;
    st = st || {};
    const tier = gearTierOf(st.rodId, 1);
    const im = LAND_ROD_SPR['r' + tier];
    if (!im || !im.complete || !im.naturalWidth) return;

    const dx0 = pts[1][0] - pts[0][0];
    const dy0 = pts[1][1] - pts[0][1];
    const d0 = Math.hypot(dx0, dy0) || 1;
    const BUTT = 16;
    const all = [];
    for (let k = 3; k >= 1; k--) all.push([pts[0][0] - (dx0 / d0) * BUTT * k / 3, pts[0][1] - (dy0 / d0) * BUTT * k / 3]);
    for (const p of pts) all.push(p);

    const cum = [0];
    for (let i = 1; i < all.length; i++) cum.push(cum[i - 1] + Math.hypot(all[i][0] - all[i - 1][0], all[i][1] - all[i - 1][1]));
    const total = cum[cum.length - 1] || 1;
    const at = (s) => {
      const d = Math.max(0, Math.min(1, s)) * total;
      let i = 1;
      while (i < cum.length - 1 && cum[i] < d) i++;
      const seg = (cum[i] - cum[i - 1]) || 1;
      const u = (d - cum[i - 1]) / seg;
      return {
        x: all[i - 1][0] + (all[i][0] - all[i - 1][0]) * u,
        y: all[i - 1][1] + (all[i][1] - all[i - 1][1]) * u,
        tx: (all[i][0] - all[i - 1][0]) / seg,
        ty: (all[i][1] - all[i - 1][1]) / seg
      };
    };

    const iw = im.naturalWidth;
    const ih = im.naturalHeight;
    const scale = total / ih;
    const rows = ih;
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    for (let y = 0; y < rows; y++) {
      // 이미지 위 = 팁(s=1), 아래 = 버트(s=0)
      const s = 1 - (y + 0.5) / rows;
      const q = at(s);
      const rot = Math.atan2(q.tx, -q.ty);
      ctx.save();
      ctx.translate(q.x, q.y);
      ctx.rotate(rot);
      const dh = (total / rows) + 0.8;
      ctx.drawImage(im, 0, y, iw, 1, -iw * scale / 2, -dh / 2, iw * scale, dh);
      ctx.restore();
    }
    ctx.restore();
  }

  function drawLandingSweat(x, y, ph) {
    const sx = Math.round(x - ph * 10);
    const sy = Math.round(y - 6 * Math.sin(ph * Math.PI) + ph * 8);
    ctx.fillStyle = '#aae8ff';
    ctx.fillRect(sx + 1, sy, 2, 2);
    ctx.fillRect(sx, sy + 2, 4, 3);
    ctx.fillStyle = '#7dd3fc';
    ctx.fillRect(sx + 1, sy + 5, 2, 1);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(sx + 1, sy + 2, 1, 1);
  }

  function renderHaul(dt, st, spot, haul) {
    if (!haul || !haul.fish) { renderAbove(dt, st, spot, null); return; }
    const grade = haul.grade || (haul.fish.type === 'boss' ? 'boss' : (haul.crown === 'gold' || haul.fish.type === 'hidden') ? 'big' : 'normal');
    const cfg = LAND_CFG[grade] || LAND_CFG.normal;
    const isBoss = haul.fish.type === 'boss';
    const isBigLike = grade === 'big' || grade === 'boss';
    const t = Math.max(0, Math.min(cfg.total, cfg.total - haul.timer));

    const pal = getSkyPalette(st.clockSec);
    const bg = window.ICE_ASSETS.getScene('bg_above_' + spot.id) || window.ICE_ASSETS.getScene('bg_above_spot1');
    const s1New = isS1New(spot);
    const isDev = !!(window.ICE_STORAGE && typeof window.ICE_STORAGE.isDevMode === 'function' && window.ICE_STORAGE.isDevMode());
    const reqTier = (spot && spot.reqTent) || 1;
    const spotTier = isDev ? reqTier : Math.min(st.tentTier || 1, reqTier);

    ctx.save();
    const zoom = 1.32;
    const camX = 48;
    const camY = 122;
    ctx.scale(zoom, zoom);
    ctx.translate(-camX, -camY);

    const singleLight = isSingleLightSpot(spot);
    const effNight = singleLight ? 0 : pal.nightAmt;
    if (s1New || isPaintedLate(spot)) {
      drawS1NewBackground(spot, st.clockSec, st);
    } else if (bg) {
      ctx.imageSmoothingEnabled = false;
      if (singleLight) {
        ctx.drawImage(bg, 0, 0, W, BASE_H);
      } else {
        drawTimedBackground(bg, spot, st.clockSec, 0, 0, W, BASE_H);
        drawStars(effNight * 0.65, 165);
      }
    } else {
      // v0.61.6: 구식 저해상도 코드 배경 폴백 제거 — 이미지 로드 전에는 단색만
      ctx.fillStyle = '#0b192c';
      ctx.fillRect(0, -topPad, W, H);
    }

    drawSpotAnim(spot, st.clockSec);
    if (!s1New && !isPaintedLate(spot)) drawTent(spotTier, effNight, TENT_RECT.x, TENT_RECT.y);
    if (!isPaintedLate(spot)) { const wr = warmthRectFor(spot); drawSideWarmth(spotTier, st.warmthBuffSec > 0, effNight, wr.x, wr.y, wr.w, wr.h, st.brazierFuelId); }
    if (!spot.hasKimura && (!s1New || (spot && spot.id === 's3'))) {
      drawSpotNpc(spot, npcRectFor(spot).x, npcRectFor(spot).y);
    }

    // 랜딩 장면: 대기 화면과 같은 공용 얼음 구멍을 쓴다.
    const holeCx = (s1New || isPaintedLate(spot)) ? 233 : 236;
    const holeCy = (s1New || isPaintedLate(spot)) ? 454 : 412;
    const holeW = 112;
    const holeH = 76;
    drawSharedIceHole(holeCx, holeCy, (s1New || isPaintedLate(spot)) ? 1 : 1.15);

    // 와와 포즈·위치·휨 계산 (월척/희귀/보스는 구멍 쪽에 더 바짝 붙임)
    const wawaBaseX = isBigLike ? 104 : 84;
    const wawaBaseY = 306;
    let pose = 'idle';
    let bend = 0;
    let liftUp = 0;
    let wxOff = 0, wyOff = 0, vibX = 0, vibY = 0, vibDeg = 0;
    let sweatOn = false;

    const easeOut = (u) => 1 - Math.pow(1 - Math.max(0, Math.min(1, u)), 3);
    const easeInOut = (u) => { const c = Math.max(0, Math.min(1, u)); return c * c * (3 - 2 * c); };

    if (t < cfg.tPull) {
      pose = 'idle';
      bend = 0.04 * Math.sin(t * 8);
    } else if (t < cfg.tEmerge) {
      const tp = t - cfg.tPull;
      const pullDur = cfg.tEmerge - cfg.tPull;
      const u = tp / pullDur;
      pose = t < cfg.tHard ? 'pull_mild' : 'pull_hard';
      bend = cfg.bendMax * easeOut(Math.min(1, u * 1.18));
      wxOff = -4 * easeOut(u);
      if (isBigLike && t >= cfg.tHard) {
        sweatOn = true;
        const sh = cfg.shake * (0.55 + 0.45 * u);
        vibX = Math.sin(t * 48) * sh;
        vibY = Math.cos(t * 56) * sh * 0.55;
        vibDeg = Math.sin(t * 42) * (grade === 'boss' ? 4.2 : 2.6);
      }
    } else if (t < cfg.tEmerge + cfg.snapDur) {
      const u = (t - cfg.tEmerge) / cfg.snapDur;
      // 일반은 손 들어 올림(heave_up), 월척/희귀/보스는 손 안 들고 낮은 자세 유지
      pose = isBigLike ? 'pull_hard' : 'heave_up';
      bend = cfg.bendMax * (1 - easeOut(u)) - 0.14 * Math.sin(u * Math.PI);
      liftUp = easeOut(u);
      wxOff = -4 * (1 - u);
    } else if (t < cfg.tHappy) {
      const u = (t - (cfg.tEmerge + cfg.snapDur)) / Math.max(0.01, cfg.tHappy - (cfg.tEmerge + cfg.snapDur));
      pose = isBigLike ? 'catch_happy' : 'heave_up';
      bend = -0.06 * Math.sin(u * Math.PI * 2) * (1 - u);
      liftUp = 1.0 - 0.25 * u;
    } else {
      const th = t - cfg.tHappy;
      pose = 'catch_happy';
      bend = 0.03 * Math.sin(th * 6);
      liftUp = 0.72;
      wyOff = -Math.abs(Math.sin(th * 7.5)) * (grade === 'boss' ? 2.5 : 1.5);
    }

    const wx = Math.round(wawaBaseX + wxOff + vibX);
    const wy = Math.round(wawaBaseY + wyOff + vibY);

    ctx.fillStyle = 'rgba(14, 34, 62, 0.30)';
    ctx.beginPath();
    ctx.ellipse(wx + 56, wy + 106, 26, 7, 0, 0, Math.PI * 2);
    ctx.fill();

    const V07 = window.ICE_V07;
    const useV07Land = !!(V07 && V07.SHEET);
    let v07Tip = null;
    const poseKeyMap = {
      idle: 'wawaLandIdle',
      pull_mild: 'wawaLandPullMild',
      pull_hard: 'wawaLandPullHard',
      heave_up: 'wawaLandHeaveUp',
      catch_happy: 'wawaLandCatchHappy'
    };
    const wawaSpr = window.ICE_ASSETS.getChar(poseKeyMap[pose]) || window.ICE_ASSETS.getChar('wawaWinter');
    if (wawaSpr && !useV07Land) {
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(wawaSpr, wx, wy, 112, 112);
    }

    if (sweatOn) {
      drawLandingSweat(wx + 38, wy + 26, (t * 2.2) % 1);
      if (isBoss) drawLandingSweat(wx + 32, wy + 34, (t * 2.2 + 0.5) % 1);
    }

    const gripOff = LAND_GRIPS[pose] || LAND_GRIPS.idle;
    const gx = wx + gripOff[0];
    const gy = wy + gripOff[1];
    const rodPts = computeLandingRodPts(gx, gy, bend, liftUp, vibDeg);
    if (!useV07Land) drawLandingRod(rodPts, st, t);
    let tip = rodPts[rodPts.length - 1];
    if (useV07Land) {
      const rodTierL = Math.min(8, Math.max(1, parseInt(String(st.rodId || 'r1').replace(/\D/g, ''), 10) || 1));
      const res = V07.drawLanding(ctx, grade, t, rodTierL, animTime, haul);
      if (res && res.tip) tip = res.tip;
    }

    const fish = haul.fish;
    const rawFishSpr = window.ICE_ASSETS.getFishCanvas(fish);
    const fishSpr = isBoss ? getBossRedOutlinedFish(rawFishSpr) : rawFishSpr;
    // 랜딩 크기: 랜딩 와와 키(낚싯대 제외, 월드 ~160px) 기준 실제 몸길이(투명 여백 제외)
    // 소형 1/3, 중형 0.6, 대형 0.8, 초대형(xlarge, 추후 80cm+용 예약) 1.0
    const LAND_WAWA_H = 160;
    const LAND_SIZE_RATIO = { small: 1 / 3, mid: 0.6, large: 0.8, xlarge: 1.0 };
    const landTier = fishSilTier(fish);
    const targetBodyLen = LAND_WAWA_H * (LAND_SIZE_RATIO[landTier] || LAND_SIZE_RATIO.mid);
    const landM = fishMetrics(fishSpr);
    const fishLen = targetBodyLen / landM.bodyFrac;
    const fishAsp = (fishSpr && fishSpr.width) ? ((fishSpr.height || 1) / (fishSpr.width || 1)) : 1;
    const bodyHalf = targetBodyLen * 0.5;
    const halfThick = (fishLen * fishAsp * landM.thickFrac) * 0.5;

    // 구멍 속에서 머리부터 올라오게, 당기기 시작 직후부터 천천히 나온다.
    // 와와가 낚싯대를 들어 올리는 프레임부터 물고기가 구멍에서 올라온다.
    const LIFT_AT = { normal: 0.90, big: 1.24, boss: 2.22 };
    const emergeStart = useV07Land ? (LIFT_AT[grade] !== undefined ? LIFT_AT[grade] : LIFT_AT.normal) : cfg.tEmerge;
    if (t >= cfg.tPull && t < emergeStart) {
      ctx.strokeStyle = '#e8f6ff';
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      ctx.moveTo(tip[0], tip[1]);
      ctx.lineTo(holeCx, holeCy + 2);
      ctx.stroke();
    }
    const riseDur = Math.max(0.7, (cfg.tHappy - emergeStart) * 0.72);
    if (t < emergeStart) {
      ctx.strokeStyle = '#e8f6ff';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(tip[0], tip[1]);
      ctx.lineTo(holeCx, holeCy + 2);
      ctx.stroke();

      const rph = (t * (isBoss ? 3.2 : 2.2)) % 1;
      ctx.save();
      ctx.globalAlpha = 0.7 * (1 - rph);
      ctx.strokeStyle = isBoss ? '#fca5a5' : '#bae6fd';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.ellipse(holeCx, holeCy + 1, 10 + rph * 26, 4 + rph * 10, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    } else {
      const te = t - emergeStart;
      // 시작 때 머리가 구멍 안에 있게 중심을 더 아래에 둔다. 아래쪽은 구멍 밑으로 잘린다.
      const startY = holeCy + 12 + bodyHalf + 8;
      const viewTop = camY;
      const viewLeft = camX;
      const viewRight = camX + W / zoom;
      const rawMouthY = Math.max(tip[1] + 12, holeCy - cfg.apex - targetBodyLen * 0.30);
      // 대형어도 축소하지 않고 화면·구멍 클립 안에 완전히 들어오도록 위치만 조정한다.
      const minCenterY = viewTop + 14 + bodyHalf;
      const maxCenterY = Math.max(minCenterY, holeCy + 2 - bodyHalf);
      const hangCenterY = Math.max(minCenterY, Math.min(maxCenterY, rawMouthY + bodyHalf));
      const rawTargetX = holeCx - (isBigLike ? 26 : 18);
      const baseTargetX = Math.max(viewLeft + halfThick + 10, Math.min(viewRight - halfThick - 10, rawTargetX));

      // 물리엔진 느낌의 위로 달려 올라오기: 가속 튕김 -> 관성 오버슈트 -> 줄 탄성/진자 흔들림
      if (!haul._phys || t < haul._phys.tPrev - 0.05) {
        const drops = [];
        for (let k = 0; k < 14; k++) {
          const spread = ((k / 13) - 0.5) * 2;
          drops.push({
            x: holeCx + spread * 14,
            y: holeCy - 2,
            vx: spread * (38 + (k % 3) * 22),
            vy: -(115 + (k % 4) * 34),
            gold: grade === 'big' && k % 3 === 0,
            light: k % 2 === 0
          });
        }
        haul._phys = {
          x: holeCx,
          y: startY,
          vx: 0,
          vy: -(isBoss ? 255 : grade === 'big' ? 305 : 345),
          ang: 0,
          angV: (isBigLike ? 1.8 : 2.4),
          cleared: false,
          tPrev: t,
          drops
        };
      }
      const ph = haul._phys;
      const rawStep = Math.max(0, Math.min(0.05, t - ph.tPrev));
      ph.tPrev = t;
      const sub = 2;
      const hdt = rawStep / sub;
      for (let s = 0; s < sub && hdt > 0; s++) {
        // 1) 위로 가속 튕김 + 목표 높이에서 줄 탄성/중력 오버슈트 정착
        const dy = ph.y - hangCenterY;
        const rushBoost = (!ph.cleared && dy > 10) ? (isBoss ? -520 : -680) : 0;
        const kY = ph.cleared ? 54 : 38;
        const cY = ph.cleared ? 6.4 : 3.2;
        const ay = -kY * dy - cY * ph.vy + rushBoost + (ph.cleared ? 22 : 0);
        ph.vy += ay * hdt;
        ph.y += ph.vy * hdt;
        if (ph.y < minCenterY) { ph.y = minCenterY; if (ph.vy < 0) ph.vy *= -0.25; }
        if (!ph.cleared && ph.y <= hangCenterY + 6) {
          ph.cleared = true;
          ph.vx -= isBigLike ? 52 : 68;
        }
        // 2) 구멍 빠져나온 뒤 와와 쪽으로 관성 진자 이동
        const outOfHole = ph.y < holeCy + 4;
        const tx = outOfHole ? baseTargetX : holeCx;
        const kX = outOfHole ? 24 : 90;
        const cX = outOfHole ? 3.8 : 12;
        const ax = -kX * (ph.x - tx) - cX * ph.vx + (outOfHole ? Math.sin(te * 7.5) * (isBigLike ? 16 : 11) : 0);
        ph.vx += ax * hdt;
        ph.x += ph.vx * hdt;
        // 3) 머리는 위(-90도)를 유지하되, 가로 관성 + 펄떡임 토크로 자연스럽게 흔들림
        const thrash = Math.sin(te * 18) * (isBoss ? 12 : 9.5) * Math.exp(-te * 0.45);
        const tiltTarget = Math.max(-0.26, Math.min(0.26, -ph.vx * 0.0042));
        const angA = -48 * (ph.ang - tiltTarget) - 5.6 * ph.angV + thrash;
        ph.angV += angA * hdt;
        ph.ang = Math.max(-0.36, Math.min(0.36, ph.ang + ph.angV * hdt));
        // 4) 포물선 물방울 물리
        for (let k = 0; k < ph.drops.length; k++) {
          const d = ph.drops[k];
          d.vy += 420 * hdt;
          d.x += d.vx * hdt;
          d.y += d.vy * hdt;
        }
      }

      const riseU = Math.max(0, Math.min(1, (startY - ph.y) / Math.max(1, startY - hangCenterY)));
      const fishCx = ph.x;
      const fishCy = ph.y;
      const headRot = -Math.PI / 2 + ph.ang;
      const mLocalX = (landM.mouthXFrac - 0.5) * fishLen;
      const mLocalY = -(landM.mouthYFrac - 0.5) * (fishLen * fishAsp);
      const mouthX = fishCx + Math.cos(headRot) * mLocalX - Math.sin(headRot) * mLocalY;
      const mouthY = fishCy + Math.sin(headRot) * mLocalX + Math.cos(headRot) * mLocalY;

      if (te < 0.78) {
        const sp = te / 0.78;
        ctx.save();
        ctx.globalAlpha = Math.max(0, 1 - sp);
        ctx.strokeStyle = '#e0f2fe';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.ellipse(holeCx, holeCy, 16 + sp * 40, 7 + sp * 16, 0, 0, Math.PI * 2);
        ctx.stroke();
        for (let k = 0; k < ph.drops.length; k++) {
          const d = ph.drops[k];
          if (d.y > holeCy + 14) continue;
          ctx.fillStyle = d.gold ? '#fde047' : (d.light ? '#ffffff' : '#7dd3fc');
          ctx.fillRect(Math.round(d.x), Math.round(d.y), 3, 3);
        }
        ctx.restore();
      }

      // 팽팽한 줄(살짝 관성 휨 포함)을 입 위치에 연결
      const lineEndX = mouthX;
      const lineEndY = mouthY;
      const lineMidX = (tip[0] + lineEndX) * 0.5 + ph.vx * 0.035;
      const lineMidY = (tip[1] + lineEndY) * 0.5 + Math.max(0, -ph.vy * 0.02);
      ctx.strokeStyle = '#e8f6ff';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(tip[0], tip[1]);
      ctx.quadraticCurveTo(lineMidX, lineMidY, lineEndX, lineEndY);
      ctx.stroke();

      if (isBoss) {
        const pulse = 0.88 + 0.12 * Math.sin(t * 14);
        const rad = 36 * pulse;
        ctx.save();
        [[1.0, 0.16], [0.72, 0.28], [0.46, 0.42]].forEach(([k, a]) => {
          ctx.globalAlpha = a * riseU;
          ctx.fillStyle = '#dc2626';
          ctx.beginPath();
          ctx.arc(fishCx, fishCy, rad * k, 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.restore();
      }

      ctx.save();
      ctx.beginPath();
      ctx.rect(camX, camY, W / zoom, (holeCy + 10) - camY);
      ctx.clip();
      ctx.translate(fishCx, fishCy);
      ctx.rotate(headRot);
      ctx.scale(1, -1);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      const dw = fishLen;
      const dh = Math.max(18, fishLen * fishAsp);
      ctx.drawImage(fishSpr, -dw / 2, -dh / 2, dw, dh);
      ctx.restore();
      if (fish.type === 'hidden') {
        drawRareSparkles(ctx, fishCx, fishCy, halfThick + 12, bodyHalf * 0.72, animTime);
      }
    }

    // 등급별 랜딩 이펙트
    if (t >= cfg.tEmerge) {
      const te = t - cfg.tEmerge;
      if (grade === 'normal' && te < 0.45) {
        ctx.fillStyle = '#e0f2fe';
        ctx.font = 'bold 12px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('·', holeCx, holeCy - 18 - te * 30);
      } else if (grade === 'big') {
        for (let k = 0; k < 8; k++) {
          const ang = animTime * 2.4 + k * (Math.PI * 2 / 8);
          const rr = 28 + (k % 3) * 8;
          const sx = Math.round(holeCx - 18 + Math.cos(ang) * rr);
          const sy = Math.round(holeCy - 70 + Math.sin(ang) * rr * 0.7);
          ctx.fillStyle = k % 2 ? '#fde047' : '#fff7ae';
          ctx.fillRect(sx, sy, 3, 3);
        }
      } else if (grade === 'boss') {
        for (let k = 0; k < 10; k++) {
          const ang = -animTime * 1.8 + k * (Math.PI * 2 / 10);
          const rr = 40 + Math.sin(animTime * 6 + k) * 6;
          const sx = Math.round(holeCx - 20 + Math.cos(ang) * rr);
          const sy = Math.round(holeCy - 78 + Math.sin(ang) * rr * 0.65);
          ctx.fillStyle = k % 2 ? '#ef4444' : '#fca5a5';
          ctx.fillRect(sx, sy, 4, 4);
        }
      }
    }

    ctx.restore();

    const windMult = (spot && spot.order >= 4 && spot.order <= 9) ? 2.1 : 1.0;
    drawSnowAndParticles(dt, H, windMult);

    const I = window.ICE_I18N;
    const msg = I ? I.t('haulSuccess') : 'HAULING UP!!';
    ctx.font = 'bold 20px monospace';
    ctx.textAlign = 'center';
    ctx.lineWidth = 5;
    ctx.strokeStyle = '#1b120c';
    ctx.strokeText(msg, W / 2, 168);
    ctx.fillStyle = isBoss ? '#fca5a5' : '#fde047';
    ctx.fillText(msg, W / 2, 168);
  }

  function render(dt, engineState) {
    if (!ctx) return;
    animTime += dt;
    applyCanvasResolution();
    ctx.save();
    paintViewPads(engineState.screen, engineState.spot, (engineState.st && typeof engineState.st.clockSec === "number") ? engineState.st.clockSec : (engineState.clockSec || 0));
    ctx.translate(0, topPad);
    if (shakeTime > 0) {
      shakeTime = Math.max(0, shakeTime - dt);
      const dx = Math.round((Math.random() * 2 - 1) * shakeAmp);
      const dy = Math.round((Math.random() * 2 - 1) * shakeAmp);
      ctx.translate(dx, dy);
      if (shakeTime === 0) shakeAmp = 0;
    }

    const { screen, st, spot, ib, uw, fight, iceFx, haul } = engineState;
    npcView = engineState.npcView || null;
    if (screen === 'title') renderTitle(dt);
    else if (screen === 'above') renderAbove(dt, st, spot, iceFx);
    else if (screen === 'ice_break') renderIceBreak(dt, st, spot, ib, iceFx);
    else if (screen === 'underwater') renderUnderwater(dt, st, spot, uw, fight);
    else if (screen === 'haul') renderHaul(dt, st, spot, haul);

    ctx.restore();
  }

  // v0.61.7: 스크립트 로드 즉시(= 배경 에셋 로딩과 동시에) 배경 NPC 애니메이션 시트 전체 프리로드 시작
  try { preloadAllSpotAnims(); } catch (e) {}

  return {
    setSilBossDetectorCheck: (fn) => { silBossDetectorCheck = fn; },
    setSilBigCheck: (fn) => { silBigCheck = fn; },
        init, render, triggerShake, preloadSpotAnims, preloadAllSpotAnims, spotAnimPreloadStatus, spawnParticles, spawnFloatText, triggerSkillBanner, setViewHeight,
    TENT_RECT, tentRectFor, holeRectFor, warmthRectFor, KIMURA_RECT, NPC_RECT, npcRectFor, HOLE_RECT, HUT_RECT, WARMTH_RECT, W,
    get H() { return H; },
    get topPad() { return topPad; },
    get botPad() { return botPad; },
    BASE_H
  };
})();
