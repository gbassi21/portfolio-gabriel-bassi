/* Portfólio — comportamento. GSAP + ScrollTrigger + SplitText, Lenis e Swiper. */
(() => {
const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
gsap.registerPlugin(ScrollTrigger, SplitText);
const sc = $('.scroller'), root = document.documentElement;
const desk = () => innerWidth > 991, rem = () => parseFloat(getComputedStyle(root).fontSize);
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const skip = new URLSearchParams(location.search).has('semloader') || calm;
const el = (cls, html = '', tag = 'i') => { const e = document.createElement(tag); e.className = cls; e.innerHTML = html; return e; };

/* ---------- montagem ---------- */
$$('[data-art]').forEach(e => e.innerHTML = ART[e.dataset.art]);
$$('[data-border]').forEach(e => e.innerHTML = '<i class="t"></i><i class="b"></i><i class="l"></i><i class="r"></i><u></u><u></u><u></u><u></u>');
const arrow = '<svg viewBox="0 0 20 20"><path d="M3 10h14M12.500 5.500 17 10l-4.500 4.500"/></svg>';
$$('.btn').forEach(b => {
  b.prepend(el('bf'));
  if (b.dataset.label) { b.append(el('bl', `<i>${b.dataset.label}</i><i aria-hidden="true">${b.dataset.label}</i>`, 'span')); }
  if (b.dataset.arrow !== undefined) b.append(el('ba ' + b.dataset.arrow, `<i>${arrow}</i><i>${arrow}</i>`, 'span'));
});
$$('.hd-item.sub>.btn').forEach(b => b.append(el('co'), el('co up')));
// linhas: [seletor do pai, classes, estilo]
const HL = [['.hero-bot', 'h x0', 'top:0'], ['.hero-bot', 'v', 'left:99rem'], ['.hero-bot', 'v', 'left:153.9rem;height:11.64rem'], ['.hero-bot', 'h', 'left:99rem;top:11.64rem'],
  ['.pb-grid', 'h', 'top:0'], ['.pb-grid', 'v', 'left:25%'], ['.pb-grid', 'v', 'left:50%'], ['.pb-grid', 'v', 'left:75%'], ['.pb-h', 'h d', 'bottom:0'], ['.pb-i', 'h d', 'bottom:0'],
  ['.us-h', 'h', 'top:27.1rem'], ['.ac', 'h d', 'bottom:0'], ['.ct-head', 'h d', 'bottom:0'], ['.ct-main', 'h d', 'bottom:0'],
  ['.ft-main', 'v', 'left:42.7rem'], ['.ft-main', 'v', 'left:71.300rem;opacity:.6'], ['.ft-main', 'v', 'left:99.900rem;opacity:.6'], ['.ft-main', 'v', 'left:128.500rem'], ['.ft-main', 'h', 'top:24.300rem;width:128.500rem;right:auto'], ['.i2', 'h', 'top:9.100rem'], ['.ft-word', 'h', 'top:0'], ['.ft-copy', 'h', 'top:0']];
HL.forEach(([p, c, s]) => $$(p).forEach(e => { const l = el('hl ' + c); l.style.cssText = s; e.append(l); }));
$$('.ac').forEach(a => a.append(el('ico'), el('ov')));
$$('.pb-i').forEach(e => { for (let k = 0; k < 4; k++) e.append(el('plus', '', 'i')); });
const hex = { p: '<path d="M8 1.500l5.600 3.250v6.500L8 14.500l-5.600-3.250v-6.500z"/>' };
$('.marquee').innerHTML = ('<ul>' + [['MENOS RETRABALHO', '<path d="M8 5v3h2.500"/>'], ['TEXTOS CLAROS', '<path d="M5.500 8l2 1.800L11 6.500"/>'], ['SITE MAIS RÁPIDO', '<circle cx="8" cy="8" r="2"/>']].map(([t, i]) => `<li><svg viewBox="0 0 16 16">${hex.p}${i}</svg>${t}</li>`).join('') + '</ul>').repeat(5);
$$('[data-hex]').forEach(e => e.innerHTML = `<svg viewBox="0 0 32 32"><path d="M16 2l12 7v14l-12 7-12-7V9z"/>${{ a: '<path d="M11 13h10v7h-6l-4 3z"/>', b: '<path d="M16 9l6 3.500v7L16 23l-6-3.500v-7zM10 12.500l6 3.500 6-3.500M16 16v7"/>', c: '<path d="M11 12h10M11 16h10M11 20h5"/>', d: '<path d="M11 16.500l3.500 3.500L21 13"/>' }[e.dataset.hex]}</svg>`);
$('.pt-sw .swiper-wrapper').innerHTML = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16].map(k => `<div class="swiper-slide">${ART['logo' + ((k - 1) % 8 + 1)]}</div>`).join('');
$('.us-img').innerHTML = [1, 2, 3, 4, 5, 6, 7, 8].map(k => `<div class="${k == 1 ? 'on' : ''}"><div class="in">${ART['use' + k]}</div></div>`).join('');
$('.wpts').innerHTML = [[6.1, 36.1], [6.1, 18.9], [15, 10.5], [28.4, 10.5], [42.6, 15.2], [48.5, 21.1], [26.2, 41.7], [15, 27.2], [23.1, 27.2], [23.1, 32.2], [34.6, 36.1], [25.9, 23.9]].map(([x, y], k) => `<i style="left:${x}rem;top:${y}rem;--d:${k * 60}ms"></i>`).join('');
$('.ft-word .ww').innerHTML = ART.wordmark;
// ilustrações com máscara de tinta
$$('.ink').forEach((e, n) => {
  const ink = ART[e.dataset.ink], [, w, h] = ink.match(/viewBox="0 0 (\d+) (\d+)"/).map(Number), H = 1000 * h / w;
  e.innerHTML = `<div>${ART[e.dataset.sketch]}</div><svg viewBox="0 0 1000 ${H}" preserveAspectRatio="xMidYMid slice"><defs><mask id="im${n}" maskUnits="userSpaceOnUse" x="0" y="0" width="1000" height="${H}"><path fill="#fff" filter="url(#inkF)"/></mask></defs><g mask="url(#im${n})">${ink.replace('<svg ', `<svg width="1000" height="${H}" `)}</g></svg>`;
  e._p = $('mask path', e); e._h = H; e._set = p => { const y = Math.max(.001, p) * H; e._p.setAttribute('d', `M0 ${y}Q500 ${y * 1.251} 1000 ${y}L1000 -200L0 -200Z`); e._p.style.visibility = p <= 0 ? 'hidden' : ''; }; e._set(0);
});
// cotas do desenho da abertura (aparecem ao arrastar); bordas do desenho em rem
{ const d = $('.hero-dims'), X = [46, 206, 262, 402, 556, 608, 652].map(v => v * .138 + 38), Y = [16, 40, 62, 92, 202, 286].map(v => v * .138);
  const mk = (cls, css, inner) => { const b = el(cls, inner, 'b'); b.style.cssText = css; d.append(b); return b; };
  const row = y => `<i style="top:${y}rem"></i>`, col = x => `<i style="left:${x - X[0]}rem"></i>`;
  const span = `top:calc(50% - 19.05rem);height:39.47rem`, w = X.at(-1) - X[0];
  mk('H rgt', `left:130.6rem;right:3.300rem;${span}`, Y.map(row).join('') + '<em style="right:0;top:2.21rem;bottom:0;width:.1rem"></em>');
  mk('H lft', `left:2.600rem;width:37.4rem;${span}`, Y.map(row).join('') + '<em style="left:0;top:2.21rem;bottom:0;width:.1rem"></em>');
  mk('V bot', `left:${X[0]}rem;width:${w}rem;top:calc(50% + 20.45rem);bottom:3.300rem`, X.map(col).join('') + '<em style="bottom:0;left:0;right:0;height:.1rem"></em>');
  mk('V top', `left:${X[0]}rem;width:${w}rem;top:3.300rem;bottom:calc(50% + 16.9rem)`, X.map(col).join('') + '<em style="top:0;left:0;right:0;height:.1rem"></em>'); }

/* ---------- rolagem ---------- */
const lenis = calm ? null : new Lenis({ wrapper: sc, content: $('.content'), autoRaf: false });
ScrollTrigger.defaults({ scroller: sc });
if (lenis) { lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0); lenis.stop(); }
window.__site = { lenis, sc };
const goTo = t => lenis ? lenis.scrollTo(t, { duration: 1.4 }) : t.scrollIntoView();
document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (!a) return; e.preventDefault(); const t = a.getAttribute('href').length > 1 && $(a.getAttribute('href')); if (t) { closeMenu(); goTo(t); } });

