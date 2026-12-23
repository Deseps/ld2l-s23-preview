/* ==========================================================================
   LD2L CLIPPY DANCER — Simplistic 80%-Size Dancing Mascot (Zero Concierge)
   - Polished official LD2L graduation-cap + crimson crest (never flips!)
   - 80% scale (90x102 desktop, 72x82 mobile)
   - Cycles between 3 dances: Tassel Boogie, Hat-Tip Shuffle, Clippy Wiggle
   - Click to switch dance, drag to move, click tiny X to hide (with wake pill)
   ========================================================================== */
(function () {
  if (window.LD2L_CLIPPY_DANCER) return;

  var HIDE_KEY = 'ld2l_clippy_dancer_hidden_v1';
  var DANCES = [
    { id: 'boogie', label: 'Tassel Boogie',   mood: 'hyped',   duration: 3400 },
    { id: 'hattip', label: 'Hat-Tip Shuffle', mood: 'sassy',   duration: 3200 },
    { id: 'wiggle', label: 'Clippy Wiggle',   mood: 'curious', duration: 3000 }
  ];

  var CSS = [
    '.ld2l-dancer-layer{position:fixed;inset:0;pointer-events:none;z-index:95;overflow:visible}',
    '.ld2l-dancer-actor{position:fixed;left:0;top:0;width:90px;height:102px;pointer-events:auto;user-select:none;-webkit-user-select:none;touch-action:none;cursor:grab;will-change:transform;transform-origin:center bottom}',
    '.ld2l-dancer-actor.is-dragging{cursor:grabbing}',
    '.ld2l-dancer-actor.is-hidden{display:none}',
    '.ld2l-dancer-rig{position:relative;width:90px;height:102px;transform-origin:45px 92px;transition:transform .24s cubic-bezier(.22,.9,.36,1)}',
    '.ld2l-dancer-actor.lean-left .ld2l-dancer-rig{transform:rotate(-5.5deg)}',
    '.ld2l-dancer-actor.lean-right .ld2l-dancer-rig{transform:rotate(5.5deg)}',
    '.ld2l-dancer-svg{width:90px;height:102px;overflow:visible;display:block;filter:drop-shadow(0 6px 11px rgba(0,0,0,.38))}',
    '.ld2l-dancer-hide{position:absolute;top:-4px;right:-4px;width:20px;height:20px;border-radius:999px;border:1.5px solid rgba(153,213,201,.75);background:rgba(11,16,23,.92);color:#f8fafc;font:700 11px/1 system-ui,sans-serif;display:grid;place-items:center;cursor:pointer;opacity:0;transition:opacity .16s ease,transform .14s ease;z-index:3;padding:0}',
    '.ld2l-dancer-actor:hover .ld2l-dancer-hide,.ld2l-dancer-actor:focus-within .ld2l-dancer-hide{opacity:1}',
    '.ld2l-dancer-hide:hover{background:#b5301a;border-color:#fff;transform:scale(1.08)}',
    '.ld2l-dancer-tag{position:absolute;left:50%;bottom:-15px;transform:translateX(-50%);background:rgba(11,16,23,.88);color:#99d5c9;border:1px solid rgba(153,213,201,.45);border-radius:999px;padding:1px 7px;font:700 9px/1.3 ui-monospace,Consolas,monospace;white-space:nowrap;opacity:0;pointer-events:none;transition:opacity .16s ease}',
    '.ld2l-dancer-actor:hover .ld2l-dancer-tag{opacity:1}',
    '.ld2l-dancer-wake{position:fixed;right:14px;bottom:14px;z-index:95;pointer-events:auto;display:none;align-items:center;gap:5px;background:rgba(17,24,39,.92);color:#f8fafc;border:1.5px solid rgba(153,213,201,.65);border-radius:999px;padding:5px 10px;font:700 11px/1 system-ui,sans-serif;cursor:pointer;box-shadow:0 8px 20px rgba(0,0,0,.38)}',
    '.ld2l-dancer-wake.visible{display:inline-flex}',
    '.ld2l-dancer-wake:hover{background:#99d5c9;color:#0f172a}',
    '.ld2l-dancer-note{position:fixed;pointer-events:none;z-index:94;font-size:14px;font-weight:900;text-shadow:0 2px 5px rgba(0,0,0,.4);animation:ld-note-float 1.1s ease-out forwards}',
    '@keyframes ld-note-float{0%{opacity:0;transform:translate(0,0) scale(.6) rotate(-12deg)}20%{opacity:1;transform:translate(var(--nx,6px),-12px) scale(1.1) rotate(8deg)}100%{opacity:0;transform:translate(var(--nx2,18px),-46px) scale(.85) rotate(20deg)}}',
    '.ld-whole{transform-origin:70px 136px}',
    '.ld-hat-grp{transform-origin:48px 46px;transition:transform .2s ease}',
    '.ld-tassel{transform-origin:47px 26px}',
    '.ld-brow-l{transform-origin:58px 63px;transition:transform .18s ease}',
    '.ld-brow-r{transform-origin:86px 63px;transition:transform .18s ease}',
    '.ld-lid-l{transform-origin:58px 77px;transform:scaleY(0);transition:transform .08s ease}',
    '.ld-lid-r{transform-origin:86px 77px;transform:scaleY(0);transition:transform .08s ease}',
    '.ld-arm-l{transform-origin:31px 90px}',
    '.ld-arm-r{transform-origin:110px 90px}',
    '.ld-leg-l{transform-origin:55px 124px}',
    '.ld-leg-r{transform-origin:86px 124px}',
    '.ld-shadow{transform-origin:70px 150px}',
    '.ld2l-dancer-actor.is-blinking .ld-lid-l,.ld2l-dancer-actor.is-blinking .ld-lid-r{transform:scaleY(1)}',
    '.ld2l-dancer-actor[data-mood="curious"] .ld-brow-l{transform:translateY(-3.5px) rotate(-9deg)}',
    '.ld2l-dancer-actor[data-mood="curious"] .ld-brow-r{transform:translateY(1px) rotate(7deg)}',
    '.ld2l-dancer-actor[data-mood="hyped"] .ld-brow-l{transform:translateY(-4.5px) rotate(-12deg)}',
    '.ld2l-dancer-actor[data-mood="hyped"] .ld-brow-r{transform:translateY(-4.5px) rotate(12deg)}',
    '.ld2l-dancer-actor[data-mood="sassy"] .ld-brow-l{transform:translateY(2px) rotate(11deg)}',
    '.ld2l-dancer-actor[data-mood="sassy"] .ld-brow-r{transform:translateY(-4.5px) rotate(-8deg)}',
    '.ld2l-dancer-actor[data-anim="idle"] .ld-whole{animation:ld-idle-breathe 2.6s ease-in-out infinite}',
    '.ld2l-dancer-actor[data-anim="idle"] .ld-hat-grp{animation:ld-idle-hat 2.6s ease-in-out infinite}',
    '.ld2l-dancer-actor[data-anim="idle"] .ld-tassel{animation:ld-tassel-sway 2.8s ease-in-out infinite}',
    '@keyframes ld-idle-breathe{0%,100%{transform:translateY(0) scale(1,1)}50%{transform:translateY(-3.5px) scale(.988,1.02)}}',
    '@keyframes ld-idle-hat{0%,100%{transform:translateY(0) rotate(0deg)}50%{transform:translateY(-1.8px) rotate(-1.5deg)}}',
    '@keyframes ld-tassel-sway{0%,100%{transform:rotate(-6deg)}50%{transform:rotate(8deg)}}',
    '.ld2l-dancer-actor[data-anim="walk"] .ld-whole{animation:ld-walk-bounce .36s ease-in-out infinite}',
    '.ld2l-dancer-actor[data-anim="walk"] .ld-leg-l{animation:ld-walk-leg-l .36s ease-in-out infinite}',
    '.ld2l-dancer-actor[data-anim="walk"] .ld-leg-r{animation:ld-walk-leg-r .36s ease-in-out infinite}',
    '.ld2l-dancer-actor[data-anim="walk"] .ld-arm-l{animation:ld-walk-leg-r .36s ease-in-out infinite}',
    '.ld2l-dancer-actor[data-anim="walk"] .ld-arm-r{animation:ld-walk-leg-l .36s ease-in-out infinite}',
    '.ld2l-dancer-actor[data-anim="walk"] .ld-tassel{animation:ld-tassel-dance .36s ease-in-out infinite}',
    '.ld2l-dancer-actor[data-anim="walk"] .ld-shadow{animation:ld-shadow-hop .36s ease-in-out infinite}',
    '@keyframes ld-walk-bounce{0%,100%{transform:translateY(0) scale(1.03,.96)}50%{transform:translateY(-9px) scale(.96,1.05)}}',
    '@keyframes ld-walk-leg-l{0%,100%{transform:rotate(-26deg)}50%{transform:rotate(26deg)}}',
    '@keyframes ld-walk-leg-r{0%,100%{transform:rotate(26deg)}50%{transform:rotate(-26deg)}}',
    '@keyframes ld-tassel-dance{0%,100%{transform:rotate(-22deg)}50%{transform:rotate(24deg)}}',
    '@keyframes ld-shadow-hop{0%,100%{transform:scale(1);opacity:.42}50%{transform:scale(.74);opacity:.22}}',
    '.ld2l-dancer-actor[data-anim="boogie"] .ld-whole{animation:ld-boogie-body .52s cubic-bezier(.35,.05,.25,1) infinite}',
    '.ld2l-dancer-actor[data-anim="boogie"] .ld-hat-grp{animation:ld-boogie-hat .52s ease-in-out infinite}',
    '.ld2l-dancer-actor[data-anim="boogie"] .ld-tassel{animation:ld-tassel-dance .26s ease-in-out infinite}',
    '.ld2l-dancer-actor[data-anim="boogie"] .ld-arm-l{animation:ld-boogie-arm-l .52s ease-in-out infinite}',
    '.ld2l-dancer-actor[data-anim="boogie"] .ld-arm-r{animation:ld-boogie-arm-r .52s ease-in-out infinite}',
    '.ld2l-dancer-actor[data-anim="boogie"] .ld-leg-l{animation:ld-boogie-leg-l .52s ease-in-out infinite}',
    '.ld2l-dancer-actor[data-anim="boogie"] .ld-leg-r{animation:ld-boogie-leg-r .52s ease-in-out infinite}',
    '.ld2l-dancer-actor[data-anim="boogie"] .ld-shadow{animation:ld-shadow-hop .26s ease-in-out infinite}',
    '@keyframes ld-boogie-body{0%{transform:translateY(0) rotate(-7deg) scale(1.06,.93)}25%{transform:translateY(-12px) rotate(0deg) scale(.95,1.07)}50%{transform:translateY(0) rotate(7deg) scale(1.06,.93)}75%{transform:translateY(-12px) rotate(0deg) scale(.95,1.07)}100%{transform:translateY(0) rotate(-7deg) scale(1.06,.93)}}',
    '@keyframes ld-boogie-hat{0%,100%{transform:translateY(-1px) rotate(-6deg)}50%{transform:translateY(-5px) rotate(6deg)}}',
    '@keyframes ld-boogie-arm-l{0%,100%{transform:rotate(45deg)}50%{transform:rotate(-64deg)}}',
    '@keyframes ld-boogie-arm-r{0%,100%{transform:rotate(-64deg)}50%{transform:rotate(45deg)}}',
    '@keyframes ld-boogie-leg-l{0%,100%{transform:rotate(-18deg) translateY(0)}50%{transform:rotate(20deg) translateY(-4px)}}',
    '@keyframes ld-boogie-leg-r{0%,100%{transform:rotate(20deg) translateY(-4px)}50%{transform:rotate(-18deg) translateY(0)}}',
    '.ld2l-dancer-actor[data-anim="hattip"] .ld-whole{animation:ld-hattip-body 1.15s ease-in-out infinite}',
    '.ld2l-dancer-actor[data-anim="hattip"] .ld-hat-grp{animation:ld-hattip-hat 1.15s cubic-bezier(.22,.9,.3,1) infinite}',
    '.ld2l-dancer-actor[data-anim="hattip"] .ld-tassel{animation:ld-tassel-dance .42s ease-in-out infinite}',
    '.ld2l-dancer-actor[data-anim="hattip"] .ld-arm-l{animation:ld-hattip-arm 1.15s ease-in-out infinite}',
    '.ld2l-dancer-actor[data-anim="hattip"] .ld-arm-r{animation:ld-boogie-arm-r .58s ease-in-out infinite}',
    '.ld2l-dancer-actor[data-anim="hattip"] .ld-leg-l{animation:ld-shuffle-l .38s ease-in-out infinite}',
    '.ld2l-dancer-actor[data-anim="hattip"] .ld-leg-r{animation:ld-shuffle-r .38s ease-in-out infinite}',
    '@keyframes ld-hattip-body{0%,100%{transform:translateY(0) rotate(0deg)}35%{transform:translateY(-5px) rotate(5deg)}65%{transform:translateY(2px) rotate(-4deg)}}',
    '@keyframes ld-hattip-hat{0%,100%{transform:translate(0,0) rotate(0deg)}32%{transform:translate(-6px,-11px) rotate(-15deg)}58%{transform:translate(-3px,-12px) rotate(-8deg)}82%{transform:translate(0,-1px) rotate(-2deg)}}',
    '@keyframes ld-hattip-arm{0%,100%{transform:rotate(0deg)}35%{transform:rotate(96deg)}65%{transform:rotate(84deg)}}',
    '@keyframes ld-shuffle-l{0%,100%{transform:translateX(-4px) rotate(-16deg)}50%{transform:translateX(5px) rotate(16deg)}}',
    '@keyframes ld-shuffle-r{0%,100%{transform:translateX(5px) rotate(16deg)}50%{transform:translateX(-4px) rotate(-16deg)}}',
    '.ld2l-dancer-actor[data-anim="wiggle"] .ld-whole{animation:ld-wiggle-body .62s ease-in-out infinite}',
    '.ld2l-dancer-actor[data-anim="wiggle"] .ld-hat-grp{animation:ld-boogie-hat .32s ease-in-out infinite}',
    '.ld2l-dancer-actor[data-anim="wiggle"] .ld-tassel{animation:ld-tassel-dance .32s ease-in-out infinite}',
    '.ld2l-dancer-actor[data-anim="wiggle"] .ld-arm-l{animation:ld-wave-l .38s ease-in-out infinite}',
    '.ld2l-dancer-actor[data-anim="wiggle"] .ld-arm-r{animation:ld-wave-r .38s ease-in-out infinite}',
    '@keyframes ld-wiggle-body{0%,100%{transform:skewX(-8deg) scale(1.04,.96)}50%{transform:skewX(8deg) scale(.96,1.05)}}',
    '@keyframes ld-wave-l{0%,100%{transform:rotate(92deg)}50%{transform:rotate(126deg)}}',
    '@keyframes ld-wave-r{0%,100%{transform:rotate(-92deg)}50%{transform:rotate(-126deg)}}',
    '.ld2l-dancer-actor.is-dragging .ld-hat-grp{transform:translateY(-9px) rotate(-7deg)}',
    '.ld2l-dancer-actor.is-dragging .ld-leg-l{animation:ld-walk-leg-l .16s linear infinite}',
    '.ld2l-dancer-actor.is-dragging .ld-leg-r{animation:ld-walk-leg-r .16s linear infinite}',
    '.ld2l-dancer-actor.is-dragging .ld-arm-l{transform:rotate(112deg)}',
    '.ld2l-dancer-actor.is-dragging .ld-arm-r{transform:rotate(-112deg)}',
    '.ld2l-dancer-actor.is-dragging .ld-shadow{opacity:.12;transform:scale(.5)}',
    '@media (prefers-reduced-motion:reduce){.ld2l-dancer-actor *,.ld2l-dancer-note{animation-duration:.001ms!important;animation-iteration-count:1!important;transition-duration:.001ms!important}}',
    '@media (max-width:640px){.ld2l-dancer-actor,.ld2l-dancer-rig,.ld2l-dancer-svg{width:72px;height:82px}.ld2l-dancer-hide{opacity:1}}'
  ].join('\n');

  function injectCss() {
    if (document.getElementById('ld2l-dancer-css')) return;
    var s = document.createElement('style');
    s.id = 'ld2l-dancer-css';
    s.textContent = CSS;
    (document.head || document.documentElement).appendChild(s);
  }

  function buildSvg() {
    return (
      '<svg class="ld2l-dancer-svg" viewBox="0 0 140 160" role="img" aria-label="LD2L Dancing Mascot">' +
      '<defs>' +
      '<linearGradient id="ldCrimson" x1="0%" y1="0%" x2="100%" y2="100%">' +
      '<stop offset="0%" stop-color="#cf3c20"/><stop offset="55%" stop-color="#b22c17"/><stop offset="100%" stop-color="#871c0c"/>' +
      '</linearGradient>' +
      '<linearGradient id="ldHatTop" x1="0%" y1="0%" x2="100%" y2="100%">' +
      '<stop offset="0%" stop-color="#2c333c"/><stop offset="55%" stop-color="#15191f"/><stop offset="100%" stop-color="#090c10"/>' +
      '</linearGradient>' +
      '<linearGradient id="ldHatCap" x1="0%" y1="0%" x2="0%" y2="100%">' +
      '<stop offset="0%" stop-color="#20262e"/><stop offset="100%" stop-color="#0b0e13"/>' +
      '</linearGradient>' +
      '<linearGradient id="ldEye" x1="0%" y1="0%" x2="0%" y2="100%">' +
      '<stop offset="0%" stop-color="#ffffff"/><stop offset="82%" stop-color="#f1f5f9"/><stop offset="100%" stop-color="#cbd5e1"/>' +
      '</linearGradient>' +
      '</defs>' +
      '<ellipse class="ld-shadow" cx="70" cy="150" rx="33" ry="7" fill="rgba(0,0,0,0.36)"/>' +
      '<g class="ld-whole">' +
      '<g class="ld-leg-l"><path d="M56 122 C54 132 53 138 52 142" fill="none" stroke="#18202a" stroke-width="5.2" stroke-linecap="round"/><ellipse cx="48" cy="144" rx="9.5" ry="5" fill="#1e293b" stroke="#99d5c9" stroke-width="1.6"/><path d="M40 145.5 H55" stroke="#f8fafc" stroke-width="1.5" stroke-linecap="round"/></g>' +
      '<g class="ld-leg-r"><path d="M85 122 C87 132 88 138 89 142" fill="none" stroke="#18202a" stroke-width="5.2" stroke-linecap="round"/><ellipse cx="93" cy="144" rx="9.5" ry="5" fill="#1e293b" stroke="#99d5c9" stroke-width="1.6"/><path d="M86 145.5 H101" stroke="#f8fafc" stroke-width="1.5" stroke-linecap="round"/></g>' +
      '<g class="ld-arm-l"><path d="M33 90 C21 92 15 84 13 74" fill="none" stroke="#18202a" stroke-width="5" stroke-linecap="round"/><circle cx="12" cy="71" r="5.8" fill="#ffffff" stroke="#18202a" stroke-width="2"/><circle cx="8" cy="67" r="2.1" fill="#ffffff" stroke="#18202a" stroke-width="1.3"/></g>' +
      '<g class="ld-arm-r"><path d="M108 90 C120 92 126 84 128 74" fill="none" stroke="#18202a" stroke-width="5" stroke-linecap="round"/><circle cx="129" cy="71" r="5.8" fill="#ffffff" stroke="#18202a" stroke-width="2"/><circle cx="133" cy="67" r="2.1" fill="#ffffff" stroke="#18202a" stroke-width="1.3"/></g>' +
      '<g class="ld-body-grp">' +
      '<path d="M32 47 L45 45 L58 48 L74 44 L90 47 L104 44 L111 48 L113 64 L111 80 L114 98 L111 118 L109 125 L94 126 L77 124 L61 127 L45 124 L33 125 L30 109 L32 93 L29 76 L32 60 Z" fill="url(#ldCrimson)" stroke="#5c1409" stroke-width="2.3" stroke-linejoin="round"/>' +
      '<path d="M37 50 L105 48 L107 57 L36 59 Z" fill="rgba(255,220,190,0.13)"/>' +
      '<polygon points="83,55 103,53 99,72" fill="#fff8f0" opacity="0.93" stroke="#7a1b0e" stroke-width="1.2" stroke-linejoin="round"/>' +
      '<polygon points="40,96 56,115 39,116" fill="#fff8f0" opacity="0.93" stroke="#7a1b0e" stroke-width="1.2" stroke-linejoin="round"/>' +
      '<path d="M47 68 L102 103 L95 116 L40 80 Z" fill="#fff8f0" opacity="0.90" stroke="#7a1b0e" stroke-width="1.2" stroke-linejoin="round"/>' +
      '<g class="ld-face">' +
      '<ellipse cx="58" cy="77" rx="12" ry="15.2" fill="url(#ldEye)" stroke="#111827" stroke-width="2.6"/>' +
      '<g class="ld-pupil-l"><ellipse cx="60" cy="78" rx="5.4" ry="6.9" fill="#0b1017"/><circle cx="62" cy="74.6" r="2.2" fill="#ffffff"/><circle cx="58.2" cy="81.2" r="1.05" fill="rgba(255,255,255,0.75)"/></g>' +
      '<ellipse class="ld-lid-l" cx="58" cy="77" rx="12.5" ry="15.6" fill="#a82a16" stroke="#111827" stroke-width="2"/>' +
      '<ellipse cx="86" cy="77" rx="12" ry="15.2" fill="url(#ldEye)" stroke="#111827" stroke-width="2.6"/>' +
      '<g class="ld-pupil-r"><ellipse cx="88" cy="78" rx="5.4" ry="6.9" fill="#0b1017"/><circle cx="90" cy="74.6" r="2.2" fill="#ffffff"/><circle cx="86.2" cy="81.2" r="1.05" fill="rgba(255,255,255,0.75)"/></g>' +
      '<ellipse class="ld-lid-r" cx="86" cy="77" rx="12.5" ry="15.6" fill="#a82a16" stroke="#111827" stroke-width="2"/>' +
      '<path class="ld-brow-l" d="M44 60 Q58 52 70 60" fill="none" stroke="#111827" stroke-width="4.6" stroke-linecap="round"/>' +
      '<path class="ld-brow-r" d="M74 60 Q86 52 100 60" fill="none" stroke="#111827" stroke-width="4.6" stroke-linecap="round"/>' +
      '</g></g>' +
      '<g class="ld-hat-grp">' +
      '<path d="M24 47 C22 57 26 67 34 72 L75 45 C69 37 56 32 42 34 Z" fill="url(#ldHatCap)" stroke="#05070a" stroke-width="1.8" stroke-linejoin="round"/>' +
      '<path d="M29 66 Q51 54 71 42" fill="none" stroke="rgba(255,255,255,0.16)" stroke-width="1.4" stroke-linecap="round"/>' +
      '<polygon points="5,55 43,22 89,9 60,42" fill="url(#ldHatTop)" stroke="#05070a" stroke-width="1.9" stroke-linejoin="round"/>' +
      '<path d="M10 53 L43 24 L85 12" fill="none" stroke="rgba(255,255,255,0.32)" stroke-width="1.7" stroke-linecap="round"/>' +
      '<path d="M60 42 L88 10" fill="none" stroke="rgba(153,213,201,0.28)" stroke-width="1.2" stroke-linecap="round"/>' +
      '<g class="ld-tassel">' +
      '<circle cx="47" cy="26" r="4.4" fill="#ffffff" stroke="#1e293b" stroke-width="1.4"/>' +
      '<circle cx="47" cy="26" r="1.5" fill="#334155"/>' +
      '<path d="M48 26 C59 23 68 23 73 29 C77 34 79 41 81 47" fill="none" stroke="#ffffff" stroke-width="4.2" stroke-linecap="round"/>' +
      '<rect x="77" y="45" width="8" height="4.8" rx="2.2" fill="#e2e8f0" stroke="#1e293b" stroke-width="1.2"/>' +
      '<path d="M77.8 49.5 L74.8 61.5 C78.4 63.6 83.6 63.2 87 60.2 L83.8 49.5 Z" fill="#ffffff" stroke="#1e293b" stroke-width="1.2" stroke-linejoin="round"/>' +
      '<path d="M79.5 51 L78.5 61 M82 51 L83.2 60.8" stroke="#cbd5e1" stroke-width="1.1" stroke-linecap="round"/>' +
      '</g></g></g></svg>'
    );
  }

  var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hidden = false;
  try { hidden = localStorage.getItem(HIDE_KEY) === '1'; } catch (_) {}

  var x = 0, y = 0, moving = false, dragging = false, dragMoved = false;
  var dragOffX = 0, dragOffY = 0, danceIdx = 0;
  var danceTimer = null, cycleTimer = null, noteTimer = null, rafId = null;
  var layer, actor, tagEl, wakeBtn, pupilL, pupilR;

  function size() {
    return window.innerWidth <= 640 ? { w: 72, h: 82 } : { w: 90, h: 102 };
  }

  function bounds() {
    var s = size();
    return {
      minX: 12,
      maxX: Math.max(24, window.innerWidth - s.w - 16),
      minY: window.innerWidth <= 900 ? 60 : 18,
      maxY: Math.max(36, window.innerHeight - s.h - 24)
    };
  }

  function clamp(nx, ny) {
    var b = bounds();
    return { x: Math.max(b.minX, Math.min(b.maxX, nx)), y: Math.max(b.minY, Math.min(b.maxY, ny)) };
  }

  function renderPos(lean) {
    if (!actor) return;
    actor.style.transform = 'translate3d(' + Math.round(x) + 'px,' + Math.round(y) + 'px,0)';
    actor.classList.toggle('lean-left', lean === 'left');
    actor.classList.toggle('lean-right', lean === 'right');
  }

  function spawnNote() {
    if (reducedMotion || hidden || !layer) return;
    var glyphs = ['♪', '♫', '✦'];
    var colors = ['#99d5c9', '#fde68a', '#fb923c', '#ffffff'];
    var el = document.createElement('div');
    el.className = 'ld2l-dancer-note';
    el.textContent = glyphs[Math.floor(Math.random() * glyphs.length)];
    el.style.color = colors[Math.floor(Math.random() * colors.length)];
    var s = size();
    el.style.left = Math.round(x + s.w * 0.25 + Math.random() * s.w * 0.5) + 'px';
    el.style.top = Math.round(y + 6 + Math.random() * 18) + 'px';
    el.style.setProperty('--nx', Math.round(Math.random() * 22 - 11) + 'px');
    el.style.setProperty('--nx2', Math.round(Math.random() * 44 - 22) + 'px');
    layer.appendChild(el);
    setTimeout(function () { el.remove(); }, 1150);
  }

  function playDance(specificId) {
    if (hidden || !actor) return;
    clearTimeout(danceTimer);
    clearInterval(noteTimer);
    var d = specificId
      ? (DANCES.find(function (item) { return item.id === specificId; }) || DANCES[0])
      : DANCES[danceIdx++ % DANCES.length];

    moving = false;
    actor.dataset.anim = d.id;
    actor.dataset.mood = d.mood;
    renderPos('');
    if (tagEl) tagEl.textContent = '♪ ' + d.label;

    spawnNote();
    noteTimer = setInterval(spawnNote, 580);
    danceTimer = setTimeout(function () {
      clearInterval(noteTimer);
      if (!moving && !dragging && actor) {
        actor.dataset.anim = 'idle';
        actor.dataset.mood = 'curious';
        if (tagEl) tagEl.textContent = 'Click to dance';
      }
    }, d.duration);
  }

  function hopToSpot() {
    if (hidden || dragging || reducedMotion) return;
    var b = bounds();
    var spots = [
      { x: b.maxX - 8, y: b.maxY - 6 },
      { x: b.maxX - 10, y: b.minY + (b.maxY - b.minY) * 0.42 },
      { x: b.maxX - 10, y: b.minY + 14 },
      { x: b.minX + (b.maxX - b.minX) * 0.55, y: b.maxY - 6 },
      { x: b.maxX - 170, y: b.maxY - 8 }
    ];
    var far = spots.filter(function (pt) { return Math.hypot(pt.x - x, pt.y - y) > 110; });
    var pick = (far.length ? far : spots)[Math.floor(Math.random() * (far.length ? far.length : spots.length))];
    var dest = clamp(pick.x, pick.y);

    if (rafId) cancelAnimationFrame(rafId);
    var sx = x, sy = y, dx = dest.x - sx, dy = dest.y - sy;
    var dist = Math.hypot(dx, dy);
    if (dist < 6) { playDance(); return; }

    var dur = Math.max(900, Math.min(2200, dist * 4.2));
    var t0 = performance.now();
    var lean = dx < -10 ? 'left' : (dx > 10 ? 'right' : '');
    moving = true;
    actor.dataset.anim = 'walk';
    actor.dataset.mood = 'hyped';

    function step(now) {
      if (dragging || hidden) { moving = false; renderPos(''); return; }
      var t = Math.min(1, (now - t0) / dur);
      var ease = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      var hop = Math.sin(t * Math.PI * Math.max(2, Math.round(dist / 70))) * -4.5;
      x = sx + dx * ease;
      y = sy + dy * ease + hop;
      renderPos(lean);
      if (t < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        x = dest.x; y = dest.y; moving = false; renderPos('');
        playDance();
      }
    }
    rafId = requestAnimationFrame(step);
  }

  function scheduleCycle() {
    clearTimeout(cycleTimer);
    if (hidden || reducedMotion) return;
    cycleTimer = setTimeout(function () {
      if (!hidden && !dragging && !moving) {
        if (Math.random() < 0.45) hopToSpot();
        else playDance();
      }
      scheduleCycle();
    }, 6200 + Math.random() * 3800);
  }

  function setHidden(val) {
    hidden = Boolean(val);
    try { localStorage.setItem(HIDE_KEY, hidden ? '1' : '0'); } catch (_) {}
    if (actor) actor.classList.toggle('is-hidden', hidden);
    if (wakeBtn) wakeBtn.classList.toggle('visible', hidden);
    if (hidden) {
      clearTimeout(danceTimer);
      clearTimeout(cycleTimer);
      clearInterval(noteTimer);
      if (rafId) cancelAnimationFrame(rafId);
    } else {
      var c = clamp(x, y); x = c.x; y = c.y; renderPos('');
      playDance('hattip');
      scheduleCycle();
    }
  }

  function mount() {
    injectCss();
    layer = document.createElement('div');
    layer.className = 'ld2l-dancer-layer';
    layer.id = 'ld2lDancerLayer';

    actor = document.createElement('div');
    actor.className = 'ld2l-dancer-actor';
    actor.id = 'ld2lDancerActor';
    actor.setAttribute('role', 'button');
    actor.setAttribute('tabindex', '0');
    actor.setAttribute('aria-label', 'LD2L dancing mascot — click to switch dance or drag to move');
    actor.dataset.anim = 'idle';
    actor.dataset.mood = 'curious';
    actor.innerHTML =
      '<div class="ld2l-dancer-rig">' + buildSvg() + '</div>' +
      '<button type="button" class="ld2l-dancer-hide" id="ld2lDancerHide" title="Hide mascot" aria-label="Hide LD2L mascot">✕</button>' +
      '<div class="ld2l-dancer-tag" id="ld2lDancerTag">Click to dance</div>';

    wakeBtn = document.createElement('button');
    wakeBtn.type = 'button';
    wakeBtn.className = 'ld2l-dancer-wake';
    wakeBtn.id = 'ld2lDancerWake';
    wakeBtn.title = 'Show LD2L dancing mascot';
    wakeBtn.textContent = '🎓 Show Mascot';
    wakeBtn.addEventListener('click', function () { setHidden(false); });

    layer.appendChild(actor);
    layer.appendChild(wakeBtn);
    document.body.appendChild(layer);

    tagEl = actor.querySelector('#ld2lDancerTag');
    pupilL = actor.querySelector('.ld-pupil-l');
    pupilR = actor.querySelector('.ld-pupil-r');

    var hideBtn = actor.querySelector('#ld2lDancerHide');
    hideBtn.addEventListener('pointerdown', function (e) { e.stopPropagation(); });
    hideBtn.addEventListener('click', function (e) { e.stopPropagation(); setHidden(true); });

    var startX = 0, startY = 0;
    actor.addEventListener('pointerdown', function (e) {
      if (e.button !== 0) return;
      dragging = true; dragMoved = false; moving = false;
      if (rafId) cancelAnimationFrame(rafId);
      startX = e.clientX; startY = e.clientY;
      dragOffX = e.clientX - x; dragOffY = e.clientY - y;
      actor.setPointerCapture(e.pointerId);
      actor.classList.add('is-dragging');
    });
    actor.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      if (Math.hypot(e.clientX - startX, e.clientY - startY) > 6) dragMoved = true;
      var p = clamp(e.clientX - dragOffX, e.clientY - dragOffY);
      x = p.x; y = p.y; renderPos('');
    });
    function endDrag(e) {
      if (!dragging) return;
      dragging = false;
      actor.classList.remove('is-dragging');
      try { actor.releasePointerCapture(e.pointerId); } catch (_) {}
      playDance();
    }
    actor.addEventListener('pointerup', endDrag);
    actor.addEventListener('pointercancel', endDrag);
    actor.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); playDance(); }
    });

    // Live cursor eye-tracking & natural blinking
    window.addEventListener('mousemove', function (e) {
      if (hidden || !pupilL || !pupilR) return;
      var s = size();
      var dx = e.clientX - (x + s.w * 0.5);
      var dy = e.clientY - (y + s.h * 0.48);
      var ang = Math.atan2(dy, dx);
      var dist = Math.min(3.8, Math.hypot(dx, dy) / 36);
      var tf = 'translate(' + (Math.cos(ang) * dist).toFixed(2) + 'px,' + (Math.sin(ang) * dist * 1.15).toFixed(2) + 'px)';
      pupilL.style.transform = tf;
      pupilR.style.transform = tf;
    }, { passive: true });

    (function blink() {
      setTimeout(function () {
        if (!hidden && actor) {
          actor.classList.add('is-blinking');
          setTimeout(function () { if (actor) actor.classList.remove('is-blinking'); }, 130);
        }
        blink();
      }, 2600 + Math.random() * 3400);
    })();

    var b = bounds();
    x = b.maxX - 8;
    y = b.maxY - 6;
    renderPos('');
    setHidden(hidden);

    window.addEventListener('resize', function () {
      var p = clamp(x, y); x = p.x; y = p.y; renderPos('');
    });
  }

  window.LD2L_CLIPPY_DANCER = {
    dance: playDance,
    hide: function () { setHidden(true); },
    show: function () { setHidden(false); }
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})();
