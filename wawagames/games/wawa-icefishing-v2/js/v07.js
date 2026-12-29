/* ==========================================================================
   《와와 얼음낚시 v2》 v0.7 마스터 통합 모듈
   - 모듈형 와와(빈손 바디 + 장착 낚싯대 rod_part_r1~r8 + 앞발 오버레이) 합성
   - 상위 3종 낚싯대 라이브 캔버스 이펙트 (r6 흑철 검은 기운 / r7 만년한철 한기 / r8 오로라 빛)
   - 3단계 랜딩 스프라이트 시트(일반 6f / 희귀·대물 5f / 보스 5f) + 절차적 낚싯대 휘어짐
   - 끼기기긱 장력음 · 팡! 물보라 (Web Audio)
   ========================================================================== */
window.ICE_V07 = (function () {
  const BASE = 'assets/v07/';
  const V = '?v=2.4.1';
  function load(src) { const im = new Image(); im.src = BASE + src + V; return im; }
  const ok = (im) => !!(im && im.complete && im.naturalWidth);

  const BODY = load('wawa_body_empty.webp');
  const PAWS = load('wawa_paws_overlay.webp');
  const RODS = {};
  for (let i = 1; i <= 8; i++) RODS[i] = load('rod_part_r' + i + '.webp');
  const SHEET = { t1: load('land_t1.webp'), t2: load('land_t2.webp'), t3: load('land_t3.webp') };
  const PAWMASK = { t1: load('land_t1_paws.webp'), t2: load('land_t2_paws.webp'), t3: load('land_t3_paws.webp') };

  // 모듈 캔버스(1152x864) 기준 앵커
  const GRIP = [560, 529];
  const BUTT = [417, 648];
  const TIP = [1110, 191];
  const AXIS = (() => { const dx = TIP[0] - BUTT[0], dy = TIP[1] - BUTT[1]; const l = Math.hypot(dx, dy); return [dx / l, dy / l]; })();
  const NRM = (() => { let n = [-AXIS[1], AXIS[0]]; if (n[1] < 0) n = [-n[0], -n[1]]; return n; })();
  const TIP_LEN = (TIP[0] - GRIP[0]) * AXIS[0] + (TIP[1] - GRIP[1]) * AXIS[1];
  const A_BUTT = (BUTT[0] - GRIP[0]) * AXIS[0] + (BUTT[1] - GRIP[1]) * AXIS[1];
  const AXIS_ANG = Math.atan2(AXIS[1], AXIS[0]);
  const ROD_SCALE_LAND = 746 / 712;

  function rodTierOf(id) {
    const n = parseInt(String(id || 'r1').replace(/\D/g, ''), 10) || 1;
    return Math.min(8, Math.max(1, n));
  }

  // ===== 절차적 낚싯대: 축 방향 슬라이스를 휨 곡선을 따라 회전·이동해 그림 =====
  // bend: 초리 끝이 법선(아래쪽) 방향으로 밀리는 양(모듈 px), angleDeg: 그립 기준 회전
  function bendPoint(a, bend, angRad, gripDst, scale) {
    const t = Math.max(0, Math.min(1, a / TIP_LEN));
    const shape = a <= 0 ? 0 : (t * t * (3 - t)) / 2;
    const d = bend * shape;
    const lx = AXIS[0] * a + NRM[0] * d;
    const ly = AXIS[1] * a + NRM[1] * d;
    const c = Math.cos(angRad), s = Math.sin(angRad);
    return [gripDst[0] + (c * lx - s * ly) * scale, gripDst[1] + (s * lx + c * ly) * scale];
  }
  function bendTangent(a, bend) {
    const t = Math.max(0, Math.min(1, a / TIP_LEN));
    const dshape = (a <= 0 || a >= TIP_LEN) ? 0 : (3 * t - 1.5 * t * t) / TIP_LEN;
    const k = bend * dshape;
    return Math.atan2(AXIS[1] + NRM[1] * k, AXIS[0] + NRM[0] * k);
  }
  function drawRodBent(ctx, tier, gripDst, bend, angleDeg, scale) {
    const im = RODS[tier] || RODS[1];
    if (!ok(im)) return null;
    const ang = (angleDeg || 0) * Math.PI / 180;
    const N = 56;
    const a0 = A_BUTT - 30, a1 = TIP_LEN + 40;
    const step = (a1 - a0) / N;
    ctx.save();
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    for (let i = 0; i < N; i++) {
      const a = a0 + step * (i + 0.5);
      const p = bendPoint(a, bend, ang, gripDst, scale);
      const tan = bendTangent(a, bend) + ang;
      const src = [GRIP[0] + AXIS[0] * a, GRIP[1] + AXIS[1] * a];
      ctx.save();
      ctx.translate(p[0], p[1]);
      ctx.rotate(tan);
      ctx.scale(scale, scale);
      ctx.rotate(-AXIS_ANG);
      ctx.translate(-src[0], -src[1]);
      ctx.beginPath();
      // 축 방향 슬라이스 영역 (겹침 1.2px)
      const hw = step / 2 + 1.2;
      ctx.rotate(0);
      const corners = [[-hw, -700], [hw, -700], [hw, 700], [-hw, 700]].map(([u, v]) => [
        src[0] + AXIS[0] * u + NRM[0] * v,
        src[1] + AXIS[1] * u + NRM[1] * v
      ]);
      ctx.moveTo(corners[0][0], corners[0][1]);
      for (let k = 1; k < 4; k++) ctx.lineTo(corners[k][0], corners[k][1]);
      ctx.closePath();
      ctx.clip();
      ctx.drawImage(im, 0, 0);
      ctx.restore();
    }
    ctx.restore();
    return bendPoint(TIP_LEN, bend, ang, gripDst, scale);
  }

  // ===== 상위 3종 라이브 이펙트 =====
  function rodEffect(ctx, tier, gripDst, bend, angleDeg, scale, time, alpha) {
    if (tier < 6) return;
    const ang = (angleDeg || 0) * Math.PI / 180;
    const pts = [];
    for (let k = 0; k <= 14; k++) {
      const a = A_BUTT * 0.55 + (TIP_LEN - A_BUTT * 0.55) * (k / 14);
      pts.push(bendPoint(a, bend, ang, gripDst, scale));
    }
    const px = Math.max(0.6, scale * 9);
    ctx.save();
    if (alpha != null) ctx.globalAlpha = alpha;
    if (tier === 6) {
      // 흑철: 검은 기운 + 암적/보라 테두리 맥동
      const pulse = 0.5 + 0.5 * Math.sin(time * 3.1);
      ctx.save();
      ctx.globalCompositeOperation = 'source-over';
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.strokeStyle = 'rgba(120, 20, 60,' + (0.22 + 0.22 * pulse).toFixed(3) + ')';
      ctx.lineWidth = px * (2.2 + pulse * 0.8);
      ctx.shadowColor = 'rgba(90, 20, 120, 0.9)';
      ctx.shadowBlur = px * 3;
      ctx.beginPath();
      pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]));
      ctx.stroke();
      ctx.restore();
      for (let i = 0; i < 16; i++) {
        const ph = (time * 0.42 + i / 16) % 1;
        const idx = (i * 5) % pts.length;
        const base = pts[idx];
        const sway = Math.sin(time * 2.3 + i * 1.7) * px * 1.6;
        const x = base[0] + sway + (i % 2 ? px : -px) * 0.8;
        const y = base[1] - ph * px * 7;
        const r = px * (0.9 + ph * 1.6);
        const g = ctx.createRadialGradient(x, y, 0, x, y, r);
        g.addColorStop(0, 'rgba(12, 8, 18,' + (0.62 * (1 - ph)).toFixed(3) + ')');
        g.addColorStop(0.6, 'rgba(40, 10, 40,' + (0.32 * (1 - ph)).toFixed(3) + ')');
        g.addColorStop(1, 'rgba(20, 0, 30, 0)');
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
      }
    } else if (tier === 7) {
      // 만년한철: 푸른 서리 안개 + 냉기 결정
      ctx.save();
      ctx.lineCap = 'round';
      ctx.strokeStyle = 'rgba(170, 225, 255, 0.28)';
      ctx.lineWidth = px * 3.2;
      ctx.shadowColor = 'rgba(140, 215, 255, 0.9)';
      ctx.shadowBlur = px * 3.5;
      ctx.beginPath();
      pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]));
      ctx.stroke();
      ctx.restore();
      for (let i = 0; i < 14; i++) {
        const ph = (time * 0.3 + i / 14) % 1;
        const base = pts[(i * 3) % pts.length];
        const x = base[0] + Math.sin(time * 1.3 + i) * px * 2.2 + px * 1.5;
        const y = base[1] + ph * px * 8;
        const r = px * (1.6 + (i % 3) * 0.5) * (1 - ph * 0.4);
        const g = ctx.createRadialGradient(x, y, 0, x, y, r);
        g.addColorStop(0, 'rgba(205, 240, 255,' + (0.42 * (1 - ph)).toFixed(3) + ')');
        g.addColorStop(1, 'rgba(150, 215, 255, 0)');
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
      }
      for (let i = 0; i < 9; i++) {
        const ph = (time * 0.55 + i / 9) % 1;
        const base = pts[(i * 4 + 1) % pts.length];
        const x = base[0] + Math.cos(time * 1.8 + i * 2.1) * px * 2.4;
        const y = base[1] - px * 2 + ph * px * 6;
        const s = px * 0.55;
        ctx.save();
        ctx.globalAlpha *= (1 - ph) * (0.6 + 0.4 * Math.sin(time * 6 + i));
        ctx.strokeStyle = '#e8f8ff';
        ctx.lineWidth = Math.max(0.6, px * 0.22);
        ctx.translate(x, y);
        ctx.rotate(time * 0.8 + i);
        for (let k = 0; k < 3; k++) {
          ctx.rotate(Math.PI / 3);
          ctx.beginPath(); ctx.moveTo(-s * 1.8, 0); ctx.lineTo(s * 1.8, 0); ctx.stroke();
        }
        ctx.restore();
      }
    } else if (tier === 8) {
      // 오로라: 청록·보라·민트 부드러운 발광 쉬머
      const cols = ['64, 240, 210', '170, 120, 255', '150, 255, 200'];
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      for (let b = 0; b < 3; b++) {
        const wave = 0.5 + 0.5 * Math.sin(time * 1.6 + b * 2.1);
        ctx.strokeStyle = 'rgba(' + cols[b] + ',' + (0.16 + 0.16 * wave).toFixed(3) + ')';
        ctx.lineWidth = px * (3.4 - b * 0.8);
        ctx.shadowColor = 'rgba(' + cols[b] + ', 0.85)';
        ctx.shadowBlur = px * (4 - b);
        ctx.beginPath();
        pts.forEach((p, i) => {
          const off = Math.sin(time * 2.2 + i * 0.7 + b * 1.9) * px * 0.9;
          const x = p[0] + off, y = p[1] + off * 0.6;
          i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
        });
        ctx.stroke();
      }
      ctx.restore();
      for (let i = 0; i < 7; i++) {
        const ph = (time * 0.5 + i / 7) % 1;
        const base = pts[(i * 2 + 2) % pts.length];
        const tw = Math.max(0, Math.sin(ph * Math.PI));
        const x = base[0] + Math.sin(i * 3.3) * px * 2;
        const y = base[1] - px * 2.5 + Math.cos(i * 1.7) * px * 2;
        const s = px * 0.9 * tw;
        ctx.fillStyle = 'rgba(235, 255, 250,' + (0.8 * tw).toFixed(3) + ')';
        ctx.beginPath();
        ctx.moveTo(x, y - s * 1.6); ctx.lineTo(x + s * 0.45, y); ctx.lineTo(x, y + s * 1.6); ctx.lineTo(x - s * 0.45, y);
        ctx.closePath(); ctx.fill();
      }
    }
    ctx.restore();
  }

  let lastIdleTip = null;
  // 낚싯대별 실제 초리 끝 (그립에서 축 방향 거리, 모듈 px)
  const ROD_TIP_A = { 1: 637.7, 2: 631.0, 3: 629.9, 4: 630.7, 5: 642.4, 6: 645.2, 7: 638.8, 8: 636.0 };
  // ===== 모듈형 와와 (대기 화면) =====
  // 기존 스프라이트(238x168, 발바닥 y=162)와 같은 위치에 발을 맞춘다.
  const idleCache = {};
  function idleComposite(tier) {
    if (!ok(BODY) || !ok(PAWS) || !ok(RODS[tier])) return null;
    const c = idleCache[tier];
    if (c) return c;
    const cv = document.createElement('canvas');
    cv.width = 1152; cv.height = 864;
    const g = cv.getContext('2d');
    g.drawImage(BODY, 0, 0);
    g.drawImage(RODS[tier], 0, 0);
    g.drawImage(PAWS, 0, 0);
    idleCache[tier] = cv;
    return cv;
  }
  // 반환: 그렸으면 true
  function drawIdleWawa(ctx, ndx, ndy, ds, tier, lift, breathFn, time, bendAmt) {
    const comp = idleComposite(tier);
    if (!comp) return false;
    const ms = ds * (148 / 712); // 기존 몸 높이(148px)에 맞춤
    const dx = ndx + 92 * ds - 443 * ms;
    const dy = ndy + 162 * ds - 781 * ms;
    const bend = Math.max(0, bendAmt || 0) * 120;
    const gripDst = [dx + GRIP[0] * ms, dy + GRIP[1] * ms];
    let tip;
    const tipA = ROD_TIP_A[tier] || TIP_LEN;
    if (bend > 1 && ok(BODY) && ok(PAWS)) {
      // 입질·파이팅으로 휠 때는 합성본 대신 몸 + 휜 낚싯대 + 앞발을 따로 그린다.
      breathFn(BODY, dx, dy, 1152 * ms, 864 * ms, lift, (864 - 600) / 864);
      drawRodBent(ctx, tier, gripDst, bend, 0, ms);
      tip = bendPoint(tipA, bend, 0, gripDst, ms);
      breathFn(PAWS, dx, dy, 1152 * ms, 864 * ms, lift, (864 - 600) / 864);
    } else {
      breathFn(comp, dx, dy, 1152 * ms, 864 * ms, lift, (864 - 600) / 864);
      tip = bendPoint(tipA, 0, 0, gripDst, ms);
    }
    rodEffect(ctx, tier, gripDst, bend > 1 ? bend : 0, 0, ms, time);
    // drawBreathSprite 가 dx, dy 를 반올림하므로 같은 보정을 초리 끝에도 준다.
    lastIdleTip = { x: tip[0] + (Math.round(dx) - dx), y: tip[1] + (Math.round(dy) - dy), bent: bend > 1 };
    return true;
  }

  // ===== 3단계 랜딩 =====
  const GRIPS = {
    t1: [[424, 522], [428, 524], [432, 414], [424, 420], [408, 530], [414, 530]],
    t2: [[390, 496], [440, 535], [445, 534], [434, 560], [439, 563]],
    t3: [[390, 496], [440, 535], [424, 618], [492, 574], [439, 563]]
  };
  // 타임라인: {f, d, bend, ang, hold, shake, splash}
  const SEQ = {
    normal: { key: 't1', steps: [
      { f: 0, d: 0.26, b0: 0, b1: 40, ang: 0 },
      { f: 1, d: 0.30, b0: 50, b1: 90, ang: 0 },
      { f: 2, d: 0.34, b0: 110, b1: 150, ang: 4, vib: 6 },
      { f: 3, d: 0.28, b0: -30, b1: -50, ang: -22 },
      { f: 4, d: 0.28, b0: 20, b1: 8, ang: -6 },
      { f: 5, d: 0.44, b0: 0, b1: 0, ang: 0 }
    ] },
    big: { key: 't2', steps: [
      { f: 0, d: 0.24, b0: 150, b1: 190, ang: 6 },
      { f: 1, d: 1.00, b0: 272, b1: 272, ang: 6, hold: true, vib: 7 },
      { f: 2, d: 0.26, b0: -42, b1: -42, ang: -28 },
      { f: 3, d: 0.28, b0: 16, b1: 16, ang: -6 },
      { f: 4, d: 0.62, b0: 0, b1: 0, ang: 0 }
    ] },
    boss: { key: 't3', steps: [
      { f: 0, d: 0.22, b0: 220, b1: 260, ang: 8 },
      { f: 1, d: 2.00, b0: 340, b1: 340, ang: 10, hold: true, vib: 9 },
      { f: 2, d: 0.42, b0: 40, b1: 30, ang: -42, splash: 'burst' },
      { f: 3, d: 0.36, b0: -10, b1: -10, ang: -12, splash: 'scatter' },
      { f: 4, d: 0.80, b0: 0, b1: 0, ang: 0 }
    ] }
  };
  function gradeKey(grade) { return grade === 'boss' ? 'boss' : grade === 'big' ? 'big' : 'normal'; }
  function duration(grade) { return SEQ[gradeKey(grade)].steps.reduce((s, x) => s + x.d, 0); }

  function timeline(grade, t) {
    const seq = SEQ[gradeKey(grade)];
    let acc = 0;
    for (let i = 0; i < seq.steps.length; i++) {
      const s = seq.steps[i];
      if (t < acc + s.d || i === seq.steps.length - 1) {
        const u = Math.max(0, Math.min(1, (t - acc) / s.d));
        return { seq, step: s, idx: i, u, local: t - acc, start: acc };
      }
      acc += s.d;
    }
  }

  // 효과음 트리거 상태
  function soundCues(grade, t, haul) {
    const tl = timeline(grade, t);
    if (!haul._v07snd) haul._v07snd = {};
    const st = haul._v07snd;
    if (tl.step.hold && !st['h' + tl.idx]) {
      st['h' + tl.idx] = true;
      creak(tl.step.d, gradeKey(grade) === 'boss');
    }
    if (tl.step.splash === 'burst' && !st.pang) {
      st.pang = true;
      pang();
    }
  }

  function drawSplash(ctx, kind, u, cx, cy, scalePx) {
    const k = scalePx;
    ctx.save();
    const WHITE = '#f0faff', LIGHT = '#b0dcf8', MID = '#68ace2', DEEP = '#2a60a0';
    function blob(x, y, r, col) {
      ctx.fillStyle = DEEP; ctx.beginPath(); ctx.arc(x, y, r + 1.4 * k, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    }
    const fade = kind === 'burst' ? 1 : Math.max(0, 1 - u * 0.55);
    ctx.globalAlpha = fade;
    ctx.fillStyle = DEEP; ctx.beginPath(); ctx.ellipse(cx, cy + 4 * k, 70 * k, 12 * k, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = MID; ctx.beginPath(); ctx.ellipse(cx, cy + 4 * k, 62 * k, 9 * k, 0, 0, Math.PI * 2); ctx.fill();
    if (kind === 'burst') {
      const grow = Math.min(1, u * 3.2);
      const cols = [[-40, 60, -18], [-20, 110, -8], [0, 160, 0], [22, 115, 9], [42, 62, 20]];
      for (const [dx, h, lean] of cols) {
        const hh = h * grow * k;
        ctx.fillStyle = DEEP;
        ctx.beginPath();
        ctx.moveTo(cx + dx * k - 11 * k, cy + 6 * k);
        ctx.lineTo(cx + (dx + lean) * k, cy - hh - 12 * k);
        ctx.lineTo(cx + dx * k + 11 * k, cy + 6 * k);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = MID;
        ctx.beginPath();
        ctx.moveTo(cx + dx * k - 7 * k, cy + 5 * k);
        ctx.lineTo(cx + (dx + lean) * k, cy - hh - 6 * k);
        ctx.lineTo(cx + dx * k + 7 * k, cy + 5 * k);
        ctx.closePath(); ctx.fill();
        ctx.strokeStyle = LIGHT; ctx.lineWidth = 2.4 * k;
        ctx.beginPath(); ctx.moveTo(cx + (dx + lean * 0.5) * k, cy - hh); ctx.lineTo(cx + dx * k, cy - 6 * k); ctx.stroke();
      }
      const drops = [[-120, -50, 6], [-95, -110, 7], [-60, -160, 6], [-20, -200, 8], [20, -205, 8], [60, -170, 7], [100, -120, 6], [125, -50, 5], [-140, -10, 4], [140, -8, 4], [-10, -235, 4], [40, -230, 4]];
      for (const [dx, dy, r] of drops) {
        const sp = 0.55 + grow * 0.55;
        blob(cx + dx * sp * k, cy + dy * sp * k + u * 60 * k, r * k * (1 - u * 0.3), r >= 6 ? WHITE : LIGHT);
      }
    } else {
      const drops = [[-120, -20, 5], [-95, -70, 6], [-60, -100, 5], [-25, -115, 6], [15, -118, 6], [50, -105, 5], [90, -75, 6], [120, -30, 4], [-70, -40, 3], [70, -30, 3]];
      for (let i = 0; i < drops.length; i++) {
        const [dx, dy, r] = drops[i];
        const spread = 1 + u * 0.25;
        blob(cx + dx * spread * k, cy + dy * k + u * u * 120 * k, Math.max(1.5, r * (1 - u * 0.4)) * k, i % 2 ? LIGHT : WHITE);
      }
    }
    ctx.restore();
  }

  // 랜딩 장면 속 와와 + 절차적 낚싯대. 좌표계: 호출자의 현재 변환(줌 적용된 월드 좌표)
  // 반환: 낚싯대 초리 끝 [x, y]
  const FW = 620, FH = 860;
  function drawLanding(ctx, grade, t, rodTier, time, haul) {
    const tl = timeline(grade, t);
    const key = tl.seq.key;
    const sheet = SHEET[key];
    if (!ok(sheet)) return null;
    soundCues(grade, t, haul || {});
    const s = 0.205; // 620x860 프레임 -> 월드 좌표
    const ox = 22, oy = 262;
    let shx = 0, shy = 0;
    const step = tl.step;
    let bend = step.b0 + (step.b1 - step.b0) * tl.u;
    if (step.vib) {
      bend += Math.sin(time * 46) * step.vib;
      if (step.hold) {
        shx = Math.round(Math.sin(time * 61) * 1.6);
        shy = Math.round(Math.cos(time * 53) * 1.0);
      }
    }
    const fx = ox + shx, fy = oy + shy;
    ctx.save();
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(sheet, step.f * FW, 0, FW, FH, fx, fy, FW * s, FH * s);
    const grip = GRIPS[key][step.f];
    const gripDst = [fx + grip[0] * s, fy + grip[1] * s];
    const tip = drawRodBent(ctx, rodTier, gripDst, bend, step.ang, s * ROD_SCALE_LAND);
    const pm = PAWMASK[key];
    if (ok(pm)) ctx.drawImage(pm, step.f * FW, 0, FW, FH, fx, fy, FW * s, FH * s);
    rodEffect(ctx, rodTier, gripDst, bend, step.ang, s * ROD_SCALE_LAND, time);
    // 보스: 팡! 물보라 (주저앉기 프레임부터)
    if (step.splash) {
      const holeX = 236, holeY = 408;
      const u = step.splash === 'burst' ? tl.u : 0.5 + tl.u * 0.5;
      drawSplash(ctx, step.splash, u, holeX, holeY, 0.62);
      if (step.splash === 'burst' && tl.u < 0.45) {
        ctx.save();
        ctx.globalAlpha = 1 - tl.u / 0.45;
        ctx.font = 'bold 22px monospace';
        ctx.textAlign = 'center';
        ctx.lineWidth = 5; ctx.strokeStyle = '#1b120c';
        const lang = (window.ICE_I18N && window.ICE_I18N.getLang) ? window.ICE_I18N.getLang() : 'ko';
        const txt = lang === 'ja' ? 'バーン！' : lang === 'en' ? 'SPLASH!' : '팡!';
        ctx.strokeText(txt, holeX, holeY - 118);
        ctx.fillStyle = '#e0f2fe';
        ctx.fillText(txt, holeX, holeY - 118);
        ctx.restore();
      }
    }
    // 승리 프레임 반짝임
    const last = tl.idx === tl.seq.steps.length - 1;
    if (last) {
      for (let i = 0; i < 6; i++) {
        const ph = (time * 0.9 + i / 6) % 1;
        const tw = Math.sin(ph * Math.PI);
        const x = fx + (150 + ((i * 83) % 330)) * s + 20;
        const y = fy + (120 + ((i * 137) % 420)) * s;
        const r = 5 * tw;
        ctx.fillStyle = i % 2 ? '#fff7ae' : '#ffffff';
        ctx.beginPath();
        ctx.moveTo(x, y - r * 1.8); ctx.lineTo(x + r * 0.5, y); ctx.lineTo(x, y + r * 1.8); ctx.lineTo(x - r * 0.5, y);
        ctx.closePath(); ctx.fill();
        ctx.beginPath();
        ctx.moveTo(x - r * 1.8, y); ctx.lineTo(x, y + r * 0.5); ctx.lineTo(x + r * 1.8, y); ctx.lineTo(x, y - r * 0.5);
        ctx.closePath(); ctx.fill();
      }
    }
    ctx.restore();
    return { tip: tip || gripDst, emergeAt: tl.seq.steps.slice(0, Math.max(1, tl.seq.steps.length - 2)).reduce((a, x) => a + x.d, 0), frame: { fx, fy, s } };
  }

  // ===== Web Audio: 끼기기긱 / 팡 =====
  function actx() {
    try {
      const A = window.ICE_AUDIO;
      if (A && typeof A.ensure === 'function') return A.ensure();
    } catch (e) {}
    return null;
  }
  function vol() {
    try { const v = window.ICE_AUDIO.getSfxVol(); return typeof v === 'number' ? v : 0.65; } catch (e) { return 0.65; }
  }
  function creak(dur, heavy) {
    const c = actx(); const v = vol();
    if (!c || v <= 0.01) return;
    const now = c.currentTime;
    const out = c.createGain();
    out.gain.value = v * (heavy ? 0.55 : 0.45);
    out.connect(c.destination);
    // 나무 마찰: 밴드패스 노이즈를 스틱슬립 펄스로 끊어 "끼기긱" 결을 만든다
    const len = Math.ceil(c.sampleRate * dur);
    const buf = c.createBuffer(1, len, c.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    const src = c.createBufferSource(); src.buffer = buf;
    const bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = 7;
    bp.frequency.setValueAtTime(heavy ? 620 : 820, now);
    bp.frequency.linearRampToValueAtTime(heavy ? 980 : 1250, now + dur);
    const g = c.createGain();
    const pulses = Math.round(dur * (heavy ? 9 : 11));
    g.gain.setValueAtTime(0.0001, now);
    for (let i = 0; i < pulses; i++) {
      const t0 = now + (i / pulses) * dur;
      const t1 = t0 + (dur / pulses) * 0.55;
      g.gain.exponentialRampToValueAtTime(0.9, t0 + 0.015);
      g.gain.exponentialRampToValueAtTime(0.08, t1);
    }
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    src.connect(bp); bp.connect(g); g.connect(out);
    src.start(now); src.stop(now + dur + 0.02);
    // 장력 끼익 소리: 톱니파 글리산도 + 비브라토
    const o = c.createOscillator(); o.type = 'sawtooth';
    o.frequency.setValueAtTime(heavy ? 180 : 240, now);
    o.frequency.exponentialRampToValueAtTime(heavy ? 330 : 420, now + dur * 0.9);
    const lfo = c.createOscillator(); lfo.frequency.value = heavy ? 7 : 9;
    const lg = c.createGain(); lg.gain.value = 18;
    lfo.connect(lg); lg.connect(o.frequency);
    const lp = c.createBiquadFilter(); lp.type = 'bandpass'; lp.Q.value = 4; lp.frequency.value = heavy ? 700 : 950;
    const og = c.createGain();
    og.gain.setValueAtTime(0.0001, now);
    og.gain.exponentialRampToValueAtTime(0.16, now + 0.08);
    og.gain.setValueAtTime(0.16, now + dur * 0.85);
    og.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    o.connect(lp); lp.connect(og); og.connect(out);
    o.start(now); lfo.start(now); o.stop(now + dur + 0.02); lfo.stop(now + dur + 0.02);
  }
  function pang() {
    const c = actx(); const v = vol();
    if (!c || v <= 0.01) return;
    const now = c.currentTime;
    const out = c.createGain(); out.gain.value = v * 0.9; out.connect(c.destination);
    // 폭발 "팡": 저역 펀치
    const o = c.createOscillator(); o.type = 'sine';
    o.frequency.setValueAtTime(190, now);
    o.frequency.exponentialRampToValueAtTime(48, now + 0.28);
    const og = c.createGain();
    og.gain.setValueAtTime(0.9, now);
    og.gain.exponentialRampToValueAtTime(0.001, now + 0.36);
    o.connect(og); og.connect(out); o.start(now); o.stop(now + 0.4);
    // 물보라: 노이즈 버스트 + 흩어지는 물방울
    const len = Math.ceil(c.sampleRate * 0.9);
    const buf = c.createBuffer(1, len, c.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 1.6);
    const src = c.createBufferSource(); src.buffer = buf;
    const hp = c.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.setValueAtTime(500, now);
    hp.frequency.exponentialRampToValueAtTime(2600, now + 0.7);
    const ng = c.createGain(); ng.gain.setValueAtTime(0.8, now); ng.gain.exponentialRampToValueAtTime(0.001, now + 0.85);
    src.connect(hp); hp.connect(ng); ng.connect(out); src.start(now);
    for (let i = 0; i < 7; i++) {
      const t0 = now + 0.12 + i * 0.07 + Math.random() * 0.03;
      const p = c.createOscillator(); p.type = 'sine';
      const f = 900 + Math.random() * 1400;
      p.frequency.setValueAtTime(f, t0);
      p.frequency.exponentialRampToValueAtTime(f * 1.8, t0 + 0.06);
      const pg = c.createGain(); pg.gain.setValueAtTime(0.0001, t0); pg.gain.exponentialRampToValueAtTime(0.18, t0 + 0.008); pg.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.09);
      p.connect(pg); pg.connect(out); p.start(t0); p.stop(t0 + 0.1);
    }
  }

  function preloadList() {
    const l = ['wawa_body_empty.webp', 'wawa_paws_overlay.webp', 'land_t1.webp', 'land_t2.webp', 'land_t3.webp', 'land_t1_paws.webp', 'land_t2_paws.webp', 'land_t3_paws.webp', 'bg_title_v07_sunset.webp'];
    for (let i = 1; i <= 8; i++) l.push('rod_part_r' + i + '.webp');
    return l.map(x => BASE + x + V);
  }

  return { drawIdleWawa, getIdleTip: () => lastIdleTip, drawLanding, duration, drawRodBent, rodEffect, rodTierOf, preloadList, creak, pang, SHEET };
})();