/* ---------- botões: preenchimento em 20 quadros ---------- */
const paint = b => { const f = $('.bf', b), w = b.offsetWidth, h = b.offsetHeight, W = Math.max(w, h * 4); f.style.width = W + 'px'; f.style.height = W / 4 + 'px'; };
$$('.btn').forEach(b => {
  const base = getComputedStyle(b).color, f = $('.bf', b), solid = b.classList.contains('solid');
  const run = on => { if (!f.style.width || on) paint(b);
    gsap.to(f, { webkitMaskPosition: on ? '100% 0' : '0% 0', maskPosition: on ? '100% 0' : '0% 0', duration: .58, ease: 'steps(19)', overwrite: true });
    gsap.to(b, { color: on ? '#fff' : base, duration: .15, ease: 'circ.in', overwrite: true }); };
  b._run = run;
  if (matchMedia('(hover:hover)').matches) { b.addEventListener('pointerenter', () => run(true)); b.addEventListener('pointerleave', () => b.parentElement.classList.contains('open') || run(false)); }
});

/* ---------- cabeçalho ---------- */
const hd = $('.header'), tog = $('.hd-toggle');
const closeMenu = () => { hd.classList.remove('open'); tog.setAttribute('aria-expanded', false); };
tog.onclick = () => { const o = hd.classList.toggle('open'); tog.setAttribute('aria-expanded', o); };
$$('.hd-item.sub').forEach(it => { const b = $('.btn', it), set = o => { if (it.classList.contains('open') == o) return; it.classList.toggle('open', o); b.setAttribute('aria-expanded', o); b._run(o); }; it._set = set;
  it.addEventListener('pointerenter', e => e.pointerType == 'mouse' && desk() && set(true)); it.addEventListener('pointerleave', e => e.pointerType == 'mouse' && desk() && set(false));
  b.addEventListener('click', e => { if (e.detail == 0 || !desk()) set(!it.classList.contains('open')); });
  it.addEventListener('focusout', e => desk() && !it.contains(e.relatedTarget) && set(false)); });
