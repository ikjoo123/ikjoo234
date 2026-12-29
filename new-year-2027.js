/*!
 * 2027 새해 테마 — 브롱코.xyz (2026 연말 ~ 2027 새해)
 * - 상단 "2027 새해 복 많이 받으세요" 배너(닫기 가능) + 은은한 눈송이·금빛 반짝이.
 * - index.html 맨 아래 "2027 새해 테마" 주석 한 줄에서만 불러옵니다.
 * - 그 한 줄만 지우면 원래 화면 그대로 돌아갑니다. (스타일·동작 모두 이 파일 하나에 들어 있음)
 * - 사진 업로드/다운로드/폴더 기능과 데이터는 전혀 건드리지 않습니다.
 */
(function () {
  'use strict';

  var BANNER_KEY = 'bronco-newyear2027-banner-dismissed';
  var STYLE_ID = 'newyear2027-style';
  var CANVAS_ID = 'newyear2027-fx';
  var reduceQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;

  var CSS = [
    /* 배경 위 은은한 새해 일출 빛 */
    'body.newyear2027-theme{background-image:radial-gradient(1100px 420px at 50% -140px,rgba(244,200,110,.30),rgba(244,200,110,0) 70%),radial-gradient(900px 360px at 100% -80px,rgba(55,89,215,.10),transparent 70%);background-repeat:no-repeat}',
    'body.newyear2027-theme .panel{border-color:#e9e1cf}',

    /* 은은한 눈송이·금빛 반짝이 캔버스 */
    '#' + CANVAS_ID + '{position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:9990;display:block}',

    /* 상단 새해 인사 배너 */
    '.newyear2027-banner{position:relative;overflow:hidden;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:4px 14px;width:100%;margin:0 0 16px;padding:12px 46px;border-radius:16px;background:linear-gradient(110deg,#131b45 0%,#23307a 42%,#8a6524 80%,#c9962f 100%);color:#fff6df;text-align:center;font-family:inherit;font-size:15px;font-weight:700;line-height:1.5;letter-spacing:-.01em;box-shadow:0 10px 26px rgba(19,27,69,.20),inset 0 1px 0 rgba(255,255,255,.24);animation:newyear2027-in .55s cubic-bezier(.2,.8,.25,1) both}',
    '.newyear2027-banner-text{word-break:keep-all}',
    '.newyear2027-banner-sub{font-size:13px;font-weight:500;color:rgba(255,246,223,.85);letter-spacing:.01em;word-break:keep-all}',
    '.newyear2027-banner::before{content:"";position:absolute;top:0;bottom:0;left:-40%;width:34%;background:linear-gradient(100deg,transparent,rgba(255,236,180,.22),transparent);transform:skewX(-18deg);animation:newyear2027-shine 5s ease-in-out 1.2s 2;pointer-events:none}',
    '.newyear2027-banner-close{position:absolute;top:50%;right:12px;transform:translateY(-50%);width:28px;height:28px;min-height:0;padding:0;border:0;border-radius:50%;background:rgba(255,255,255,.16);color:#fff6df;font-size:17px;font-weight:600;line-height:1;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:background .15s ease}',
    '.newyear2027-banner-close:hover{background:rgba(255,255,255,.32)}',
    '.newyear2027-banner-close:focus-visible{outline:2px solid #fff6df;outline-offset:2px}',
    '@keyframes newyear2027-in{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:none}}',
    '@keyframes newyear2027-shine{0%{left:-40%}100%{left:120%}}',

    '@media(max-width:560px){',
    '  .newyear2027-banner{padding:10px 40px;border-radius:14px;font-size:14px}',
    '  .newyear2027-banner-sub{display:none}',
    '  .newyear2027-banner-close{right:8px;width:24px;height:24px;font-size:15px}',
    '}',

    '@media(prefers-reduced-motion:reduce){',
    '  .newyear2027-banner{animation:none}',
    '  .newyear2027-banner::before{display:none;animation:none}',
    '  #' + CANVAS_ID + '{display:none}',
    '}'
  ].join('\n');

  function injectStyle() {
    if (document.getElementById(STYLE_ID)) return;
    var style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = CSS;
    (document.head || document.documentElement).appendChild(style);
  }

  /* ---------- 1. 상단 배너 ---------- */
  function addBanner() {
    if (!document.body || document.querySelector('.newyear2027-banner')) return;
    try {
      if (localStorage.getItem(BANNER_KEY) === '1') return;
    } catch (e) {}

    var banner = document.createElement('div');
    banner.className = 'newyear2027-banner';
    banner.setAttribute('role', 'region');
    banner.setAttribute('aria-label', '2027 새해 인사');

    var text = document.createElement('span');
    text.className = 'newyear2027-banner-text';
    text.textContent = '🎆 2027 새해 복 많이 받으세요 ✨';

    var sub = document.createElement('span');
    sub.className = 'newyear2027-banner-sub';
    sub.textContent = '새해에도 평안과 행복 가득하시길';

    var close = document.createElement('button');
    close.type = 'button';
    close.className = 'newyear2027-banner-close';
    close.setAttribute('aria-label', '새해 인사 배너 닫기');
    close.title = '배너 닫기';
    close.textContent = '×';
    close.addEventListener('click', function () {
      if (banner.parentNode) banner.parentNode.removeChild(banner);
      try { localStorage.setItem(BANNER_KEY, '1'); } catch (e) {}
    });

    banner.appendChild(text);
    banner.appendChild(sub);
    banner.appendChild(close);

    var host = document.querySelector('main');
    if (host) host.insertBefore(banner, host.firstChild);
    else document.body.insertBefore(banner, document.body.firstChild);
  }

  /* ---------- 2. 페이지 포인트 클래스 ---------- */
  function addAccentClass() {
    if (document.body) document.body.classList.add('newyear2027-theme');
  }

  /* ---------- 3. 눈송이·금빛 반짝이 ---------- */
  function startFx() {
    if (reduceQuery && reduceQuery.matches) return;
    if (document.getElementById(CANVAS_ID)) return;

    var canvas = document.createElement('canvas');
    canvas.id = CANVAS_ID;
    canvas.setAttribute('aria-hidden', 'true');
    document.body.appendChild(canvas);
    var ctx = canvas.getContext('2d');
    if (!ctx) return;

    var W = 0, H = 0, DPR = 1, flakes = [], rafId = 0, running = false, last = 0, clock = 0;
    var GOLD = '214,164,74';

    function rand(a, b) { return a + Math.random() * (b - a); }

    function makeFlake(initial) {
      var gold = Math.random() < 0.45;
      return {
        x: Math.random() * W,
        y: initial ? Math.random() * H : -10,
        r: gold ? rand(1.0, 2.2) : rand(1.2, 2.8),
        vy: gold ? rand(0.10, 0.32) : rand(0.22, 0.58),
        drift: rand(-0.22, 0.22),
        phase: Math.random() * Math.PI * 2,
        twinkle: rand(0.8, 2.2),
        alpha: gold ? rand(0.28, 0.52) : rand(0.55, 0.82),
        gold: gold
      };
    }

    function resize() {
      DPR = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = Math.round(W * DPR);
      canvas.height = Math.round(H * DPR);
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      var target = Math.max(12, Math.min(24, Math.round((W * H) / 70000)));
      while (flakes.length < target) flakes.push(makeFlake(true));
      if (flakes.length > target) flakes.length = target;
    }

    function drawFrame(dt) {
      var k = dt / 16.67;
      if (dt) clock += dt;
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < flakes.length; i++) {
        var f = flakes[i];
        if (dt) {
          f.y += f.vy * k;
          f.x += (f.drift + Math.sin(clock / 1200 + f.phase) * 0.16) * k;
          if (f.y > H + 8) { f.y = -8; f.x = Math.random() * W; }
          if (f.x < -8) f.x = W + 8;
          else if (f.x > W + 8) f.x = -8;
        }
        var tw = 0.78 + 0.22 * Math.sin(clock / 1000 * f.twinkle + f.phase);
        var a = f.alpha * tw;
        if (f.gold) {
          ctx.save();
          ctx.translate(f.x, f.y);
          ctx.globalAlpha = a;
          ctx.fillStyle = 'rgb(' + GOLD + ')';
          var s = f.r * 2.1;
          ctx.beginPath();
          ctx.moveTo(0, -s);
          ctx.quadraticCurveTo(0, 0, s, 0);
          ctx.quadraticCurveTo(0, 0, 0, s);
          ctx.quadraticCurveTo(0, 0, -s, 0);
          ctx.quadraticCurveTo(0, 0, 0, -s);
          ctx.fill();
          ctx.restore();
        } else {
          ctx.beginPath();
          ctx.globalAlpha = a;
          ctx.fillStyle = '#ffffff';
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = Math.min(1, a * 0.75);
          ctx.strokeStyle = 'rgb(132,152,196)';
          ctx.lineWidth = 0.7;
          ctx.stroke();
        }
      }
      ctx.globalAlpha = 1;
    }

    function loop(now) {
      if (!running) return;
      var dt = last ? Math.min(50, now - last) : 16.67;
      last = now;
      drawFrame(dt);
      rafId = requestAnimationFrame(loop);
    }

    function start() {
      if (running) return;
      running = true;
      last = 0;
      rafId = requestAnimationFrame(loop);
    }

    function stop() {
      running = false;
      if (rafId) cancelAnimationFrame(rafId);
      rafId = 0;
    }

    document.addEventListener('visibilitychange', function () {
      if (document.hidden) stop();
      else start();
    });

    var resizeTimer = 0;
    window.addEventListener('resize', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () {
        resize();
        if (!running) drawFrame(0);
      }, 150);
    });

    if (reduceQuery && reduceQuery.addEventListener) {
      reduceQuery.addEventListener('change', function () {
        if (reduceQuery.matches) {
          stop();
          if (canvas.parentNode) canvas.parentNode.removeChild(canvas);
        }
      });
    }

    resize();
    start();
  }

  function init() {
    injectStyle();
    addAccentClass();
    addBanner();
    startFx();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
