/* C:US — Convenience Store Adventure
 * Screens: start → character select → character detail (webtoon comic page)
 */
(function () {
  'use strict';

  const CHARS = window.CUS_CHARACTERS;
  const $ = (sel, root = document) => root.querySelector(sel);

  /* ------------------------------------------------------------------
   * Full-bleed stage: the stage takes the window's aspect ratio so it
   * fills the screen edge to edge (no bars). The 1440 × 900 design frame
   * always fits inside it; the extra room goes to backgrounds and bars.
   * ------------------------------------------------------------------ */
  const DESIGN_W = 1440, DESIGN_H = 900;
  const stage = $('#stage');
  function fit() {
    const vw = window.innerWidth, vh = window.innerHeight;
    const ar = vw / vh;
    const W = Math.max(DESIGN_W, DESIGN_H * ar);   // wider screens → extra width
    const H = Math.max(DESIGN_H, DESIGN_W / ar);   // taller screens → extra height
    stage.style.setProperty('--W', W.toFixed(2));
    stage.style.setProperty('--H', H.toFixed(2));
    stage.style.setProperty('--scale', (vw / W).toFixed(5));
  }
  window.addEventListener('resize', fit);
  fit();

  /* full-screen toggle (button or F key) */
  const root = document.documentElement;
  function toggleFull() {
    if (!document.fullscreenElement) (root.requestFullscreen || root.webkitRequestFullscreen).call(root);
    else (document.exitFullscreen || document.webkitExitFullscreen).call(document);
  }
  $('#btn-full').addEventListener('click', toggleFull);
  document.addEventListener('keydown', e => { if ((e.key === 'f' || e.key === 'F') && !e.metaKey && !e.ctrlKey) toggleFull(); });
  document.addEventListener('fullscreenchange', () => { root.classList.toggle('is-full', !!document.fullscreenElement); fit(); });

  /* ------------------------------------------------------------------
   * Screen switching
   * ------------------------------------------------------------------ */
  const screens = {
    start: $('#screen-start'),
    select: $('#screen-select'),
    detail: $('#screen-detail')
  };
  let current = 'start';
  function show(name) {
    const rp = document.getElementById('real-panel');   // switching screens always closes TRY IT FOR REAL
    if (rp) { rp.classList.remove('is-on'); rp.setAttribute('aria-hidden', 'true'); }
    if (name === current) return;
    screens[current].classList.remove('is-active');
    screens[name].classList.add('is-active');
    current = name;
    syncMusic();
  }

  /* ------------------------------------------------------------------
   * Background music — "Kids Playful" by The_Mountain (default) / "Cute Music" by danyvin
   * (cream bread combo: CUS_SHOPS[key].music), both Pixabay Content License —
   * loops softly while playing a character (shop → pay → make → sip / eat),
   * stops on the start / character-select screens; M or the ♪ button mutes
   * ------------------------------------------------------------------ */
  const PLAY_SCREENS = ['chat', 'shop', 'pay', 'make', 'sip', 'eat', 'cook', 'meal', 'story', 'mixcook'];
  const BGM_VOL = .28;
  const BGM_DEFAULT = 'sound/kids-playful.mp3';
  const bgm = new Audio(BGM_DEFAULT);
  bgm.loop = true; bgm.preload = 'auto'; bgm.volume = 0;
  let bgmSrc = BGM_DEFAULT;
  function setTrack(src) {             // each combo can bring its own song; switching restarts from the top
    src = src || BGM_DEFAULT;
    if (src === bgmSrc) return;
    bgmSrc = src;
    clearInterval(fadeTimer);
    bgm.pause(); bgm.volume = 0;
    bgm.src = src; bgm.load();
  }
  let muted = false;
  try { muted = localStorage.getItem('cus-muted') === '1'; } catch (e) { /* storage blocked */ }
  let fadeTimer = 0;
  function fadeTo(target, ms, then) {
    clearInterval(fadeTimer);
    const step = (target - bgm.volume) / Math.max(1, ms / 40);
    fadeTimer = setInterval(() => {
      const v = bgm.volume + step;
      if ((step >= 0 && v >= target) || (step < 0 && v <= target)) {
        bgm.volume = Math.max(0, Math.min(1, target)); clearInterval(fadeTimer); if (then) then();
      } else bgm.volume = Math.max(0, Math.min(1, v));
    }, 40);
  }
  function syncMusic() {
    const want = PLAY_SCREENS.includes(current) && !muted;
    const btn = document.getElementById('btn-mute');
    if (btn) btn.classList.toggle('is-playing', want);
    if (want) {
      if (bgm.paused) { bgm.volume = 0; bgm.play().then(() => fadeTo(BGM_VOL, 900)).catch(() => { /* needs a tap first */ }); }
      else fadeTo(BGM_VOL, 400);
    } else if (!bgm.paused) {
      fadeTo(0, 600, () => {
        bgm.pause();
        if (!PLAY_SCREENS.includes(current)) bgm.currentTime = 0;   // a new character starts the song from the top
      });
    }
  }
  function toggleMute() {
    muted = !muted;
    try { localStorage.setItem('cus-muted', muted ? '1' : '0'); } catch (e) { /* storage blocked */ }
    document.documentElement.classList.toggle('is-muted', muted);
    syncMusic();
  }
  document.documentElement.classList.toggle('is-muted', muted);
  document.getElementById('btn-mute').addEventListener('click', toggleMute);
  document.addEventListener('keydown', e => { if ((e.key === 'm' || e.key === 'M') && !e.metaKey && !e.ctrlKey) toggleMute(); });

  // drifting leaves on the first screen (mostly from the tree at top-left)
  (function buildLeaves() {
    const box = $('#leaves');
    if (!box) return;
    const colors = ['#8DC26F', '#6FAE4E', '#B5D96B', '#E8D36A', '#A3CF5C'];
    const rnd = (a, b) => a + Math.random() * (b - a);
    for (let k = 0; k < 34; k++) {
      const leaf = document.createElement('span');
      leaf.className = 'leaf';
      const fromTree = k < 20;
      leaf.style.setProperty('--x', (fromTree ? rnd(-4, 28) : rnd(20, 95)).toFixed(1) + '%');
      leaf.style.setProperty('--dx', rnd(300, 900).toFixed(0) + 'px');
      leaf.style.setProperty('--rot', rnd(360, 1080).toFixed(0) + 'deg');
      leaf.style.setProperty('--d', rnd(7, 13).toFixed(1) + 's');
      leaf.style.setProperty('--sw', rnd(.9, 2.2).toFixed(2) + 's');
      leaf.style.setProperty('--delay', (-rnd(0, 13)).toFixed(1) + 's');
      leaf.style.setProperty('--s', rnd(10, 24).toFixed(0) + 'px');
      leaf.style.setProperty('--c', colors[k % colors.length]);
      leaf.appendChild(document.createElement('i'));
      box.appendChild(leaf);
    }
  })();

  // first screen: play the comic intro once, then a camera-dive exit
  const startScreen = screens.start;
  startScreen.classList.add('is-intro');
  /* ---- sound: store door chime + sliding-door whoosh (Web Audio, no files needed) ---- */
  let audioCtx = null;
  function ctx() {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    return audioCtx;
  }
  function chime(at) {           // two-tone "ding-dong" doorbell
    const ac = ctx(), t0 = ac.currentTime + (at || 0);
    [[659.25, 0], [523.25, .32]].forEach(([freq, dt]) => {
      [1, 2.01, 3.02].forEach((h, i) => {   // a few soft partials → bell-like
        const o = ac.createOscillator(), g = ac.createGain();
        o.type = 'sine'; o.frequency.value = freq * h;
        const peak = [.22, .06, .025][i];
        g.gain.setValueAtTime(0, t0 + dt);
        g.gain.linearRampToValueAtTime(peak, t0 + dt + .012);
        g.gain.exponentialRampToValueAtTime(.0001, t0 + dt + 1.4 - i * .3);
        o.connect(g).connect(ac.destination);
        o.start(t0 + dt); o.stop(t0 + dt + 1.5);
      });
    });
  }
  function whoosh(at, dur) {     // filtered noise for the sliding glass doors
    const ac = ctx(), t0 = ac.currentTime + (at || 0);
    const len = Math.floor(ac.sampleRate * dur);
    const buf = ac.createBuffer(1, len, ac.sampleRate), data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    const src = ac.createBufferSource(); src.buffer = buf;
    const bp = ac.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = .8;
    bp.frequency.setValueAtTime(500, t0); bp.frequency.linearRampToValueAtTime(1400, t0 + dur);
    const g = ac.createGain();
    g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(.09, t0 + dur * .4); g.gain.linearRampToValueAtTime(0, t0 + dur);
    src.connect(bp).connect(g).connect(ac.destination);
    src.start(t0); src.stop(t0 + dur);
  }

  // LET'S GO → the store's automatic doors slide shut, the chime rings, then open onto character select
  const doorFx = $('#door-fx');
  let doorBusy = false;
  $('#btn-start').addEventListener('click', () => {
    if (doorBusy) return;
    doorBusy = true;
    doorFx.className = 'door-fx is-closing';
    try { whoosh(0, .55); chime(.5); whoosh(1.05, .75); } catch (e) { /* audio blocked: ignore */ }
    setTimeout(() => {
      // swap screens instantly while the doors are shut
      screens.select.style.transition = screens.start.style.transition = 'none';
      show('select');
      void screens.select.offsetWidth;
      screens.select.style.transition = screens.start.style.transition = '';
      doorFx.className = 'door-fx is-closed';
    }, 620);
    setTimeout(() => { doorFx.className = 'door-fx is-opening'; }, 1050);
    setTimeout(() => { doorFx.className = 'door-fx'; doorBusy = false; }, 1900);
  });

  /* ------------------------------------------------------------------
   * Character select cards (hover: lift, pop-out, SFX + stickers)
   * ------------------------------------------------------------------ */
  const row = $('#card-row');
  CHARS.forEach((c, i) => {
    const s = c.select;
    const card = document.createElement('div');
    card.className = 'card card-' + c.key;
    card.tabIndex = 0;
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', 'Meet ' + c.name.toLowerCase());
    card.style.left = (i * 332) + 'px';
    card.style.setProperty('--tone', c.tone);
    card.style.setProperty('--wx', s.wrap.x + 'px');
    card.style.setProperty('--wy', s.wrap.y + 'px');
    card.style.setProperty('--wr', (-s.wrap.r) + 'deg'); // Figma rotates counter-clockwise

    const stk = (st) => `<img class="stk" src="img/stickers/${st.src}.webp" alt=""
        style="--x:${st.x}px;--y:${st.y}px;--w:${st.w}px;--h:${st.h}px;--r:${-st.r}deg">`;
    const inPanel = s.stickers.filter(st => st.src === 'clock');
    const outside = s.stickers.filter(st => st.src !== 'clock');
    const panelStickers = inPanel.map(st => stk({ ...st, y: st.y - 30 - 5 })).join('');

    card.innerHTML = `
      <div class="wrap">
        <div class="wpanel">${panelStickers}</div>
        <img class="cut" src="${c.img}" alt="${c.name}">
        <div class="sfx" style="--x:${s.sfx.x}px;--y:${s.sfx.y}px;--fs:${s.sfx.size}px;--r:${-s.sfx.r}deg">${s.sfx.text}</div>
        <div class="plate">${c.name}</div>
        ${outside.map(stk).join('')}
      </div>`;
    const go = () => openDetail(i, true);
    card.addEventListener('click', go);
    card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
    row.appendChild(card);
  });

  /* ------------------------------------------------------------------
   * Character detail
   * ------------------------------------------------------------------ */
  const detail = screens.detail;
  const el = {
    art: $('#panel-a-art'), bg: $('#panel-a-bg'), cut: $('#cutout'), plate: $('#name-plate'),
    tone: $('#panel-b-tone'), crav: $('#cravings'), desc: $('#description'),
    bubble: $('#bubble'), bubbleText: $('#bubble-text'), tail: $('#tail-path'),
    pagerNum: $('#pager-num'), dots: detail.querySelectorAll('.pager-pill .dots i'),
    cta: $('#cta'), ctaHint: $('#cta-hint'), ctaHit: $('#cta-hit'), toast: $('#toast')
  };
  let idx = 0;
  let busy = false;

  // preload images so the entrance never shows an empty panel
  CHARS.forEach(c => { [c.bg, c.img].forEach(src => { const im = new Image(); im.src = src; }); });

  function fill(c, i) {
    detail.style.setProperty('--tone', c.tone);
    detail.style.setProperty('--dots', c.toneDots);
    detail.style.setProperty('--combo-dots', c.comboDots);
    el.bg.src = c.bg;
    el.cut.src = c.img;
    el.cut.alt = c.name;
    Object.assign(el.cut.style, { left: c.cut.x + 'px', top: c.cut.y + 'px', width: c.cut.w + 'px', height: c.cut.h + 'px' });
    el.plate.textContent = c.name;
    el.plate.style.width = c.plateW + 'px';
    el.crav.textContent = c.cravings;
    el.crav.style.fontSize = c.cravSize + 'px';
    el.desc.textContent = c.desc;

    // speech bubble + tail
    const b = c.bubble;
    Object.assign(el.bubble.style, { left: b.x + 'px', top: b.y + 'px', width: b.w + 'px', height: b.h + 'px' });
    el.bubbleText.style.width = b.tw + 'px';
    el.bubbleText.textContent = b.text;
    el.tail.setAttribute('d', tailPath(c.tail));
    $('#bubble-wrap').style.transformOrigin = c.tail.tip[0] + 'px ' + c.tail.tip[1] + 'px';

    // combo texts (a character may have just one combo → one wide panel)
    combo.single = c.combos.length === 1;
    $('#combo').classList.toggle('is-single', combo.single);
    ['#t1', '#t2'].forEach((id, k) => {
      const t = $(id), cb = c.combos[k];
      $('.ttl', t).textContent = cb ? cb.title : '';
      $('.ttl', t).style.fontSize = cb ? cb.size + 'px' : '';
      $('.sub', t).textContent = cb ? cb.sub : '';
    });

    // pager
    el.pagerNum.textContent = String(i + 1).padStart(2, '0');
    el.dots.forEach((d, k) => d.classList.toggle('is-on', k === i));

    // reset the choice: nothing picked, CTA locked
    combo.sel = null; combo.hov = null;
    combo.b = combo.target = bFor(null, null);
    renderCombo();
    setCTA(false);
  }

  function tailPath(t) {
    const [bx, by] = t.base, [tx, ty] = t.tip;
    const ang = Math.atan2(ty - by, tx - bx) + Math.PI / 2;
    const dx = Math.cos(ang) * t.spread, dy = Math.sin(ang) * t.spread;
    const p1 = [bx + dx, by + dy], p2 = [bx - dx, by - dy];
    const mx = (bx + tx) / 2, my = (by + ty) / 2;
    const c1 = [mx + dx * .25 + 2, my + dy * .25 + 3], c2 = [mx - dx * .25 + 2, my - dy * .25 + 3];
    return `M${p1} Q${c1} ${tx},${ty} Q${c2} ${p2}`;
  }

  function enter() {
    detail.classList.remove('is-out', 'is-in');
    void detail.offsetWidth;          // restart transitions
    detail.classList.add('is-in');
  }

  function openDetail(i, fromSelect) {
    idx = i;
    fill(CHARS[i], i);
    detail.classList.remove('is-in', 'is-out');
    show('detail');
    requestAnimationFrame(() => requestAnimationFrame(enter));
  }

  function go(step) {
    if (busy) return;
    busy = true;
    detail.classList.add('is-out');
    detail.classList.remove('is-in');
    setTimeout(() => {
      idx = (idx + step + CHARS.length) % CHARS.length;
      fill(CHARS[idx], idx);
      detail.classList.remove('is-out');
      void detail.offsetWidth;
      requestAnimationFrame(() => { enter(); busy = false; });
    }, 240);
  }

  $('#pager-prev').addEventListener('click', () => go(-1));
  $('#pager-next').addEventListener('click', () => go(1));
  $('#btn-back').addEventListener('click', () => { show('select'); detail.classList.remove('is-in'); });
  document.addEventListener('keydown', e => {
    if (current !== 'detail') return;
    if (e.key === 'ArrowLeft') go(-1);
    if (e.key === 'ArrowRight') go(1);
    if (e.key === 'Escape') $('#btn-back').click();
  });

  /* ------------------------------------------------------------------
   * Combo row — slanted comic panels; hovered / picked panel widens
   * b = x of the slanted gutter's top end (880 px wide row)
   * ------------------------------------------------------------------ */
  const combo = { sel: null, hov: null, b: 446, target: 446, raf: 0 };
  const P = id => document.getElementById(id);

  function bFor(sel, hov) {
    if (combo.single) return 870;                        // only combo 01: it fills the whole row
    if (hov === sel) hov = null;
    if (!hov) return sel === '01' ? 560 : sel === '02' ? 332 : 446;
    if (hov === '01') return sel === '02' ? 446 : 560;
    return sel === '01' ? 446 : 332;
  }

  function pts(arr) { return arr.map(p => p.join(',')).join(' '); }
  function shift(arr, dx, dy) { return arr.map(([x, y]) => [x + dx, y + dy]); }

  function renderCombo() {
    const b = combo.b;
    const p1 = [[34.64, 28], [b, 18], [b - 18, 315.5], [15, 306]];
    const p2 = [[b + 18, 17.7], [870, 12], [870, 322], [b, 316]];
    P('p1').setAttribute('points', pts(p1));
    P('p2').setAttribute('points', pts(p2));
    P('p1-line').setAttribute('points', pts(p1));
    P('p2-line').setAttribute('points', pts(p2));
    P('p1-sh').setAttribute('points', pts(shift(p1, 5, 6)));
    P('p2-sh').setAttribute('points', pts(shift(p2, 5, 6)));

    const sel = combo.sel;
    P('p1').classList.toggle('is-pick', sel === '01');
    P('p2').classList.toggle('is-pick', sel === '02');
    const tone = P('pick-tone');
    tone.setAttribute('points', pts(sel === '02' ? p2 : p1));
    tone.style.opacity = sel ? 1 : 0;

    const t1 = P('t1'), t2 = P('t2');
    t1.style.left = '74px';
    t1.style.width = (combo.single ? 640 : Math.min(b - 120, 340)) + 'px';
    t2.style.left = (b + 42) + 'px';
    t2.style.width = (870 - (b + 42) - 24) + 'px';
    t1.classList.toggle('is-pick', sel === '01');
    t2.classList.toggle('is-pick', sel === '02');

    const stamp = P('stamp');
    stamp.classList.toggle('is-on', !!sel);
    if (sel === '01') { stamp.style.left = (b - 116) + 'px'; stamp.style.top = '26px'; }
    if (sel === '02') { stamp.style.left = '752px'; stamp.style.top = '22px'; }

    const hint = P('hint');
    const showHint = combo.hov && combo.hov !== sel;
    hint.classList.toggle('is-on', !!showHint);
    if (showHint) hint.style.left = (combo.hov === '01' ? b - 170 : 720) + 'px';

    // hit areas follow the panels
    const h1 = P('hit1'), h2 = P('hit2');
    h1.style.left = '15px'; h1.style.width = (b - 15) + 'px';
    h1.style.clipPath = `polygon(${shift(p1, -15, 0).map(([x, y]) => x + 'px ' + y + 'px').join(',')})`;
    h2.style.left = (b - 18) + 'px'; h2.style.width = (870 - b + 18) + 'px';
    h2.style.clipPath = `polygon(${shift(p2, -(b - 18), 0).map(([x, y]) => x + 'px ' + y + 'px').join(',')})`;
  }

  function animateCombo() {
    combo.target = bFor(combo.sel, combo.hov);
    cancelAnimationFrame(combo.raf);
    const from = combo.b, to = combo.target, t0 = performance.now(), dur = 300;
    const ease = t => 1 - Math.pow(1 - t, 3);
    const tick = now => {
      const t = Math.min(1, (now - t0) / dur);
      combo.b = from + (to - from) * ease(t);
      renderCombo();
      if (t < 1) combo.raf = requestAnimationFrame(tick);
    };
    combo.raf = requestAnimationFrame(tick);
  }

  [['hit1', '01'], ['hit2', '02']].forEach(([id, k]) => {
    const h = P(id);
    h.addEventListener('mouseenter', () => { combo.hov = k; animateCombo(); });
    h.addEventListener('mouseleave', () => { if (combo.hov === k) combo.hov = null; animateCombo(); });
    h.addEventListener('click', () => {
      const first = combo.sel === null;
      combo.sel = k;
      animateCombo();
      setCTA(true, first);
    });
  });

  /* ------------------------------------------------------------------
   * CTA — locked until a combo is picked; speed lines on hover
   * ------------------------------------------------------------------ */
  function setCTA(on, flash) {
    el.cta.classList.toggle('is-disabled', !on);
    el.ctaHit.disabled = !on;
    el.ctaHint.textContent = on ? 'Grab your combo off the shelves' : 'Pick a combo above to continue';
    if (on && flash) {
      el.cta.classList.remove('just-on');
      void el.cta.offsetWidth;
      el.cta.classList.add('just-on');
    }
  }

  // streaming speed lines, concentrated on the right
  (function buildSpeedLines() {
    const box = $('#cta-speed');
    const rnd = (a, b) => a + Math.random() * (b - a);
    for (let k = 0; k < 46; k++) {
      const i = document.createElement('i');
      const yellow = Math.random() < .22;
      i.style.top = rnd(30, 228).toFixed(0) + 'px';
      i.style.width = rnd(90, 300).toFixed(0) + 'px';
      i.style.height = rnd(2, 5).toFixed(1) + 'px';
      i.style.background = yellow ? 'rgba(255,236,143,.75)' : `rgba(255,255,255,${rnd(.14, .5).toFixed(2)})`;
      const d = rnd(.55, 1.1);
      i.style.animationDuration = d.toFixed(2) + 's';
      i.style.animationDelay = (-rnd(0, d)).toFixed(2) + 's';
      box.appendChild(i);
    }
  })();

  el.ctaHit.addEventListener('click', () => {
    if (el.cta.classList.contains('is-disabled')) return;
    const key = CHARS[idx].key + '-' + combo.sel;
    if (window.CUS_SHOPS && window.CUS_SHOPS[key]) { if (window.CUS_SHOPS[key].chat) openChat(key); else openShop(key); }
    else toast('EP.2 · SHOP for this combo is coming soon!');
  });

  /* ------------------------------------------------------------------
   * Global toast
   * ------------------------------------------------------------------ */
  const toastEl = document.createElement('div');
  toastEl.className = 'toast toast-global';
  stage.appendChild(toastEl);
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('is-on');
    clearTimeout(toastEl._t);
    toastEl._t = setTimeout(() => toastEl.classList.remove('is-on'), 1900);
  }

  /* ------------------------------------------------------------------
   * EP.2 · SHOP — staged shopping run
   *   stage 1: drinks shelf (tap products) → CTA "GRAB AN ICE CUP"
   *   stage 2: freezer — slide the lid open, tap the sparkling cup → CTA "GO TO CHECKOUT"
   * MY BASKET keeps everything across stages and counts toward the combo total.
   * ------------------------------------------------------------------ */
  screens.shop = $('#screen-shop');
  const SHELF = { x: 40, y: 100 };              // shelf panel origin in the frame
  const BASKET = { x: 1058 + 16, y: 100 + 150 }; // basket box origin in the frame
  const shop = { data: null, stage: 0, got: new Set(), open: false };
  const shopEl = {
    img: $('#shelf-img'), imgOpen: $('#shelf-img-open'), view: $('#shelf-view'),
    hots: $('#shelf-hots'), mission: $('#shelf-mission'),
    items: $('#basket-items'), basket: $('#basket'),
    count: $('#basket-count'), total: $('#basket-total'),
    line: $('#shop-line'), bubble: $('#shop-bubble'), bubbleImg: document.querySelector('#shop-bubble img'), talk: $('#shop-talk'),
    kid: document.querySelector('.shop-kid'), kidPanel: $('#kid-panel'), dim: $('#shelf-dim'), guest: $('#shelf-guest'),
    checkout: $('#checkout'), word: $('#checkout-word'), hint: $('#checkout-hint'), hit: $('#checkout-hit'), fx: $('#shop-fx')
  };
  Object.values(window.CUS_SHOPS || {}).forEach(d => {
    const srcs = [d.kidSearch, d.kidRest];
    d.stages.forEach(st => { srcs.push(st.shelf, st.shelfOpen, st.kid, st.guest && st.guest.img); st.items.forEach(it => srcs.push(it.img)); });
    srcs.filter(Boolean).forEach(src => { const im = new Image(); im.src = src; });
  });

  // basket picture: empty → full once something is inside (falls back to the empty one if the file is missing)
  const BASKET_EMPTY = 'img/sweet_kid/common/bascket.webp', BASKET_FULL = 'img/sweet_kid/common/bascket_full.webp';
  const basketImgs = () => shopEl.basket.querySelectorAll('.basket-img');
  let basketFullOk = false;
  (function probeFull() { const im = new Image(); im.onload = () => { basketFullOk = true; }; im.src = BASKET_FULL; })();
  function setBasketPic(full) {
    const src = full && basketFullOk ? BASKET_FULL : BASKET_EMPTY;
    basketImgs().forEach(im => { if (!im.src.endsWith(src.split('/').pop())) im.src = src; });
  }

  const BUBBLE_1 = 'img/sweet_kid/bubbles/말풍선1_blank.webp', BUBBLE_2 = 'img/sweet_kid/bubbles/말풍선2.webp';
  [BUBBLE_1, BUBBLE_2].forEach(src => { const im = new Image(); im.src = src; });
  const stageData = () => shop.data.stages[shop.stage];
  const restart = (node, cls) => { node.classList.remove(cls); void node.offsetWidth; node.classList.add(cls); };

  // per-character cutout framing in the kid panel (data.kidFit.search / .happy); none → the CSS default
  function fitKid(el, d, src, mood) {
    el.src = src;
    const f = d.kidFit && d.kidFit[mood];
    Object.assign(el.style, f ? { left: f.x + 'px', top: f.y + 'px', width: f.w + 'px' } : { left: '', top: '', width: '' });
  }
  const setShopKid = (src, mood) => fitKid(shopEl.kid, shop.data, src, mood);

  function say(text) {
    shopEl.line.textContent = text;
    restart(shopEl.bubble, 'is-pop');
  }

  // the bubble grows out of its tail tip (tail of 말풍선1 ≈ 91% × 74%; mirrored on the freezer stage)
  function aimTalk() {
    const below = screens.shop.classList.contains('stage-2');      // 말풍선2: tail at top-right (≈ 92% × 24%)
    const low = screens.shop.classList.contains('talk-low') ? 34 : 0;
    const big = !below && screens.shop.classList.contains('talk-big');   // per-character bigger bubble (data.talk)
    const b = below ? { x: 390, y: 752, w: 300, h: 138 } : big ? { x: 440, y: 586, w: 380, h: 200 } : { x: 480, y: 608 + low, w: 300, h: 138 };
    const tipX = b.x + b.w * (below ? .919 : .907), tipY = b.y + b.h * (below ? .24 : .74);
    shopEl.bubbleImg.src = below ? BUBBLE_2 : BUBBLE_1;
    shopEl.talk.style.transformOrigin = tipX + 'px ' + tipY + 'px';
  }

  function openShop(key) {
    shop.data = window.CUS_SHOPS[key];
    shop.key = key;
    // MIX cooking art is heavy: start fetching it once this combo's shop opens (not at page load)
    if (shop.data.mixcook) Object.values(shop.data.mixcook.img).forEach(src => { const im = new Image(); im.src = src; });
    setTrack(shop.data.music);
    shop.got.clear();
    shopEl.items.innerHTML = '';
    setBasketPic(false);
    shopEl.total.textContent = shop.data.total;
    shopEl.count.textContent = '0';
    shopEl.kidPanel.style.setProperty('--tone', CHARS[idx].tone);
    screens.shop.classList.remove('talk-big');
    if (shop.data.talk) screens.shop.classList.add(shop.data.talk);
    screens.shop.classList.toggle('has-guide', !!shop.data.guide);   // highlight what to buy
    if (shop.data.panelDots) shopEl.kidPanel.style.setProperty('--dots', shop.data.panelDots); else shopEl.kidPanel.style.removeProperty('--dots');
    loadStage(0);
    screens.shop.classList.remove('is-in');
    show('shop');
    requestAnimationFrame(() => requestAnimationFrame(() => screens.shop.classList.add('is-in')));
  }

  function loadStage(n) {
    shop.stage = n;
    shop.open = false;
    const st = stageData();
    screens.shop.classList.remove('stage-2', 'talk-low');   // bubble starts on the kid's left
    shopEl.img.src = st.shelf;
    shopEl.img.classList.toggle('align-left', st.align === 'left');
    shopEl.imgOpen.classList.toggle('align-left', st.align === 'left');
    shopEl.imgOpen.classList.remove('is-open');
    if (st.shelfOpen) shopEl.imgOpen.src = st.shelfOpen; else shopEl.imgOpen.removeAttribute('src');
    shopEl.mission.textContent = st.mission;
    if (st.kid) {                                         // MIX: each aisle is run by a different friend
      fitKid(shopEl.kid, { kidFit: { happy: st.kidFit } }, st.kid, 'happy');
      if (n) restart(shopEl.kidPanel, 'is-happy');
    } else setShopKid(shop.data.kidSearch || shop.data.kidRest || CHARS[idx].img, shop.data.kidSearch ? 'search' : 'happy');
    shopEl.dim.classList.toggle('is-on', !!st.dim);
    shopEl.guest.classList.remove('is-on');
    if (st.guest) {
      const g = st.guest;
      Object.assign(shopEl.guest.style, { left: g.x + 'px', top: g.y + 'px', height: g.h + 'px', width: 'auto' });
      shopEl.guest.src = g.img;
      requestAnimationFrame(() => requestAnimationFrame(() => { if (stageData() === st) shopEl.guest.classList.add('is-on'); }));
      setTimeout(() => { try { whoosh(0, .35); } catch (e) { /* no audio */ } }, 120);
    }
    shopEl.word.innerHTML = st.cta;
    shopEl.hots.innerHTML = '';
    if (st.handle) addHandle(st.handle); else st.items.forEach(addHot);
    if (st.auto) {                                        // shown one at a time in the middle, then into the basket on their own
      const btns = [...shopEl.hots.querySelectorAll('.hot')];
      btns.forEach(b => b.classList.add('is-later', 'is-auto'));
      st.items.forEach((it, i) => setTimeout(() => {
        if (stageData() !== st) return;
        const b = btns[i];
        b.classList.remove('is-later'); b.classList.add('is-new');
        blip(520, 980, .1, .2);
        setTimeout(() => { if (stageData() === st && !shop.got.has(it.id)) grab(it, b); }, 1000);
      }, 1100 + i * 2200));
    }
    setCheckout(false);
    say(st.lines[0]);
    aimTalk();
  }

  function addHot(item) {
    const b = document.createElement('button');
    b.type = 'button';
    const sparkle = item.sparkle || (shop.data && shop.data.guide ? 'gold' : false);   // guided shops: gold glints on what to buy
    b.className = 'hot' + (sparkle ? ' is-sparkly' : '') + (sparkle === 'gold' ? ' is-gold' : '') + (item.after ? ' is-later' : '') + (item.tag ? ' tag-' + item.tag : '');   // tag-low: TAP TO GRAB sits lower (kid's bubble covers the top)
    b.dataset.id = item.id;
    b.setAttribute('aria-label', 'Grab ' + item.name);
    b.style.cssText = `--x:${item.hot.x}px;--y:${item.hot.y}px;--w:${item.hot.w}px;--h:${item.hot.h}px`;
    b.innerHTML = (sparkle ? '<i class="spark s1"></i><i class="spark s2"></i><i class="spark s3"></i><i class="spark s4"></i>' : '') +
      (item.show ? `<img class="hot-img" src="${item.img}" alt="">` : '') +
      `<span class="pick-tag">${item.show ? 'TAP TO ADD' : item.after ? 'ONE MORE!' : 'TAP TO GRAB'}</span><span class="got">GOT IT!</span>`;
    b.addEventListener('click', () => grab(item, b));
    shopEl.hots.appendChild(b);
    return b;
  }

  function addHandle(h) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'hot hot-handle';
    b.setAttribute('aria-label', 'Slide the freezer lid open');
    b.style.cssText = `--x:${h.x}px;--y:${h.y}px;--w:${h.w}px;--h:${h.h}px`;
    b.innerHTML = `<span class="open-tag">${h.label}</span>`;
    b.addEventListener('click', () => openLid(b));
    shopEl.hots.appendChild(b);
  }

  function openLid(btn) {
    if (shop.open) return;
    shop.open = true;
    btn.remove();
    const st = stageData();
    drrr(.7);                                   // 드르륵
    fxWord('SLIDE!', SHELF.x + 220, SHELF.y + 560, { r: -6 });
    restart(shopEl.view, 'is-shake');
    shopEl.imgOpen.classList.add('is-open');
    setTimeout(() => {
      screens.shop.classList.add('stage-2');                // lid open → 말풍선2 at the kid's lower-left, clear of the cups
      aimTalk();
      say(st.lines[1]);
      st.items.forEach(item => { const b = addHot(item); b.classList.add('is-new'); });
    }, 520);
  }

  function fxWord(text, x, y, opts = {}) {
    const burst = document.createElement('i');
    burst.className = 'fx-burst';
    burst.style.left = x + 'px'; burst.style.top = y + 'px';
    const w = document.createElement('span');
    w.className = 'fx-word';
    w.textContent = text;
    w.style.left = x + 'px'; w.style.top = y + 'px';
    if (opts.size) w.style.setProperty('--fs', opts.size + 'px');
    if (opts.r != null) w.style.setProperty('--r', opts.r + 'deg');
    shopEl.fx.append(burst, w);
    setTimeout(() => { burst.remove(); w.remove(); }, 950);
  }

  function blip(f1, f2, dur, vol) {   // tiny synth "pop" / "plop"
    try {
      const ac = ctx(), t = ac.currentTime;
      const o = ac.createOscillator(), g = ac.createGain();
      o.type = 'triangle';
      o.frequency.setValueAtTime(f1, t); o.frequency.exponentialRampToValueAtTime(f2, t + dur);
      g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
      o.connect(g).connect(ac.destination); o.start(t); o.stop(t + dur + .02);
    } catch (e) { /* no audio */ }
  }

  function drrr(dur) {               // sliding freezer lid: rumbling, ratcheting noise
    try {
      const ac = ctx(), t0 = ac.currentTime;
      const len = Math.floor(ac.sampleRate * dur);
      const buf = ac.createBuffer(1, len, ac.sampleRate), data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        const tt = i / ac.sampleRate;
        const rattle = .55 + .45 * Math.sign(Math.sin(2 * Math.PI * 38 * tt));   // ~38 clicks per second
        data[i] = (Math.random() * 2 - 1) * rattle;
      }
      const src = ac.createBufferSource(); src.buffer = buf;
      const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1300;
      const hp = ac.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 140;
      const g = ac.createGain();
      g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(.32, t0 + .06);
      g.gain.setValueAtTime(.3, t0 + dur * .7); g.gain.linearRampToValueAtTime(0, t0 + dur);
      src.connect(hp).connect(lp).connect(g).connect(ac.destination);
      src.start(t0); src.stop(t0 + dur);
      blip(180, 90, .12, .25);                   // soft thunk when it stops
    } catch (e) { /* no audio */ }
  }

  // recorded ice sound — synth as the last fallback
  // ice rattle: first 2 s of Pixabay "Ice Cubes" by VoiceBosch (trimmed copy), then fallbacks
  const ICE_SOURCES = ['sound/ice-shake-2s.m4a', 'sound/ice-shake.mp3', 'sound/ice-cubes-in-cup.mp3'];
  let iceAudio = null, iceAudioOk = false;
  (function loadIce(i) {
    if (i >= ICE_SOURCES.length) { iceAudioOk = false; return; }
    const a = new Audio(ICE_SOURCES[i]);
    a.preload = 'auto';
    iceAudio = a; iceAudioOk = true;                       // use it right away; step down only if it fails
    a.addEventListener('error', () => loadIce(i + 1), { once: true });
    a.load();
  })(0);
  function iceSound() {
    if (!iceAudioOk) return iceClink();
    const a = iceAudio.cloneNode();
    a.volume = .9;
    a.play().catch(() => iceClink());
    // only the first ~2 s: at 1.8 s fade out over ~0.2 s, then stop
    setTimeout(() => {
      const f = setInterval(() => {
        a.volume = Math.max(0, a.volume - .15);
        if (a.volume <= 0) { clearInterval(f); a.pause(); }
      }, 30);
    }, 1800);
  }

  function iceClink() {              // ice cubes knocking together inside a cup
    try {
      const ac = ctx(), t0 = ac.currentTime;
      for (let k = 0; k < 9; k++) {
        const t = t0 + k * .045 + Math.random() * .03;
        const f = 1800 + Math.random() * 2600;
        [1, 2.76].forEach((h, j) => {          // a bright partial pair → glassy "tink"
          const o = ac.createOscillator(), g = ac.createGain();
          o.type = 'sine'; o.frequency.value = f * h;
          const v = (j ? .035 : .09) * (1 - k / 12);
          g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .003);
          g.gain.exponentialRampToValueAtTime(.0001, t + .09 + Math.random() * .06);
          o.connect(g).connect(ac.destination); o.start(t); o.stop(t + .2);
        });
      }
    } catch (e) { /* no audio */ }
  }

  function grab(item, btn) {
    if (shop.got.has(item.id)) return;
    shop.got.add(item.id);
    btn.classList.add('is-picked');
    btn.disabled = true;

    const sx = SHELF.x + item.hot.x + item.hot.w / 2;
    const sy = SHELF.y + item.hot.y + item.hot.h / 2;
    fxWord(item.sfx, sx, sy - item.hot.h * .35, { r: -10 });
    if (item.sound === 'ice') iceSound(); else blip(520, 1100, .14, .25);

    // the product flies off the shelf into the basket
    const sl = item.slot;
    const img = document.createElement('img');
    img.src = item.img; img.alt = item.name;
    Object.assign(img.style, { left: sl.x + 'px', top: sl.y + 'px', width: sl.w + 'px', height: sl.h + 'px', transform: `rotate(${sl.r}deg)` });
    shopEl.items.appendChild(img);
    const ex = BASKET.x + sl.x + sl.w / 2, ey = BASKET.y + sl.y + sl.h / 2;
    const dx = sx - ex, dy = sy - ey;
    const anim = img.animate([
      { transform: `translate(${dx}px, ${dy}px) scale(1.9) rotate(0deg)`, opacity: 0 },
      { offset: .12, transform: `translate(${dx}px, ${dy - 40}px) scale(2.05) rotate(-4deg)`, opacity: 1 },
      { offset: .58, transform: `translate(${dx * .42}px, ${dy * .42 - 230}px) scale(1.35) rotate(${-sl.r * 3 - 6}deg)`, opacity: 1 },
      { transform: `translate(0, 0) scale(1) rotate(${sl.r}deg)`, opacity: 1 }
    ], { duration: 950, easing: 'cubic-bezier(.4, 0, .2, 1)' });

    anim.onfinish = () => {
      setBasketPic(true);
      restart(shopEl.basket, 'is-shake');
      fxWord('PLOP!', BASKET.x + 155, BASKET.y + 40, { size: 38, r: 8 });
      if (item.sound !== 'ice') blip(300, 120, .22, .3);   // the ice recording is still rattling
      shopEl.count.textContent = shop.got.size;
      restart(shopEl.count, 'bump');
      restart(shopEl.kidPanel, 'is-happy');
      const st = stageData();
      const stageDone = st.items.every(it => shop.got.has(it.id));
      if (st.handle) { screens.shop.classList.remove('stage-2'); screens.shop.classList.add('talk-low'); aimTalk(); say(st.lines[2]); }   // cup taken → back to the kid's left, a bit lower
      else say(st.lines[Math.min(st.items.filter(it => shop.got.has(it.id)).length, st.lines.length - 1)]);
      // a "second of the same" (item.after) shows up once its twin is in the basket
      st.items.filter(it => it.after === item.id).forEach(it => {
        const nb = shopEl.hots.querySelector(`.hot[data-id="${it.id}"]`);
        if (nb) { nb.classList.remove('is-later'); nb.classList.add('is-new'); btn.classList.add('is-covered'); }
      });
      if (stageDone) {
        if (!st.kid) setShopKid(shop.data.kidRest || CHARS[idx].img, 'happy');   // found it → happy face (FUEL: deadpan bust)
        setTimeout(() => setCheckout(true, true), 250);
      }
    };
  }

  function setCheckout(on, flash) {
    const st = stageData();
    shopEl.checkout.classList.toggle('is-disabled', !on);
    shopEl.hit.disabled = !on;
    shopEl.hint.textContent = on ? st.ctaOn : (st.closedHint || (st.handle ? 'Grab an ice cup first' : 'Fill your basket first'));
    if (on && flash) {
      restart(shopEl.checkout, 'just-on');
      try { chime(0); } catch (e) { /* no audio */ }
    }
  }

  (function buildCheckoutSpeed() {
    const box = $('#checkout-speed');
    const rnd = (a, b) => a + Math.random() * (b - a);
    for (let k = 0; k < 22; k++) {
      const i = document.createElement('i');
      i.style.top = rnd(20, 196).toFixed(0) + 'px';
      i.style.width = rnd(60, 180).toFixed(0) + 'px';
      i.style.height = rnd(2, 4).toFixed(1) + 'px';
      i.style.background = Math.random() < .25 ? 'rgba(255,236,143,.75)' : `rgba(255,255,255,${rnd(.15, .5).toFixed(2)})`;
      const d = rnd(.5, .9);
      i.style.animationDuration = d.toFixed(2) + 's';
      i.style.animationDelay = (-rnd(0, d)).toFixed(2) + 's';
      box.appendChild(i);
    }
  })();

  shopEl.hit.addEventListener('click', () => {
    if (shopEl.checkout.classList.contains('is-disabled')) return;
    if (shop.stage + 1 < shop.data.stages.length) {
      // swipe to the next aisle
      restart(shopEl.view, 'is-swap');
      setTimeout(() => loadStage(shop.stage + 1), 260);
    } else {
      if (shop.data.pay) openPay(); else toast(stageData().soon || 'Checkout is coming soon!');
    }
  });
  $('#shop-back').addEventListener('click', () => show('detail'));

  /* ------------------------------------------------------------------
   * EP.3 · PAY — items hop from the basket to the scanner (beep!),
   * the receipt prints line by line, then the kid pays with mom's card
   * ------------------------------------------------------------------ */
  screens.pay = $('#screen-pay');
  const PAY = { x: 40, y: 100 };                       // counter panel origin in the frame
  const SCANNER = { x: 548, y: 402 };                  // scan point (panel coords)
  const READER = { x: 900, y: 440 };                   // card reader tap point (panel coords)
  const payEl = {
    img: $('#pay-img'), view: $('#pay-view'), posTotal: $('#pos-total'), pos: $('#pos-screen'),
    beam: $('#scan-beam'), glow: $('#term-glow'),
    counterItems: $('#counter-items'),
    list: $('#receipt-list'), total: $('#receipt-total'), payLine: $('#receipt-pay'), stamp: $('#receipt-stamp'),
    clerk: $('#clerk-line'), kidLine: $('#kid-line'), kid: $('#pay-kid'), kidPanel: $('#pay-kid-panel'),
    skip: $('#pay-skip'),
    card: $('#mom-card'), cardPhoto: $('#card-photo'), digits: $('#card-digits'), mission: $('#pay-mission'),
    cta: $('#pay-cta'), word: $('#pay-word'), hint: $('#pay-hint'), hit: $('#pay-hit'), fx: $('#pay-fx')
  };
  const pay = { data: null, items: [], els: {}, sum: 0, state: 'idle', timers: [] };
  const COUNTER_Y = 498;                               // counter top line (items stand on it)
  const QUEUE_X = [118, 238, 352];                     // waiting spots, left of the scanner
  const DONE_X = [648, 716, 782];                      // scanned spots, right of the scanner
  const won = n => '₩' + n.toLocaleString('en-US');

  // mom's card photo: drop img/mom_card.png (or img/엄마카드.png) and it replaces the drawn card
  let momPhoto = '';
  (function loadCardPhoto(list) {
    if (!list.length) return;
    const im = new Image();
    im.onload = () => { momPhoto = im.src; if (!payEl.card.classList.contains('is-portrait')) { payEl.cardPhoto.src = im.src; payEl.card.classList.add('has-photo'); } };
    im.onerror = () => loadCardPhoto(list.slice(1));
    im.src = list[0];
  })(['img/mom_card.png', 'img/엄마카드.png']);

  function talk(el, text) {
    el.textContent = text;
    el.parentElement.classList.toggle('is-empty', !text);   // '' = he says nothing yet (no bubble)
    if (text) restart(el.parentElement, 'is-pop');
  }
  function payFx(text, x, y, opts = {}) {      // panel coords → frame coords
    const keep = shopEl.fx; shopEl.fx = payEl.fx;
    fxWord(text, PAY.x + x, PAY.y + y, opts);
    shopEl.fx = keep;
  }
  function scanBeep() {
    try {
      const ac = ctx(), t = ac.currentTime;
      const o = ac.createOscillator(), g = ac.createGain();
      o.type = 'square'; o.frequency.value = 1850;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.12, t + .005);
      g.gain.setValueAtTime(.12, t + .11); g.gain.linearRampToValueAtTime(0, t + .13);
      o.connect(g).connect(ac.destination); o.start(t); o.stop(t + .15);
    } catch (e) { /* no audio */ }
  }
  function approvedSound() {
    try {
      const ac = ctx(), t0 = ac.currentTime;
      [[1320, 0], [1320, .16], [1760, .34]].forEach(([f, dt]) => {
        const o = ac.createOscillator(), g = ac.createGain();
        o.type = 'square'; o.frequency.value = f;
        g.gain.setValueAtTime(0, t0 + dt); g.gain.linearRampToValueAtTime(.08, t0 + dt + .005);
        g.gain.setValueAtTime(.08, t0 + dt + .1); g.gain.linearRampToValueAtTime(0, t0 + dt + .12);
        o.connect(g).connect(ac.destination); o.start(t0 + dt); o.stop(t0 + dt + .14);
      });
    } catch (e) { /* no audio */ }
  }

  function openPay() {
    const d = pay.data = shop.data;
    const cfg = d.pay;
    pay.timers.forEach(clearTimeout); pay.timers = [];
    pay.sum = 0; pay.state = 'scanning'; pay.interrupted = false; pay.scanned = new Set();
    paySkipShow(false);
    payEl.img.src = cfg.counter;
    payEl.digits.textContent = cfg.card;
    payEl.posTotal.textContent = won(0);
    payEl.total.textContent = won(0);
    payEl.list.innerHTML = '';
    payEl.list.classList.toggle('is-compact', d.stages.reduce((n, s2) => n + s2.items.length, 0) > 5);
    payEl.counterItems.innerHTML = '';
    payEl.payLine.textContent = 'Waiting for payment…';
    payEl.stamp.classList.remove('is-on');
    payEl.card.classList.remove('is-ready', 'is-used');
    payEl.card.disabled = true;
    fitKid(payEl.kid, cfg.kidFit ? { kidFit: { happy: cfg.kidFit } } : d, cfg.kidImg || d.kidRest || CHARS[idx].img, 'happy');
    $('#card-name').textContent = cfg.cardName || 'MOM’S CARD';
    payEl.kidPanel.style.setProperty('--tone', CHARS[idx].tone);
    if (d.panelDots) payEl.kidPanel.style.setProperty('--dots', d.panelDots); else payEl.kidPanel.style.removeProperty('--dots');
    // whose card: mom's (default) or the character's own (cfg.cardImg, e.g. a portrait student card)
    payEl.card.classList.remove('is-portrait', 'is-office');
    if (cfg.cardShape) payEl.card.classList.add(cfg.cardShape);
    if (cfg.cardSkin) payEl.card.classList.add(cfg.cardSkin);     // office worker: his own black card, not mom's purple one
    const photo = cfg.cardImg || (cfg.cardSkin ? '' : momPhoto);
    payEl.card.classList.toggle('has-photo', !!photo);
    if (photo) payEl.cardPhoto.src = photo; else payEl.cardPhoto.removeAttribute('src');
    payEl.card.setAttribute('aria-label', cfg.cardLabel || 'Pay with mom’s card');
    payEl.mission.textContent = cfg.mission || 'MISSION · PAY WITH MOM’S CARD';
    setPayCta(false, cardWord(), 'Scanning your items…');

    // everything bought in EP.2 stands on the counter, real-size-ish
    pay.items = d.stages.flatMap(st => st.items).filter(it => shop.got.has(it.id));
    pay.els = {};
    pay.items.forEach((it, i) => {
      const im = document.createElement('img');
      im.src = it.img; im.alt = it.name;
      const h = cfg.counterH[it.id] || 120, w = h * (it.slot.w / it.slot.h);
      im.dataset.w = w; im.dataset.h = h;
      Object.assign(im.style, { left: ((cfg.queueX || QUEUE_X)[i] - w / 2) + 'px', top: (COUNTER_Y - h) + 'px', width: w + 'px', height: h + 'px' });
      payEl.counterItems.appendChild(im);
      pay.els[it.id] = im;
    });

    talk(payEl.clerk, cfg.clerk[0]);
    talk(payEl.kidLine, cfg.kid[0]);
    screens.pay.classList.remove('is-in');
    show('pay');
    requestAnimationFrame(() => requestAnimationFrame(() => screens.pay.classList.add('is-in')));
    pay.timers.push(setTimeout(() => scanNext(0), 1500));
  }

  // MIX: someone sneaks one more thing onto the counter mid-scan (cfg.interrupt), then scanning goes on
  function payInterrupt(i) {
    const cfg = pay.data.pay, it = cfg.interrupt, a = it.add;
    pay.interrupted = true;
    const item = { id: a.id, name: a.name, img: a.img, slot: { w: a.ratio, h: 1 } };
    pay.items.push(item);
    pay.sum += 0;
    let t = 0;
    it.beats.forEach(b => {
      pay.timers.push(setTimeout(() => {
        if (current !== 'pay') return;
        fitKid(payEl.kid, { kidFit: { happy: b.fit } }, b.img, 'happy');
        restart(payEl.kidPanel, 'is-happy');
        talk(payEl.kidLine, b.line);
        if (b.drop) {                                     // the bar lands on the counter, at the end of the queue
          const k = pay.items.length - 1, h = a.h, w = h * a.ratio;
          const im = document.createElement('img');
          im.src = a.img; im.alt = a.name; im.dataset.w = w; im.dataset.h = h;
          Object.assign(im.style, { left: ((cfg.queueX || QUEUE_X)[k] - w / 2) + 'px', top: (COUNTER_Y - h) + 'px', width: w + 'px', height: h + 'px', zIndex: 30 });
          payEl.counterItems.appendChild(im);
          pay.els[a.id] = im;
          im.animate([{ transform: 'translate(160px, -260px) rotate(-30deg)', opacity: 0 }, { offset: .6, transform: 'translate(0, 8px) rotate(4deg)', opacity: 1 }, { transform: 'none' }],
            { duration: 520, easing: 'cubic-bezier(.3, 0, .3, 1)' });
          setTimeout(() => { blip(300, 140, .18, .28); payFx('PLOP!', (cfg.queueX || QUEUE_X)[k], COUNTER_Y - 90, { size: 34, r: 8 }); }, 380);
        }
      }, t));
      t += 1700;
    });
    pay.timers.push(setTimeout(() => {                    // back to the payer, keep scanning
      fitKid(payEl.kid, { kidFit: { happy: cfg.kidFit } }, cfg.kidImg, 'happy');
      paySkipShow(true);                                  // the rest can be rung up in one go
      scanNext(i);
    }, t));
  }

  // SKIP — ring up everything still on the counter in a quick beep-beep-beep burst
  function paySkipShow(on) { payEl.skip.classList.toggle('is-on', on); payEl.skip.disabled = !on; payEl.cta.classList.toggle('has-skip', on); }
  function payAddLine(it) {
    const cfg = pay.data.pay;
    const price = cfg.prices[it.id] || (cfg.interrupt && cfg.interrupt.add.id === it.id ? cfg.interrupt.add.price : 0);
    pay.scanned.add(it.id);
    pay.sum += price;
    const li = document.createElement('li');
    li.innerHTML = `<img src="${it.img}" alt=""><span>${it.name}</span><b>${won(price)}</b>`;
    payEl.list.appendChild(li);
    payEl.total.textContent = won(pay.sum); restart(payEl.total, 'bump');
    payEl.posTotal.textContent = won(pay.sum); restart(payEl.pos, 'bump');
  }
  function payFastForward() {
    if (current !== 'pay' || pay.state !== 'scanning') return;
    const cfg = pay.data.pay;
    paySkipShow(false);
    pay.timers.forEach(clearTimeout); pay.timers = [];
    const left = [];
    pay.items.forEach((it, i) => {
      const img = pay.els[it.id]; if (!img) return;
      img.getAnimations().forEach(an => { an.onfinish = null; an.cancel(); });
      if (!pay.scanned.has(it.id)) left.push([it, i]);
    });
    left.forEach(([it, i], k) => {
      pay.timers.push(setTimeout(() => {
        const img = pay.els[it.id], w = +img.dataset.w, dx0 = (cfg.doneX || DONE_X)[i], qx = (cfg.queueX || QUEUE_X)[i];
        img.style.left = (dx0 - w / 2) + 'px'; img.style.zIndex = 10 + i;
        img.animate([{ transform: `translate(${qx - dx0}px, 0)` }, { offset: .5, transform: `translate(${(qx - dx0) / 2}px, -50px) rotate(-6deg)` }, { transform: 'none' }], { duration: 260, easing: 'ease-out' });
        scanBeep(); restart(payEl.beam, 'is-on');
        payAddLine(it);
      }, k * 140));
    });
    payFx('BEEP BEEP BEEP!', SCANNER.x - 70, SCANNER.y - 80, { size: 32, r: -8 });
    pay.timers.push(setTimeout(() => scanNext(pay.items.length), left.length * 140 + 350));
  }
  payEl.skip.addEventListener('click', payFastForward);

  function scanNext(i) {
    if (current !== 'pay') return;
    const cfg = pay.data.pay;
    if (cfg.interrupt && !pay.interrupted && i === cfg.interrupt.after) return payInterrupt(i);
    if (i >= pay.items.length) {
      pay.state = 'ready'; paySkipShow(false);
      talk(payEl.clerk, cfg.clerk[1].replace('{total}', pay.sum.toLocaleString('en-US')));
      talk(payEl.kidLine, cfg.kid[1]);
      payEl.card.disabled = false;
      payEl.card.classList.add('is-ready');
      setPayCta(true, cardWord(), cfg.cardHint || 'Tap mom’s card on the reader', true);
      return;
    }
    const it = pay.items[i];
    const img = pay.els[it.id];
    const w = +img.dataset.w, h = +img.dataset.h;
    // final resting spot (right of the scanner); animate from the queue spot through the scanner
    const qx = (cfg.queueX || QUEUE_X)[i], dx0 = (cfg.doneX || DONE_X)[i];
    img.style.left = (dx0 - w / 2) + 'px';
    img.style.zIndex = 10 + i;
    const dxQ = qx - dx0;
    const dxS = SCANNER.x - dx0, dyS = (SCANNER.y + h * .15) - (COUNTER_Y - h / 2);
    const anim = img.animate([
      { transform: `translate(${dxQ}px, 0) rotate(0deg)` },
      { offset: .3, transform: `translate(${(dxQ + dxS) / 2}px, ${dyS - 70}px) rotate(-10deg)` },
      { offset: .55, transform: `translate(${dxS}px, ${dyS}px) rotate(-4deg)` },
      { offset: .72, transform: `translate(${dxS}px, ${dyS}px) rotate(-4deg)` },
      { transform: 'translate(0, 0) rotate(0deg)' }
    ], { duration: 1300, easing: 'cubic-bezier(.4, 0, .2, 1)' });
    // beep at the scanner (~55% of the way)
    pay.timers.push(setTimeout(() => {
      scanBeep();
      restart(payEl.beam, 'is-on');
      payFx('BEEP!', SCANNER.x - 40, SCANNER.y - 70, { size: 34, r: -8 });
      payAddLine(it);
    }, 1300 * .6));
    anim.onfinish = () => { pay.timers.push(setTimeout(() => scanNext(i + 1), 220)); };
  }

  const cardWord = () => (pay.data && pay.data.pay.cardWord) || 'PAY WITH<br>MOM’S CARD';
  function setPayCta(on, word, hint, flash) {
    payEl.cta.classList.toggle('is-disabled', !on);
    payEl.hit.disabled = !on;
    payEl.word.innerHTML = word;
    payEl.hint.textContent = hint;
    if (on && flash) restart(payEl.cta, 'just-on');
  }

  function payWithCard() {
    if (pay.state !== 'ready') return;
    pay.state = 'paying';
    const cfg = pay.data.pay;
    payEl.card.classList.remove('is-ready');
    payEl.card.disabled = true;
    setPayCta(false, cardWord(), 'Paying…');

    // a flying copy of the card goes to the reader (frame coords)
    const clone = payEl.card.cloneNode(true);
    clone.removeAttribute('id'); clone.classList.remove('is-ready'); clone.disabled = true;
    clone.style.transition = 'none';
    payEl.fx.parentElement.appendChild(clone);
    payEl.card.classList.add('is-used');
    const cx = payEl.card.offsetLeft + payEl.card.offsetWidth / 2, cy = payEl.card.offsetTop + payEl.card.offsetHeight / 2;   // card centre in the frame
    const tx = PAY.x + READER.x, ty = PAY.y + READER.y;         // reader in the frame
    const a = clone.animate([
      { transform: 'translate(0, 0) rotate(-10deg)' },
      { offset: .55, transform: `translate(${tx - cx}px, ${ty - cy - 60}px) rotate(8deg) scale(.8)` },
      { offset: .75, transform: `translate(${tx - cx}px, ${ty - cy}px) rotate(4deg) scale(.78)` },
      { offset: .85, transform: `translate(${tx - cx}px, ${ty - cy - 18}px) rotate(4deg) scale(.78)` },
      { transform: `translate(${tx - cx}px, ${ty - cy - 18}px) rotate(4deg) scale(.78)` }
    ], { duration: 1100, easing: 'cubic-bezier(.4, 0, .2, 1)', fill: 'forwards' });
    a.onfinish = () => {
      approvedSound();
      restart(payEl.glow, 'is-on');
      payFx('APPROVED!', READER.x - 60, READER.y - 110, { size: 40, r: -6 });
      payEl.payLine.textContent = `Paid · ${cfg.paidWith || 'Mom’s card'} (toy card #${cfg.card})`;
      payEl.stamp.classList.add('is-on');
      talk(payEl.clerk, cfg.clerk[2]);
      talk(payEl.kidLine, cfg.kid[2]);
      restart(payEl.kidPanel, 'is-happy');
      try { chime(.5); } catch (e) { /* no audio */ }
      // the bought items (and mom's card) go straight to the kid
      setTimeout(() => {
        const kidX = 805, kidY = 600;                                   // kid's face, panel coords
        pay.items.forEach((it, i) => {
          const im = pay.els[it.id];
          const w = +im.dataset.w, h = +im.dataset.h;
          const cx = (cfg.doneX || DONE_X)[i], cy = COUNTER_Y - h / 2;
          im.animate([
            { transform: 'translate(0, 0) scale(1) rotate(0deg)', opacity: 1 },
            { offset: .45, transform: `translate(${(kidX - cx) * .5}px, ${(kidY - cy) * .5 - 90}px) scale(.85) rotate(-14deg)`, opacity: 1 },
            { transform: `translate(${kidX - cx}px, ${kidY - cy}px) scale(.25) rotate(10deg)`, opacity: 0 }
          ], { duration: 700, delay: i * 140, easing: 'cubic-bezier(.5, 0, .5, 1)', fill: 'forwards' });
        });
        clone.animate([
          { opacity: 1 },
          { transform: `translate(${(PAY.x + kidX) - cx}px, ${(PAY.y + kidY) - cy}px) scale(.3) rotate(-20deg)`, opacity: 0 }
        ], { duration: 650, easing: 'cubic-bezier(.5, 0, .5, 1)', fill: 'forwards' })
          .onfinish = () => { clone.remove(); };
        setTimeout(() => { blip(500, 900, .12, .2); restart(payEl.kidPanel, 'is-happy'); }, 700 + pay.items.length * 140);
      }, 650);
      pay.state = 'paid';
      const nx = cfg.next || { word: 'LET’S MAKE<br>THE DRINK!', hint: 'Next: mix it at the table' };
      setPayCta(true, nx.word, nx.hint, true);
    };
  }

  payEl.card.addEventListener('click', payWithCard);
  payEl.hit.addEventListener('click', () => {
    if (payEl.cta.classList.contains('is-disabled')) return;
    if (pay.state === 'ready') payWithCard();
    else if (pay.state === 'paid') { if (pay.data.make) openMake(); else if (pay.data.eat) openEat(); else if (pay.data.cook) openCook(); else if (pay.data.mixcook) openMixCook(); else toast('EP.4 is coming soon!'); }
  });
  $('#pay-back').addEventListener('click', () => { pay.timers.forEach(clearTimeout); show('shop'); });

  /* ------------------------------------------------------------------
   * EP.4 · MAKE — tap banana milk (it tilts and trickles in, cup fills to 2/3),
   * then tap choco milk (glug glug — chocolate marbles into the yellow)
   * ------------------------------------------------------------------ */
  screens.make = $('#screen-make');
  const makeEl = {
    desk: $('#make-desk'), step: $('#make-step'), line: $('#make-line'),
    banana: $('#drink-banana'), choco: $('#drink-choco'), chocoPour: $('#choco-pour'),
    streamBanana: $('#stream-banana'), streamChoco: $('#stream-choco'),
    cupBanana: $('#cup-banana'), cupBananaFull: $('#cup-banana-full'), cupMix: $('#cup-mix'),
    cup: $('#cup'), cupFinal: $('#cup-final'), sparkles: $('#cup-sparkles'),
    view: $('#make-view'), cupEmpty: $('#cup-empty'), pourA: $('#pour-a'),
    aClosed: $('#drink-a-closed'), aOpened: $('#drink-a-opened'), bClosed: $('#drink-b-closed'),
    kid: $('#make-kid'), kidPanel: $('#make-kid-panel'),
    cta: $('#make-cta'), word: $('#make-word'), hint: $('#make-hint'), hit: $('#make-hit'), fx: $('#make-fx')
  };
  const make = { cfg: null, step: 0 };
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const POUR_SND = 'sound/pouring-drink-with-ice.mp3';   // Mixkit "Pouring drink with ice" (Mixkit License)
  const pourAudio = new Audio(POUR_SND); pourAudio.preload = 'auto';
  function pourSound(rate) {
    try { const a = pourAudio.cloneNode(); a.volume = .9; a.playbackRate = rate || 1; a.play().catch(() => whoosh(0, 1.2)); return a; }
    catch (e) { return null; }
  }
  function makeFx(text, x, y, opts) {
    const keep = shopEl.fx; shopEl.fx = makeEl.fx;
    fxWord(text, 40 + x, 100 + y, opts || {});
    shopEl.fx = keep;
  }
  function fizzSound() {                         // "치익!" — a can popping open: short bright hiss
    try {
      const ac = ctx(), t0 = ac.currentTime, dur = .55;
      const len = Math.floor(ac.sampleRate * dur);
      const buf = ac.createBuffer(1, len, ac.sampleRate), data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      const src = ac.createBufferSource(); src.buffer = buf;
      const hp = ac.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 3800;
      const g = ac.createGain();
      g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(.35, t0 + .015);
      g.gain.exponentialRampToValueAtTime(.05, t0 + .18); g.gain.exponentialRampToValueAtTime(.001, t0 + dur);
      src.connect(hp).connect(g).connect(ac.destination); src.start(t0); src.stop(t0 + dur);
    } catch (e) { /* no audio */ }
  }
  function cerealSound(dur) {                    // 우수수 — dry cereal tumbling out of a bag onto a pile (lots of tiny ticks + bag crinkle)
    try {
      const ac = ctx(), t0 = ac.currentTime, n = Math.floor(dur * 70);
      for (let i = 0; i < n; i++) {
        const p = i / n, at = t0 + p * dur + Math.random() * .03;
        const env = Math.min(1, p * 6) * Math.min(1, (1 - p) * 4);          // swell in, taper off
        noiseHit(ac, at, .012 + Math.random() * .02, 2600 + Math.random() * 4200, (.08 + Math.random() * .14) * env);
      }
      for (let k = 0; k < dur / .32; k++) noiseHit(ac, t0 + k * .32 + Math.random() * .05, .09, 1300 + Math.random() * 500, .06);   // the bag crinkling as it shakes
    } catch (e) { /* no audio */ }
  }
  const GRAINS = [1, 2, 3, 4, 5, 6, 7, 8].map(n => `img/office_worker/02_jollypong_latte/make/grain/${n}.webp`);   // real grains cut from 죠리퐁 부음.png
  GRAINS.forEach(src => { const im = new Image(); im.src = src; });
  function cerealRain(ms) {                      // Jolly Pong grains tumble out of the bag mouth one by one into the cup
    const v = makeEl.view, end = performance.now() + ms;
    (function drop() {
      if (performance.now() > end || !v.isConnected) return;
      const b = document.createElement('img'); b.className = 'cereal-bit'; b.alt = '';
      b.src = GRAINS[Math.floor(Math.random() * GRAINS.length)];
      b.style.width = (12 + Math.random() * 4) + 'px';
      const x0 = 738 + Math.random() * 18, y0 = 220 + Math.random() * 10;
      const x1 = 722 + Math.random() * 76, y1 = 384 + Math.random() * 28, r = Math.random() * 400 - 200;
      b.style.left = x0 + 'px'; b.style.top = y0 + 'px';
      v.appendChild(b);
      b.animate([
        { transform: 'rotate(0deg)', opacity: 1 },
        { offset: .88, opacity: 1 },
        { transform: `translate(${x1 - x0}px, ${y1 - y0}px) rotate(${r}deg)`, opacity: 0 }
      ], { duration: 560 + Math.random() * 180, easing: 'cubic-bezier(.45, 0, .9, .6)' }).onfinish = () => b.remove();
      setTimeout(drop, 75 + Math.random() * 45);
    })();
  }
  function makeTalk(text) { makeEl.line.textContent = text; restart(makeEl.line.parentElement, 'is-pop'); }
  function setStream(el, state) { el.classList.remove('is-on', 'is-off'); if (state) { void el.offsetWidth; el.classList.add(state); } }

  function openMake() {
    const cfg = make.cfg = shop.data.make;
    make.step = 0;
    makeEl.desk.src = cfg.desk;
    const pic = cfg.img || {}, alt = cfg.alt || {};
    [['cupEmpty', 'empty'], ['cupBanana', 'fill'], ['cupBananaFull', 'fill'], ['cupMix', 'mix'], ['cupFinal', 'final'],
     ['aClosed', 'aClosed'], ['aOpened', 'aOpened'], ['bClosed', 'bClosed'], ['chocoPour', 'pourB']].forEach(([el, k]) => {
      const im = makeEl[el];
      if (im.dataset.def === undefined) { im.dataset.def = im.getAttribute('src') || ''; im.dataset.defAlt = im.getAttribute('alt') || ''; }
      im.src = pic[k] || im.dataset.def;
    });
    makeEl.aClosed.alt = alt.a || makeEl.aClosed.dataset.defAlt;
    makeEl.bClosed.alt = alt.b || makeEl.bClosed.dataset.defAlt;
    makeEl.cupFinal.alt = alt.final || makeEl.cupFinal.dataset.defAlt;
    [['banana', 'aBtn'], ['choco', 'bBtn']].forEach(([el, k]) => {
      const btn = makeEl[el];
      if (btn.dataset.defLabel === undefined) btn.dataset.defLabel = btn.getAttribute('aria-label') || '';
      btn.setAttribute('aria-label', alt[k] || btn.dataset.defLabel);
    });
    if (pic.pourA) makeEl.pourA.src = pic.pourA; else makeEl.pourA.removeAttribute('src');
    makeEl.pourA.classList.remove('is-on'); makeEl.pourA.getAnimations().forEach(an => an.cancel());
    makeEl.view.className = 'make-view' + (cfg.variant ? ' v-' + cfg.variant : '');
    document.querySelector('#screen-make').classList.toggle('is-office', /office/.test(cfg.variant || ''));   // office: his bubble sits beside his head
    fitKid(makeEl.kid, cfg.kidFit ? { kidFit: { happy: cfg.kidFit } } : {}, cfg.kidImg || CHARS[idx].img, 'happy');   // OFFICE: his calm 'making' face
    makeEl.kidPanel.style.setProperty('--tone', CHARS[idx].tone);
    makeEl.cupBanana.className = 'cup-img cup-fill';
    makeEl.cupBananaFull.className = 'cup-img cup-fill-full';
    makeEl.cupFinal.className = 'cup-img cup-final';
    makeEl.sparkles.classList.remove('is-on');
    makeEl.cup.classList.remove('is-flash', 'is-done');
    makeEl.cupMix.className = 'cup-img cup-mix';
    makeEl.streamBanana.className = 'stream-img stream-banana';
    makeEl.banana.getAnimations().forEach(an => an.cancel());
    setStream(makeEl.streamChoco, null);
    makeEl.banana.className = 'drink drink-banana is-next';
    makeEl.banana.disabled = false;
    makeEl.choco.className = 'drink drink-choco';
    makeEl.choco.disabled = true;
    makeEl.chocoPour.classList.remove('is-on');
    makeEl.step.textContent = cfg.steps[0];
    makeTalk(cfg.kid[0]);
    setMakeCta(false);
    screens.make.classList.remove('is-in');
    show('make');
    requestAnimationFrame(() => requestAnimationFrame(() => screens.make.classList.add('is-in')));
  }

  function setMakeCta(on, flash) {
    makeEl.cta.classList.toggle('is-disabled', !on);
    makeEl.hit.disabled = !on;
    makeEl.hint.textContent = on ? 'Your drink is ready!' : 'Mix your drink first';
    if (on && flash) { restart(makeEl.cta, 'just-on'); try { chime(0); } catch (e) { /* no audio */ } }
  }

  // STEP 1 — banana milk: open → tilt over the cup → trickle in to 2/3
  makeEl.banana.addEventListener('click', async () => {
    if (make.step !== 0) return;
    make.step = 1;
    const b = makeEl.banana;
    b.classList.remove('is-next'); b.classList.add('is-used', 'is-open'); b.disabled = true;
    const fxA = (make.cfg.fx && make.cfg.fx.a) || ['POP!', 'GLUG…'];
    if (make.cfg.img && make.cfg.img.pourA) {
      if (make.cfg.snd && make.cfg.snd.a === 'fizz') fizzSound(); else { try { ripSound(); } catch (e) { /* no audio */ } }
      makeFx(fxA[0], 560, 330, { size: 38, r: -8 });
      await wait(420);
      b.animate([{ opacity: 1 }, { transform: 'translate(90px, -150px) rotate(12deg)', opacity: 0 }], { duration: 380, easing: 'ease-in', fill: 'forwards' });   // lifted off the table (same size)
      const pa = makeEl.pourA;
      pa.classList.add('is-on');
      pa.animate([
        { transform: 'translate(-110px, 140px) rotate(-14deg)', opacity: 0 },
        { offset: .4, opacity: 1 },
        { transform: 'none', opacity: 1 }
      ], { duration: 650, easing: 'cubic-bezier(.3, 0, .2, 1)' });
      await wait(600);
      pourSound(1.05);
      makeFx(fxA[1], 880, 230, { size: 34, r: 6 });
      makeEl.cupBanana.classList.add('is-rising');
      await wait(3200);
      makeEl.cupBanana.classList.add('is-full');
      makeEl.cupBananaFull.classList.add('is-on');
      pa.animate([{ opacity: 1 }, { transform: 'translate(-180px, -60px) rotate(-30deg)', opacity: 0 }], { duration: 550, fill: 'forwards' })
        .onfinish = () => { pa.classList.remove('is-on'); pa.getAnimations().forEach(an => an.cancel()); };
      await wait(500);
      makeEl.step.textContent = make.cfg.steps[1];
      makeTalk(make.cfg.kid[1]);
      makeEl.choco.disabled = false;
      makeEl.choco.classList.add('is-next');
      return;
    }
    blip(700, 1300, .1, .25);
    makeFx(fxA[0], 560, 330, { size: 38, r: -8 });
    await wait(350);
    b.classList.add('is-pouring');                                  // opened bottle tilts over the cup (CSS transition .8s)
    await wait(820);
    const st = makeEl.streamBanana;
    st.classList.add('is-on');                                      // 쪼르르 — the stream drops from the lower lip
    pourSound(1);
    makeFx(fxA[1], 860, 250, { size: 32, r: 6 });
    await wait(450);
    makeEl.cupBanana.classList.add('is-rising');                   // yellow rises to a little under 2/3 (3.2 s)
    st.classList.add('is-sink');                                    // the stream disappears into the rising milk
    await wait(3200);
    st.classList.remove('is-on', 'is-sink'); st.classList.add('is-off');   // stream cut off, tail falls in
    makeEl.cupBanana.classList.add('is-full');
    makeEl.cupBananaFull.classList.add('is-on');                    // the full 2/3 picture fades in, as drawn
    await wait(400);
    b.animate([                                                     // empty bottle tips back up, then slides off to the left
      { transform: 'translate(66px, -229px) rotate(115deg)', opacity: 1 },
      { offset: .35, transform: 'translate(50px, -260px) rotate(70deg)', opacity: 1 },
      { offset: .8, opacity: .9 },
      { transform: 'translate(-420px, -280px) rotate(50deg)', opacity: 0 }
    ], { duration: 950, easing: 'cubic-bezier(.45, 0, .55, 1)', fill: 'forwards' });
    await wait(700);
    makeEl.step.textContent = make.cfg.steps[1];
    makeTalk(make.cfg.kid[1]);
    makeEl.choco.disabled = false;
    makeEl.choco.classList.add('is-next');
  });

  // STEP 2 — choco milk: opened carton tips over, glug glug, chocolate marbles into the yellow
  makeEl.choco.addEventListener('click', async () => {
    if (make.step !== 1 || makeEl.choco.disabled) return;
    make.step = 2;
    const c = makeEl.choco;
    c.classList.remove('is-next'); c.classList.add('is-used', 'is-gone'); c.disabled = true;
    const fxB = (make.cfg.fx && make.cfg.fx.b) || ['RIP!', 'GLUG GLUG!'];
    const sndB = make.cfg.snd && make.cfg.snd.b;
    const cereal = sndB === 'cereal';                               // LATTE: dry Jolly Pong, not a drink
    if (sndB === 'fizz') fizzSound(); else if (sndB === 'rip' || cereal) { try { ripSound(); } catch (e) { /* no audio */ } } else blip(650, 1200, .1, .25);
    makeFx(fxB[0], 1010, 330, { size: 36, r: 8 });
    const pourImg = makeEl.chocoPour;
    pourImg.classList.add('is-on');
    const sameSize = !!(make.cfg.img && make.cfg.img.pourB);         // OFFICE: the pouch keeps its table size while it's lifted over the cup
    pourImg.animate([
      { transform: sameSize ? 'translate(160px, 120px) rotate(14deg)' : 'translate(240px, 190px) rotate(38deg) scale(.7)', opacity: 0 },
      { offset: .4, opacity: 1 },
      { transform: 'none', opacity: 1 }
    ], { duration: 700, easing: 'cubic-bezier(.3, 0, .2, 1)' });
    await wait(650);
    setStream(makeEl.streamChoco, 'is-on');                        // 꼴꼴꼴
    if (cereal) { cerealSound(3.2); cerealRain(3000); } else pourSound(.9);
    makeFx(fxB[1], 930, 210, { size: 34, r: -6 });
    await wait(250);
    makeEl.cupMix.classList.add('is-mixing');                       // chocolate marbles down into the banana milk (3 s)
    await wait(3000);
    setStream(makeEl.streamChoco, 'is-off');
    await wait(250);
    pourImg.animate([{ opacity: 1 }, { transform: 'translate(160px, -40px) rotate(30deg)', opacity: 0 }], { duration: 500, fill: 'forwards' })
      .onfinish = () => { pourImg.classList.remove('is-on'); pourImg.getAnimations().forEach(an => an.cancel()); };
    make.step = 3;
    makeEl.step.textContent = make.cfg.steps[2];
    makeTalk(make.cfg.kid[2]);
    restart(makeEl.kidPanel, 'is-happy');
    restart(makeEl.cup, 'is-flash');                                // TA-DA: flash…
    makeEl.cupFinal.classList.add('is-on');                         // …the cup becomes the lidded banana-choco milk
    makeEl.cup.classList.add('is-done');
    makeEl.sparkles.classList.add('is-on');                         // …with twinkling sparkles
    try { chime(.1); } catch (e) { /* no audio */ }
    makeFx('TA-DA!', 760, 250, { size: 46, r: -6 });
    setMakeCta(true, true);
  });

  makeEl.hit.addEventListener('click', () => {
    if (makeEl.cta.classList.contains('is-disabled')) return;
    if (shop.data.sip) openSip(); else if (shop.data.story) openStory(); else toast('Slurp! Episode complete — try another character next!');
  });

  /* ------------------------------------------------------------------
   * FINALE · SIP — slurp, brain freeze, "worth it", verdict card
   * ------------------------------------------------------------------ */
  screens.sip = $('#screen-sip');
  const sipEl = {
    scene: $('#sip-scene'), kidSip: $('#sip-kid-sip'), kidFreeze: $('#sip-kid-freeze'),
    view: $('#sip-view'), freeze: $('#sip-freeze'),
    line: $('#sip-line'), bubble: document.querySelector('#sip-talk .talk-bubble'),
    card: $('#sip-card'), verdict: $('#sip-verdict'), fx: $('#sip-fx')
  };
  const sipTimers = [];
  function sipSay(text, shout) {
    sipEl.line.textContent = text;
    sipEl.bubble.classList.toggle('is-shout', !!shout);
    restart(sipEl.bubble, 'is-pop');
  }
  function sipFx(text, x, y, opts) {
    const keep = shopEl.fx; shopEl.fx = sipEl.fx;
    fxWord(text, 40 + x, 100 + y, opts || {});
    shopEl.fx = keep;
  }
  function slurp(dur) {                 // straw slurp: gurgly filtered noise
    try {
      const ac = ctx(), t0 = ac.currentTime;
      const len = Math.floor(ac.sampleRate * dur);
      const buf = ac.createBuffer(1, len, ac.sampleRate), data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        const t = i / ac.sampleRate;
        const bubble = .5 + .5 * Math.sin(2 * Math.PI * (9 + 5 * Math.sin(t * 3)) * t);
        data[i] = (Math.random() * 2 - 1) * bubble;
      }
      const src = ac.createBufferSource(); src.buffer = buf;
      const bp = ac.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = 3;
      bp.frequency.setValueAtTime(700, t0); bp.frequency.linearRampToValueAtTime(1500, t0 + dur);
      const g = ac.createGain();
      g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(.35, t0 + .08);
      g.gain.setValueAtTime(.3, t0 + dur * .8); g.gain.linearRampToValueAtTime(0, t0 + dur);
      src.connect(bp).connect(g).connect(ac.destination); src.start(t0); src.stop(t0 + dur);
    } catch (e) { /* no audio */ }
  }
  function setSipKid(which) {          // 'sip' (mmm) or 'freeze' (머리띵)
    const on = which === 'freeze' ? sipEl.kidFreeze : sipEl.kidSip;
    const off = which === 'freeze' ? sipEl.kidSip : sipEl.kidFreeze;
    off.classList.remove('is-on', 'is-pop');
    on.classList.add('is-on');
    restart(on, 'is-pop');
  }

  function openSip() {
    const cfg = shop.data.sip;
    sipTimers.forEach(clearTimeout); sipTimers.length = 0;
    sipEl.scene.src = cfg.bg;
    sipEl.kidSip.src = cfg.kidSip;
    sipEl.kidFreeze.src = cfg.kidFreeze;
    setSipKid('sip');
    sipEl.verdict.textContent = cfg.verdict;
    sipEl.card.classList.remove('is-on');
    sipEl.freeze.classList.remove('is-on');
    sipSay('');
    screens.sip.classList.remove('is-in');
    show('sip');
    requestAnimationFrame(() => requestAnimationFrame(() => screens.sip.classList.add('is-in')));
    const at = (ms, fn) => sipTimers.push(setTimeout(() => { if (current === 'sip') fn(); }, ms));
    at(500,  () => { slurp(1.4); sipFx('SLUUURP~', 820, 250, { size: 46, r: -8 }); });
    at(1100, () => sipSay(cfg.lines[0]));
    at(2700, () => {                                   // the gag: brain freeze!
      sipSay(cfg.lines[1], true);
      setSipKid('freeze');                            // hand on the forehead
      sipEl.freeze.classList.add('is-on');
      restart(sipEl.view, 'is-shake');
      blip(1400, 300, .5, .2);
      sipFx('BRRR!', 560, 170, { size: 44, r: 10 });
    });
    at(4600, () => { setSipKid('sip'); sipSay(cfg.lines[2]); try { chime(0); } catch (e) { /* no audio */ } });
    at(5600, () => sipEl.card.classList.add('is-on'));
  }

  $('#sip-another').addEventListener('click', () => { sipTimers.forEach(clearTimeout); show('select'); });
  $('#sip-again').addEventListener('click', () => {
    sipTimers.forEach(clearTimeout);
    screens.start.classList.remove('is-intro'); void screens.start.offsetWidth; screens.start.classList.add('is-intro');
    show('start');
  });
  $('#make-back').addEventListener('click', () => show('pay'));

  /* ------------------------------------------------------------------
   * EP.4 · EAT (SWEET 02) — tap a bread bag: it rips open, a comic insert panel
   * bursts out with the cross-section (milk = milky blue, choco = cocoa), docks in
   * the corner where the bag was, and the kid takes a bite
   * ------------------------------------------------------------------ */
  screens.eat = $('#screen-eat');
  const eatEl = {
    scene: $('#eat-scene'), view: $('#eat-view'), dim: $('#eat-dim'), breads: $('#eat-breads'),
    step: $('#eat-step'), kidPanel: $('#eat-kid-panel'), kid: $('#eat-kid'),
    talk: $('#eat-talk'), line: $('#eat-line'), bubble: document.querySelector('#eat-talk .talk-bubble'),
    card: $('#eat-card'), verdict: $('#eat-verdict'), fx: $('#eat-fx')
  };
  const eat = { data: null, step: 0, busy: false, bags: {}, inserts: {}, timers: [] };
  Object.values(window.CUS_SHOPS || {}).forEach(d => {
    if (!d.eat) return;
    [d.eat.startBubble, d.eat.finalBubble, 'img/sweet_kid/bubbles/eat_line.svg', 'img/sweet_kid/bubbles/eat_round.svg'].concat(...d.eat.breads.map(b => [b.cut, b.kid, b.bubble]))
      .filter(Boolean).forEach(src => { const im = new Image(); im.src = src; });
  });

  const EAT_BUBBLE_LINE = 'img/sweet_kid/bubbles/eat_line.svg', EAT_BUBBLE_ROUND = 'img/sweet_kid/bubbles/eat_round.svg';
  // art = a bubble picture with the line drawn in (text hidden, kept for screen readers); without art → blank bubble + text
  function eatSay(text, shout, art) {
    eatEl.line.textContent = art ? '' : text;
    eatEl.bubble.setAttribute('aria-label', text);
    eatEl.bubble.classList.toggle('is-shout', !!shout);
    eatEl.bubble.classList.toggle('is-round', !!shout);              // final shout → round bubble on the kid
    eatEl.bubble.querySelector('img').src = art || (shout ? EAT_BUBBLE_ROUND : EAT_BUBBLE_LINE);
    restart(eatEl.bubble, 'is-pop');
  }
  function eatFx(text, x, y, opts) {             // panel coords
    const keep = shopEl.fx; shopEl.fx = eatEl.fx;
    fxWord(text, 40 + x, 100 + y, opts || {});
    shopEl.fx = keep;
  }
  function ripSound() {                          // a bag tearing: bright noise sweeping down
    try {
      const ac = ctx(), t0 = ac.currentTime, dur = .32;
      const len = Math.floor(ac.sampleRate * dur);
      const buf = ac.createBuffer(1, len, ac.sampleRate), data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (.6 + .4 * Math.sign(Math.sin(i / 37)));
      const src = ac.createBufferSource(); src.buffer = buf;
      const bp = ac.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = 1.4;
      bp.frequency.setValueAtTime(5200, t0); bp.frequency.exponentialRampToValueAtTime(1400, t0 + dur);
      const g = ac.createGain();
      g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(.4, t0 + .02);
      g.gain.exponentialRampToValueAtTime(.001, t0 + dur);
      src.connect(bp).connect(g).connect(ac.destination); src.start(t0); src.stop(t0 + dur);
    } catch (e) { /* no audio */ }
  }
  // tasty "뽀잉~": "Happy Pop 2" by floraphonic (bright pop on the burst) + "Spring Boing" by universfield
  // (wobbly boing right after) — both Pixabay Content License; synth boing only as a fallback
  const yumAudio = [['sound/happy-pop.mp3', .55], ['sound/spring-boing.mp3', .75]].map(([src, vol]) => {
    const a = new Audio(src); a.preload = 'auto'; a.dataset.vol = vol; a.ok = true;
    a.addEventListener('error', () => { a.ok = false; }, { once: true });
    return a;
  });
  // plain comic-panel pop (paper swish + soft tap) — for every panel except the cream-bread "뽀잉"
  function panelPop() {
    try { whoosh(0, .22); } catch (e) { /* no audio */ }
    blip(340, 520, .07, .14);
  }
  function boingSound() {
    const fallback = () => { boing(0, 150, 430); boing(.34, 190, 560); };
    if (!yumAudio.every(a => a.ok)) return fallback();
    yumAudio.forEach(src => {
      const a = src.cloneNode(); a.volume = +src.dataset.vol;
      a.play().catch(() => {});
    });
  }
  function boing(at, f0, f1) {                   // cartoon spring: pitch leaps up, then wobbles and settles
    try {
      const ac = ctx(), t = ac.currentTime + (at || 0), end = t + .62;
      const out = ac.createGain();
      out.gain.setValueAtTime(0, t); out.gain.linearRampToValueAtTime(.3, t + .012);
      out.gain.exponentialRampToValueAtTime(.001, end);
      out.connect(ac.destination);
      const lfo = ac.createOscillator(), depth = ac.createGain();
      lfo.frequency.setValueAtTime(16, t); lfo.frequency.linearRampToValueAtTime(9, end);
      depth.gain.setValueAtTime(f1 * .2, t + .08); depth.gain.exponentialRampToValueAtTime(1, end);
      lfo.connect(depth);
      [[1, 'sine', 1], [2, 'triangle', .25]].forEach(([m, type, v]) => {
        const o = ac.createOscillator(), g = ac.createGain();
        o.type = type;
        o.frequency.setValueAtTime(f0 * m, t);
        o.frequency.exponentialRampToValueAtTime(f1 * m, t + .1);
        o.frequency.exponentialRampToValueAtTime(f1 * .82 * m, end);
        if (m === 1) depth.connect(o.frequency);
        g.gain.value = v;
        o.connect(g).connect(out); o.start(t); o.stop(end + .02);
      });
      lfo.start(t); lfo.stop(end + .02);
    } catch (e) { /* no audio */ }
  }
  function nomSound() { blip(260, 150, .12, .32); setTimeout(() => blip(240, 130, .14, .28), 170); }

  function buildEat(cfg) {
    eatEl.breads.innerHTML = '';
    eat.bags = {}; eat.inserts = {};
    eatEl.view.querySelectorAll('.eat-kid').forEach(k => k.classList.remove('is-on', 'is-pop'));
    // angular torn-paper outlines (400 × 270), one per bread
    const SCRAPS = [
      [[4, 16], [58, 3], [132, 13], [204, 0], [262, 11], [338, 2], [397, 14], [389, 92], [400, 168], [391, 266], [318, 256], [236, 270], [158, 259], [84, 268], [10, 258], [0, 186], [9, 104]],
      [[10, 4], [74, 15], [146, 2], [222, 12], [290, 0], [352, 10], [400, 3], [392, 84], [399, 178], [388, 262], [326, 270], [250, 258], [172, 268], [96, 257], [24, 268], [2, 196], [11, 112], [0, 40]]
    ];
    const BITS = [[-150, -95], [-120, 70], [150, -90], [130, 80], [-40, -120], [60, 115], [-175, 10], [180, 5]];
    cfg.breads.forEach((b, i) => {
      $('#eat-kid-' + b.id).src = b.kid;
      const bag = document.createElement('button');
      bag.type = 'button';
      bag.className = 'eat-bag eat-bag-' + b.id;
      bag.setAttribute('aria-label', 'Open the ' + b.title.toLowerCase());
      bag.innerHTML = `<img src="${b.bag}" alt=""><span class="pick-tag">TAP TO EAT</span>`;
      bag.classList.add('is-next');                 // either bread, any order
      bag.addEventListener('click', () => openBread(i));
      const ins = document.createElement('div');
      ins.className = 'eat-insert ins-' + b.id;
      ins.setAttribute('aria-hidden', 'true');
      const pts = SCRAPS[i % SCRAPS.length];
      const svgPts = pts.map(p => p.join(',')).join(' ');
      const clip = 'polygon(' + pts.map(([x, y]) => `${x}px ${y}px`).join(', ') + ')';
      ins.innerHTML =
        `<svg class="ins-shadow" width="400" height="270" viewBox="0 0 400 270"><polygon points="${pts.map(([x, y]) => (x + 8) + ',' + (y + 9)).join(' ')}"/></svg>` +
        `<div class="ins-clip" style="clip-path:${clip}"><div class="ins-lines"></div><div class="ins-dots"></div>` +
        BITS.map(([x, y], k) => `<i class="ins-bit" style="left:${190 + x * .25}px;top:${150 + y * .25}px;--fx:${x}px;--fy:${y}px;animation-delay:${(.15 + k * .05).toFixed(2)}s"></i>`).join('') +
        `<img class="ins-bread" src="${b.cut}" alt=""></div>` +
        `<svg class="ins-outline" width="400" height="270" viewBox="0 0 400 270"><polygon points="${svgPts}"/></svg>` +
        `<div class="ins-sfx">${b.sfx}</div><div class="ins-sfx2">${b.sfx2}</div>`;
      eatEl.breads.append(bag, ins);
      eat.bags[b.id] = bag; eat.inserts[b.id] = ins;
    });
  }

  function openEat() {
    const cfg = eat.data = shop.data.eat;
    eat.timers.forEach(clearTimeout); eat.timers = [];
    eat.step = 0; eat.busy = false; eat.eaten = new Set();
    eatEl.scene.src = cfg.bg;
    eatEl.kid.src = CHARS[idx].img;
    eatEl.kidPanel.style.setProperty('--tone', CHARS[idx].tone);
    eatEl.kidPanel.classList.remove('is-away');
    eatEl.talk.classList.add('is-start');
    eatEl.dim.classList.remove('is-on');
    screens.eat.classList.remove('is-insert');
    eatEl.card.classList.remove('is-on');
    eatEl.step.textContent = cfg.steps[0];
    eatEl.verdict.textContent = cfg.verdict;
    buildEat(cfg);
    eatSay(cfg.start, false, cfg.startBubble);
    screens.eat.classList.remove('is-in');
    show('eat');
    requestAnimationFrame(() => requestAnimationFrame(() => screens.eat.classList.add('is-in')));
  }

  function openBread(i) {
    const cfg = eat.data, b = cfg.breads[i];
    if (eat.busy || eat.eaten.has(b.id)) return;
    eat.eaten.add(b.id);
    eat.busy = true;
    const bag = eat.bags[b.id], ins = eat.inserts[b.id];
    const at = (ms, fn) => eat.timers.push(setTimeout(() => { if (current === 'eat') fn(); }, ms));
    bag.classList.remove('is-next'); bag.disabled = true;
    restart(bag, 'is-rip');
    ripSound();
    const bx = parseFloat(getComputedStyle(bag).left) + 150, by = parseFloat(getComputedStyle(bag).top) + 60;
    eatFx('RIIIP!', bx, by, { size: 42, r: i ? 8 : -8 });
    at(380, () => {                                   // the bag bursts into a comic panel
      bag.classList.add('is-gone');
      eatEl.dim.classList.add('is-on');
      ins.classList.add('is-big');
      screens.eat.classList.add('is-insert');
      boingSound();                                 // 보잉~ 보잉!
    });
    at(2500, () => {                                  // panel docks where the bag was, the kid bites
      ins.classList.remove('is-big'); ins.classList.add('is-docked');
      screens.eat.classList.remove('is-insert');
      eatEl.dim.classList.remove('is-on');
      eatEl.kidPanel.classList.add('is-away');
      eatEl.talk.classList.remove('is-start');
      cfg.breads.forEach(o => $('#eat-kid-' + o.id).classList.toggle('is-on', o.id === b.id));
      restart($('#eat-kid-' + b.id), 'is-pop');
      nomSound();
      eatFx(b.bite, 700, 330, { size: 52, r: i ? 10 : -10 });
    });
    at(3000, () => eatSay(b.line, false, b.bubble));
    at(3600, () => {
      eat.step = eat.eaten.size; eat.busy = false;
      eatEl.step.textContent = cfg.steps[eat.step];
      if (eat.eaten.size < cfg.breads.length) return;
      at(900, () => { eatSay(cfg.final, true, cfg.finalBubble); try { chime(0); } catch (e) { /* no audio */ } });
      at(1900, () => eatEl.card.classList.add('is-on'));
    });
  }

  $('#eat-back').addEventListener('click', () => { eat.timers.forEach(clearTimeout); show('pay'); });
  $('#eat-another').addEventListener('click', () => { eat.timers.forEach(clearTimeout); show('select'); });
  $('#eat-again').addEventListener('click', () => {
    eat.timers.forEach(clearTimeout);
    screens.start.classList.remove('is-intro'); void screens.start.offsetWidth; screens.start.classList.add('is-intro');
    show('start');
  });

  /* ------------------------------------------------------------------
   * EP.4 · COOK (FUEL 01) — same window table as MAKE.
   *   1. tap the cup → a cut runs along the dashed TEAR HERE line → the lid peels back
   *   2. the kimchi + powder soup packets hop in; tap either: it rips open, tips over the cup
   *      and pours (kimchi chunks & sauce / a stream of powder) — the topping builds up on the noodles
   *   3. then the other one → DONE · ADD HOT WATER
   * ------------------------------------------------------------------ */
  screens.cook = $('#screen-cook');
  const cookEl = {
    desk: $('#cook-desk'), step: $('#cook-step'), line: $('#cook-line'),
    ramen: $('#ramen'), closed: $('#ramen-closed'), open: $('#ramen-open'), lid: $('#ramen-lid'), tops: $('#ramen-tops'), panel: $('#water-panel'),
    waitImg: $('#ramen-wait'), timer: $('#cook-timer'), digits: $('#ct-digits'), skip: $('#time-skip'), skipText: $('#time-skip-text'),
    packs: $('#cook-packs'), bits: $('#cook-bits'),
    kid: $('#cook-kid'), kidPanel: $('#cook-kid-panel'),
    cta: $('#cook-cta'), word: $('#cook-word'), hint: $('#cook-hint'), hit: $('#cook-hit'), fx: $('#cook-fx')
  };
  const cook = { cfg: null, d: null, step: 0, busy: false, done: new Set(), packs: {}, tops: {}, z: 1 };
  const COOK_RAMEN = { x: 505, y: 240, w: 420, h: 404 };        // cup box (view coords)
  const COOK_BOWL = { x: COOK_RAMEN.x + 211, y: COOK_RAMEN.y + 104, rx: 100, ry: 22 };   // noodle surface
  // pour poses: where each packet tips to (translate from its table spot + rotation) and where its mouth is (local)
  const COOK_POSE = {
    kimchi: { tx: -214, ty: -246, r: -120, mouth: [.5, .16], spread: .26 },
    powder: { tx: -401, ty: -243, r: -110, mouth: [.5, .2],  spread: .34 }
  };
  Object.values(window.CUS_SHOPS || {}).forEach(d => {
    if (!d.cook) return;
    [d.cook.desk, d.cook.cup, d.cook.cupOpen, d.cook.water && d.cook.water.img, d.cook.wait && d.cook.wait.img].concat(...d.cook.packets.map(p => [p.img, p.open, p.topping]))
      .forEach(src => { const im = new Image(); im.src = src; });
  });

  function cookFx(text, x, y, opts) {                 // view coords → frame
    const keep = shopEl.fx; shopEl.fx = cookEl.fx;
    fxWord(text, 40 + x, 100 + y, opts || {});
    shopEl.fx = keep;
  }
  function cookTalk(text) { cookEl.line.textContent = text; restart(cookEl.line.parentElement, 'is-pop'); }
  function noise(dur, f, q, vol, shape) {             // small noise helper for the soup sounds
    try {
      const ac = ctx(), t0 = ac.currentTime;
      const len = Math.floor(ac.sampleRate * dur);
      const buf = ac.createBuffer(1, len, ac.sampleRate), data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (shape ? shape(i / ac.sampleRate) : 1);
      const src = ac.createBufferSource(); src.buffer = buf;
      const bp = ac.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = f; bp.Q.value = q;
      const g = ac.createGain();
      g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(vol, t0 + .08);
      g.gain.setValueAtTime(vol, t0 + dur * .8); g.gain.linearRampToValueAtTime(0, t0 + dur);
      src.connect(bp).connect(g).connect(ac.destination); src.start(t0); src.stop(t0 + dur);
    } catch (e) { /* no audio */ }
  }
  const sprinkleSound = dur => noise(dur, 5200, .7, .16, t => .55 + .45 * Math.random() * Math.abs(Math.sin(t * 31)));   // shhhh-shh
  function squishSound(dur) {                         // kimchi: wet plops + a soft squelch
    noise(dur, 900, 2.5, .12, t => .4 + .6 * Math.abs(Math.sin(t * 9)));
    for (let k = 0; k < 6; k++) setTimeout(() => blip(260 + Math.random() * 120, 90, .12, .22), 200 + k * dur * 140 + Math.random() * 80);
  }

  function openCook() {
    const d = cook.d = shop.data, cfg = cook.cfg = d.cook;
    cook.step = 0; cook.busy = false; cook.done.clear(); cook.z = 1;
    cookEl.desk.src = cfg.desk;
    cookEl.closed.src = cfg.cup; cookEl.open.src = cfg.cupOpen; cookEl.lid.src = cfg.cup;
    cookEl.lid.getAnimations().forEach(an => an.cancel()); cookEl.lid.style.transform = '';
    cookEl.ramen.className = 'ramen is-next';
    cookEl.ramen.disabled = false;
    cookEl.tops.innerHTML = ''; cook.tops = {};
    cookEl.packs.innerHTML = ''; cook.packs = {};
    cookEl.bits.innerHTML = '';
    buildWaterPanel(cfg.water);
    clearInterval(cook.tick);
    cookEl.waitImg.src = cfg.wait.img;
    cookEl.timer.className = 'cook-timer'; cookEl.digits.textContent = mmss(cfg.wait.seconds);
    cookEl.skip.className = 'time-skip'; cookEl.skipText.textContent = cfg.wait.skip;
    screens.cook.classList.remove('is-insert');
    cookEl.word.innerHTML = cfg.cta.word;
    cookEl.panel.classList.remove('is-gone');
    cfg.packets.forEach(p => {
      const top = document.createElement('img');
      top.className = 'top-' + p.id; top.src = p.topping; top.alt = '';
      cookEl.tops.appendChild(top); cook.tops[p.id] = top;
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'pack pack-' + p.id; b.hidden = true;
      b.setAttribute('aria-label', 'Rip open and pour the ' + p.name);
      b.innerHTML = `<img class="closed" src="${p.img}" alt="${p.name}"><img class="open" src="${p.open}" alt=""><span class="pick-tag">TAP TO OPEN</span>`;
      b.addEventListener('click', () => pourPacket(p, b));
      cookEl.packs.appendChild(b); cook.packs[p.id] = b;
    });
    fitKid(cookEl.kid, d, d.kidRest || CHARS[idx].img, 'happy');
    cookEl.kidPanel.style.setProperty('--tone', CHARS[idx].tone);
    if (d.panelDots) cookEl.kidPanel.style.setProperty('--dots', d.panelDots); else cookEl.kidPanel.style.removeProperty('--dots');
    cookEl.step.textContent = cfg.steps[0];
    cookTalk(cfg.kid[0]);
    setCookCta(false);
    screens.cook.classList.remove('is-in');
    show('cook');
    requestAnimationFrame(() => requestAnimationFrame(() => screens.cook.classList.add('is-in')));
  }

  function setCookCta(on, flash) {
    cookEl.cta.classList.toggle('is-disabled', !on);
    cookEl.hit.disabled = !on;
    cookEl.hint.textContent = on ? cook.cfg.cta.on : (cook.step >= 9 ? cook.cfg.cta.hint : 'Get the soups in first');
    if (on && flash) { restart(cookEl.cta, 'just-on'); try { chime(0); } catch (e) { /* no audio */ } }
  }

  // STEP 1 — grab the lid and pull it back: drag up (or just tap → it peels by itself)
  const LID_TILT = 62;                                   // how far the lid lifts while you're still pulling
  const lidPose = p => `perspective(700px) rotateX(${(p * LID_TILT).toFixed(1)}deg) translateY(${(-p * 18).toFixed(1)}px)`;
  const pull = { on: false, y0: 0, p: 0, moved: false };
  cookEl.ramen.addEventListener('pointerdown', e => {
    if (cook.step !== 0) return;
    pull.on = true; pull.y0 = e.clientY; pull.p = 0; pull.moved = false;
    cookEl.ramen.setPointerCapture(e.pointerId);
    cookEl.ramen.classList.add('is-grab');
    blip(300, 420, .06, .12);
  });
  cookEl.ramen.addEventListener('pointermove', e => {
    if (!pull.on) return;
    const k = cookEl.ramen.getBoundingClientRect().width / COOK_RAMEN.w;   // frame scale
    const dy = (pull.y0 - e.clientY) / k;
    if (Math.abs(dy) > 6) pull.moved = true;
    pull.p = Math.max(0, Math.min(1, dy / 110));
    cookEl.lid.style.transform = lidPose(pull.p);
    if (pull.p >= 1) peelLid();                          // pulled far enough → it comes off
  });
  const endPull = () => {
    if (!pull.on) return;
    pull.on = false;
    cookEl.ramen.classList.remove('is-grab');
    if (cook.step !== 0) return;
    if (!pull.moved || pull.p > .55) return peelLid();   // a tap, or a good tug, peels it
    cookEl.lid.animate([{ transform: lidPose(pull.p) }, { transform: lidPose(0) }], { duration: 300, easing: 'cubic-bezier(.3, 1.6, .5, 1)' });
    cookEl.lid.style.transform = '';
  };
  cookEl.ramen.addEventListener('pointerup', endPull);
  cookEl.ramen.addEventListener('pointercancel', endPull);
  cookEl.ramen.addEventListener('click', () => { if (cook.step === 9) addWater(); });
  cookEl.ramen.addEventListener('keydown', e => { if (cook.step === 0 && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); peelLid(); } });

  async function peelLid() {
    if (cook.step !== 0) return;
    cook.step = 1;
    pull.on = false;
    const r = cookEl.ramen, from = cookEl.lid.style.transform || lidPose(0);
    r.classList.remove('is-next', 'is-grab'); r.disabled = true;
    ripSound();
    cookFx('PEEL!', COOK_RAMEN.x + 300, COOK_RAMEN.y + 30, { size: 42, r: -8 });
    r.classList.add('is-open');                          // the opened cup (lid folded back) appears under the lid…
    cookEl.lid.animate([                                 // …while the lid swings back over its hinge and folds away
      { transform: from, opacity: 1 },
      { offset: .6, transform: 'perspective(700px) rotateX(120deg) translateY(-18px)', opacity: 1 },
      { transform: 'perspective(700px) rotateX(165deg) translateY(-24px)', opacity: 0 }
    ], { duration: 520, easing: 'cubic-bezier(.4, 0, .3, 1)', fill: 'forwards' });
    setTimeout(ripSound, 160);
    await wait(420);
    restart(r, 'is-pop');
    blip(500, 900, .12, .2);
    await wait(500);
    cookEl.step.textContent = cook.cfg.steps[1];
    cookTalk(cook.cfg.kid[1]);
    Object.values(cook.packs).forEach((b, i) => {        // the two soup packets hop onto the table
      setTimeout(() => { b.hidden = false; b.classList.add('is-in', 'is-next'); blip(420 + i * 160, 820, .1, .18); }, i * 180);
    });
  }

  // STEP 2/3 — rip a packet, tip it over the cup, pour
  async function pourPacket(p, b) {
    if (cook.step < 1 || cook.busy || cook.done.has(p.id)) return;
    cook.busy = true;
    Object.values(cook.packs).forEach(o => { o.classList.remove('is-next'); o.disabled = true; });
    b.classList.add('is-busy', 'is-open');
    ripSound();
    const bx = b.offsetLeft, by = b.offsetTop, bw = b.offsetWidth, bh = b.offsetHeight;
    cookFx('RIP!', bx + bw / 2, by + 10, { size: 36, r: 8 });
    await wait(380);
    b.getAnimations().forEach(an => { try { an.finish(); } catch (e) { an.cancel(); } });   // a hop still playing must not override the pour pose
    const base = COOK_POSE[p.id], sh = b._shift || { x: 0, y: 0 };   // if it slid to a new spot, aim from there
    const pose = Object.assign({}, base, { tx: base.tx - sh.x, ty: base.ty - sh.y });
    b.classList.remove('is-in');
    b.classList.add('is-pouring');
    b.style.transform = `translate(${pose.tx}px, ${pose.ty}px) rotate(${pose.r}deg)`;   // tips over the cup (.8 s)
    await wait(820);

    // where the packet's mouth ended up (rotate the local mouth point around the packet centre)
    const a = pose.r * Math.PI / 180, cs = Math.cos(a), sn = Math.sin(a);
    const cx = bx + bw / 2 + pose.tx, cy = by + bh / 2 + pose.ty;
    const lx = (pose.mouth[0] - .5) * bw, ly = (pose.mouth[1] - .5) * bh;
    const mouth = { x: cx + lx * cs - ly * sn, y: cy + lx * sn + ly * cs };
    const edge = { x: cs, y: sn };                       // direction of the (rotated) top edge
    const half = pose.spread * bw;

    b.classList.add('is-shaking');
    const top = cook.tops[p.id];
    top.style.zIndex = cook.z++;
    const dur = p.kind === 'powder' ? 1900 : 1700;
    top.animate([{ opacity: 0, transform: 'scale(.35)' }, { offset: .3, opacity: .7 }, { opacity: 1, transform: 'none' }],
      { duration: dur, delay: 380, easing: 'cubic-bezier(.3, 0, .3, 1)', fill: 'forwards' });
    if (p.kind === 'powder') { sprinkleSound(dur / 1000 + .2); pourPowder(mouth, edge, half, dur); cookFx(p.sfx, mouth.x + 70, mouth.y - 40, { size: 34, r: -6 }); }
    else { squishSound(dur / 1000); pourKimchi(mouth, edge, half, dur); cookFx(p.sfx, mouth.x + 60, mouth.y - 50, { size: 34, r: 6 }); }
    await wait(dur + 350);
    b.classList.remove('is-shaking');
    top.classList.add('is-in');

    // the empty packet tips back and slides off to the right
    b.animate([
      { transform: b.style.transform, opacity: 1 },
      { offset: .35, transform: `translate(${pose.tx + 30}px, ${pose.ty - 30}px) rotate(${pose.r * .55}deg)`, opacity: 1 },
      { transform: `translate(${pose.tx + 520}px, ${pose.ty - 60}px) rotate(-20deg)`, opacity: 0 }
    ], { duration: 850, easing: 'cubic-bezier(.45, 0, .55, 1)', fill: 'forwards' });
    cook.done.add(p.id);
    b.classList.add('is-used');
    await wait(600);
    cook.busy = false;
    const left = cook.cfg.packets.filter(o => !cook.done.has(o.id));
    if (left.length) {
      cookEl.step.textContent = cook.cfg.steps[2];
      cookTalk(cook.cfg.kid[2]);
      // the remaining packet scoots over into the empty spot (e.g. powder → where the kimchi packet was)
      const goneB = b, goneSpot = { x: goneB.offsetLeft + goneB.offsetWidth / 2, y: goneB.offsetTop + goneB.offsetHeight / 2 };
      left.forEach(o => {
        const ob = cook.packs[o.id];
        if (goneSpot.x < ob.offsetLeft + ob.offsetWidth / 2) {
          const sx = Math.round(goneSpot.x - (ob.offsetLeft + ob.offsetWidth / 2)), sy = Math.round(goneSpot.y - (ob.offsetTop + ob.offsetHeight / 2));
          ob._shift = { x: sx, y: sy };
          ob.style.left = (ob.offsetLeft + sx) + 'px'; ob.style.top = (ob.offsetTop + sy) + 'px';   // move it, then play the hop from the old spot
          ob.animate([{ transform: `translate(${-sx}px, ${-sy}px)` }, { offset: .5, transform: `translate(${-sx / 2}px, ${-sy / 2 - 26}px) rotate(-6deg)` }, { transform: 'none' }],
            { duration: 480, easing: 'cubic-bezier(.3, 0, .3, 1)' });
          blip(380, 620, .08, .14);
        }
        setTimeout(() => { ob.disabled = false; ob.classList.add('is-next'); }, 420);
      });
      return;
    }
    cook.step = 9;                                       // soups in → the cup wants hot water
    cookEl.step.textContent = cook.cfg.steps[3];
    cookTalk(cook.cfg.kid[3]);
    restart(cookEl.ramen, 'is-pop');
    cookEl.ramen.disabled = false;
    cookEl.ramen.classList.add('is-water');
    setCookCta(false);
  }

  // STEP 4 — hot water: a torn comic panel pops up over the dispenser photo (stream, splashes, steam)
  const WATER_SCRAP = [[4, 16], [58, 3], [132, 13], [204, 0], [262, 11], [338, 2], [397, 14], [389, 92], [400, 168], [391, 266], [318, 256], [236, 270], [158, 259], [84, 268], [10, 258], [0, 186], [9, 104]]
    .map(([x, y]) => [x * 1.9, y * 1.585]);                  // 760 × 428 — the cream-bread scrap, stretched to the photo's shape
  const waterAudio = new Audio('sound/pour-hot-water.mp3'); waterAudio.preload = 'auto';   // "Pour Hot Water In Cup" — freesound_community (Pixabay)
  function waterSound(ms) {
    try {
      const a = waterAudio.cloneNode(); a.volume = .9;
      a.play().catch(() => noise(ms / 1000, 1400, .8, .2));
      setTimeout(() => { const f = setInterval(() => { a.volume = Math.max(0, a.volume - .08); if (a.volume <= 0) { clearInterval(f); a.pause(); } }, 40); }, ms - 450);
    } catch (e) { noise(ms / 1000, 1400, .8, .2); }
  }
  function buildWaterPanel(w) {
    const pts = WATER_SCRAP, poly = pts.map(p => p.map(n => n.toFixed(1)).join(',')).join(' ');
    const clip = 'polygon(' + pts.map(([x, y]) => `${x.toFixed(1)}px ${y.toFixed(1)}px`).join(', ') + ')';
    const s = 760 / 1672, fx = 843 * s, fy = 262 * s, ly = 492 * s;     // faucet tip → where the water hits the noodles
    const drops = [[-38, -30], [-22, -44], [-8, -52], [10, -48], [26, -40], [40, -26], [-30, -14], [32, -12]];
    const steam = [[300, 0], [345, .5], [395, 1.1], [445, .3], [490, .8], [535, 1.4], [420, 1.9]];
    cookEl.panel.className = 'water-panel';
    cookEl.panel.innerHTML =
      `<svg class="ins-shadow" width="760" height="428" viewBox="0 0 760 428"><polygon points="${pts.map(([x, y]) => (x + 10).toFixed(1) + ',' + (y + 11).toFixed(1)).join(' ')}"/></svg>` +
      `<div class="ins-clip" style="clip-path:${clip}">` +
        `<img class="wp-img" src="${w.img}" alt="">` +
        `<i class="wp-stream" style="left:${fx - 7}px;top:${fy}px;height:${ly - fy}px"></i>` +
        `<i class="wp-ring" style="left:${fx - 34}px;top:${ly - 9}px"></i><i class="wp-ring r2" style="left:${fx - 34}px;top:${ly - 9}px"></i>` +
        drops.map(([x, y], k) => `<i class="wp-drop" style="left:${fx - 3}px;top:${ly - 4}px;--dx:${x}px;--dy:${y}px;animation-delay:${(k * .09).toFixed(2)}s"></i>`).join('') +
        steam.map(([x, d]) => `<i class="wp-steam" style="left:${x}px;top:${185 + (x % 3) * 6}px;animation-delay:${d}s"></i>`).join('') +
      `</div>` +
      `<svg class="ins-outline" width="760" height="428" viewBox="0 0 760 428"><polygon points="${poly}"/></svg>` +
      `<div class="ins-sfx wp-sfx">${w.sfx}</div><div class="ins-sfx2 wp-sfx2">${w.sfx2}</div>`;
  }
  async function addWater() {
    if (cook.step !== 9) return;
    cook.step = 10;
    const r = cookEl.ramen, P = cookEl.panel;
    r.classList.remove('is-water'); r.disabled = true;
    screens.cook.classList.add('is-insert');             // bubble + kid panel step aside
    P.classList.add('is-big');                           // panel pops up big in the middle
    panelPop();
    await wait(450);
    P.classList.add('is-pouring');                       // stream on, splashes, steam rising
    waterSound(4300);
    await wait(4300);
    P.classList.remove('is-pouring');
    P.classList.add('is-docked');                        // shrinks next to the cup and stays as a little memory panel
    screens.cook.classList.remove('is-insert');
    r.classList.add('is-hot');                           // broth + steam on the real cup
    restart(r, 'is-pop');
    await wait(500);
    cook.step = 11;
    cookEl.step.textContent = cook.cfg.steps[4];
    cookTalk(cook.cfg.kid[4]);
    restart(cookEl.kidPanel, 'is-happy');
    cookFx('STEAMY!', COOK_RAMEN.x + 210, COOK_RAMEN.y - 10, { size: 44, r: -6 });
    setCookCta(true, true);
  }

  // falling bits — gravity-ish arc from the mouth onto the noodles, then they vanish into the bowl
  function dropBit(cls, size, color, from, delay, dur, wobble) {
    const i = document.createElement('i');
    i.className = cls;
    i.style.width = size[0] + 'px'; i.style.height = size[1] + 'px';
    if (color) i.style.background = color;
    cookEl.bits.appendChild(i);
    const tx = COOK_BOWL.x + (Math.random() * 2 - 1) * COOK_BOWL.rx * .85, ty = COOK_BOWL.y + (Math.random() * 2 - 1) * COOK_BOWL.ry;
    const x0 = from.x - size[0] / 2, y0 = from.y - size[1] / 2, x1 = tx - size[0] / 2, y1 = ty - size[1] / 2;
    const r0 = Math.random() * 360, r1 = r0 + (Math.random() * 2 - 1) * wobble;
    const an = i.animate([
      { transform: `translate(${x0}px, ${y0}px) rotate(${r0}deg) scale(.7)`, opacity: 0 },
      { offset: .08, opacity: 1 },
      { offset: .5, transform: `translate(${x0 + (x1 - x0) * .45}px, ${y0 + (y1 - y0) * .32}px) rotate(${(r0 + r1) / 2}deg) scale(1)` },
      { offset: .88, transform: `translate(${x1}px, ${y1}px) rotate(${r1}deg) scale(.95)`, opacity: 1 },
      { transform: `translate(${x1}px, ${y1 + 4}px) rotate(${r1}deg) scale(.6)`, opacity: 0 }
    ], { duration: dur, delay, easing: 'cubic-bezier(.45, 0, .85, .55)', fill: 'both' });
    an.onfinish = () => i.remove();
  }
  function along(mouth, edge, half) {                  // a random point along the packet's opening
    const t = (Math.random() * 2 - 1) * half;
    return { x: mouth.x + edge.x * t, y: mouth.y + edge.y * t };
  }
  function pourKimchi(mouth, edge, half, dur) {
    for (let k = 0; k < 18; k++) {                      // chunky cabbage pieces, a few at a time
      const s = 9 + Math.random() * 9;
      dropBit('chunk k' + (1 + k % 4), [s * (1.5 + Math.random() * .7), s * 1.1], null, along(mouth, edge, half * .7), 60 + k * (dur - 600) / 18 + Math.random() * 60, 560 + Math.random() * 160, 160);
    }
    for (let k = 0; k < 30; k++) {                      // sauce drips
      const s = 4 + Math.random() * 4;
      dropBit('drop', [s, s * 1.25], Math.random() < .3 ? '#B9281A' : null, along(mouth, edge, half * .5), k * (dur - 400) / 30 + Math.random() * 80, 480 + Math.random() * 140, 20);
    }
  }
  function pourPowder(mouth, edge, half, dur) {
    const cols = ['#E8662A', '#D9481E', '#F29A4A', '#C23A1A', '#F4B26A'];
    for (let k = 0; k < 150; k++) {                     // a thin, fanning stream of grains
      const s = 2 + Math.random() * 3;
      dropBit('grain', [s, s], cols[k % cols.length], along(mouth, edge, half * .45), k * (dur - 450) / 150 + Math.random() * 40, 520 + Math.random() * 160, 0);
    }
    for (let k = 0; k < 6; k++) {                       // soft dust where it lands
      setTimeout(() => {
        const i = document.createElement('i'); i.className = 'puff';
        const w = 70 + Math.random() * 60;
        Object.assign(i.style, { width: w + 'px', height: w * .45 + 'px' });
        cookEl.bits.appendChild(i);
        const x = COOK_BOWL.x - w / 2 + (Math.random() * 2 - 1) * 50, y = COOK_BOWL.y - w * .3;
        i.animate([{ transform: `translate(${x}px, ${y}px) scale(.5)`, opacity: 0 }, { offset: .3, opacity: .9 },
          { transform: `translate(${x}px, ${y - 24}px) scale(1.3)`, opacity: 0 }], { duration: 900, easing: 'ease-out', fill: 'forwards' })
          .onfinish = () => i.remove();
      }, 500 + k * (dur - 500) / 6);
    }
  }

  cookEl.hit.addEventListener('click', () => {
    if (cookEl.cta.classList.contains('is-disabled')) return;
    if (cook.step === 11) return startWait();
    if (cook.step === 13 && shop.data.meal) return openMeal();
    toast(cook.cfg.soon || 'Next step is coming soon!');
  });

  // STEP 5 — the 3-minute wait: chopsticks pin the lid, the timer ticks for a bit, "a little while later…", 00:00 BEEP BEEP BEEP
  const mmss = s => String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
  function beepBeep(sets) {                              // kitchen-timer alarm: three short beeps, repeated
    try {
      const ac = ctx(), t0 = ac.currentTime;
      for (let k = 0; k < sets; k++) for (let j = 0; j < 3; j++) {
        const t = t0 + k * .75 + j * .17;
        const o = ac.createOscillator(), g = ac.createGain();
        o.type = 'square'; o.frequency.value = 2350;
        g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.09, t + .005);
        g.gain.setValueAtTime(.09, t + .1); g.gain.linearRampToValueAtTime(0, t + .115);
        o.connect(g).connect(ac.destination); o.start(t); o.stop(t + .13);
      }
    } catch (e) { /* no audio */ }
  }
  async function startWait() {
    if (cook.step !== 11) return;
    cook.step = 12;
    const w = cook.cfg.wait, r = cookEl.ramen;
    setCookCta(false);
    cookEl.hint.textContent = 'Waiting… ' + mmss(w.seconds);
    cookEl.panel.classList.add('is-gone');               // the little water panel steps away
    r.classList.add('is-shut');                          // lid pressed shut with the chopsticks
    restart(r, 'is-pop');
    blip(900, 420, .08, .22); setTimeout(() => blip(1100, 520, .07, .2), 110);   // clack-clack
    cookFx('CLACK!', COOK_RAMEN.x + 300, COOK_RAMEN.y + 60, { size: 38, r: -8 });
    cookEl.step.textContent = w.steps[0];
    cookTalk(w.kid[0]);
    await wait(500);
    if (cook.step !== 12) return;
    cookEl.timer.classList.add('is-on');                 // timer slides in at 03:00 and starts ticking
    let left = w.seconds;
    cookEl.digits.textContent = mmss(left);
    await new Promise(res => {
      let n = 0;
      cook.tick = setInterval(() => {
        left--; n++;
        cookEl.digits.textContent = mmss(left);
        cookEl.hint.textContent = 'Waiting… ' + mmss(left);
        restart(cookEl.timer, 'is-tick');
        blip(1500, 1500, .03, .05);                      // soft tick
        if (n >= w.tick || cook.step !== 12) { clearInterval(cook.tick); res(); }
      }, 1000);
    });
    await wait(150);
    if (cook.step !== 12) return;
    cookEl.skip.classList.add('is-on');                  // "A LITTLE WHILE LATER…" cut
    cookTalk(w.kid[1]);
    await wait(800);
    if (cook.step !== 12) return;
    cookEl.digits.textContent = '00:00';
    cookEl.skip.classList.remove('is-on');
    cookEl.timer.classList.add('is-done');               // flashing red, shaking
    beepBeep(3);
    cookFx('BEEP! BEEP! BEEP!', 1040 - 40, 300 - 100, { size: 36, r: -6 });
    setTimeout(() => cookFx('BEEP!', 1240 - 40, 460 - 100, { size: 30, r: 8 }), 750);
    await wait(900);
    if (cook.step !== 12) return;
    cook.step = 13;
    cookEl.step.textContent = w.steps[1];
    cookTalk(w.kid[2]);
    restart(cookEl.kidPanel, 'is-happy');
    cookEl.word.innerHTML = cook.cfg.eatCta.word;
    setCookCta(true, true);
    cookEl.hint.textContent = cook.cfg.eatCta.hint;
  }
  $('#cook-back').addEventListener('click', () => { clearInterval(cook.tick); cook.step = -1; show('pay'); });

  /* ------------------------------------------------------------------
   * EP.5 · MEAL (FUEL 01) — at a table in the store:
   *   · ramen: tap the chopsticks → they fly off, the lid flips back → cooked ramen, steaming
   *   · rice ball, the real way: pull the centre strip down (drag), slide the right wrapper off (drag →),
   *     then the left one (drag ←) — a tap does each pull for you
   * ------------------------------------------------------------------ */
  screens.meal = $('#screen-meal');
  const mealEl = {
    bg: $('#meal-bg'), step: $('#meal-step'), line: $('#meal-line'),
    ramen: $('#meal-ramen'), done: $('#mr-done'), waitImg: $('#mr-wait'), lid: $('#mr-lid'), sticks: $('#mr-sticks'),
    og: $('#onigiri'), nori: $('#og-nori'), left: $('#og-left'), right: $('#og-right'), strip: $('#og-strip'), tab: $('#og-tab'), tag: $('#og-tag'),
    hitStrip: $('#og-hit-strip'), hitRight: $('#og-hit-right'), hitLeft: $('#og-hit-left'),
    kid: $('#meal-kid'), kidPanel: $('#meal-kid-panel'),
    cta: $('#meal-cta'), hint: $('#meal-hint'), hit: $('#meal-hit'), fx: $('#meal-fx')
  };
  const meal = { cfg: null, ramen: false, og: 'strip', busy: false };
  const OG = { x: 840, y: 392 };                        // rice ball box (view coords)
  Object.values(window.CUS_SHOPS || {}).forEach(d => {
    if (!d.meal) return;
    const m = d.meal;
    [m.bg, m.cupWait, m.cupDone, m.onigiri.left, m.onigiri.nori, m.onigiri.strip, m.onigiri.right].forEach(src => { const im = new Image(); im.src = src; });
  });
  function mealFx(text, x, y, opts) { const keep = shopEl.fx; shopEl.fx = mealEl.fx; fxWord(text, 40 + x, 100 + y, opts || {}); shopEl.fx = keep; }
  function mealTalk(text) { mealEl.line.textContent = text; restart(mealEl.line.parentElement, 'is-pop'); }
  const zipSound = () => noise(.32, 3800, 1.4, .2, t => Math.abs(Math.sin(t * 140)));            // tear strip: zzzip
  const crinkleSound = () => noise(.45, 2600, .6, .16, () => Math.random() > .65 ? 1 : .25);      // plastic sliding off

  function openMeal() {
    const d = shop.data, cfg = meal.cfg = d.meal;
    meal.ramen = false; meal.og = 'strip'; meal.busy = false;
    mealEl.bg.src = cfg.bg;
    mealEl.waitImg.src = mealEl.lid.src = mealEl.sticks.src = cfg.cupWait;
    mealEl.done.src = cfg.cupDone;
    [mealEl.lid, mealEl.sticks, mealEl.strip, mealEl.right, mealEl.left, mealEl.tab].forEach(el => { el.getAnimations().forEach(a => a.cancel()); el.style.cssText = ''; });
    mealEl.ramen.className = 'meal-ramen is-next'; mealEl.ramen.disabled = false;
    mealEl.left.src = cfg.onigiri.left || cfg.onigiri.base; mealEl.nori.src = cfg.onigiri.nori; mealEl.strip.src = cfg.onigiri.strip; mealEl.right.src = cfg.onigiri.right;
    mealEl.og.className = 'onigiri';
    setOgStep('strip');
    fitKid(mealEl.kid, d, d.kidRest || CHARS[idx].img, 'happy');
    mealEl.kidPanel.style.setProperty('--tone', CHARS[idx].tone);
    if (d.panelDots) mealEl.kidPanel.style.setProperty('--dots', d.panelDots); else mealEl.kidPanel.style.removeProperty('--dots');
    mealStep();
    mealTalk(cfg.kid.start);
    setMealCta(false);
    screens.meal.classList.remove('is-in');
    show('meal');
    requestAnimationFrame(() => requestAnimationFrame(() => screens.meal.classList.add('is-in')));
  }
  function setOgStep(s) {
    meal.og = s;
    mealEl.og.dataset.step = s;
    mealEl.tag.textContent = meal.cfg.onigiri.tags[s] || '';
  }
  function mealStep() {
    const c = meal.cfg.steps;
    mealEl.step.textContent = meal.ramen && meal.og === 'done' ? c.done : meal.ramen ? c.og : meal.og === 'done' ? c.ramen : c.both;
  }
  function setMealCta(on, flash) {
    mealEl.cta.classList.toggle('is-disabled', !on);
    mealEl.hit.disabled = !on;
    mealEl.hint.textContent = on ? meal.cfg.cta.on : meal.cfg.cta.off;
    if (on && flash) { restart(mealEl.cta, 'just-on'); try { chime(0); } catch (e) { /* no audio */ } }
  }
  function mealCheck() {
    mealStep();
    if (!(meal.ramen && meal.og === 'done')) return;
    setTimeout(() => { mealTalk(meal.cfg.kid.ready); restart(mealEl.kidPanel, 'is-happy'); setMealCta(true, true); }, 700);
  }

  // ramen: chopsticks off, lid back
  mealEl.ramen.addEventListener('click', async () => {
    if (meal.ramen) return;
    meal.ramen = true;
    const r = mealEl.ramen;
    r.classList.remove('is-next'); r.disabled = true;
    blip(900, 420, .08, .22); setTimeout(() => blip(1100, 520, .07, .2), 110);
    mealFx('CLACK!', 410 + 290, 300 + 60, { size: 38, r: 8 });
    mealEl.sticks.style.opacity = 1; mealEl.lid.style.opacity = 1;
    r.classList.add('is-open');                          // cooked ramen underneath
    mealEl.sticks.animate([
      { transform: 'none', opacity: 1 },
      { offset: .5, transform: 'translate(90px, -120px) rotate(16deg)', opacity: 1 },
      { transform: 'translate(260px, -170px) rotate(34deg)', opacity: 0 }
    ], { duration: 650, easing: 'cubic-bezier(.3, 0, .4, 1)', fill: 'forwards' });
    await wait(220);
    ripSound();
    mealEl.lid.animate([
      { transform: 'none', opacity: 1 },
      { offset: .6, transform: 'perspective(700px) rotateX(120deg) translateY(-18px)', opacity: 1 },
      { transform: 'perspective(700px) rotateX(165deg) translateY(-24px)', opacity: 0 }
    ], { duration: 560, easing: 'cubic-bezier(.4, 0, .3, 1)', fill: 'forwards' });
    await wait(480);
    restart(r, 'is-pop');
    mealFx('STEAMY~!', 410 + 190, 300 - 30, { size: 44, r: -6 });
    mealTalk(meal.cfg.kid.ramen);
    mealCheck();
  });

  // rice ball pulls — drag (or tap) on the current part
  function dragPart(hit, axis, dist, step) {            // axis: 'y+' (down), 'x+' (right), 'x-' (left)
    let on = false, x0 = 0, y0 = 0, p = 0, moved = false;
    const scale = () => mealEl.og.getBoundingClientRect().width / 260;
    hit.addEventListener('pointerdown', e => {
      if (meal.og !== step || meal.busy) return;
      on = true; moved = false; p = 0; x0 = e.clientX; y0 = e.clientY;
      hit.setPointerCapture(e.pointerId);
      partStart(step);
    });
    hit.addEventListener('pointermove', e => {
      if (!on) return;
      const k = scale();
      const d = axis === 'y+' ? (e.clientY - y0) / k : axis === 'x+' ? (e.clientX - x0) / k : (x0 - e.clientX) / k;
      if (Math.abs(d) > 6) moved = true;
      p = Math.max(0, Math.min(1, d / dist));
      partMove(step, p);
      if (p >= 1) { on = false; partCommit(step, p); }
    });
    const end = () => {
      if (!on) return;
      on = false;
      if (!moved || p > .55) return partCommit(step, moved ? p : 0);   // a tap does the whole pull
      partCancel(step, p);
    };
    hit.addEventListener('pointerup', end);
    hit.addEventListener('pointercancel', end);
  }
  function partStart(step) {
    mealEl.og.classList.add('is-busy');
    if (step === 'strip') { mealEl.tab.style.opacity = 1; zipSound(); }
    else crinkleSound();
  }
  const stripClip = p => `inset(${(37 + p * 26.6).toFixed(2)}% 0 0 0)`;        // the strip tears away from the top down
  function partMove(step, p) {
    if (step === 'strip') {
      mealEl.strip.style.clipPath = stripClip(p);
      mealEl.tab.style.transform = `translateY(${(p * 214).toFixed(1)}px) rotate(${(-p * 14).toFixed(1)}deg)`;
    } else if (step === 'right') {
      mealEl.right.style.transform = `translate(${(p * 120).toFixed(1)}px, ${(-p * 10).toFixed(1)}px) rotate(${(p * 7).toFixed(1)}deg)`;
    } else {
      mealEl.left.style.transform = `translate(${(-p * 120).toFixed(1)}px, ${(-p * 10).toFixed(1)}px) rotate(${(-p * 7).toFixed(1)}deg)`;
    }
  }
  function partCancel(step, p) {
    mealEl.og.classList.remove('is-busy');
    const el = step === 'strip' ? mealEl.strip : step === 'right' ? mealEl.right : mealEl.left;
    if (step === 'strip') {
      mealEl.strip.animate([{ clipPath: stripClip(p) }, { clipPath: stripClip(0) }], { duration: 250, easing: 'ease-out' });
      mealEl.strip.style.clipPath = '';
      mealEl.tab.animate([{ transform: mealEl.tab.style.transform, opacity: 1 }, { transform: 'none', opacity: 0 }], { duration: 250 });
      mealEl.tab.style.cssText = '';
    } else {
      el.animate([{ transform: el.style.transform }, { transform: 'none' }], { duration: 320, easing: 'cubic-bezier(.3, 1.5, .5, 1)' });
      el.style.transform = '';
    }
  }
  async function partCommit(step, p) {
    if (meal.busy || meal.og !== step) return;
    meal.busy = true;
    const og = mealEl.og, lines = meal.cfg.kid;
    if (step === 'strip') {
      if (!p) { mealEl.tab.style.opacity = 1; zipSound(); }
      mealEl.strip.animate([{ clipPath: stripClip(p) }, { clipPath: stripClip(1) }], { duration: Math.max(120, 420 * (1 - p)), easing: 'ease-in', fill: 'forwards' });
      mealEl.tab.animate([{ transform: `translateY(${p * 214}px)`, opacity: 1 }, { offset: .5, transform: 'translateY(214px) rotate(-14deg)', opacity: 1 },
        { transform: 'translate(-120px, 300px) rotate(-60deg)', opacity: 0 }], { duration: 650, easing: 'cubic-bezier(.4, 0, .6, 1)', fill: 'forwards' });
      await wait(Math.max(120, 420 * (1 - p)));
      og.classList.add('is-strip-off');
      mealFx('ZIIIP!', OG.x + 150, OG.y + 40, { size: 36, r: -8 });
      mealTalk(lines.strip);
      await wait(400);
      setOgStep('right');
    } else {
      const right = step === 'right', el = right ? mealEl.right : mealEl.left, s = right ? 1 : -1;
      if (!p) crinkleSound();
      el.animate([
        { transform: el.style.transform || 'none', opacity: 1 },
        { transform: `translate(${s * 300}px, -30px) rotate(${s * 22}deg)`, opacity: 0 }
      ], { duration: 520, easing: 'cubic-bezier(.4, 0, .6, 1)', fill: 'forwards' });
      mealFx(right ? 'SHHK!' : 'SHHK~', OG.x + (right ? 230 : 20), OG.y + 60, { size: 34, r: right ? 8 : -8 });
      await wait(420);
      mealTalk(right ? lines.right : lines.left);
      setOgStep(right ? 'left' : 'done');
      if (!right) { restart(og, 'is-pop'); mealFx('PERFECT!', OG.x + 130, OG.y - 20, { size: 42, r: -6 }); try { chime(.05); } catch (e) { /* no audio */ } }
    }
    og.classList.remove('is-busy');
    meal.busy = false;
    if (meal.og === 'done') mealCheck(); else mealStep();
  }
  dragPart(mealEl.hitStrip, 'y+', 200, 'strip');
  dragPart(mealEl.hitRight, 'x+', 140, 'right');
  dragPart(mealEl.hitLeft, 'x-', 140, 'left');

  mealEl.hit.addEventListener('click', () => {
    if (mealEl.cta.classList.contains('is-disabled')) return;
    if (shop.data.story) return openStory();
    toast(meal.cfg.soon || 'Next step is coming soon!');
  });
  $('#meal-back').addEventListener('click', () => show('cook'));

  /* ------------------------------------------------------------------
   * EP.6 · BREAK (FUEL 01) — a short webtoon beat, advanced with the ➜ arrow:
   *   0 싱긋 "Ahh… I can finally breathe."  →  1 ? + humming from the right (sfx)
   *   →  2 cut: the excited kid (candy-pattern panel)  →  3 cut: memory (crayon sky) "I used to smile like that…"
   *   →  4 헉 "It's already 3:30?? …I'm gonna be late!!"  →  THE END
   * ------------------------------------------------------------------ */
  screens.story = $('#screen-story');
  const stEl = {
    view: $('#story-view'), a: $('#story-scene-a'), b: $('#story-scene-b'), dim: $('#story-dim'), hum: $('#story-hum'),
    step: $('#story-step'), bubble: $('#story-bubble'), bubbleImg: document.querySelector('#story-bubble img'), line: $('#story-line'),
    cutKid: $('#cut-kid'), cutMem: $('#cut-memory'), memLine: $('#memory-line'),
    cta: $('#story-cta'), hint: $('#story-hint'), hit: $('#story-hit'), end: $('#story-end'), verdict: $('#story-verdict'), fx: $('#story-fx')
  };
  const story = { cfg: null, beat: 0, front: 'a', timers: [] };
  Object.values(window.CUS_SHOPS || {}).forEach(d => {
    if (!d.story) return;
    const s = d.story;
    [s.sipping, s.taste, s.sent, s.smile, s.huh, s.shock, s.phone, s.front, s.photo, s.go, s.shot, s.kakao && s.kakao.wall, s.buzz && s.buzz.scene, s.kid && s.kid.art, s.kid && s.kid.bg, s.memory.art, s.memory.bg].filter(Boolean).forEach(src => { const im = new Image(); im.src = src; });
  });
  function stFx(text, x, y, opts) { const keep = shopEl.fx; shopEl.fx = stEl.fx; fxWord(text, 40 + x, 100 + y, opts || {}); shopEl.fx = keep; }
  function stScene(src) {                                // cross-fade between two scene layers
    const on = story.front === 'a' ? stEl.b : stEl.a, off = story.front === 'a' ? stEl.a : stEl.b;
    on.src = src; on.classList.add('is-on'); off.classList.remove('is-on');
    story.front = story.front === 'a' ? 'b' : 'a';
  }
  function stSay(text, shout) {
    stEl.bubble.classList.remove('is-hide');
    stEl.bubble.classList.toggle('is-shout', !!shout);
    stEl.bubbleImg.src = shout ? 'img/sweet_kid/bubbles/eat_round.svg' : 'img/sweet_kid/bubbles/eat_line.svg';
    stEl.line.textContent = text;
    restart(stEl.bubble, 'is-pop');
  }
  function stNext(hint, delay) {                         // the bottom-right NEXT button wakes up after each beat
    stEl.cta.classList.add('is-disabled'); stEl.hit.disabled = true;
    stEl.hint.textContent = '…';
    story.timers.push(setTimeout(() => {
      stEl.cta.classList.remove('is-disabled'); stEl.hit.disabled = false;
      stEl.hint.textContent = hint;
      restart(stEl.cta, 'just-on');
    }, delay || 500));
  }
  // cheerful kid humming — a bouncy, skipping tune sung on "mm~" (synth: two detuned voices + vibrato
  // through a nasal formant), high like a little kid; loops until humSound(false)
  const HUM_TUNE = [   // [semitones from C5, beats]  — ~152 bpm, skipping dotted rhythm
    [7, .75], [9, .25], [7, .5], [4, .5], [5, .75], [7, .25], [9, 1],
    [12, .5], [11, .5], [9, .5], [7, .5], [9, .75], [7, .25], [4, 1],
    [7, .75], [9, .25], [7, .5], [12, .5], [11, .75], [9, .25], [7, .5], [4, .5],
    [5, .5], [7, .5], [4, .5], [2, .5], [0, 1.5], [null, .5]
  ];
  const hum = { ctxOn: false, stopAt: 0, timer: 0, master: null };
  function humLoop() {
    const ac = ctx(), beat = 60 / 152;
    let t = Math.max(ac.currentTime + .05, hum.next || 0);
    HUM_TUNE.forEach(([st, b]) => {
      const dur = b * beat;
      if (st !== null) {
        const f = 523.25 * Math.pow(2, st / 12);
        const g = ac.createGain();
        g.gain.setValueAtTime(0, t);
        g.gain.linearRampToValueAtTime(.24, t + .03);                 // soft "m" onset
        g.gain.setValueAtTime(.2, t + dur * .7);
        g.gain.linearRampToValueAtTime(0, t + dur * .96);
        const vib = ac.createOscillator(), vg = ac.createGain();
        vib.frequency.value = 6.2; vg.gain.value = f * .012;          // childish wobble
        vib.connect(vg);
        [[0, 'triangle', 1], [7, 'sine', .45]].forEach(([cents, type, lvl]) => {
          const o = ac.createOscillator(), og = ac.createGain();
          o.type = type; o.detune.value = cents;
          o.frequency.setValueAtTime(f * .94, t);                    // scoop up into the note
          o.frequency.exponentialRampToValueAtTime(f, t + .05);
          vg.connect(o.frequency);
          og.gain.value = lvl;
          o.connect(og).connect(g);
          o.start(t); o.stop(t + dur);
        });
        vib.start(t); vib.stop(t + dur);
        g.connect(hum.master);
      }
      t += dur;
    });
    hum.next = t;
    hum.timer = setTimeout(() => { if (hum.ctxOn) humLoop(); }, Math.max(100, (t - ac.currentTime - .4) * 1000));
  }
  function humSound(on) {
    try {
      const ac = ctx();
      if (on) {
        if (hum.ctxOn) return;
        hum.ctxOn = true; hum.next = 0;
        hum.master = ac.createGain();
        const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1900; lp.Q.value = .7;
        const nasal = ac.createBiquadFilter(); nasal.type = 'peaking'; nasal.frequency.value = 1100; nasal.Q.value = 2.2; nasal.gain.value = 7;  // closed-mouth "mm" buzz
        hum.master.gain.setValueAtTime(0, ac.currentTime); hum.master.gain.linearRampToValueAtTime(.55, ac.currentTime + .3);
        hum.master.connect(nasal).connect(lp).connect(ac.destination);
        humLoop();
      } else if (hum.ctxOn) {
        hum.ctxOn = false; clearTimeout(hum.timer);
        const m = hum.master;
        m.gain.cancelScheduledValues(ac.currentTime);
        m.gain.setValueAtTime(m.gain.value, ac.currentTime); m.gain.linearRampToValueAtTime(0, ac.currentTime + .8);
        setTimeout(() => { try { m.disconnect(); } catch (e) { /* gone */ } }, 1200);
      }
    } catch (e) { /* no audio */ }
  }
  function shockSound() {                                // "!!" sting: falling whistle + thump
    try {
      const ac = ctx(), t = ac.currentTime;
      const o = ac.createOscillator(), g = ac.createGain();
      o.type = 'sawtooth'; o.frequency.setValueAtTime(1400, t); o.frequency.exponentialRampToValueAtTime(260, t + .35);
      g.gain.setValueAtTime(.12, t); g.gain.exponentialRampToValueAtTime(.001, t + .4);
      o.connect(g).connect(ac.destination); o.start(t); o.stop(t + .42);
    } catch (e) { /* no audio */ }
    blip(160, 60, .25, .35);
  }

  // OFFICE finale extras: students' giggles (synth "ha-ha-ha" in three voices) and the phone's 띠링
  const giggle = { on: false, timer: 0 };
  function giggleBurst() {
    try {
      const ac = ctx();
      [[880, 0], [1040, .22], [760, .5]].forEach(([f0, delay]) => {
        for (let k = 0; k < 4; k++) {
          const t = ac.currentTime + delay + k * .13, f = f0 * (1 - k * .06);
          const o = ac.createOscillator(), g = ac.createGain(), bp = ac.createBiquadFilter();
          o.type = 'sawtooth'; o.frequency.setValueAtTime(f * 1.08, t); o.frequency.exponentialRampToValueAtTime(f * .9, t + .09);
          bp.type = 'bandpass'; bp.frequency.value = 1500; bp.Q.value = 1.6;
          g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.07, t + .012); g.gain.exponentialRampToValueAtTime(.001, t + .1);
          o.connect(bp).connect(g).connect(ac.destination); o.start(t); o.stop(t + .11);
        }
      });
    } catch (e) { /* no audio */ }
  }
  // a recorded giggle (story.kid.sound) loops while the students laugh; otherwise the Web Audio bursts
  let giggleAudio = null, giggleFade = null;
  function giggleFile(src) {
    if (!giggleAudio || giggleAudio.dataset.src !== src) {
      giggleAudio = new Audio(src); giggleAudio.dataset.src = src; giggleAudio.loop = true; giggleAudio.preload = 'auto';
    }
    return giggleAudio;
  }
  function giggleSound(on) {
    clearTimeout(giggle.timer); giggle.on = on;
    clearInterval(giggleFade);
    const file = story.cfg && story.cfg.kid && story.cfg.kid.sound;
    if (!on) {
      const a = giggleAudio;
      if (a && !a.paused) giggleFade = setInterval(() => {                     // soft fade-out, then stop
        a.volume = Math.max(0, a.volume - .08);
        if (a.volume <= 0) { clearInterval(giggleFade); a.pause(); }
      }, 50);
      return;
    }
    if (file) {
      const a = giggleFile(file); a.currentTime = 0; a.volume = .9;
      a.play().catch(() => { /* blocked: stay quiet */ });
      return;
    }
    (function loop() { if (!giggle.on) return; giggleBurst(); giggle.timer = setTimeout(loop, 1700 + Math.random() * 900); })();
  }
  function vibrateSound() {                              // phone on vibrate: ~0.45 s low rattling buzz
    try {
      const ac = ctx(), t = ac.currentTime, o = ac.createOscillator(), lfo = ac.createOscillator(), lg = ac.createGain(), f = ac.createBiquadFilter(), g = ac.createGain();
      o.type = 'sawtooth'; o.frequency.value = 150;
      lfo.type = 'square'; lfo.frequency.value = 32; lg.gain.value = 22; lfo.connect(lg).connect(o.frequency);   // the rattle
      f.type = 'lowpass'; f.frequency.value = 520;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.32, t + .03); g.gain.setValueAtTime(.32, t + .4); g.gain.linearRampToValueAtTime(0, t + .48);
      o.connect(f).connect(g).connect(ac.destination);
      o.start(t); lfo.start(t); o.stop(t + .5); lfo.stop(t + .5);
    } catch (e) { /* no audio */ }
  }
  function noiseHit(ac, at, dur, freq, vol) {          // one short filtered noise burst
    const b = ac.createBuffer(1, Math.floor(ac.sampleRate * dur), ac.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 2.2);
    const n = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
    n.buffer = b; f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = .9; g.gain.value = vol;
    n.connect(f).connect(g).connect(ac.destination); n.start(at);
  }
  function crunchSound(n) {                              // crunchy cereal: a few quick, crackly bites
    try { const ac = ctx(), t = ac.currentTime; for (let i = 0; i < n; i++) { const at = t + i * .17 + Math.random() * .05; noiseHit(ac, at, .07, 2200 + Math.random() * 1800, .55); noiseHit(ac, at + .03, .05, 3800, .3); } } catch (e) { /* no audio */ }
  }
  function shutterSound() {                              // phone camera: a crisp, loud "찰-칵" (click … clack)
    try {
      const ac = ctx(), t = ac.currentTime;
      const tick = (at, freq, vol, dur, body) => {        // bright click + a short mechanical thunk under it
        noiseHit(ac, at, dur, freq, vol);
        const o = ac.createOscillator(), g = ac.createGain(); o.type = 'square'; o.frequency.setValueAtTime(body, at); o.frequency.exponentialRampToValueAtTime(body * .45, at + .05);
        g.gain.setValueAtTime(.22, at); g.gain.exponentialRampToValueAtTime(.001, at + .06);
        o.connect(g).connect(ac.destination); o.start(at); o.stop(at + .07);
      };
      tick(t, 5200, 1.6, .03, 420);                        // 찰
      tick(t + .085, 2600, 1.5, .05, 260);                 // 칵
    } catch (e) { /* no audio */ }
  }
  function kakaoSound() {                                // message sent: a soft little blip
    try {
      const ac = ctx(), t = ac.currentTime;
      [[880, 0], [1320, .08]].forEach(([f, d]) => {
        const o = ac.createOscillator(), g = ac.createGain(); o.type = 'sine'; o.frequency.value = f;
        g.gain.setValueAtTime(0, t + d); g.gain.linearRampToValueAtTime(.16, t + d + .015); g.gain.exponentialRampToValueAtTime(.001, t + d + .22);
        o.connect(g).connect(ac.destination); o.start(t + d); o.stop(t + d + .25);
      });
    } catch (e) { /* no audio */ }
  }
  function sighSound() {                                 // a tired man's sigh: short breath in… long "haaa~" out
    try {
      const ac = ctx(), t = ac.currentTime, len = 1.9;
      const buf = ac.createBuffer(1, Math.floor(ac.sampleRate * len), ac.sampleRate), d = buf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      const n = ac.createBufferSource(); n.buffer = buf;
      const bp = ac.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = 1.1;
      bp.frequency.setValueAtTime(1500, t); bp.frequency.linearRampToValueAtTime(1100, t + .4);
      bp.frequency.setValueAtTime(1250, t + .5); bp.frequency.exponentialRampToValueAtTime(520, t + 1.85);
      const ng = ac.createGain(); ng.gain.setValueAtTime(0, t);
      ng.gain.linearRampToValueAtTime(.07, t + .18); ng.gain.linearRampToValueAtTime(0, t + .38);        // breath in
      ng.gain.linearRampToValueAtTime(.34, t + .6); ng.gain.exponentialRampToValueAtTime(.0008, t + 1.85); // haaa~ out
      n.connect(bp).connect(ng).connect(ac.destination); n.start(t); n.stop(t + len);
      [[118, 700, 7], [118, 1150, 9]].forEach(([f0, fm, q]) => {   // a little voice under the breath
        const o = ac.createOscillator(), fl = ac.createBiquadFilter(), g = ac.createGain();
        o.type = 'sawtooth'; o.frequency.setValueAtTime(f0, t + .5); o.frequency.exponentialRampToValueAtTime(84, t + 1.5);
        fl.type = 'bandpass'; fl.frequency.value = fm; fl.Q.value = q;
        g.gain.setValueAtTime(0, t + .5); g.gain.linearRampToValueAtTime(.05, t + .62); g.gain.exponentialRampToValueAtTime(.0005, t + 1.4);
        o.connect(fl).connect(g).connect(ac.destination); o.start(t + .5); o.stop(t + 1.5);
      });
    } catch (e) { /* no audio */ }
  }
  function dingSound() {
    try {
      const ac = ctx();
      [[1318.5, 0], [2093, .14]].forEach(([f, d]) => {
        const t = ac.currentTime + d, o = ac.createOscillator(), g = ac.createGain();
        o.type = 'sine'; o.frequency.value = f;
        g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.22, t + .01); g.gain.exponentialRampToValueAtTime(.001, t + .9);
        o.connect(g).connect(ac.destination); o.start(t); o.stop(t + .95);
      });
    } catch (e) { /* no audio */ }
  }
  const STORY_DEF = { ep: '<b>EP.6</b>BREAK', hum: ['HMM-HMM~♪', 'LA-LA~'], sfx: ['♪ HUMMM~', '♫ HEHE!'] };

  function openStory() {
    const cfg = story.cfg = shop.data.story;
    story.timers.forEach(clearTimeout); story.timers = [];
    giggleSound(false);
    if (cfg.kid && cfg.kid.sound) giggleFile(cfg.kid.sound);           // start fetching the giggle now
    $('#story-ep').innerHTML = cfg.ep || STORY_DEF.ep;
    const hw = cfg.humWords || STORY_DEF.hum, cs = (cfg.kid && cfg.kid.sfx) || STORY_DEF.sfx, latte = cfg.mode === 'latte';
    $('#hum-w1').textContent = hw[0]; $('#hum-w2').textContent = hw[1];
    $('#cut-sfx1').textContent = cs[0]; $('#cut-sfx2').textContent = cs[1];
    const nt = $('#story-notify'); nt.classList.remove('is-on', 'is-off');
    if (cfg.notify) { $('#sn-app').textContent = cfg.notify.app; $('#sn-from').textContent = cfg.notify.from; $('#sn-text').textContent = cfg.notify.text; }
    story.beat = 0; story.front = 'a';
    stEl.a.src = cfg.taste || cfg.sipping || cfg.smile; stEl.a.classList.add('is-on'); stEl.b.classList.remove('is-on');
    stEl.dim.classList.remove('is-on'); stEl.hum.classList.remove('is-on');
    $('#story-front').classList.remove('is-on', 'is-top');
    screens.story.classList.toggle('v-office', !!cfg.notify || latte);
    screens.story.classList.toggle('v-latte', latte);
    $('#story-flash').classList.remove('is-on');
    $('#story-photo').className = 'story-photo'; $('#story-kakao').className = 'story-kakao';
    document.querySelectorAll('#story-kakao .kk-msg').forEach(m => m.classList.remove('is-on'));
    if (latte) {
      $('#story-photo-img').src = cfg.shot; $('#kk-pic-img').src = cfg.shot;
      $('#kk-room').textContent = cfg.kakao.room; $('#kk-text-p').textContent = cfg.kakao.text;
      $('#story-kakao').style.backgroundImage = `url("${cfg.kakao.wall}")`;
      document.querySelectorAll('#story-kakao .kk-time').forEach(t => { t.textContent = cfg.kakao.time; });
    }
    document.querySelector('#cut-memory .heh').textContent = cfg.memory.sfx || 'heh.';
    document.querySelector('#cut-note-text').textContent = cfg.memory.note || '';
    [stEl.cutKid, stEl.cutMem].forEach(c => c.className = c.className.replace(/\bis-\S+/g, '').trim());
    if (cfg.kid) { $('#cut-kid-bg').src = cfg.kid.bg; $('#cut-kid-art').src = cfg.kid.art; }
    $('#cut-memory-bg').src = cfg.memory.bg; $('#cut-memory-art').src = cfg.memory.art;
    stEl.memLine.textContent = cfg.memory.line;
    stEl.end.classList.remove('is-on'); stEl.verdict.textContent = cfg.verdict;
    stEl.cta.classList.remove('is-hidden');
    stNext(cfg.hints[0], 99999);
    stEl.step.textContent = cfg.steps[0];
    stEl.bubble.classList.add('is-hide'); stEl.bubble.classList.remove('is-right', 'is-head');
    if (latte) stEl.bubble.classList.add('is-head');      // LATTE: he sits on the left, his lines sit right of his head
    screens.story.classList.remove('is-in');
    show('story');
    requestAnimationFrame(() => requestAnimationFrame(() => screens.story.classList.add('is-in')));
    if (latte) {                                         // LATTE: the first sip, savoring it (음미)… 우옷?
      story.timers.push(setTimeout(() => { slurp(1.1); stFx('SLURP…', 515, 400, { size: 40, r: -8 }); }, 600));
      story.timers.push(setTimeout(() => { crunchSound(3); stFx('CRUNCH!', 545, 560, { size: 40, r: 8 }); }, 1500));
      story.timers.push(setTimeout(() => { stSay(cfg.lines.smile); stNext(cfg.hints[0], 900); }, 2100));
    } else if (cfg.sipping) {                            // OFFICE: a long sip through the straw… then 크으
      story.timers.push(setTimeout(() => { slurp(1.6); stFx('SLUUURP~', 880, 250, { size: 42, r: -6 }); }, 700));
      story.timers.push(setTimeout(() => {
        stScene(cfg.smile);
        stSay(cfg.lines.smile);
        stNext(cfg.hints[0], 900);
      }, 2600));
    } else story.timers.push(setTimeout(() => {
      stSay(cfg.lines.smile);
      stFx('SLURP~', 640, 300, { size: 38, r: -6 });
      stNext(cfg.hints[0], 700);
    }, 700));
  }

  // OFFICE finale: 크으 → giggles by the door → the students → school-days memory → 띠링! work chat → 가보자!
  function officeBeat(cfg) {
    if (story.beat === 1) {                              // he hears the students laughing and looks over
      stScene(cfg.huh);
      stEl.bubble.classList.add('is-hide');
      stEl.step.textContent = cfg.steps[1];
      story.timers.push(setTimeout(() => { stEl.hum.classList.add('is-on'); giggleSound(true); }, 350));
      story.timers.push(setTimeout(() => stEl.hum.classList.remove('is-on'), 2800));   // HAHAHA! hops for a moment, then fades (the giggles keep going)
      stNext(cfg.hints[1], 1200);
    } else if (story.beat === 2) {                       // cut: the giggling students (left); he stays bright, in front
      stEl.dim.classList.add('is-on');
      stEl.cutKid.classList.add('is-on');
      if (cfg.front) { $('#story-front-img').src = cfg.front; $('#story-front').classList.add('is-on', 'is-top'); }
      panelPop();
      stEl.step.textContent = cfg.steps[2];
      stNext(cfg.hints[2], 1100);
    } else if (story.beat === 3) {                       // cut: himself back in school
      giggleSound(false);
      stEl.hum.classList.remove('is-on');
      stEl.cutKid.classList.add('is-back');
      stEl.cutMem.classList.add('is-on');
      try { chime(.1); } catch (e) { /* no audio */ }
      stEl.step.textContent = cfg.steps[3];
      stNext(cfg.hints[3], 1500);
    } else if (story.beat === 4) {                       // bzzz… his phone buzzes — the panels vanish, he turns, a little startled
      stEl.cutKid.classList.add('is-gone'); stEl.cutMem.classList.add('is-gone');
      stEl.dim.classList.remove('is-on');
      $('#story-front').classList.remove('is-on', 'is-top');
      stScene(cfg.buzz.scene);
      stEl.step.textContent = cfg.steps[4];
      [0, 700].forEach((d, k) => story.timers.push(setTimeout(() => {
        vibrateSound(); restart(stEl.view, 'is-shake');
        stFx(cfg.buzz.fx[k], k ? 1060 : 520, k ? 470 : 250, { size: 50, r: k ? 8 : -8 });
      }, 250 + d)));
      stEl.cta.classList.add('is-hidden');                // no NEXT: the message follows the buzz on its own
      story.timers.push(setTimeout(() => { story.beat = 5; officeBeat(cfg); }, 1900));
    } else if (story.beat === 5) {                       // the work chat pops up… then the headache face, and the break is over
      const nt = $('#story-notify'); nt.classList.add('is-on'); restart(nt, 'is-pop');
      dingSound();
      stEl.step.textContent = cfg.steps[5];
      stEl.cta.classList.add('is-hidden');
      story.timers.push(setTimeout(() => { stScene(cfg.phone); }, 1700));
      story.timers.push(setTimeout(() => {                // the sigh, in a bubble right of his head
        stEl.bubble.classList.add('is-right'); stSay(cfg.lines.sigh); sighSound();
      }, 2300));
      story.timers.push(setTimeout(() => stEl.end.classList.add('is-on'), 4000));
    }
  }

  // LATTE finale: 우옷 맛있네? → crunch, 유주가 좋아할 맛 → Yuju's tip → 찰칵! → KakaoTalk to 유주❤️ → back to work
  function latteBeat(cfg) {
    const T = (ms, fn) => story.timers.push(setTimeout(fn, ms));
    if (story.beat === 1) {                              // 완전 달다… 딱 유주가 좋아할 맛 — Yuju (excited) pops in beside him
      stSay(cfg.lines.sweet);
      stEl.step.textContent = cfg.steps[1];
      T(500, () => { stEl.cutMem.classList.add('is-on'); panelPop(); });
      stNext(cfg.hints[1], 1800);
    } else if (story.beat === 2) {                       // 찰칵! — finding the angle
      stEl.cutMem.classList.add('is-gone');
      stEl.bubble.classList.remove('is-head');
      stScene(cfg.photo);
      stSay(cfg.lines.photo);
      stEl.step.textContent = cfg.steps[2];
      [900, 1600].forEach((d, k) => T(d, () => {
        shutterSound(); restart($('#story-flash'), 'is-on');
        stFx(k ? 'CLICK!' : 'CLICK', k ? 1180 : 860, k ? 160 : 120, { size: 46, r: k ? 8 : -8 });
      }));
      T(1600, () => stEl.bubble.classList.add('is-hide'));
      T(2000, () => $('#story-photo').classList.add('is-on'));
      stNext(cfg.hints[2], 2400);
    } else if (story.beat === 3) {                       // send it to 유주❤️ — the ending, on a lovey-dovey pattern
      $('#story-photo').classList.add('is-off');
      stScene(cfg.sent || cfg.smile);
      stEl.step.textContent = cfg.steps[3];
      stEl.cta.classList.add('is-hidden');
      T(250, () => $('#story-kakao').classList.add('is-on'));
      T(1000, () => { $('#kk-pic').classList.add('is-on'); kakaoSound(); });
      T(1800, () => { $('#kk-text').classList.add('is-on'); kakaoSound(); });
      T(3000, () => stEl.end.classList.add('is-on'));
    }
  }

  stEl.hit.addEventListener('click', () => {
    if (stEl.cta.classList.contains('is-disabled')) return;
    const cfg = story.cfg;
    stEl.cta.classList.add('is-disabled'); stEl.hit.disabled = true;
    story.beat++;
    if (cfg.mode === 'latte') return latteBeat(cfg);
    if (cfg.notify) return officeBeat(cfg);
    if (story.beat === 1) {                              // ? — he hears something on the right
      stScene(cfg.huh);
      stEl.bubble.classList.add('is-hide');
      stEl.step.textContent = cfg.steps[1];
      story.timers.push(setTimeout(() => { stEl.hum.classList.add('is-on'); humSound(true); }, 350));
      stNext(cfg.hints[1], 1200);
    } else if (story.beat === 2) {                       // cut: the excited kid
      stEl.dim.classList.add('is-on');
      stEl.cutKid.classList.add('is-on');
      panelPop();
      stEl.step.textContent = cfg.steps[2];
      stNext(cfg.hints[2], 1100);
    } else if (story.beat === 3) {                       // cut: memory
      humSound(false);
      stEl.hum.classList.remove('is-on');
      stEl.cutKid.classList.add('is-back');
      stEl.cutMem.classList.add('is-on');
      try { chime(.1); } catch (e) { /* no audio */ }
      stEl.step.textContent = cfg.steps[3];
      stNext(cfg.hints[3], 1500);
    } else if (story.beat === 4) {                       // 헉 — 3:30?!
      stEl.cutKid.classList.add('is-gone'); stEl.cutMem.classList.add('is-gone');
      stEl.dim.classList.remove('is-on');
      stScene(cfg.shock);
      const front = $('#story-front');
      $('#story-front-img').src = cfg.shockFront;
      front.classList.add('is-on'); restart(front, 'is-shake');   // hair + phone sit in front of the bubble
      shockSound();
      restart(stEl.view, 'is-shake');
      stEl.step.textContent = cfg.steps[4];
      story.timers.push(setTimeout(() => {
        stSay(cfg.lines.shock, true);
        stFx('3:30?!', 980, 150, { size: 56, r: 8 });
        setTimeout(() => stFx('GASP!', 560, 120, { size: 44, r: -10 }), 300);
      }, 250));
      stEl.cta.classList.add('is-hidden');
      story.timers.push(setTimeout(() => stEl.end.classList.add('is-on'), 2000));
    }
  });
  $('#story-back').addEventListener('click', () => { story.timers.forEach(clearTimeout); humSound(false); giggleSound(false); show(shop.data && shop.data.make ? 'make' : 'meal'); });
  $('#story-another').addEventListener('click', () => { story.timers.forEach(clearTimeout); humSound(false); giggleSound(false); show('select'); });
  $('#story-again').addEventListener('click', () => {
    story.timers.forEach(clearTimeout); humSound(false); giggleSound(false);
    screens.start.classList.remove('is-intro'); void screens.start.offsetWidth; screens.start.classList.add('is-intro');
    show('start');
  });

  /* ------------------------------------------------------------------
   * EP.1½ · CHAT (MIX 01) — before shopping, the three friends make the plan in webtoon panels:
   *   panel 1 pops in on the left, NEXT → panel 3 on the right, NEXT → panel 2 in the centre, then LET'S SHOP!
   * ------------------------------------------------------------------ */
  screens.chat = $('#screen-chat');
  const chatEl = { panels: $('#chat-panels'), tag: $('#chat-tag'), cta: $('#chat-cta'), word: $('#chat-word'), hint: $('#chat-hint'), hit: $('#chat-hit') };
  const chat = { key: null, cfg: null, beat: 0, cuts: [], timers: [] };
  const CHAT_TINT = { 1: ['#FFD9E6', '#F49AB8'], 2: ['#D6F3E7', '#7FCBA9'], 3: ['#E7DEFB', '#AD95E6'] };
  const CHAT_CLIP = {
    left:   'polygon(2% 1.6%, 30% 0, 62% 1.4%, 99% 0, 97.6% 36%, 100% 70%, 98% 99%, 64% 97.6%, 30% 100%, 0 98%, 1.6% 60%, 0 24%)',
    right:  'polygon(0 0.8%, 36% 1.8%, 70% 0, 98% 1.2%, 100% 34%, 97.8% 68%, 100% 98.6%, 70% 100%, 34% 97.8%, 1.4% 99.4%, 0 64%, 2% 30%)',
    center: 'polygon(1% 0, 40% 1.6%, 74% 0, 100% 1.8%, 98.4% 40%, 100% 76%, 98.6% 100%, 58% 98%, 24% 100%, 0 98.4%, 1.8% 58%, 0 20%)'
  };
  const clipPts = c => c.replace(/polygon\(|\)/g, '').split(',').map(p => p.trim().split(/\s+/).map(v => parseFloat(v)).join(',')).join(' ');
  function setChatCta(on, word, hint, flash) {
    chatEl.cta.classList.toggle('is-disabled', !on); chatEl.hit.disabled = !on;
    chatEl.word.innerHTML = word; chatEl.hint.textContent = hint;
    chatEl.cta.classList.toggle('is-go', word !== chat.cfg.cta.next);
    if (on && flash) restart(chatEl.cta, 'just-on');
  }
  function chatShow(n) {
    const cut = chat.cuts[n];
    chat.cuts.forEach((c, k) => c.classList.toggle('is-back', k < n));
    cut.classList.add('is-on');
    panelPop();
    const last = n === chat.cuts.length - 1, c = chat.cfg.cta;
    chat.timers.push(setTimeout(() => last ? setChatCta(true, c.go, c.hint, true) : setChatCta(true, c.next, '…', true), 1100));
  }
  function openChat(key) {
    const d = window.CUS_SHOPS[key], cfg = d.chat;
    chat.key = key; chat.cfg = cfg; chat.beat = 0;
    chat.timers.forEach(clearTimeout); chat.timers = [];
    setTrack(d.music);
    chatEl.tag.textContent = cfg.tag;
    chatEl.panels.innerHTML = '';
    chat.cuts = cfg.panels.map(p => {
      const [tint, dot] = p.tint || CHAT_TINT[p.girl] || CHAT_TINT[1], clip = CHAT_CLIP[p.side];
      const cut = document.createElement('div');
      cut.className = 'chat-cut side-' + p.side + (p.img ? ' is-bust' : '') + (p.bg ? ' has-bg' : '') + (p.bubble ? ' bubble-' + p.bubble : '');   // OFFICE latte: 김대리 / 유주 busts, Yuju on a dessert pattern
      cut.style.cssText = `--clip:${clip};--tint:${tint};--dot:${dot}`;
      cut.innerHTML = `<div class="cc-sh"></div><div class="cc-clip">${p.bg ? `<img class="cc-bg" src="${p.bg}" alt="">` : ''}<div class="cc-lines"></div><div class="cc-dots"></div><img class="cc-girl" src="${p.img || d.girls[p.girl]}" alt="${p.alt || 'Friend ' + p.girl}"></div>` +
        `<svg class="cc-line" viewBox="0 0 100 100" preserveAspectRatio="none"><polygon points="${clipPts(clip)}"/></svg>` +
        `<div class="talk-bubble"><img src="img/sweet_kid/bubbles/${p.bubble ? 'talk_side' : 'talk_down'}.svg" alt=""><p></p></div>`;   // tail down at her (Figma bubble) · side bubbles: tail sideways toward the speaker
      cut.querySelector('p').textContent = p.line;
      chatEl.panels.appendChild(cut);
      return cut;
    });
    setChatCta(false, cfg.cta.next, '…');
    screens.chat.classList.remove('is-in');
    show('chat');
    requestAnimationFrame(() => requestAnimationFrame(() => screens.chat.classList.add('is-in')));
    chat.timers.push(setTimeout(() => chatShow(0), 450));
  }
  chatEl.hit.addEventListener('click', () => {
    if (chatEl.cta.classList.contains('is-disabled')) return;
    setChatCta(false, chatEl.word.innerHTML, '…');
    chat.beat++;
    if (chat.beat < chat.cuts.length) return chatShow(chat.beat);
    openShop(chat.key);
  });
  $('#chat-back').addEventListener('click', () => { chat.timers.forEach(clearTimeout); show('detail'); });

  /* ------------------------------------------------------------------
   * EP.4 · COOK (MIX 01) — Mark's Meal on SWEET's window table:
   *   spaghetti → friend 1, tteokbokki → friend 3 · 3-min timer (time skip, beep) · TA-DA, both cups back cooked
   *   · pour the spaghetti on top (얹음) · tap ×3 to mix (섞임) · friend 2: heated hot bar → rip → pull out → sausage off
   *     the stick onto the bowl (소세지추가) · tap ×3 to cut (소세지자름) · string cheese: open, then tear it into strips ×4
   * ------------------------------------------------------------------ */
  screens.mixcook = $('#screen-mixcook');
  const mcEl = {
    desk: $('#mc-desk'), items: $('#mc-items'), swirl: $('#mc-swirl'), bits: $('#mc-bits'), step: $('#mc-step'),
    kid: $('#mc-kid'), kidPanel: $('#mc-kid-panel'), line: $('#mc-line'),
    timer: $('#mc-timer'), digits: $('#mc-digits'), skip: $('#mc-skip'),
    cta: $('#mc-cta'), word: $('#mc-word'), hint: $('#mc-hint'), hit: $('#mc-hit'), fx: $('#mc-fx')
  };
  const mc = { cfg: null, step: -1, n: 0, els: {}, timers: [] };
  const MC_BOX = {                                       // view coords
    tteok: { x: 420, y: 330, w: 290, h: 266 }, kokkok: { x: 730, y: 412, w: 280, h: 187 },
    hotbarWait: { x: 1036, y: 300, w: 130, h: 260 }, cheeseWait: { x: 1176, y: 300, w: 86, h: 258 },   // waiting off to the side…
    hotbar: { x: 826, y: 318, w: 130, h: 260 }, cheese: { x: 846, y: 330, w: 86, h: 258 },             // …then slide right next to the bowl on their turn
    bowl: { x: 470, y: 292, w: 336, h: 308 }, spDone: { x: 840, y: 396, w: 300, h: 200 },
    cheeseBig: { x: 850, y: 130, w: 70, h: 470 },
    inMw: { x: 618, y: 222, w: 330, h: 303 },
    onTable: { x: 490, y: 316, w: 380, h: 349 }                              // on the store table (뷰.png)                                 // on the turntable inside the open microwave
  };
  const mcAt = (fn, ms) => mc.timers.push(setTimeout(fn, ms));
  function mcFx(text, x, y, opts) { const keep = shopEl.fx; shopEl.fx = mcEl.fx; fxWord(text, 40 + x, 100 + y, opts || {}); shopEl.fx = keep; }
  function mcSay(key) {
    const [g, text] = mc.cfg.lines[key], girl = mc.cfg.girls[g];
    fitKid(mcEl.kid, { kidFit: { happy: girl.fit } }, girl.img, 'happy');
    restart(mcEl.kidPanel, 'is-happy');
    mcEl.line.textContent = text; restart(mcEl.line.parentElement, 'is-pop');
  }
  function mcBox(el, b) { Object.assign(el.style, { left: b.x + 'px', top: b.y + 'px', width: b.w + 'px', height: b.h + 'px' }); }
  function mcItem(id, src, box, alt) {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'mc-item mc-' + id; b.disabled = true;
    b.innerHTML = `<img class="main" src="${src}" alt="">` + (alt ? `<img class="alt" src="${alt}" alt="">` : '') + '<span class="pick-tag"></span>';
    mcBox(b, box);
    b.addEventListener('click', () => mcTap(id));
    mcEl.items.appendChild(b);
    mc.els[id] = b;
    return b;
  }
  function mcNext(id, tag, step) {                        // arm one item for the next tap
    mc.step = step; mc.n = 0;
    mcEl.step.textContent = mc.cfg.steps[step];
    Object.values(mc.els).forEach(e => { e.classList.remove('is-next'); e.disabled = true; });
    const e = mc.els[id];
    e.querySelector('.pick-tag').textContent = tag;
    e.classList.add('is-next'); e.disabled = false;
  }
  function mcSwap(el, src) {                              // cross-fade an item to a new picture
    const alt = el.querySelector('.alt') || el.appendChild(Object.assign(document.createElement('img'), { className: 'alt', alt: '' }));
    const main = el.querySelector('.main');
    alt.src = src; void alt.offsetWidth;
    el.classList.add('show-alt');
    mcAt(() => { main.src = src; el.classList.remove('show-alt'); alt.style.transition = 'none'; alt.style.opacity = 0; void alt.offsetWidth; alt.style.transition = ''; alt.style.opacity = ''; }, 500);
  }
  function mcShred(n) {                                   // a long string-cheese strand draped across the bowl (n = 0…3)
    const b = MC_BOX.bowl, d = document.createElement('i');
    d.className = 'mc-shred';
    const w = 210 + Math.random() * 50, cx = b.x + b.w * (.46 + (n % 2 ? .06 : -.04)), cy = b.y + b.h * (.13 + n * .035);
    const r = [-13, 11, -5, 16][n % 4] + (Math.random() * 6 - 3);
    Object.assign(d.style, { left: (cx - w / 2) + 'px', top: cy + 'px', width: w + 'px', height: '14px', transform: `rotate(${r}deg)` });
    mcEl.items.appendChild(d);
    d.animate([{ transform: `rotate(${r + 8}deg) scaleX(.8)`, opacity: .4 }, { transform: `rotate(${r}deg)`, opacity: 1 }], { duration: 260, easing: 'cubic-bezier(.3, 1.5, .5, 1)' });
  }

  function openMixCook() {
    const cfg = mc.cfg = shop.data.mixcook;
    mc.timers.forEach(clearTimeout); mc.timers = [];
    mcEl.items.innerHTML = ''; mcEl.bits.innerHTML = ''; mc.els = {};
    mcEl.desk.src = cfg.desk;
    screens.mixcook.querySelector('.ep-tab').innerHTML = '<b>EP.4</b>COOK';
    screens.mixcook.classList.remove('is-mukbang', 'is-dessert'); $('#bt-panel').classList.remove('is-on'); $('#mc-gossip').innerHTML = ''; $('#mc-end').classList.remove('is-on'); $('#mc-eat-bubble').classList.remove('is-on'); mcEl.cta.classList.remove('is-gone');
    mcEl.word.innerHTML = 'LET’S<br>EAT!';
    mcEl.timer.className = 'cook-timer mc-timer'; mcEl.digits.textContent = '03:00';
    mcEl.skip.classList.remove('is-on'); mcEl.swirl.classList.remove('is-on');
    mcEl.kidPanel.style.setProperty('--tone', CHARS[idx].tone);
    const I = cfg.img;
    mcItem('tteok', I.tteok, MC_BOX.tteok);
    mcItem('kokkok', I.kokkok, MC_BOX.kokkok);
    mcItem('hotbar', I.hotbar, MC_BOX.hotbarWait, I.hotbarOpen).insertAdjacentHTML('beforeend', '<div class="mc-steam"><i></i><i></i><i></i></div>');
    mcItem('cheese', I.cheese, MC_BOX.cheeseWait);
    mc.stir = null; mc.cuts = 0;
    mcEl.cta.classList.add('is-disabled'); mcEl.hit.disabled = true; mcEl.hint.textContent = 'Finish cooking first';
    mcSay('start');
    mcNext('kokkok', 'TAP TO MAKE', 0);
    screens.mixcook.classList.remove('is-in');
    show('mixcook');
    requestAnimationFrame(() => requestAnimationFrame(() => screens.mixcook.classList.add('is-in')));
  }

  function mcTap(id) {
    const I = mc.cfg.img, e = mc.els[id];
    if (!e || e.disabled) return;
    e.classList.remove('is-next'); e.disabled = true;
    switch (mc.step) {
      case 0:                                             // friend 1 takes the spaghetti
        mcSay('sp'); blip(520, 980, .1, .2);
        e.style.transform = 'translate(-700px, -60px) rotate(-20deg)'; e.classList.add('is-gone');
        return mcAt(() => mcNext('tteok', 'TAP TO MAKE', 1), 700);
      case 1:                                             // friend 3 takes the tteokbokki → timer
        mcSay('tb'); blip(520, 980, .1, .2);
        e.style.transform = 'translate(-700px, -40px) rotate(-16deg)'; e.classList.add('is-gone');
        return mcAt(mcWait, 900);
      case 3: {                                           // pour the spaghetti onto the tteokbokki
        mcSay('pour');
        e.style.transition = 'transform .7s cubic-bezier(.45, 0, .2, 1)';
        e.style.transform = 'translate(-250px, -230px) rotate(-78deg)';
        try { whoosh(0, .5); } catch (er) { /* no audio */ }
        mcAt(() => { mcSwap(mc.els.bowl, I.topped); mcFx('FLOP!', 640, 250, { size: 40, r: -6 }); blip(260, 120, .25, .3); restart(mc.els.bowl, 'is-wobble'); }, 750);
        mcAt(() => { e.classList.add('is-gone'); }, 1300);
        return mcAt(() => { mcSay('mix'); mcStirStart(); }, 1700);
      }
      case 5:                                             // rip the hot bar bag
        ripSound(); mcFx('RIP!', MC_BOX.hotbar.x + 60, MC_BOX.hotbar.y + 10, { size: 36, r: 8 });
        e.classList.add('show-alt');
        return mcAt(() => mcNext('hotbar', 'PULL IT OUT', 6), 600);
      case 6: {                                           // pull it out of the bag: bare hot bar rises, bag drops
        const bag = e.querySelector('.alt'), main = e.querySelector('.main');
        main.src = I.hotbarBare; main.style.transition = 'transform .6s var(--spring), opacity .2s';
        e.classList.remove('show-alt'); bag.style.opacity = 1;
        bag.animate([{ transform: 'none', opacity: 1 }, { transform: 'translateY(140px)', opacity: 0 }], { duration: 650, easing: 'ease-in', fill: 'forwards' });
        main.animate([{ transform: 'translateY(60px)' }, { transform: 'translateY(-40px)' }], { duration: 600, easing: 'cubic-bezier(.3, 1.4, .5, 1)', fill: 'forwards' });
        blip(380, 760, .1, .2); mcSay('pull');
        return mcAt(() => mcNext('hotbar', 'SLIDE IT OFF', 7), 700);
      }
      case 7: {                                           // sausage off the stick → onto the bowl; the stick falls away
        const h = MC_BOX.hotbar, b = MC_BOX.bowl;
        e.querySelectorAll('img').forEach(im => { im.style.opacity = 0; });
        e.querySelector('.mc-steam').style.opacity = 0;
        const sau = document.createElement('img');
        sau.src = I.hotbarBare; sau.style.cssText = `position:absolute;left:${h.x}px;top:${h.y - 40}px;width:${h.w}px;height:${h.h}px;object-fit:contain;clip-path:inset(0 0 21.5% 0);z-index:6`;
        mcEl.bits.appendChild(sau);
        // the bare wooden stick (핫바나무막대기.png) stays behind: stands where the hot bar was, then tips over onto the table
        const stk = document.createElement('img');
        stk.className = 'mc-stick'; stk.src = I.stick; stk.alt = ''; stk.style.left = (h.x + 2) + 'px'; stk.style.top = (h.y + 30) + 'px';
        mcEl.items.appendChild(stk);
        const dx = (b.x + b.w / 2) - (h.x + h.w / 2), dy = (b.y + b.h * .14) - (h.y - 40 + h.h * .4);
        sau.animate([{ transform: 'none' }, { offset: .3, transform: 'translateY(-70px)' },
          { offset: .7, transform: `translate(${dx * .6}px, ${dy - 90}px) rotate(-60deg) scale(.8)` },
          { transform: `translate(${dx}px, ${dy}px) rotate(-90deg) scale(.7)`, opacity: 1 }], { duration: 950, easing: 'cubic-bezier(.4, 0, .4, 1)', fill: 'forwards' });
        stk.animate([{ transform: 'translateY(-30px) rotate(0deg)' }, { offset: .5, transform: 'translateY(-10px) rotate(12deg)' }, { transform: 'rotate(84deg)' }],
          { duration: 900, delay: 450, easing: 'cubic-bezier(.5, 0, .7, 1)', fill: 'both' });
        setTimeout(() => blip(220, 120, .12, .25), 1300);   // clack on the table
        blip(600, 300, .12, .2);
        mcAt(() => { sau.remove(); e.classList.add('is-gone'); mcSwap(mc.els.bowl, I.sausageOn); mcFx('PLOP!', b.x + b.w / 2, b.y + 10, { size: 38, r: 8 }); blip(300, 120, .22, .3); restart(mc.els.bowl, 'is-wobble'); }, 960);
        return mcAt(() => { mcSay('cut'); mcCutStart(); }, 1500);
      }
      case 12: {                                          // over to the microwave: door opens, the bowl goes onto the turntable
        mcEl.items.querySelectorAll('.mc-stick').forEach(x => x.classList.add('is-hide'));
        mcBg(mc.cfg.img.mwClosed);
        blip(520, 980, .1, .2);
        mcAt(() => { mcBg(mc.cfg.img.mwOpen); blip(300, 180, .12, .25); try { whoosh(0, .3); } catch (er) { /* no audio */ } mcFx('CLICK!', 560, 200, { size: 34, r: -8 }); }, 650);
        mcAt(() => { e.classList.add('in-mw'); mcBox(e, MC_BOX.inMw); }, 1100);
        mcAt(() => { mcSay('close'); mcDoor('CLOSE THE DOOR', 13); }, 1800);
        return;
      }
      case 9:                                             // bring the string cheese up big for peeling
        blip(520, 980, .1, .2);
        mcCheeseStart(e);
        return;
    }
  }
  // STIR — drag the chopsticks round the bowl (3 full turns); a tap counts as one turn
  function mcStirStart() {
    mc.step = 4; mcEl.step.textContent = mc.cfg.steps[4];
    const bowl = mc.els.bowl, I = mc.cfg.img, b = MC_BOX.bowl;
    Object.values(mc.els).forEach(x => { x.classList.remove('is-next'); x.disabled = true; });
    const alt = bowl.querySelector('.alt') || bowl.appendChild(Object.assign(document.createElement('img'), { className: 'alt', alt: '' }));
    alt.src = I.mixed; alt.style.transition = 'none'; alt.style.opacity = 0;
    const pad = document.createElement('div');            // stir pad over the noodles: swirl + chopsticks follow the pointer
    pad.className = 'mc-stirpad';
    Object.assign(pad.style, { left: (b.x + b.w * .08) + 'px', top: (b.y + b.h * .02) + 'px', width: (b.w * .84) + 'px', height: (b.h * .42) + 'px' });
    pad.innerHTML = '<div class="sp-ring"></div><svg class="sp-swirl" viewBox="0 0 200 120"><path d="M100 18 C160 18 182 48 182 60 C182 86 140 102 100 102 C46 102 18 82 18 60 C18 34 58 26 92 30"/><path d="M78 26 l14 4 l-10 10"/><path d="M100 44 C130 44 142 54 142 62 C142 74 120 80 100 80 C76 80 62 70 64 58"/></svg>' +
      '<span class="sp-sticks">🥢</span><span class="sp-hint">↻ STIR IN CIRCLES</span><div class="sp-bar"><i></i></div>';
    mcEl.items.appendChild(pad);
    mc.stir = { pad, acc: 0, last: null, goal: Math.PI * 2 * 3, moved: false, beat: 0, done: false };
    const C = () => { const r = pad.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2, r.width / pad.offsetWidth]; };
    const sticks = pad.querySelector('.sp-sticks'), swirl = pad.querySelector('.sp-swirl'), bar = pad.querySelector('.sp-bar i');
    const apply = () => {
      const st = mc.stir, p = Math.min(1, st.acc / st.goal);
      alt.style.opacity = p;
      swirl.style.transform = `rotate(${st.acc * 57.3}deg)`;
      bowl.querySelector('.main').style.transform = alt.style.transform = `rotate(${Math.sin(st.acc * 2) * 2.2}deg)`;
      bar.style.width = (p * 100) + 'px';
      const beat = Math.floor(st.acc / (Math.PI / 2));
      if (beat > st.beat) { st.beat = beat; noise(.18, 900, 1.6, .12, t => .4 + .6 * Math.abs(Math.sin(t * 40))); if (beat % 4 === 0) mcFx(['MIX!', 'MIX MIX!', 'ALMOST!'][Math.min(2, beat / 4 - 1)], b.x + b.w * .82, b.y - 30, { size: 32, r: beat % 8 ? 8 : -8 }); }
      if (p >= 1 && !st.done) mcStirDone();
    };
    pad.addEventListener('pointerdown', ev => {
      if (mc.step !== 4) return;
      try { pad.setPointerCapture(ev.pointerId); } catch (er) { /* synthetic */ } pad.classList.add('is-stirring');
      const [cx, cy] = C(); mc.stir.last = Math.atan2(ev.clientY - cy, ev.clientX - cx); mc.stir.moved = false; mc.stir.down = [ev.clientX, ev.clientY];
    });
    pad.addEventListener('pointermove', ev => {
      const [cx, cy, k] = C();
      sticks.style.left = ((ev.clientX - pad.getBoundingClientRect().x) / k) + 'px';
      sticks.style.top = ((ev.clientY - pad.getBoundingClientRect().y) / k) + 'px';
      const st = mc.stir;
      if (st.last === null || mc.step !== 4) return;
      const a = Math.atan2(ev.clientY - cy, ev.clientX - cx);
      let d = a - st.last; if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI;
      st.last = a; st.acc += Math.abs(d);
      if (Math.hypot(ev.clientX - st.down[0], ev.clientY - st.down[1]) > 8) st.moved = true;
      apply();
    });
    const up = () => {
      const st = mc.stir; if (!st || st.last === null) return;
      st.last = null; pad.classList.remove('is-stirring');
      if (!st.moved && mc.step === 4) {                  // a tap = one quick turn
        const from = st.acc, to = Math.min(st.goal, from + Math.PI * 2), t0 = performance.now();
        const run = () => { const t = Math.min(1, (performance.now() - t0) / 420); st.acc = from + (to - from) * t; apply(); if (t < 1 && mc.step === 4) setTimeout(run, 16); };
        run();
      }
    };
    pad.addEventListener('pointerup', up); pad.addEventListener('pointercancel', up);
  }
  function mcStirDone() {
    const st = mc.stir, bowl = mc.els.bowl, I = mc.cfg.img;
    st.done = true; mc.step = 4.5;
    st.pad.classList.add('is-done');
    bowl.querySelector('.main').src = I.mixed;
    bowl.querySelectorAll('img').forEach(im => { im.style.transform = ''; });
    const alt = bowl.querySelector('.alt'); alt.style.opacity = ''; alt.style.transition = '';
    restart(bowl, 'is-wobble'); mcFx('MIXED!', MC_BOX.bowl.x + MC_BOX.bowl.w / 2, MC_BOX.bowl.y - 20, { size: 42, r: -6 }); chime(0);
    mcAt(() => st.pad.remove(), 400);
    mcAt(() => { mcBox(mc.els.hotbar, MC_BOX.hotbar); mc.els.hotbar.classList.add('is-hot'); mcSay('hot'); mcNext('hotbar', 'TAP TO OPEN', 5); }, 900);   // next ingredient → right beside the bowl
  }

  // CUT — three dashed guide lines across the sausage; tap (or swipe over) each one
  function mcCutStart() {
    mc.step = 8; mcEl.step.textContent = mc.cfg.steps[8]; mc.cuts = 0;
    Object.values(mc.els).forEach(x => { x.classList.remove('is-next'); x.disabled = true; });
    const b = MC_BOX.bowl;
    [.36, .5, .64].forEach((fx, k) => {
      const g = document.createElement('button');
      g.type = 'button'; g.className = 'mc-cutline'; g.setAttribute('aria-label', 'Cut here');
      Object.assign(g.style, { left: (b.x + b.w * fx - 22) + 'px', top: (b.y + 26) + 'px', height: (b.h * .27) + 'px', animationDelay: (k * .15) + 's' });
      g.innerHTML = '<i class="cl-dash"></i><span class="cl-icon">✂</span>';
      const cut = () => {
        if (g.classList.contains('is-cut') || mc.step !== 8) return;
        g.classList.add('is-cut'); mc.cuts++;
        blip(2400, 1600, .05, .16); setTimeout(() => blip(2000, 1400, .05, .14), 70);
        mcFx('SNIP!', b.x + b.w * fx + 26, b.y - 30, { size: 32, r: k % 2 ? 8 : -8 });
        restart(mc.els.bowl, 'is-wobble');
        if (mc.cuts === 3) {
          mcSwap(mc.els.bowl, mc.cfg.img.sausageCut);
          mcAt(() => mcEl.items.querySelectorAll('.mc-cutline').forEach(x => x.remove()), 450);
          mcAt(() => { mcBox(mc.els.cheese, MC_BOX.cheese); mcSay('cheese'); mcNext('cheese', 'TAP TO PEEL', 9); }, 900);
        }
      };
      g.addEventListener('click', cut);
      g.addEventListener('pointerenter', ev => { if (ev.buttons) cut(); });   // swiping across works too
      mcEl.items.appendChild(g);
    });
  }

  // CHEESE — peel it top → bottom in 4 strips; drag down along the cheese (a tap peels one strip by itself)
  const CHEESE_FIT = { cx: 342, cw: 203, cy: 48, ch: 1683, iw: 887, ih: 1774 };   // cheese bounds inside 스트링치즈_뜯음.png (the opened cheese)
  function mcCheeseStart(item) {
    const c = MC_BOX.cheeseBig, I = mc.cfg.img, k = c.h / CHEESE_FIT.ch;
    item.classList.add('is-gone');
    const wrap = document.createElement('div');
    wrap.className = 'mc-cheesepeel';
    Object.assign(wrap.style, { left: c.x + 'px', top: c.y + 'px', width: (CHEESE_FIT.cw * k) + 'px', height: c.h + 'px' });
    const imgCss = `left:${-CHEESE_FIT.cx * k}px;top:${-CHEESE_FIT.cy * k}px;width:${CHEESE_FIT.iw * k}px;height:${CHEESE_FIT.ih * k}px`;
    const cols = [0, 1, 2, 3].map(i => {                  // 4 columns, peeled right → left
      const col = document.createElement('div');
      col.className = 'ch-col'; col.style.clipPath = `inset(0 ${(3 - i) * 25}% 0 ${i * 25}%)`;
      col.innerHTML = `<img src="${I.cheesePeel}" alt="" style="${imgCss}">`;
      wrap.appendChild(col); return col;
    });
    wrap.insertAdjacentHTML('beforeend', '<span class="ch-hint">↓ PEEL</span>');
    mcEl.items.appendChild(wrap);
    wrap.animate([{ transform: 'translate(240px, 150px) scale(.5)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 500, easing: 'cubic-bezier(.3, 1.3, .5, 1)' });
    mc.ch = { wrap, cols, imgCss, strip: 3, p: 0, peel: null, y0: 0, moved: false, busy: false };
    mc.step = 10; mcEl.step.textContent = mc.cfg.steps[10];
    mcAt(() => mcSay('tear'), 300);
    const H = () => wrap.getBoundingClientRect().height;
    wrap.addEventListener('pointerdown', ev => {
      const ch = mc.ch; if (mc.step !== 10 || ch.busy) return;
      try { wrap.setPointerCapture(ev.pointerId); } catch (er) { /* synthetic */ } ch.y0 = ev.clientY; ch.moved = false; ch.drag = true;
      mcPeelSet(0);
    });
    wrap.addEventListener('pointermove', ev => {
      const ch = mc.ch; if (!ch.drag) return;
      const p = Math.max(0, Math.min(1, (ev.clientY - ch.y0) / (H() * .85)));
      if (p > .03) ch.moved = true;
      mcPeelSet(p);
      if (p >= 1) { ch.drag = false; mcPeelOff(); }
    });
    const up = () => {
      const ch = mc.ch; if (!ch.drag) return; ch.drag = false;
      if (!ch.moved || ch.p > .6) return mcPeelAuto();      // tap or a good pull → it finishes by itself
      mcPeelSet(0, true);                                   // let go early → the strip springs back
    };
    wrap.addEventListener('pointerup', up); wrap.addEventListener('pointercancel', up);
  }
  function mcPeelSet(p, snap) {                            // p = how far down the strip has been peeled (0…1)
    const ch = mc.ch, i = ch.strip, L = i * 25, R = (3 - i) * 25;
    ch.p = p;
    if (!ch.peel) {
      const pe = document.createElement('div');
      pe.className = 'ch-peel'; pe.innerHTML = `<img src="${mc.cfg.img.cheesePeel}" alt="" style="${ch.imgCss}">`;
      const fib = document.createElement('i'); fib.className = 'ch-fibers';
      ch.wrap.append(pe, fib); ch.peel = pe; ch.fib = fib;
    }
    const ty = Math.max(1.5, p * 100);
    ch.cols[i].style.clipPath = `inset(${ty}% ${R}% 0 ${L}%)`;            // what's left of the column below the tear
    ch.peel.style.clipPath = `inset(0 ${R}% ${100 - ty}% ${L}%)`;          // the peeled strip above it
    ch.peel.style.transformOrigin = `${L + 12.5}% ${ty}%`;
    ch.peel.style.transition = snap ? 'transform .25s cubic-bezier(.3, 1.6, .5, 1)' : 'none';
    ch.peel.style.transform = `rotate(${p * 34 + (p > 0 ? 4 : 0)}deg)`;     // bends out to the right as it comes away
    const w = ch.wrap.offsetWidth;
    Object.assign(ch.fib.style, { left: (w * (L / 100)) + 'px', top: (ch.wrap.offsetHeight * ty / 100 - 2) + 'px', width: (w * .25) + 'px', opacity: p > .04 ? 1 : 0, transform: `rotate(${p * 17}deg) scaleY(${.6 + p})` });
    if (snap) { ch.cols[i].style.clipPath = `inset(0 ${R}% 0 ${L}%)`; ch.peel.style.clipPath = `inset(0 ${R}% 100% ${L}%)`; ch.fib.style.opacity = 0; }
    if (!snap && Math.random() < .35 && p > .05) noise(.06, 3000, 3, .05);  // fibrous crackle
  }
  function mcPeelAuto() {
    const ch = mc.ch; ch.busy = true;
    const from = ch.p, t0 = performance.now();
    const run = () => { const t = Math.min(1, (performance.now() - t0) / 650); mcPeelSet(from + (1 - from) * t); if (t < 1) setTimeout(run, 16); else mcPeelOff(); };
    run();
  }
  function mcPeelOff() {                                   // the strip comes free and drops onto the bowl
    const ch = mc.ch, pe = ch.peel, b = MC_BOX.bowl, c = ch.wrap.getBoundingClientRect(), k = c.width / ch.wrap.offsetWidth;
    ch.busy = true; ch.peel = null; ch.fib.remove();
    const tx = (b.x + b.w * (.3 + Math.random() * .4)) - (MC_BOX.cheeseBig.x + ch.wrap.offsetWidth / 2), ty = (b.y + b.h * .08) - (MC_BOX.cheeseBig.y + ch.wrap.offsetHeight * .4);
    pe.animate([{ transform: pe.style.transform }, { offset: .3, transform: `translate(20px, -30px) rotate(50deg)` }, { offset: .85, transform: `translate(${tx}px, ${ty}px) rotate(92deg) scale(.6)`, opacity: 1 }, { transform: `translate(${tx}px, ${ty}px) rotate(92deg) scale(.6)`, opacity: 0 }],
      { duration: 760, easing: 'cubic-bezier(.4, 0, .5, 1)', fill: 'forwards' }).onfinish = () => pe.remove();
    const n = 3 - ch.strip; mcAt(() => mcShred(n), 640);     // it lands as one long strand, not little bits
    noise(.4, 2600, 2, .12, t => .3 + .7 * Math.abs(Math.sin(t * 60)));
    mcFx(ch.strip > 0 ? 'STRRRIP~' : 'LAST ONE!', MC_BOX.cheeseBig.x + 90, MC_BOX.cheeseBig.y + 80 + (3 - ch.strip) * 60, { size: 30, r: 10 });
    ch.strip--;
    mcAt(() => {
      ch.busy = false; ch.p = 0;
      if (ch.strip >= 0) return;
      ch.wrap.remove();                                   // all 4 strips in → laid-on cheese, then it melts
      mcEl.items.querySelectorAll('.mc-shred').forEach(x => x.remove());
      mcSwap(mc.els.bowl, mc.cfg.img.cheeseOn);          // cheese laid on top — it melts in the microwave next
      mcAt(() => { mcSay('micro'); mcNext('bowl', 'TAP → MICROWAVE', 12); }, 1100);
    }, 760);
  }
  // swap the panel background with a quick cross-fade (window table ↔ microwave views)
  function mcBg(src) {
    const o = document.createElement('img');
    o.className = 'make-desk mc-bgfade'; o.src = src; o.alt = '';
    mcEl.desk.after(o);
    requestAnimationFrame(() => o.classList.add('is-on'));
    mcAt(() => { mcEl.desk.src = src; o.remove(); }, 420);
  }
  // the microwave door is one big tap target
  function mcDoor(tag, step) {
    mc.step = step; mcEl.step.textContent = mc.cfg.steps[step];
    let d = mcEl.items.querySelector('.mc-door');
    if (!d) {
      d = document.createElement('button'); d.type = 'button'; d.className = 'mc-door'; d.setAttribute('aria-label', 'Microwave door');
      d.innerHTML = '<span class="pick-tag"></span>';
      d.addEventListener('click', mcDoorTap);
      mcEl.items.appendChild(d);
    }
    d.querySelector('.pick-tag').textContent = tag;
    d.classList.add('is-next'); d.disabled = false;
  }
  function mcDoorTap() {
    const d = mcEl.items.querySelector('.mc-door'), I = mc.cfg.img, bowl = mc.els.bowl;
    if (!d || d.disabled) return;
    d.classList.remove('is-next'); d.disabled = true;
    if (mc.step === 13) {                                 // close → it runs: orange glow, hum, 0:30 counting, DING
      mcBg(I.mwClosed); blip(240, 120, .14, .3); mcFx('CLUNK!', 560, 220, { size: 36, r: 8 });
      bowl.classList.add('is-hidden');
      mcAt(() => {
        mcBg(I.mwOn); mc.step = 14; mcEl.step.textContent = mc.cfg.steps[14];
        const disp = document.createElement('b'); disp.className = 'mc-mwdisp'; disp.textContent = '0:30';
        mcEl.items.appendChild(disp);
        mcEl.items.classList.add('is-humming');
        noise(3.2, 160, .8, .2, t => .7 + .3 * Math.sin(t * 50));        // microwave hum
        mcFx('WHIRRR…', 820, 140, { size: 34, r: -4 });
        let left = 30;
        const tk = setInterval(() => { left -= 10; disp.textContent = '0:' + String(Math.max(0, left)).padStart(2, '0'); if (left <= 0) clearInterval(tk); }, 1000);
        mc.timers.push(tk);
        mcAt(() => {
          mcEl.items.classList.remove('is-humming'); disp.textContent = 'END';
          blip(1760, 1760, .5, .25); try { chime(.05); } catch (er) { /* no audio */ }
          mcFx('DING!', 1190, 150, { size: 48, r: 8 });
          mcSay('ding'); mcDoor('OPEN THE DOOR', 15);
        }, 3300);
      }, 500);
      return;
    }
    if (mc.step === 15) {                                 // open → all melted, steaming
      mcBg(I.mwOpen); blip(300, 180, .12, .25); mcFx('CLICK!', 560, 200, { size: 34, r: -8 });
      mcEl.items.querySelector('.mc-mwdisp')?.remove();
      bowl.querySelector('.main').src = I.cheeseMelt;
      bowl.classList.remove('is-hidden'); bowl.classList.add('is-hot');
      d.remove();
      mcAt(() => { mcSay('melt'); restart(bowl, 'is-wobble'); mcFx('SO MELTY~!', MC_BOX.inMw.x + MC_BOX.inMw.w / 2, MC_BOX.inMw.y - 20, { size: 40, r: -6 }); }, 450);
      mcAt(mcDone, 2200);
    }
  }

  function mcWait() {                                     // 3-minute timer: a few seconds, time skip, beep, TA-DA
    mc.step = 2; mcEl.step.textContent = mc.cfg.steps[2];
    mcSay('wait');
    mcEl.timer.classList.add('is-on');
    let left = 180, n = 0;
    const tick = setInterval(() => {
      left--; n++; mcEl.digits.textContent = mmss(left); restart(mcEl.timer, 'is-tick'); blip(1500, 1500, .03, .05);
      if (n >= 3 || current !== 'mixcook') {
        clearInterval(tick);
        mcAt(() => mcEl.skip.classList.add('is-on'), 150);
        mcAt(() => {
          mcEl.skip.classList.remove('is-on');
          mcEl.digits.textContent = '00:00'; mcEl.timer.classList.add('is-done'); beepBeep(2);
          mcFx('BEEP! BEEP!', 1000, 260, { size: 34, r: -6 });
        }, 950);
        mcAt(() => {                                      // both come back with the cooked cups
          mcEl.timer.classList.remove('is-on', 'is-done');
          const I = mc.cfg.img;
          const bowl = mcItem('bowl', I.tbDone, MC_BOX.bowl), sp = mcItem('spDone', I.spDone, MC_BOX.spDone);
          bowl.insertAdjacentHTML('beforeend', '<div class="mc-steam"><i></i><i></i><i></i></div>');
          [[bowl, -700], [sp, 700]].forEach(([el, x]) => el.animate([{ transform: `translateX(${x}px) rotate(${x > 0 ? 18 : -18}deg)`, opacity: 0 }, { transform: 'none', opacity: 1 }],
            { duration: 600, easing: 'cubic-bezier(.3, 1.3, .5, 1)' }));
          chime(0); mcFx('TA-DA!', 660, 220, { size: 52, r: -6 });
          mcSay('tada');
          mcAt(() => mcNext('spDone', 'TAP TO POUR', 3), 900);
        }, 2100);
      }
    }, 1000);
    mc.timers.push(tick);
  }
  function mcDone() {
    mc.step = 11; mcEl.step.textContent = mc.cfg.steps[11];
    mcSay('done');
    restart(mc.els.bowl, 'is-wobble');
    mcFx('MARK’S MEAL!', 640, 220, { size: 50, r: -6 });
    try { chime(.1); } catch (e) { /* no audio */ }
    mcEl.word.innerHTML = 'DIG<br>IN!';
    mcEl.cta.classList.remove('is-disabled'); mcEl.hit.disabled = false; mcEl.hint.textContent = 'Dig in, girls!'; restart(mcEl.cta, 'just-on');
  }
  // DIG IN → over to the store table (FUEL's meal view), the melty Mark's Meal set down in front of them
  mcEl.hit.addEventListener('click', () => {
    if (mcEl.cta.classList.contains('is-disabled')) return;
    if (mc.step === 16) return mcMukbang();
    if (mc.step === 18) return openDessert();
    if (mc.step === 20) return mcGossip();
    if (mc.step !== 11) return toast(mc.cfg.soon);
    mc.step = 16; mcEl.step.textContent = mc.cfg.steps[16];
    mcEl.cta.classList.add('is-disabled'); mcEl.hit.disabled = true;
    screens.mixcook.querySelector('.ep-tab').innerHTML = '<b>EP.5</b>EAT';
    const bowl = mc.els.bowl;
    bowl.classList.add('is-hidden');
    mcBg(mc.cfg.img.table);
    try { whoosh(0, .35); } catch (e) { /* no audio */ }
    mcAt(() => {
      bowl.classList.remove('in-mw');
      mcBox(bowl, MC_BOX.onTable);
      bowl.classList.remove('is-hidden'); bowl.classList.add('is-hot');
      bowl.animate([{ transform: 'translateY(-90px) scale(.85)', opacity: 0 }, { offset: .7, transform: 'translateY(8px)', opacity: 1 }, { transform: 'none' }], { duration: 600, easing: 'cubic-bezier(.3, 0, .3, 1)' });
      blip(260, 140, .2, .3);
      mcFx('MARK’S MEAL!', MC_BOX.onTable.x + MC_BOX.onTable.w / 2, MC_BOX.onTable.y - 20, { size: 48, r: -6 });
      mcSay('table');
      mcEl.word.innerHTML = 'LET’S<br>EAT!'; mcEl.hint.textContent = 'Mukbang time!';
      mcEl.cta.classList.remove('is-disabled'); mcEl.hit.disabled = false;
    }, 500);
  });
  // EP.5 MUKBANG — 맛잇다.png full panel: slurp → cheese pull → chew, then the verdict card
  function mcMukbang() {
    const mk = mc.cfg.mukbang, bub = $('#mc-eat-bubble'), line = $('#mc-eat-line');
    mc.step = 17; mcEl.step.textContent = 'MUKBANG TIME!';
    mcEl.cta.classList.add('is-disabled', 'is-gone'); mcEl.hit.disabled = true;
    screens.mixcook.classList.add('is-mukbang');
    mc.els.bowl.classList.add('is-hidden');
    mcBg(mk.scene);
    try { chime(0); } catch (e) { /* no audio */ }
    const snd = [() => slurp(.8), () => { blip(500, 900, .18, .2); noise(.5, 2200, 1.5, .1, t => Math.abs(Math.sin(t * 30))); }, () => nomSound()];
    mk.beats.forEach((b, i) => mcAt(() => {
      line.textContent = b.line;
      Object.assign(bub.style, { left: b.x + 'px', top: b.y + 'px' });
      bub.style.setProperty('--tail', (b.tail - b.x - 40) + 'px');
      bub.classList.remove('is-on'); void bub.offsetWidth; bub.classList.add('is-on');
      snd[i]();
      mcFx(b.sfx[0], b.sfx[1], b.sfx[2], { size: 40, r: i % 2 ? 8 : -8 });
    }, 900 + i * 2300));
    mcAt(() => {
      bub.classList.remove('is-on');
      mcFx(mk.final, 640, 120, { size: 56, r: -4 });
      try { chime(.05); } catch (e) { /* no audio */ }
      mc.step = 18;                                      // not the end yet — dessert comes next
      mcEl.word.innerHTML = 'DESSERT<br>TIME!'; mcEl.hint.textContent = 'Let’s have dessert!';
      mcEl.cta.classList.remove('is-gone', 'is-disabled'); mcEl.hit.disabled = false; restart(mcEl.cta, 'just-on');
    }, 900 + mk.beats.length * 2300);
  }
  // DESSERT — friend 2 makes a Bbangtoa-Crunky in a torn webtoon panel:
  //   drag the Crunky bar into the open Bbangtoa (sparkle!) → press it flat ×3 → drag the lid down
  const bt = { step: 0, n: 0 };
  function btSay(text) { const l = $('#bt-line'); l.textContent = text; restart($('#bt-bubble'), 'is-pop'); }
  function btSparkle(n) {                                  // ✦ burst around the bbangtoa
    const ice = $('#bt-ice'), w = ice.offsetWidth, h = ice.offsetHeight;
    for (let k = 0; k < (n || 14); k++) {
      const s = document.createElement('i'); s.className = 'bt-spark';
      const a = Math.random() * Math.PI * 2, r = .35 + Math.random() * .3;
      if (k % 3 === 0) s.classList.add('gold');
      Object.assign(s.style, { left: (w / 2 + Math.cos(a) * w * r) + 'px', top: (h / 2 + Math.sin(a) * h * r) + 'px', animationDelay: (Math.random() * .6) + 's', width: (28 + Math.random() * 30) + 'px' });
      s.style.height = s.style.width;
      ice.appendChild(s);
      setTimeout(() => s.remove(), 1800);
    }
    [0, 120, 240].forEach((t, i) => setTimeout(() => blip(1600 + i * 400, 2600 + i * 300, .08, .1), t));   // ting-ting-ting
  }
  function btTag(text) { const t = $('#bt-tag'); t.textContent = text; t.classList.toggle('is-on', !!text); }
  function openDessert() {
    const d = mc.cfg.mukbang.dessert, P = $('#bt-panel');
    mc.step = 19; mcEl.step.textContent = 'DESSERT · BBANGTOA SPECIAL';
    mcEl.cta.classList.add('is-disabled', 'is-gone'); mcEl.hit.disabled = true;
    $('#bt-bg').src = d.bg; $('#bt-girl').src = d.girl; $('#bt-ice-img').src = d.closed; $('#bt-choco').src = d.choco;
    const ch = $('#bt-choco'); ch.className = 'bt-choco'; ch.style.cssText = '';
    $('#bt-meter').className = 'bt-meter';
    P.classList.remove('is-on'); void P.offsetWidth; P.classList.add('is-on');
    screens.mixcook.classList.add('is-dessert');
    panelPop();
    bt.step = 0; bt.n = 0;
    mcAt(() => { btSay(d.lines[0]); btTag(d.tags[0]); ch.classList.add('is-next'); }, 600);
  }
  function btScale() { const w = $('#bt-work'); return w.getBoundingClientRect().width / w.offsetWidth; }
  function btChocoIn() {                                   // the bar slides into the open bbangtoa — sparkle!
    const d = mc.cfg.mukbang.dessert, ch = $('#bt-choco'), ice = $('#bt-ice');
    bt.step = 1;
    ch.classList.remove('is-next', 'is-drag'); ch.classList.add('is-in');
    Object.assign(ch.style, { left: (ice.offsetLeft + ice.offsetWidth * .3) + 'px', top: (ice.offsetTop + ice.offsetHeight * .38) + 'px', transform: 'rotate(-6deg) scale(.7)' });
    btTag('');
    blip(300, 160, .18, .3);
    mcAt(() => {
      ch.classList.add('is-gone');
      $('#bt-ice-img').src = d.withChoco;
      restart(ice, 'is-pop'); btSparkle(24);
      mcFx('TWINKLE~!', 820, 260, { size: 40, r: -8 });
      btSay(d.lines[1]); btTag(d.tags[1]); $('#bt-meter').classList.add('is-on'); ice.classList.add('is-next');
      bt.step = 2; bt.n = 0;
    }, 420);
  }
  // drag the Crunky bar (a tap also drops it in)
  (function () {
    const ch = $('#bt-choco');
    let on = false, sx = 0, sy = 0, ox = 0, oy = 0, moved = false;
    ch.addEventListener('pointerdown', e => {
      if (bt.step !== 0 || !ch.classList.contains('is-next')) return;
      on = true; moved = false; sx = e.clientX; sy = e.clientY; ox = ch.offsetLeft; oy = ch.offsetTop;
      try { ch.setPointerCapture(e.pointerId); } catch (er) { /* synthetic */ }
      ch.classList.add('is-drag');
    });
    ch.addEventListener('pointermove', e => {
      if (!on) return;
      const k = btScale(), dx = (e.clientX - sx) / k, dy = (e.clientY - sy) / k;
      if (Math.hypot(dx, dy) > 6) moved = true;
      Object.assign(ch.style, { left: (ox + dx) + 'px', top: (oy + dy) + 'px' });
      const ice = $('#bt-ice'), cx = ox + dx + ch.offsetWidth / 2, cy = oy + dy + ch.offsetHeight / 2;
      ice.classList.toggle('is-target', cx > ice.offsetLeft && cx < ice.offsetLeft + ice.offsetWidth && cy > ice.offsetTop && cy < ice.offsetTop + ice.offsetHeight);
    });
    const up = () => {
      if (!on) return; on = false;
      const ice = $('#bt-ice'), hit = ice.classList.contains('is-target');
      ice.classList.remove('is-target');
      if (!moved || hit) return btChocoIn();
      ch.classList.remove('is-drag'); ch.style.left = ''; ch.style.top = '';   // missed → back to its spot
    };
    ch.addEventListener('pointerup', up); ch.addEventListener('pointercancel', up);
  })();
  // press ×3, then drag the lid down (tap works for both)
  (function () {
    const ice = $('#bt-ice');
    let on = false, sy = 0, moved = false;
    ice.addEventListener('pointerdown', e => {
      if (bt.step !== 2 && bt.step !== 3) return;
      on = true; moved = false; sy = e.clientY;
      try { ice.setPointerCapture(e.pointerId); } catch (er) { /* synthetic */ }
      if (bt.step === 2) ice.classList.add('is-press');
    });
    ice.addEventListener('pointermove', e => {
      if (!on || bt.step !== 3) return;
      const dy = (e.clientY - sy) / btScale();
      if (dy > 8) moved = true;
      ice.querySelector('img').style.transform = `scaleY(${Math.max(.82, 1 - dy / 600)})`;
      if (dy > 70) { on = false; btClose(); }
    });
    const up = () => {
      if (!on) return; on = false;
      ice.classList.remove('is-press');
      const d = mc.cfg.mukbang.dessert;
      if (bt.step === 2) {
        bt.n++;
        $('#bt-meter').children[bt.n - 1].classList.add('is-full');
        restart(ice, 'is-squish');
        blip(260 - bt.n * 30, 120, .12, .25); noise(.12, 3200, 2, .08);
        mcFx(['PRESS!', 'PRESS!!', 'CRUNCH!'][bt.n - 1], 900, 330 - bt.n * 20, { size: 36, r: bt.n % 2 ? 8 : -8 });
        if (bt.n < 3) return;
        bt.step = 2.5;
        $('#bt-ice-img').src = d.pressed; btSparkle(8);
        $('#bt-meter').classList.remove('is-on');
        mcAt(() => { btSay(d.lines[2]); btTag(d.tags[2]); bt.step = 3; }, 600);
      } else if (bt.step === 3) {
        ice.querySelector('img').style.transform = '';
        if (!moved) btClose();
      }
    };
    ice.addEventListener('pointerup', up); ice.addEventListener('pointercancel', up);
  })();
  function btClose() {                                     // lid comes down → closed Bbangtoa, extra sparkle
    const d = mc.cfg.mukbang.dessert, ice = $('#bt-ice'), img = ice.querySelector('img');
    bt.step = 4; btTag(''); ice.classList.remove('is-next');
    img.style.transform = '';
    img.animate([{ transform: 'scaleY(1)' }, { transform: 'scaleY(.8)' }, { transform: 'scaleY(1)' }], { duration: 380, easing: 'ease-out' });
    blip(220, 120, .14, .3);
    mcAt(() => { img.src = d.done || d.closed; restart(ice, 'is-pop'); btSparkle(22); try { chime(0); } catch (e) { /* no audio */ } mcFx('TA-DA!', 820, 220, { size: 52, r: -6 }); btSay(d.lines[3]); }, 200);
    mcAt(() => {
      mc.step = 20;
      mcEl.word.innerHTML = 'LET’S<br>EAT IT!'; mcEl.hint.textContent = 'Bbangtoa Crunky time';
      mcEl.cta.classList.remove('is-gone', 'is-disabled'); mcEl.hit.disabled = false; restart(mcEl.cta, 'just-on');
    }, 1600);
  }
  // DESSERT TIME (디저트타임.png) → gossip in two webtoon cuts → the end
  function mcGossip() {
    const g = mc.cfg.mukbang.chat;
    mc.step = 21; mcEl.step.textContent = 'DESSERT TIME · GOSSIP';
    mcEl.cta.classList.add('is-disabled', 'is-gone'); mcEl.hit.disabled = true;
    $('#bt-panel').classList.remove('is-on');
    screens.mixcook.classList.remove('is-dessert');
    mcBg(g.scene);
    mcAt(() => { mcFx('DESSERT TIME~♪', 680, 120, { size: 48, r: -5 }); try { chime(0); } catch (e) { /* no audio */ } }, 450);
    const host = $('#mc-gossip'); host.innerHTML = '';
    const clip = {
      left:  'polygon(2% 1.6%, 30% 0, 62% 1.4%, 99% 0, 97.6% 36%, 100% 70%, 98% 99%, 64% 97.6%, 30% 100%, 0 98%, 1.6% 60%, 0 24%)',
      right: 'polygon(0 0.8%, 36% 1.8%, 70% 0, 98% 1.2%, 100% 34%, 97.8% 68%, 100% 98.6%, 70% 100%, 34% 97.8%, 1.4% 99.4%, 0 64%, 2% 30%)'
    };
    const tint = { left: ['#E7DEFB', '#AD95E6'], right: ['#FFD9E6', '#F49AB8'] };
    g.cuts.forEach((c, i) => {
      const cut = document.createElement('div');
      cut.className = 'chat-cut is-bust gossip-cut side-' + c.side;
      cut.style.cssText = `--clip:${clip[c.side]};--tint:${tint[c.side][0]};--dot:${tint[c.side][1]}`;
      cut.innerHTML = `<div class="cc-sh"></div><div class="cc-clip"><div class="cc-lines"></div><div class="cc-dots"></div><img class="cc-girl" src="${c.img}" alt=""></div>` +
        `<svg class="cc-line" viewBox="0 0 100 100" preserveAspectRatio="none"><polygon points="${clip[c.side].replace(/polygon\(|\)/g, '').split(',').map(p => p.trim().split(/\s+/).map(v => parseFloat(v)).join(',')).join(' ')}"/></svg>` +
        `<div class="talk-bubble"><img src="img/sweet_kid/bubbles/talk_down.svg" alt=""><p></p></div>`;
      cut.querySelector('p').textContent = c.line;
      host.appendChild(cut);
      mcAt(() => { cut.classList.add('is-on'); panelPop(); if (i) host.querySelector('.side-left').classList.add('is-back'); }, 1600 + i * 2800);
    });
    if (g.jax) {                                          // "…look like Jax?" → a small webtoon cut of him pops up in the middle
      const jc = '0 1.2%, 40% 0, 99% 1.6%, 100% 52%, 98.4% 100%, 52% 98.6%, 1.4% 100%, 0 46%';
      const jx = document.createElement('div');
      jx.className = 'chat-cut gossip-jax';
      jx.style.cssText = `--clip:polygon(${jc});--tint:#DCEBFF;--dot:#8FB6F2`;
      jx.innerHTML = `<div class="cc-sh"></div><div class="cc-clip"><div class="cc-lines"></div><div class="cc-dots"></div><img class="cc-girl" src="${g.jax.img}" alt="Jax"></div>` +
        `<svg class="cc-line" viewBox="0 0 100 100" preserveAspectRatio="none"><polygon points="${jc.split(',').map(p => p.trim().split(/\s+/).map(v => parseFloat(v)).join(',')).join(' ')}"/></svg>` +
        `<span class="jx-tag"></span><i class="jx-spark s1">✦</i><i class="jx-spark s2">✧</i><i class="jx-spark s3">✦</i>`;
      jx.querySelector('.jx-tag').textContent = g.jax.tag;
      host.appendChild(jx);
      mcAt(() => { jx.classList.add('is-on'); panelPop(); try { chime(.02); } catch (e) { /* no audio */ } }, 1600 + 1300);
      mcAt(() => jx.classList.add('is-out'), 1600 + 1300 + 1500);   // just a quick flash, then it's gone
    }
    mcAt(() => {
      $('#mc-verdict').textContent = g.verdict;
      $('#mc-end').classList.add('is-on');
      try { chime(.05); } catch (e) { /* no audio */ }
    }, 1600 + g.cuts.length * 2800 + 600);
  }
  const mcLeave = () => { mc.timers.forEach(t => { clearTimeout(t); clearInterval(t); }); $('#mc-gossip').innerHTML = ''; screens.mixcook.classList.remove('is-mukbang'); $('#mc-end').classList.remove('is-on'); $('#mc-eat-bubble').classList.remove('is-on'); mcEl.cta.classList.remove('is-gone'); };
  $('#mc-another').addEventListener('click', () => { mcLeave(); show('select'); });
  $('#mc-again').addEventListener('click', () => {
    mcLeave();
    screens.start.classList.remove('is-intro'); void screens.start.offsetWidth; screens.start.classList.add('is-intro');
    show('start');
  });
  $('#mc-back').addEventListener('click', () => { mc.timers.forEach(t => { clearTimeout(t); clearInterval(t); }); show('pay'); });

  // TRY IT FOR REAL — after a combo: this run's shopping list (English + Korean pack name + ₩ price) and two
  // Google Maps searches (Korean convenience store / Korean grocery store) that open near wherever the player is
  const realEl = $('#real-panel');
  function realItems() {
    const d = shop.data; if (!d) return [];
    const cfg = d.pay || {}, ko = cfg.ko || {}, prices = cfg.prices || {};
    const all = d.stages.flatMap(st => st.items);
    const list = (pay.data === d && pay.items && pay.items.length) ? pay.items
      : (shop.got.size ? all.filter(it => shop.got.has(it.id)) : all);
    const seen = new Set(), extra = cfg.interrupt ? [cfg.interrupt.add] : [];   // the snuck-in Crunky is always part of the haul
    return list.concat(extra).filter(it => !seen.has(it.id) && seen.add(it.id)).map(it => ({
      id: it.id, img: it.img, name: it.name, ko: ko[it.id] || '',
      price: prices[it.id] || (cfg.interrupt && cfg.interrupt.add.id === it.id ? cfg.interrupt.add.price : 0)
    }));
  }
  function openReal() {
    renderRecipes();
    realEl.setAttribute('aria-hidden', 'false');
    realEl.classList.remove('is-on'); void realEl.offsetWidth; realEl.classList.add('is-on');
    try { panelPop(); } catch (e) { /* no audio */ }
    setTimeout(() => realEl.querySelector('.real-close').focus(), 50);
  }
  function closeReal() { realEl.classList.remove('is-on'); realEl.setAttribute('aria-hidden', 'true'); }

  // SAVING IT FOR YOUR TRIP? — one PNG recipe card per food: big product photos (English + Korean name) + how to make it
  const recipeList = () => ((shop.data && shop.data.pay && shop.data.pay.recipes) || []);
  const cardFile = i => 'cus-recipe-' + (shop.key || 'card') + (recipeList().length > 1 ? '-' + (i + 1) : '') + '.png';
  function loadImg(src) {
    return new Promise(res => { const im = new Image(); im.onload = () => res(im); im.onerror = () => res(null); im.src = src; });
  }
  function wrapLines(ctx, text, maxW) {
    const words = text.split(' '), lines = []; let line = '';
    words.forEach(w => { const t = line ? line + ' ' + w : w; if (ctx.measureText(t).width > maxW && line) { lines.push(line); line = w; } else line = t; });
    if (line) lines.push(line);
    return lines;
  }
  function drawContain(ctx, im, x, y, w, h) {
    if (!im) return;
    const k = Math.min(w / im.naturalWidth, h / im.naturalHeight), dw = im.naturalWidth * k, dh = im.naturalHeight * k;
    ctx.drawImage(im, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
  }
  async function buildRecipeCard(i) {
    const recipes = recipeList(), r = recipes[i], all = realItems();
    const items = r.items.map(id => all.find(it => it.id === id)).filter(Boolean);
    const INK = '#1B1530', YEL = '#FFEC8F', GREY = '#5b5470', TILE = '#F5F0FF',
      DISP = '"Black Han Sans", "Noto Sans KR", sans-serif', BODY = '"Noto Sans KR", sans-serif', COMIC = '"Comic Neue", "Comic Sans MS", cursive';
    const koText = items.map(it => it.ko).join('');
    try {
      await Promise.all([document.fonts.load('76px "Black Han Sans"'), document.fonts.load('700 30px "Comic Neue"'),
        document.fonts.load('800 30px "Noto Sans KR"', koText + 'A'), document.fonts.load('500 26px "Noto Sans KR"', koText)]);
    } catch (e) { /* fall back to system fonts */ }
    const imgs = await Promise.all(items.map(it => loadImg(it.img)));

    const W = 1080, H = 2000, c = document.createElement('canvas');
    c.width = W; c.height = H;
    const x = c.getContext('2d');
    x.imageSmoothingQuality = 'high';
    const P = { x: 40, y: 40, w: 984 }, L = P.x + 40, CW = P.w - 80;
    x.fillStyle = '#fff'; x.fillRect(0, 0, W, H);

    // yellow label (+ 1/2 when the combo has more than one food)
    x.save(); x.translate(P.x + 34, P.y + 42); x.rotate(-0.03);
    x.font = '30px ' + DISP; const lab = 'MY C:US RECIPE', lw = x.measureText(lab).width + 36;
    x.fillStyle = YEL; x.fillRect(0, -26, lw, 52); x.lineWidth = 5; x.strokeStyle = INK; x.strokeRect(0, -26, lw, 52);
    x.fillStyle = INK; x.textBaseline = 'middle'; x.fillText(lab, 18, 2); x.restore();
    if (recipes.length > 1) { x.font = '30px ' + DISP; x.fillStyle = GREY; x.textAlign = 'right'; x.textBaseline = 'middle'; x.fillText((i + 1) + ' / ' + recipes.length, P.x + P.w - 40, P.y + 44); x.textAlign = 'left'; }
    x.textBaseline = 'alphabetic';

    // title — if it needs two lines and has a "+", break right after the "+"
    const T = r.title.toUpperCase(), plus = T.indexOf(' + ');
    let fs = 96, tl;
    do {
      fs -= 4; x.font = fs + 'px ' + DISP;
      tl = x.measureText(T).width <= CW ? [T] : plus > 0 ? [T.slice(0, plus) + ' +', T.slice(plus + 3)] : wrapLines(x, T, CW);
    } while ((tl.length > 2 || tl.some(l => x.measureText(l).width > CW)) && fs > 44);
    let y = P.y + 92 + fs;
    x.fillStyle = INK; tl.forEach((l, k) => x.fillText(l, L, y + k * (fs + 4)));
    y += (tl.length - 1) * (fs + 4) + 34;
    x.fillRect(L - 4, y, CW + 8, 6); y += 40;

    // product photos, big
    const n = items.length, cols = n === 1 ? 1 : n === 3 ? 3 : 2, gap = 26;
    const tileW = n === 1 ? 620 : (CW - gap * (cols - 1)) / cols, imgH = n === 1 ? 460 : n === 2 ? 380 : n === 3 ? 280 : 250;
    const gridX = n === 1 ? (W - tileW) / 2 : L, nameSize = n >= 3 ? 27 : 32, koSize = n >= 3 ? 23 : 27;
    const tiles = items.map((it, k) => {
      x.font = '800 ' + nameSize + 'px ' + BODY;
      const nl = wrapLines(x, it.name, tileW - 30);
      return { it, im: imgs[k], nl, h: 22 + imgH + 18 + nl.length * (nameSize + 6) + koSize + 30 };
    });
    let top = y;
    for (let r0 = 0; r0 < n; r0 += cols) {
      const row = tiles.slice(r0, r0 + cols), rh = Math.max(...row.map(t => t.h));
      row.forEach((t, ci) => {
        const tx = gridX + ci * (tileW + gap);
        x.fillStyle = TILE; x.fillRect(tx, top, tileW, rh);
        x.lineWidth = 4; x.strokeStyle = INK; x.strokeRect(tx, top, tileW, rh);
        drawContain(x, t.im, tx + 18, top + 22, tileW - 36, imgH);
        let ty = top + 22 + imgH + 18 + nameSize;
        x.textAlign = 'center'; x.fillStyle = INK; x.font = '800 ' + nameSize + 'px ' + BODY;
        t.nl.forEach(l => { x.fillText(l, tx + tileW / 2, ty); ty += nameSize + 6; });
        x.fillStyle = GREY; x.font = '500 ' + koSize + 'px ' + BODY; x.fillText(t.it.ko, tx + tileW / 2, ty + 2);
        x.textAlign = 'left';
      });
      top += rh + gap;
    }
    y = top - gap + 56;

    // how to make it
    x.font = '30px ' + DISP; const hl = 'HOW TO MAKE IT', hw = x.measureText(hl).width + 32;
    x.fillStyle = INK; x.fillRect(L - 4, y, hw, 50); x.fillStyle = YEL; x.textBaseline = 'middle'; x.fillText(hl, L + 12, y + 26);
    x.textBaseline = 'alphabetic'; y += 104;
    r.steps.forEach((st, k) => {
      x.fillStyle = YEL; x.beginPath(); x.arc(L + 22, y - 12, 24, 0, 7); x.fill(); x.lineWidth = 4; x.strokeStyle = INK; x.stroke();
      x.fillStyle = INK; x.font = '28px ' + DISP; x.textAlign = 'center'; x.fillText(String(k + 1), L + 22, y - 1); x.textAlign = 'left';
      x.font = '700 33px ' + COMIC;
      wrapLines(x, st, CW - 70).forEach((l, j) => { if (j) y += 40; x.fillText(l, L + 64, y); });
      y += 62;
    });

    // crop to the content and frame it like a webtoon panel
    const bottom = y - 4, out = document.createElement('canvas');
    out.width = W; out.height = bottom + 56;
    const o = out.getContext('2d');
    o.fillStyle = '#FFF8E7'; o.fillRect(0, 0, W, out.height);
    o.fillStyle = INK; o.fillRect(P.x + 16, P.y + 16, P.w, bottom - P.y);
    o.drawImage(c, P.x, P.y, P.w, bottom - P.y, P.x, P.y, P.w, bottom - P.y);
    o.lineWidth = 8; o.strokeStyle = INK; o.strokeRect(P.x, P.y, P.w, bottom - P.y);
    return out;
  }
  const cardBlob = i => buildRecipeCard(i).then(c => new Promise(res => c.toBlob(res, 'image/png')));
  // the popup shows each card exactly as it will be saved; SAVE IMAGE downloads that PNG
  const recipesEl = $('#real-recipes');
  let recipeRun = 0, recipeUrls = [];
  function renderRecipes() {
    const run = ++recipeRun, recipes = recipeList();
    recipeUrls.forEach(u => URL.revokeObjectURL(u)); recipeUrls = [];
    recipesEl.innerHTML = '';
    recipesEl.classList.toggle('is-two', recipes.length > 1);
    recipes.forEach((r, i) => {
      const fig = document.createElement('figure');
      fig.className = 'real-recipe is-loading';
      fig.innerHTML = '<div class="rr-img"><img alt=""></div><button class="real-save" type="button" disabled title="Save image"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 4v11M7 10.5l5 5 5-5M5 19.5h14"/></svg></button>';
      const img = fig.querySelector('img'), btn = fig.querySelector('button');
      img.alt = r.title + ' recipe card';
      btn.setAttribute('aria-label', 'Save ' + r.title + ' recipe image');
      recipesEl.appendChild(fig);
      cardBlob(i).then(blob => {
        if (run !== recipeRun || !blob) return;
        const url = URL.createObjectURL(blob); recipeUrls.push(url);
        img.src = url; fig.classList.remove('is-loading'); btn.disabled = false;
        btn.addEventListener('click', () => {
          const a = document.createElement('a');
          a.href = url; a.download = cardFile(i); document.body.appendChild(a); a.click(); a.remove();
        });
      });
    });
  }
  document.querySelectorAll('[data-real-open]').forEach(b => b.addEventListener('click', openReal));
  realEl.querySelectorAll('[data-real-close]').forEach(b => b.addEventListener('click', closeReal));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && realEl.classList.contains('is-on')) closeReal(); });

  // quick jump for testing: index.html#shop or index.html#pay (SWEET · combo 01)
  (function devJump() {
    let h = location.hash.replace('#', '');
    if (/^mix(shop|pay|cook)?$/.test(h)) {                            // #mix → MIX · chat, #mixshop → aisle 1, #mixpay → counter
      idx = 2; fill(CHARS[2], 2); combo.sel = '01';
      screens.start.classList.remove('is-intro');
      if (h === 'mix') return openChat('mix-01');
      openShop('mix-01');
      if (h === 'mixpay' || h === 'mixcook') { shop.data.stages.forEach(st => st.items.forEach(it => shop.got.add(it.id))); openPay(); }
      if (h === 'mixcook') openMixCook();
      return;
    }
    if (/^latte(pay|make|story)?$/.test(h)) {                        // #latte → OFFICE ESCAPEE · combo 02 (sugar crash → Yuju's tip panels), #lattepay, #lattemake, #lattestory
      idx = CHARS.findIndex(c => c.key === 'break'); fill(CHARS[idx], idx); combo.sel = '02';
      screens.start.classList.remove('is-intro');
      if (h === 'latte') { openChat('break-02'); return; }
      openShop('break-02');
      if (h !== 'latte') { shop.data.stages.forEach(st => st.items.forEach(it => shop.got.add(it.id))); openPay(); }
      if (h === 'lattemake' || h === 'lattestory') openMake();
      if (h === 'lattestory') openStory();
      return;
    }
    if (/^office(pay|make|story)?$/.test(h)) {                       // #office → OFFICE ESCAPEE · combo 01 (freezer), #officepay, #officemake, #officestory
      idx = CHARS.findIndex(c => c.key === 'break'); fill(CHARS[idx], idx); combo.sel = '01';
      screens.start.classList.remove('is-intro');
      openShop('break-01');
      if (h !== 'office') { shop.data.stages.forEach(st => st.items.forEach(it => shop.got.add(it.id))); openPay(); }
      if (h === 'officemake' || h === 'officestory') openMake();
      if (h === 'officestory') openStory();
      return;
    }
    if (h === 'fuel' || h === 'fuelpay' || h === 'fuelcook' || h === 'fuelmeal' || h === 'fuelstory') {    // #fuel → FUEL · combo 01 (ramen aisle), #fuelpay → counter, #fuelcook → soups
      idx = 1; fill(CHARS[1], 1); combo.sel = '01';
      screens.start.classList.remove('is-intro');
      openShop('fuel-01');
      if (h !== 'fuel') { shop.data.stages.forEach(st => st.items.forEach(it => shop.got.add(it.id))); openPay(); }
      if (h === 'fuelcook') openCook();
      if (h === 'fuelmeal' || h === 'fuelstory') openMeal();
      if (h === 'fuelstory') openStory();
      return;
    }
    const two = /2$/.test(h); h = h.replace(/2$/, '');         // #shop2 / #pay2 → SWEET · combo 02 (cream bread)
    if (!['shop', 'pay', 'make', 'sip', 'eat'].includes(h)) return;
    idx = 0; fill(CHARS[0], 0); combo.sel = two ? '02' : '01';
    screens.start.classList.remove('is-intro');
    openShop(two ? 'sweet-02' : 'sweet-01');
    if (h !== 'shop') {
      shop.data.stages.forEach(st => st.items.forEach(it => shop.got.add(it.id)));
      openPay();
    }
    if (two) { if (h === 'eat') openEat(); return; }
    if (h === 'make' || h === 'sip') openMake();
    if (h === 'sip') openSip();
  })();

  // first render so the combo row has geometry before any character opens
  fill(CHARS[0], 0);
})();