let last = 0;
sc.addEventListener('scroll', () => { const y = sc.scrollTop, d = y - last; if (Math.abs(d) > 2) { hd.classList.toggle('hide', d > 0 && y > 40 && !hd.classList.contains('open')); last = y; if (hd.classList.contains('hide')) $$('.hd-item.open').forEach(i => i._set(false)); } hd.classList.toggle('sc', y > 40); }, { passive: true });

/* ---------- cursor ---------- */
const cur = $('.cursor'), hi = $('.hero-img'); let tx0 = 0, ty0 = 0, mx = 0, my = 0, cxv = 0, cyv = 0, over = false, dragged = false;
const q = { x: gsap.quickSetter('.cp,.cs,.cxy,.ctip,.cy', 'x', 'px'), y: gsap.quickSetter('.cp,.cs,.cxy,.ctip,.cx', 'y', 'px') }, trail = $('.cursor .ct'), lerp = k => 1 - Math.pow(1 - k, Math.min(6, gsap.ticker.deltaRatio(60))), [bx, by] = $$('.cxy b');
addEventListener('pointermove', e => { if (e.pointerType != 'mouse') return; mx = e.clientX; my = e.clientY; if (!cur.classList.contains('on')) { tx0 = cxv = mx; ty0 = cyv = my; cur.classList.add('on'); } const h = hi.contains(e.target); if (h != over) { over = h; cur.classList.toggle('hero', h); } cur.classList.toggle('tip', h && !dragged); });
document.addEventListener('pointerleave', () => cur.classList.remove('on'));
gsap.ticker.add(() => { const k = lerp(.2), j = lerp(.1); cxv += (mx - cxv) * k; cyv += (my - cyv) * k; tx0 += (cxv - tx0) * j; ty0 += (cyv - ty0) * j; q.x(cxv); q.y(cyv); trail.style.transform = `translate(${tx0}px,${ty0}px) rotate(${Math.atan2(cyv - ty0, cxv - tx0)}rad) scaleX(${Math.hypot(cxv - tx0, cyv - ty0)})`; if (over) { bx.textContent = `X:${Math.round(cxv)}PX`; by.textContent = `Y:${Math.round(cyv)}PX`; } });
// arrastar sobre o desenho abre os ajustes e as cotas
{ let s = null; const clear = () => { $$('.spot', hi).forEach(e => e.classList.remove('on')); $$('.hero-dims b').forEach(e => e.classList.remove('on')); };
  hi.addEventListener('pointerdown', e => { s = [e.clientX, e.clientY, false]; });
  addEventListener('pointermove', e => { if (!s) return; const dx = e.clientX - s[0], dy = e.clientY - s[1]; if (Math.hypot(dx, dy) < 12) return; s[2] = dragged = true; cur.classList.remove('tip'); $$('.spot', hi).forEach(x => x.classList.add('on'));
    const on = { rgt: dx >= 0, lft: dx < 0, bot: dy >= 0, top: dy < 0 }; for (const k in on) $('.hero-dims .' + k).classList.toggle('on', on[k]); });
  addEventListener('pointerup', () => { if (s && !s[2]) clear(); s = null; }); }

