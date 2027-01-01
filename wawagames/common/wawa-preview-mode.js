/* 미리보기 전용: 미리보기 사본에만 끼워 넣는다. 본 서비스에는 넣지 않는다. */
(function () {
  'use strict';
  window.WAWA_PREVIEW = true;
  window.WAWA_CLOUD_API_URL = '';            // 계정·랭킹 서버 주소 끔 (기존 '' = 끔 규칙)
  try { sessionStorage.setItem('wawa_dev_on', '1'); } catch (e) {} // devOn(): 클라우드 저장·점수 업로드 차단
  // 랭킹 서버 및 랭킹 API 요청 자체를 차단한다(관리자 점수 삭제 포함).
  try {
    Object.defineProperty(window, 'WAWA_CLOUD_API_URL', { value: '', writable: false, configurable: false });
  } catch (e) {}
  function blocked(input) {
    try {
      var raw = (input && typeof input === 'object' && 'url' in input) ? input.url : String(input);
      var u = new URL(raw, location.href);
      if (u.hostname === 'wawa-ranking.apps.grok.bot' || /\.apps\.grok\.bot$/i.test(u.hostname)) return true;
      return /(?:^|\/)api\/(?:auth|scores|save|ranking|admin)(?:\/|$)/.test(u.pathname);
    } catch (e) { return false; }
  }
  var originalFetch = window.fetch;
  if (originalFetch) {
    window.fetch = function (input) {
      if (blocked(input)) return Promise.reject(new TypeError('Preview: ranking server disabled'));
      return originalFetch.apply(this, arguments);
    };
  }
  if (window.XMLHttpRequest) {
    var open = XMLHttpRequest.prototype.open;
    var send = XMLHttpRequest.prototype.send;
    XMLHttpRequest.prototype.open = function (method, url) {
      this.__wawaPreviewBlocked = blocked(url);
      return open.apply(this, arguments);
    };
    XMLHttpRequest.prototype.send = function () {
      if (this.__wawaPreviewBlocked) throw new DOMException('Preview: ranking server disabled', 'SecurityError');
      return send.apply(this, arguments);
    };
  }
  if (navigator.sendBeacon) {
    var beacon = navigator.sendBeacon;
    navigator.sendBeacon = function (url) {
      if (blocked(url)) return false;
      return beacon.apply(this, arguments);
    };
  }
  if (navigator.serviceWorker) {
    navigator.serviceWorker.register = function () {
      return Promise.reject(new Error('Preview: service workers disabled'));
    };
  }

  function keepDevFlag() {
    try { sessionStorage.setItem('wawa_dev_on', '1'); } catch (e) {}
  }
  document.addEventListener('DOMContentLoaded', keepDevFlag);
  window.addEventListener('load', keepDevFlag);
  window.addEventListener('pageshow', keepDevFlag);

  function banner() {
    if (document.getElementById('wawaPreviewBanner')) return;
    var b = document.createElement('div');
    b.id = 'wawaPreviewBanner';
    b.textContent = '미리보기 · 랭킹/클라우드 저장 꺼짐';
    b.style.cssText = 'position:fixed;left:0;right:0;top:0;z-index:2147483647;background:#c62828;color:#fff;font:bold 12px sans-serif;text-align:center;padding:3px 0;pointer-events:none;opacity:.9';
    (document.body || document.documentElement).appendChild(b);
  }
  if (document.body) banner(); else document.addEventListener('DOMContentLoaded', banner);
})();
