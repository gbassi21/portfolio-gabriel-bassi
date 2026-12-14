// Gera forma/Gabriel Bassi.html: versão parada do site, em um arquivo só, para importar no editor Forma.
// O Forma tira os scripts e os formulários e aplica o CSS dentro de #importedSite, por isso aqui:
// as ilustrações viram imagem, a medida rem vira fração da largura da prévia e as classes ganham o prefixo gb-.
// Uso: node tools/gen-forma.mjs   (precisa do Chrome instalado)
import fs from 'fs';import path from 'path';import os from 'os';import { execFileSync } from 'child_process';import { fileURLToPath, pathToFileURL } from 'url';
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), rd = f => fs.readFileSync(path.join(root, f), 'utf8'), b64 = f => fs.readFileSync(path.join(root, f)).toString('base64');
const CHROME = process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';

/* 1. monta a página no Chrome e devolve o HTML final */
const js = rd('js/main.js'), a = js.indexOf('/* ---------- montagem'), b = js.indexOf('/* ---------- rolagem');
const inPage = () => {
  const keep = (e, t) => { const d = document.createElement(t); for (const x of e.attributes) d.setAttribute(x.name, x.value); d.append(...e.childNodes); e.replaceWith(d); return d; };
  $$('script,.loading,.cursor,.frame,.hero-dims,.bf,.ld-edge,.wy-line,.btn .bl i+i,.btn .ba i:first-child,.hd-drop,.hd-item .co,.vcard,.c2,.marquee ul+ul+ul').forEach(e => e.remove());
  $$('body>svg').forEach(e => e.remove());
  const pic = (svg, cls = '') => { let s = svg.replace(/currentColor/g, '#b3b3af'); if (!/xmlns=/.test(s)) s = s.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"'); s = s.replace(/font-family="HG/g, 'font-family="Arial');
    const i = new Image(); i.alt = ''; i.className = 'sv ' + cls; i.setAttribute('src', 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(s)))); return i; };
  const put = (e, s) => { e.innerHTML = ''; e.append(pic(s)); };
  $$('[data-art]').forEach(e => { let s = ART[e.dataset.art]; if (e.dataset.art == 'map') s = s.replace(/(<svg[^>]*>)/, '$1<style>.halo,.dot{opacity:0}</style>'); if (/^mark/.test(e.dataset.art)) s = s.replace(/class="face"/g, 'fill="none"'); put(e, s); });
  $$('.ink').forEach(e => { e.innerHTML = ''; e.append(pic(ART[e.dataset.ink])); });
  $$('.us-img .in').forEach((e, k) => put(e, ART['use' + (k + 1)]));
  $$('.swiper-slide').forEach((e, k) => k > 7 ? e.remove() : put(e, ART['logo' + (k + 1)]));
  put($('.ft-word .ww'), ART.wordmark.replace(/ mask="[^"]+"/g, ''));
  $('.wcar').innerHTML = ''; { const d = el('cd act', '', 'div'); d.append(pic(ART.card2)); $('.wcar').append(d); }
  $$('.ac,.pl-row').forEach(e => e.classList.add('on')); $('.map').classList.add('exp'); $('.map-box').classList.add('on');
  $$('form').forEach(e => keep(e, 'div')); $$('input').forEach(e => { const s = document.createElement('span'); s.className = 't14 inp'; s.textContent = e.placeholder; e.replaceWith(s); }); $('.msg')?.remove();
  $$('.marquee li').forEach(l => { const s = document.createElement('span'); s.textContent = l.textContent; [...l.childNodes].forEach(n => n.nodeType == 3 && n.remove()); l.append(s); });
  $$('.cta .co').forEach(e => e.remove()); $$('a').forEach(x => x.removeAttribute('href')); $$('button').forEach(x => keep(x, 'div').classList.add('button'));
  $$('.hero-sub a').forEach(x => x.replaceWith(x.textContent)); document.body.normalize();
  /* textos: cada um vira um bloco editável, com as quebras de linha preservadas */
  const names = { hero: 'abertura', intro: 'sobre', problem: 'problema', map: 'processo', plat: 'servicos', why: 'como-trabalho', use: 'para-quem', cta: 'chamada', footer: 'rodape', header: 'cabecalho' }, n = {};
  document.body.querySelectorAll('*').forEach(e => { if (e.closest('svg') || !e.textContent.trim() || [...e.children].some(c => c.tagName != 'BR')) return;
    const br = e.querySelector('br'); e.textContent = [...e.childNodes].map(c => c.nodeName == 'BR' ? '\n' : c.textContent.replace(/\s+/g, ' ')).join('').replace(/ *\n */g, '\n').trim(); if (br) e.classList.add('brk');
    const s = e.closest('section,footer,header'), k = names[s?.classList[0]] || 'texto'; n[k] = (n[k] || 0) + 1; e.dataset.id = k + '-' + n[k]; });
  document.querySelectorAll('[class]').forEach(e => { const c = (e.getAttribute('class') || '').trim().split(/\s+/).filter(Boolean); e.setAttribute('class', c.map(x => 'gb-' + x).join(' ')); });
  document.querySelectorAll('[style]').forEach(e => e.setAttribute('style', e.getAttribute('style').replace(/(-?[\d.]+)rem/g, 'calc($1 * var(--r))')));
  $$('[id]').forEach(e => e.removeAttribute('id'));
  const h = document.querySelector('header').outerHTML, m = document.querySelector('main').innerHTML; document.documentElement.innerHTML = '<head></head><body></body>'; const p = document.createElement('pre'); p.id = 'out'; p.textContent = btoa(unescape(encodeURIComponent(h + m))); document.body.append(p);
};
const tmp = path.join(root, '_forma_tmp.html'), prof = fs.mkdtempSync(path.join(os.tmpdir(), 'forma-'));
const src = rd('index.html').replace(/<script src="(?!js\/art)[^"]+"><\/script>/g, '').replace('</body>', () => `<script>const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];const el=(cls,html='',tag='i')=>{const e=document.createElement(tag);e.className=cls;e.innerHTML=html;return e};${js.slice(a, b)};(${inPage})()</script></body>`);
let html; try { fs.writeFileSync(tmp, src); const o = execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--user-data-dir=' + prof, '--virtual-time-budget=4000', '--dump-dom', pathToFileURL(tmp).href], { maxBuffer: 1 << 28, stdio: ['ignore', 'pipe', 'ignore'] }).toString(); html = Buffer.from(o.match(/<pre id="out">([^<]+)/)[1], 'base64').toString(); } finally { fs.rmSync(tmp, { force: true }); try { fs.rmSync(prof, { recursive: true, force: true }); } catch {} }

/* 2. adapta o CSS */
const strip = (s, re) => { let m; while ((m = re.exec(s))) { let i = s.indexOf('{', m.index), d = 0, j = i; do { if (s[j] == '{') d++; if (s[j] == '}') d--; j++; } while (d); s = s.slice(0, m.index) + s.slice(j); re.lastIndex = 0; } return s; };
const conv = s => { s = s.replace(/\/\*[\s\S]*?\*\//g, ''); s = strip(s, /@keyframes/g); s = strip(s, /@supports/g); s = strip(s, /@media\((prefers|hover)/g);
  s = s.replace(/url\(\.\.\/assets\/fonts\/([^)]+)\)/g, (_, f) => `url(data:font/woff2;base64,${b64('assets/fonts/' + f)})`).replace(/url\(\.\.\/assets\/art\/paper\.svg\)/g, `url("data:image/svg+xml;base64,${b64('assets/art/paper.svg')}")`);
  s = s.replace(/html\{font-size:[^}]*\}/g, '').replace(/animation(-[a-z-]+)?:[^;}]*;?/g, '').replace(/--pixel:[^;}]*;?/g, '');
  s = s.replace(/@media\(max-width:991px\)/g, '@container gb (max-width:800px)').replace(/@media\(max-width:767px\)/g, '@container gb (max-width:500px)');
  return s.replace(/([^{}]+)\{/g, (all, sel) => /^\s*@/.test(sel) ? all : sel.replace(/\.([a-zA-Z][\w-]*)/g, '.gb-$1').replace(/(^|[\s,>+}])button\b/g, '$1.gb-button').replace(/:root|\bbody\b(?![-\w])/g, '.gb').replace(/\bsvg\b/g, ':where(svg,.gb-sv)') + '{').replace(/(-?\d*\.?\d+)rem/g, 'calc($1 * var(--r))'); };