/* ---------- entradas ---------- */
const words = (sel, o = {}) => { const s = new SplitText(sel, { type: 'lines,words', mask: 'lines', linesClass: 'sl' }); gsap.set(s.words, { autoAlpha: 0, yPercent: 100 }); return [s, gsap.to(s.words, { autoAlpha: 1, yPercent: 0, stagger: o.st ?? .02, duration: o.d ?? .8, ease: 'power2.out', onComplete: () => s.revert() })]; };
const W = (tl, sel, at, c, o) => { $$(sel, c).forEach((e, k) => tl.add(words(e, o)[1], Array.isArray(at) ? at[0] + at[1] * k : at)); return tl; };
const up = (tl, sel, at, c) => $$(sel, c).forEach((e, k) => tl.fromTo(e, { opacity: 0, y: () => 3.2 * rem() }, { opacity: 1, y: 0, duration: 1, ease: 'power3', clearProps: 'all' }, Array.isArray(at) ? at[0] + at[1] * k : at));
const lines = (tl, sel, at, c, step = .1) => $$(sel, c).forEach((e, k) => { const v = e.classList.contains('v'), d = e.classList.contains('d'); d ? tl.fromTo(e, { width: 0, right: 'auto' }, { width: () => e.parentElement.offsetWidth, duration: 1.2, ease: 'power1.out', clearProps: 'width,right' }, at + k * step) : tl.fromTo(e, { [v ? 'scaleY' : 'scaleX']: 0, transformOrigin: '0 0' }, { [v ? 'scaleY' : 'scaleX']: 1, duration: 1.2, ease: 'none', clearProps: 'transform,transformOrigin' }, at + k * step); });
const img = (tl, e, at) => tl.fromTo(e, { scale: 1.25, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 1.6, ease: 'expo.out', clearProps: 'all' }, at);
const T = (trigger, pct) => gsap.timeline({ paused: false, scrollTrigger: { trigger, start: `top+=${pct}% bottom`, once: true } }).timeScale(calm ? 100 : 1);

function hero() { const tl = gsap.timeline({ paused: true }); lines(tl, '.hero-bot>.hl', 0); W(tl, '.hero-title', .1); tl.fromTo('.hero .sq', { opacity: 0 }, { opacity: 1, duration: 1, ease: 'power3', clearProps: 'opacity' }, .1); tl.fromTo('.hero-img>[data-border]', { opacity: 0 }, { opacity: 1, duration: 1, ease: 'power3', clearProps: 'all' }, .1); W(tl, '.hero-sub p', .4); W(tl, '.hero-btn .bl i:first-child', .4); tl.fromTo('.hero-btn .ba', { opacity: 0 }, { opacity: 1, duration: .8, clearProps: 'all' }, .4); up(tl, '.marquee', .4); return tl; }

// abertura: as partes do site chegam soltas e encaixam na janela, uma depois da outra
const pts = $$('[data-pt]', hi).map(e => { const [x, y, r, n] = e.dataset.pt.split(',').map(Number); return { e, x, y, r, n }; }), guia = $('[data-guia]', hi);
function soltar() {
  if (calm) return;
  const k = desk() ? .88 : .22, a = hi.getBoundingClientRect(), u = $('.hero-art svg').getBoundingClientRect().width / 690, f = 14;
  const puxa = (i, j, A, B) => (i < A + f ? A + f - i : j > B - f ? B - f - j : 0) / u; // mantém a parte dentro da área do desenho
  pts.forEach(({ e, x, y, r }) => { gsap.set(e, { x: x * k, y: y * .88, rotation: r, transformOrigin: '50% 50%' }); const c = e.getBoundingClientRect(); gsap.set(e, { x: '+=' + puxa(c.left, c.right, a.left, a.right), y: '+=' + puxa(c.top, c.bottom, a.top, a.bottom) }); });
  gsap.set(guia, { opacity: .3 });
}
function montar() {
  const fim = () => hi.classList.add('montado'); if (calm) return fim();
  const tl = gsap.timeline({ onComplete: fim }); pts.forEach(({ e, n }) => tl.to(e, { x: 0, y: 0, rotation: 0, duration: 1.15, ease: 'power3.inOut' }, .7 + n * .42)); tl.to(guia, { opacity: 0, duration: .4 }); window.__site.montagem = tl;
}

function build() {
  // texto da introdução: pinta letra por letra com a rolagem
  const it = new SplitText('.intro-title', { type: 'lines,words,chars', mask: 'lines' });
  gsap.set(it.chars, { autoAlpha: 0, yPercent: 100, color: '#b3b3af' });
  gsap.timeline({ scrollTrigger: { trigger: '.intro-title', start: 'center bottom+=10%', end: 'center top+=40%', scrub: true } }).to(it.chars, { color: '#282828', stagger: .03, duration: .5, ease: 'none' });
  let t = T(desk() ? '.intro-r' : '.intro-main', desk() ? 45 : 15); t.to(it.chars, { autoAlpha: 1, yPercent: 0, stagger: .004, duration: .6, ease: 'power2.out' }, .1); up(t, '.intro-btn', .3);
  t = T('.partner', 55); W(t, '.pt-lb', .1); up(t, '.pt-sw', .2); W(t, '.pt-bot', .3);
  t = T('.pb-head', 65); W(t, '.pb-head .lb', .1); W(t, '.pb-head .h2', .2); W(t, '.pb-head .sub', .3);
  t = T('.pb-grid', desk() ? 55 : 5); lines(t, '.pb-grid>.hl', 0); $$('.pb').forEach((p, k) => { const a = k * .25; W(t, 'h3', a + .05, p); W(t, '.n', a + .1, p); lines(t, '.hl', a, p); img(t, $('.pb-i [data-art]', p), a); W(t, '.h5', a + .2, p); W(t, 'p', a + .25, p); });

  // mapa
  const map = $('.map'), box = $('.map-box'), sts = $$('.st', box), bd = $('.bd', box), lay = $$('.map-plan .lay'), tx = $$('.map-tx');
  const VH = () => sc.clientHeight; let idx = -1;
  const step = i => { if (i == idx) return; idx = i; sts.forEach((s, k) => s.classList.toggle('on', k == i)); bd.style.height = (i == 4 ? 0 : sts[i].offsetHeight + 1.2 * rem()) + 'px'; box.classList.toggle('end', i == 4); }; step(0); addEventListener('resize', () => { const i = idx; idx = -1; step(i); });
  gsap.fromTo('.map-in', { y: () => -VH() }, { y: 0, ease: 'none', scrollTrigger: { trigger: map, start: 'top bottom', end: 'top top', scrub: true, invalidateOnRefresh: true } });
  const ws = $$('.wall', lay[0]); gsap.set(ws, { opacity: 0, scale: 1.2, transformOrigin: '50% 50%', x: k => { const b = ws[k].getBBox(), c = b.x + b.width / 2; return (c < 300 ? -1 : 1) * (Math.abs(c - 300) > 100 ? 380 : 40); }, y: k => { const b = ws[k].getBBox(), c = b.y + b.height / 2; return (c < 320 ? -1 : 1) * (Math.abs(c - 320) > 90 ? 160 : 30); } });
  const P = 'power1.out', mt = gsap.timeline({ scrollTrigger: { trigger: desk() ? map : $('.map-track'), start: 'top 50%', end: () => `bottom-=${VH() * .306} bottom`, scrub: true, invalidateOnRefresh: true, onUpdate: s => { const k = s.progress * 5.52; box.classList.toggle('on', k >= 2.5); step(k < 3.5 ? 0 : k < 4.02 ? 1 : k < 4.5 ? 2 : k < 5.02 ? 3 : 4); const ex = s.progress > .998; if (!ex && map.classList.contains('exp')) open(0); map.classList.toggle('exp', ex); } } });
  mt.fromTo(tx[0], { autoAlpha: 1, y: '.3rem' }, { y: 0, duration: .5, ease: P }, 0).to(tx[0], { autoAlpha: 0, y: '-.3rem', scale: .96, duration: .5, ease: P }, 1)
    .fromTo(tx[1], { autoAlpha: 0, y: '.3rem', scale: 1.04 }, { autoAlpha: 1, y: 0, scale: 1, duration: .5, ease: P }, 1.5).to(tx[1], { autoAlpha: 0, y: '-.3rem', scale: .96, duration: .5, ease: P }, 2.5)
    .to(ws, { scale: 1, opacity: 1, x: 0, y: 0, stagger: { amount: .02, from: 'random' }, duration: .5, ease: P }, 2.5);
  lay.slice(1).forEach((l, k) => mt.to(l, { opacity: 1, duration: .5, ease: P }, 3.02 + k * .5));
  const vs = $$('.viol'), vc = $$('.vcard'), open = n => { vs.forEach(v => v.classList.toggle('on', v.dataset.n == n)); vc.forEach(v => v.classList.toggle('on', v.dataset.n == n)); };
  vs.forEach(v => { v.setAttribute('tabindex', 0); v.setAttribute('role', 'button'); v.setAttribute('aria-label', 'Ver ajuste ' + v.dataset.n); v.onclick = () => open(v.classList.contains('on') ? 0 : v.dataset.n); v.onkeydown = e => { if (e.key == 'Enter' || e.key == ' ') { e.preventDefault(); v.onclick(); } }; });

  // plataforma
  const rows = $$('.pl-row'); ScrollTrigger.create({ trigger: '.plat', start: 'top bottom', end: 'bottom top', onUpdate: s => { const i = s.progress > .5 ? 1 : 0; rows.forEach((r, k) => r.classList.toggle('on', k == i)); } });
  t = T('.plat', desk() ? 40 : 10); up(t, '.pl-row .n', .1); W(t, '.pl-row .h4', .2); W(t, '.pl-row .t16', .3);
  // máscaras de tinta acompanham a rolagem
  $$('.ink').forEach(e => ScrollTrigger.create({ trigger: e, start: `top ${e.dataset.s}%`, end: `bottom ${e.dataset.e}%`, onUpdate: s => e._set(s.progress), onRefresh: s => e._set(s.progress) }));

  // por quê
  t = T('.wy-head', 65); W(t, '.wy-head .lb', .1); W(t, '.wy-head .h2', .2); W(t, '.wy-head .t16', .3); W(t, '.wy-head .g', .4);
  $$('.wy').forEach(w => img(T($('.wy-img', w), 45), $('.in', w), 0));
  { const m = $('.wy-main'), ln = $('.wy-line'), its = $$('.wy'), bars = $$('.wy-bar'); let cy = null, v = 0, inside = false;
    addEventListener('pointermove', e => { if (e.pointerType == 'mouse') cy = e.clientY; });
    gsap.ticker.add(() => { if (!desk() || cy == null) return; const r = m.getBoundingClientRect(); const now = cy > r.top && cy < r.bottom && mx > r.left && mx < r.right; const y = cy - r.top; if (now && !inside) v = y; if (now) v += (y - v) * lerp(.12); if (now != inside) { inside = now; ln.style.opacity = now ? 1 : 0; if (!now) bars.forEach(b => b.style.opacity = 0); } if (!now) return;
      const R = rem(); gsap.set(ln, { y: v }); let a = Math.max(0, Math.min(3, Math.floor((v - 9 * R) / (62.1 * R)))); bars.forEach((b, k) => { gsap.set(b, { y: Math.max(0, Math.min(r.height - 5.8 * R, v - 2.9 * R)) }); b.style.opacity = k == a ? 1 : 0; }); }); }
  { const c = $('.wcar'), lo = '<svg class="lo" viewBox="0 0 24 24"><path d="M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18" stroke-width="1.600"/></svg><svg class="ck" viewBox="0 0 24 24"><path d="M20 11v9H4V4h12M8 11l4 4 9-10" stroke-width="1.500"/></svg>';
    const cs = [0, 1, 2, 3, 4].map(k => { const d = el('cd', ART['card' + (k % 3 + 1)] + `<span class="st">${lo}</span>`, 'div'); c.append(d); return d; }); let n = 1;
    const put = () => cs.forEach((d, k) => { const o = ((k - n + 2) % 5 + 5) % 5 - 2; d.style.transitionDuration = Math.abs(o) == 2 ? '0s' : ''; d.style.transform = `translateY(${o * 26.3}rem) scale(${o ? .9065 : 1})`; d.classList.toggle('act', o == 0); d.classList.toggle('done', o < 0); d.style.visibility = Math.abs(o) == 2 ? 'hidden' : ''; }); put();
    if (!calm) setInterval(() => { if (document.hidden) return; n++; put(); const cd = $('.c2'); cd.style.animation = 'none'; cd.offsetWidth; cd.style.animation = ''; }, 5000); }

  { const m = $('.wy-main'), d = $('.wy-dots'); d.innerHTML = [1, 2, 3, 4].map(k => `<button aria-label="Ver item ${k}" class="${k == 1 ? 'on' : ''}"></button>`).join(''); const bs = $$('button', d); bs.forEach((b, k) => b.onclick = () => m.scrollTo({ left: k * m.clientWidth, behavior: 'smooth' })); m.addEventListener('scroll', () => bs.forEach((b, k) => b.classList.toggle('on', k == Math.round(m.scrollLeft / m.clientWidth))), { passive: true }); }
  // para quem
  const acs = $$('.ac'), im = $$('.us-img>div'); acs.forEach((a, k) => { const b = $('button', a); b.setAttribute('aria-expanded', k == 0); b.onclick = () => { acs.forEach((x, j) => { x.classList.toggle('on', j == k); $('button', x).setAttribute('aria-expanded', j == k); }); im.forEach((x, j) => x.classList.toggle('on', j == k)); }; });
  gsap.fromTo('.us-img .in', { yPercent: -3 }, { yPercent: 3, ease: 'none', scrollTrigger: { trigger: '.us-img', start: 'top bottom', end: 'bottom top', scrub: true } });
  t = T('.use', desk() ? 25 : 10); W(t, '.us-h .lb', .1); W(t, '.us-h .h2', .2); lines(t, '.us-h .hl', .03); acs.forEach((a, k) => { W(t, 'button', .06 + k * .09, a); up(t, '.ico', .09 + k * .09, a); lines(t, '.hl', .15 + k * .09, a); });
  // chamada
  t = T('.ct-main', 40); up(t, '.ct-head .co', [.15, .15]); up(t, '.ct-main .co', [.45, .15]); W(t, '.ct-main .h2', .75); W(t, '.ct-main .t16', .9); up(t, '.ct-main .btn', 1.05); img(T('.ct-deco', 40), $('.ct-deco .im'), 0);
  const cos = $$('.cta .co'), setCo = () => { const r = $('.cta').getBoundingClientRect(); cos.forEach((c, k) => { const b = c.parentElement.getBoundingClientRect(); c.textContent = `[${Math.round(c.offsetLeft - .8 * rem())},${Math.round((k == 1 || k == 2) ? 0 : b.bottom - r.top)}]`; }); }; addEventListener('resize', setCo); setCo();
  // rodapé: a tinta preenche o letreiro em volta do mouse
  { const w = $('.ft-word'), cs = $$('.ft-word mask circle'), sv = $('.ft-word .ww svg'), s = cs.map((_, k) => ({ x: 0, y: 0, r: 0, k: k ? .12 : .07, R: k ? 92 : 84 })); let on = false, live = false;
    w.addEventListener('pointerenter', () => { on = true; }); w.addEventListener('pointerleave', () => { on = false; });
    gsap.ticker.add(() => { if (!on && !live) return; const m = sv.getScreenCTM(); if (!m) return; const p = new DOMPoint(mx, my).matrixTransform(m.inverse()); live = false;
      s.forEach((o, k) => { if (o.r < .5 && on) { o.x = p.x; o.y = p.y; } if (on) { o.x += (p.x - o.x) * lerp(o.k); o.y += (p.y - o.y) * lerp(o.k); } o.r += ((on ? o.R : 0) - o.r) * lerp(.08); if (o.r < .3 && !on) o.r = 0; else live = true; cs[k].setAttribute('cx', o.x); cs[k].setAttribute('cy', o.y); cs[k].setAttribute('r', o.r * .6); }); }); }
  t = T('.ft-a .h4', 55); W(t, '.ft-a .h4', .1); t = T('.ft-form', 55); W(t, '.ft-form .lb', .1); W(t, '.ft-form>.t14:not(.msg)', .2); up(t, '.ft-form .row', .3);
  t = T('.ft-col', 55); $$('.ft-col').forEach((c, k) => W(t, '.lb,a', [.05 + k * .1, .1], c)); t = T('.ft-i', 55); $$('.ft-i').forEach((c, k) => W(t, '.lb,.t14,a', [.1 + k * .2, .1], c)); img(T('.ft-logo', 55), $('.ft-logo span'), 0);
  t = T('.ft-word', 55); t.fromTo('.ft-word .ww', { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 1.8, ease: 'power2.inOut', clearProps: 'clipPath' }, 0); t = T('.ft-copy', 35); W(t, '.ft-copy p', .1); W(t, '.ft-copy a', [.1, .1]);
  $('.ft-form').onsubmit = e => { e.preventDefault(); const i = $('input', e.target), m = $('.msg', e.target); m.textContent = i.checkValidity() ? 'Demonstração: nada foi enviado.' : 'Confira o e-mail e tente de novo.'; };
  new Swiper('.pt-sw', { slidesPerView: 'auto', breakpoints: { 0: { slidesPerView: 3.62 }, 768: { slidesPerView: 6.85 }, 992: { slidesPerView: 4.977 } }, loop: true, speed: 600, navigation: { prevEl: '.pt-prev', nextEl: '.pt-next' } });
  ScrollTrigger.refresh();
}