const s1 = rd('css/style.css').split('\n').filter(l => !l.includes('--pixel:') && !l.startsWith(':root{--pixel')).join('\n');
const extra = `
.gb-c{container:gb/inline-size;width:100%}
.gb{--r:calc(100cqw/171.2);--vh:85rem;height:auto;overflow:hidden;position:relative}
.gb-brk{white-space:pre-line!important}
.gb [data-id]{pointer-events:auto!important}
.gb-header{position:relative;left:0;right:0;top:0;margin-bottom:-6.76rem;overflow:visible;pointer-events:auto}
.gb-sv{display:block;width:100%}.gb-ink .gb-sv,.gb-us-img .gb-sv{height:100%;object-fit:cover}.gb-ink>.gb-sv{position:absolute;inset:0}
.gb-btn .gb-ba i,.gb-btn .gb-ba i:first-child{transform:none}
.gb-swiper{overflow:hidden}.gb-swiper-wrapper{display:flex;height:100%}.gb-swiper-slide{flex:none;width:calc(100%/4.977)}
.gb-inp{flex:1;padding:1.3rem 1.6rem;color:#8f8f8a}
.gb-hero-art .gb-spot{pointer-events:none}
.gb-map{height:var(--vh)}.gb-map-stick{position:relative}.gb-map-side{transition:none}
.gb-map-tx{opacity:1;left:3.2rem;top:8rem;margin:0;text-align:left}.gb-map-tx+.gb-map-tx{top:14rem}
.gb-map-plan{width:58rem;left:65%;top:56%}
.gb-map-box .gb-bd{height:auto}.gb-map-box .gb-st{position:static;opacity:1;padding:1.2rem}.gb-map-box .gb-st:empty{display:none}
.gb-pl-sticky{pointer-events:auto}.gb-pl-st{position:static;height:100%}
.gb-pl-row{inset:12.6rem 0 auto 0;height:17.4rem}.gb-pl-row+.gb-pl-row{top:55.2rem}
.gb-pl-sticky{pointer-events:none}
.gb-wy{position:relative}.gb-wy-bar,.gb-wy:not(.gb-rt) .gb-wy-bar{opacity:1;top:24.9rem;pointer-events:auto}
.gb-use{height:110.2rem}
.gb-cd{outline:.1rem solid var(--line)}
@container gb (max-width:800px){.gb{--r:calc(100cqw/81.8);--vh:105rem}.gb-header{margin-bottom:-5.6rem}.gb-swiper-slide{width:calc(100%/6.85)}.gb-hd-menu .gb-hd-list{display:none}
.gb-map{height:auto}.gb-map-track{height:auto}.gb-map-stage{position:relative;height:96rem}.gb-map-plan{width:70rem;left:52%;top:57%}
.gb-pl-sticky,.gb-pl-st{display:contents}.gb-pl-row,.gb-pl-row+.gb-pl-row{inset:auto;height:27.4rem}.gb-use{height:auto}}
@container gb (max-width:500px){.gb{--r:calc(100cqw/37.7);--vh:80rem}.gb-header{margin-bottom:-5rem}.gb-swiper-slide{width:calc(100%/3.62)}.gb-hd-menu{display:none}
.gb-map-stage{height:56rem}.gb-map-tx{left:1.5rem;top:3rem;padding:0}.gb-map-tx+.gb-map-tx{top:6.6rem}.gb-map-plan{width:34rem;left:52%;top:58%}.gb-pl-row,.gb-pl-row+.gb-pl-row{height:auto}}
`.replace(/(-?\d*\.?\d+)rem/g, 'calc($1 * var(--r))');
// o Forma troca body por #importedSite; sem esta regra a pagina exportada por ele fica com altura zero
let css = 'body{position:relative!important;inset:auto!important;height:100%!important}\n' + conv(s1) + conv(rd('css/responsivo.css')) + extra;
css = css.replace(/\n\s*\n/g, '\n');
const out = `<!doctype html>\n<html lang="pt-BR"><head><meta charset="utf-8"><meta name="robots" content="noindex,nofollow"><title>Gabriel Alves Bassi | Sites sob medida</title>\n<style>${css}</style></head>\n<body><div class="gb-c"><div class="gb">${html}</div></div></body></html>`;
fs.mkdirSync(path.join(root, 'forma'), { recursive: true }); fs.writeFileSync(path.join(root, 'forma/Gabriel Bassi.html'), out);
console.log('forma/Gabriel Bassi.html', (out.length / 1024 | 0) + ' KB', (html.match(/data-id=/g) || []).length, 'textos editáveis');