/* ---------- carregamento ---------- */
function start() {
  build(); soltar(); const h = hero(); const done = () => { root.classList.add('js-done'); document.body.classList.remove('is-loading'); lenis?.start(); };
  if (skip) { done(); h.timeScale(calm ? 100 : 1).play(); montar(); return; }
  const num = $('.ld-num'), bar = $('.ld-bar'), ls = $$('.ld-art line'), o = { v: 0 }, a = { p: 0 }, L = innerWidth > 991 ? 50 : innerWidth > 767 ? 42.6 : 24, mn = $('.ld-main');
  { const r = $('.hero-art').getBoundingClientRect(), b = $('.loading').getBoundingClientRect(), s = $('.ld-art').style; s.margin = 0; s.left = r.left - b.left + 'px'; s.top = r.top - b.top + 'px'; s.width = r.width + 'px'; $('.ld-bar').style.top = L + '%'; }
  ls.forEach(l => { const n = Math.hypot(l.x2.baseVal.value - l.x1.baseVal.value, l.y2.baseVal.value - l.y1.baseVal.value); gsap.set(l, { strokeDasharray: n, strokeDashoffset: n }); });
  const tl = gsap.timeline(); tl.to(ls, { strokeDashoffset: 0, duration: 1.3, stagger: { amount: 3, from: 'start' }, ease: 'power1.out' }, 0).add(words('.ld-title', { d: .5 })[1], 0).from(num, { opacity: 0, duration: .6, ease: 'power2.out' }, 0)
    .to(o, { keyframes: [{ v: 60, duration: 3, ease: 'power3.out' }, { v: 100, duration: 2.5, ease: 'power3.out' }], onUpdate: () => { num.textContent = Math.round(o.v) + '%'; bar.style.width = o.v + '%'; } }, 0)
    .to('.ld-main .it', { opacity: 1, duration: .25, stagger: .3, ease: 'power3.out' }, 0)
    .set('.ld-edge', { opacity: 1 }, 6).set(bar, { backgroundColor: 'transparent' }, 6).to('.ld-title,.ld-info,.ld-log,.ld-num', { opacity: 0, duration: .4 }, 6)
    .to(a, { p: 1, duration: .8, ease: 'power1.out', onUpdate: () => { const p = L + (9.86 - L) * a.p, q = L + (90.14 - L) * a.p; mn.style.clipPath = `polygon(0 0,100% 0,100% ${p}%,0 ${p}%,0 ${q}%,100% ${q}%,100% 100%,0 100%)`; $('.ld-edge.t').style.top = p + '%'; $('.ld-edge.b').style.top = q + '%'; } }, 6)
    .to('.loading', { opacity: 0, duration: .2 }, 6.8).add(() => { h.play(); montar(); document.body.classList.remove('is-loading'); }, 7.05).add(done, 7.3);
  window.__site.load = tl;
}
(document.fonts?.ready ? Promise.all([document.fonts.load('700 20px HG'), document.fonts.load('400 20px GeistMono')]).then(() => document.fonts.ready) : Promise.resolve()).then(start, start);
})();
