// SEM USO desde 2026-12-14: o desenho foi para tools/gen-art.mjs. Pode ser apagado.
// Gera ideias/hero-mockup.html: prévia da página atual com um site desenhado no traço da casa da hero.
// Não altera o site. Uso: node tools/gen-hero-mockup.mjs
import fs from 'node:fs'; import path from 'node:path'; import {fileURLToPath} from 'node:url';
const base=path.join(path.dirname(fileURLToPath(import.meta.url)),'..'),ler=f=>fs.readFileSync(path.join(base,f),'utf8');
// mesmas texturas e funções de desenho do gen-art
const src=ler('tools/gen-art.mjs'),a=src.indexOf('let s=7;'),z=src.indexOf('const ART={};');
const {st,defs,joints,tree,rect,line,poly,svg,f,K,P}=new Function(src.slice(a,z)+';return{st,defs,joints,tree,rect,line,poly,svg,f,K,P}')();
const i='hm',C=`url(#${i}c)`,M=`url(#${i}m)`,D=`url(#${i}d)`,V=`url(#${i}v)`;
const box=(x,y,w,h,fl,nx=0,ny=0)=>rect(x,y,w,h,`fill="${fl}" ${st(K,1.2)}`)+(nx?joints(x,y,w,h,nx,ny):'');
const tx=(x,y,t,z,c=K,w=600,e='')=>`<text x="${x}" y="${y}" font-size="${z}" fill="${c}" font-weight="${w}" font-family="HG,'Hanken Grotesk',sans-serif" letter-spacing="${-z*.03}" ${e}>${t}</text>`;
const bar=(x,y,w,h=2.4,c=K)=>rect(x,y,w,h,`fill="${c}"`);
const bola=(x,y,r,fl=C)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fl}" ${st(K,1.2)}/>`;
const vaso=(x,y,k)=>poly([[x-17*k,y-26*k],[x+17*k,y-26*k],[x+13*k,y],[x-13*k,y]],`fill="#e9e8e0" ${st(K,1.2)}`)+poly([[x+2*k,y-26*k],[x+17*k,y-26*k],[x+13*k,y],[x+6*k,y]],`fill="${D}"`)+rect(x-19*k,y-30*k,38*k,5*k,`fill="${D}" ${st(K,1)}`);
// ---- partes ----
const moldura=rect(46,16,562,270,`fill="#efeee7" ${st(K,1.4)}`)+rect(46,16,562,24,`fill="${D}" ${st(K,1.2)}`)+rect(46,38,562,2,`fill="${K}"`)+[60,72,84].map(x=>rect(x-3,25,6,6,`fill="${P}"`)).join('')+rect(112,22,290,12,`fill="#e9e8e0" ${st(K,1)}`)+bar(118,27,70,2,'#6d6c68');
const menu=box(46,40,562,22,C)+rect(56,47,8,8,`fill="${K}"`)+tx(69,55,'SUA MARCA',10)+[300,344,388].map((x,k)=>bar(x,50,[30,26,32][k])).join('')+rect(464,45,68,12,`fill="${K}"`)+bar(482,50,32,2,P);
const frase=box(46,62,216,140,C,4,3)+poly([[160,62],[262,62],[262,164]],`fill="${M}" opacity=".75"`)+tx(60,97,'SUA IDEIA',26)+tx(60,122,'NO AR',26)+[134,141,148].map((y,k)=>bar(60,y,[124,112,78][k],2.2,'#a3a29b')).join('')+rect(60,164,82,22,`fill="${K}"`)+tx(72,178.500,'COMEÇAR',9.5,P)+`<path d="M123 175h10m-4-4l4 4-4 4" ${st(P,1.1)}/>`;
let foto=rect(262,62,346,140,`fill="#d9d8d0" ${st(K,1.2)}`);const pn=[D,M,'#ecebe3',M,D,D,'#ecebe3',M,D,M];
for(let k=0;k<10;k++)foto+=rect(262+k*34.6,62,34.6,140,`fill="${pn[k]}" ${st(K,1.4)}`);
foto+=poly([[262,62],[402,62],[262,202]],`fill="${D}" opacity=".6"`)+bola(410,124,52)+`<path d="M410 72A52 52 0 0 1 410 176Z" fill="${M}" opacity=".85"/>`+tree(410,170,21,K,2.800)+vaso(410,196,1)+rect(262,196,346,6,`fill="${D}" ${st(K,1)}`);
const card=(x,w,fl,ic,b=[60,44])=>box(x,202,w,84,fl,fl==C?3:0,2)+ic+bar(x+12,264,b[0],3)+bar(x+12,272,b[1],2.2,fl==D?P:'#6d6c68');
const esfera=bola(126,232,19)+`<path d="M130 213A19 19 0 0 1 130 251A30 30 0 0 0 130 213Z" fill="${D}"/>`;
const cubo=poly([[304,214],[326,224],[304,234],[282,224]],`fill="#ecebe3" ${st(K,1.2)}`)+poly([[282,224],[304,234],[304,256],[282,246]],`fill="${C}" ${st(K,1.2)}`)+poly([[326,224],[304,234],[304,256],[326,246]],`fill="${D}" ${st(K,1.2)}`);
const tubos=[462,480,498].map((x,k)=>rect(x,[230,220,212][k],12,[24,34,42][k],`fill="${[C,M,D][k]}" ${st(K,1.2)}`)).join('')+line(454,254,520,254,st(K,1.2));
const c1=card(46,160,C,esfera),c2=card(206,196,M,cubo,[74,52]),c3=card(402,206,C,tubos,[64,48])+poly([[540,202],[608,202],[608,286],[590,286]],`fill="${M}" opacity=".8"`);
const celular=rect(560,96,96,194,`fill="${K}" opacity=".18"`)+rect(556,92,96,194,`fill="${K}" ${st(K,1.4)}`)+rect(561,101,86,176,`fill="${C}" ${st(K,1)}`)+bar(594,95.500,20,2,'#8a8a85')+rect(567,108,5,5,`fill="${K}"`)+bar(632,109,9,1.600)+bar(632,112,9,1.600)
 +rect(561,119,86,62,`fill="${D}" ${st(K,1)}`)+rect(561,119,86,62,`fill="${V}" opacity=".5"`)+bola(604,149,22)+`<path d="M604 127A22 22 0 0 1 604 171Z" fill="${M}"/>`+tree(604,168,9,K,1.400)+vaso(604,181,.46)
 +tx(568,199,'SUA IDEIA',13)+tx(568,212,'NO AR',13)+bar(568,220,66,1.800,'#8a8a85')+bar(568,225,50,1.800,'#8a8a85')+rect(568,236,72,16,`fill="${K}"`)+tx(577,247,'COMEÇAR',7.500,P)+bar(568,262,30,1.600)+bar(604,262,30,1.600);
// [parte, dx, dy, giro, ordem de chegada]: de onde cada uma vem
const PT=[[menu,-30,-168,-4],[frase,-318,-92,-6],[foto,330,-142,5],[c1,-372,112,7],[c2,-70,176,-4],[c3,210,160,5],[celular,392,38,9]].map((x,n)=>[...x,n]);
// camadas, do fundo para a frente: imagem e blocos passam por trás do menu e da frase; o celular fica na frente
const CAMADAS=[3,4,5,2,0,1,6].map(n=>PT[n]);
const E=[[0,286,690,286],[46,16,608,16],[46,16,46,286],[608,16,608,92],[46,40,608,40],[46,62,608,62],[112,22,402,22],[112,34,402,34],[112,22,112,34],[402,22,402,34],[464,45,532,45],[464,57,532,57],[464,45,464,57],[532,45,532,57],[262,62,262,202],[46,202,556,202],[206,202,206,286],[402,202,402,286],[60,164,142,164],[60,186,142,186],[60,164,60,186],[142,164,142,186],[60,78,172,78],[60,97,172,97],[60,122,132,122],[60,134,184,134],[60,141,172,141],[60,148,138,148],[262,196,556,196],[393,170,427,170],[393,170,397,196],[427,170,423,196],[410,100,410,170],[410,130,388,104],[410,130,434,100],[304,214,326,224],[326,224,304,234],[304,234,282,224],[282,224,304,214],[282,224,282,246],[326,224,326,246],[304,234,304,256],[282,246,304,256],[326,246,304,256],[454,254,520,254],[462,230,462,254],[480,220,480,254],[498,212,498,254],[510,212,510,254],[556,92,652,92],[556,92,556,286],[652,92,652,286],[561,101,647,101],[561,277,647,277],[561,101,561,277],[647,101,647,277],[561,119,647,119],[561,181,647,181],[568,236,640,236],[568,252,640,252],[568,236,568,252],[640,236,640,252],[58,264,118,264],[218,264,292,264]].sort((p,q)=>p[0]-q[0]);
for(let k=1;k<9;k++)E.push([262+k*34.6,62,262+k*34.6,196]);
const heroLine=svg(690,290,E.map(e=>`<line x1="${f(e[0])}" y1="${e[1]}" x2="${f(e[2])}" y2="${e[3]}" ${st(K,.9)}/>`).join(''));
const hero=svg(690,290,defs(i)+line(0,286,690,286,st(K,1.6))+`<g data-mold="1">${moldura}</g>`+`<g data-guia="1" opacity=".3">${E.map(e=>line(...e,st(K,.8))).join('')}</g>`+CAMADAS.map(([b,...m])=>`<g data-pt="${m.join(',')}">${b}</g>`).join(''),'style="overflow:visible"');
export {hero,PT};
let h=ler('index.html').replace(/(href|src)="(css|js|vendor|assets)\//g,'$1="../$2/').replace('<title>','<title>Prévia da hero: ');
h=h.replace('<script src="../js/art.js"></script>',`<script src="../js/art.js"></script>
<script>ART.hero=${JSON.stringify(hero)};ART.heroLine=${JSON.stringify(heroLine)};</script>`);
h=h.replace('</head>',`<style>/* desenho 20% maior que a casa, mesmo centro */.hero-art{left:44.2rem;width:82.8rem;top:calc(50% - 16.45rem)}@media(max-width:991px){.hero-art{left:50%;top:50%;width:69rem;margin:-14.5rem 0 0 -34.5rem}}@media(max-width:767px){.hero-art{width:30.96rem;margin:-6.5rem 0 0 -15.48rem}}.hero-art svg{overflow:visible}/* textos na camada da frente; o desenho nunca sai da própria área */.hero-img{z-index:0;clip-path:inset(0)}.hero-bot{z-index:2}.spot{visibility:hidden;transition:visibility 0s}.montado .spot{visibility:visible}.s1{left:29.2%;top:45.5%}.s2{left:91.1%;top:82.3%}
.s2 .spot-card{right:auto!important;left:-.5rem}
.rever{position:absolute;right:3.6rem;bottom:3.2rem;z-index:5;min-height:4.4rem;padding:0 1.8rem;border:.1rem solid #282828;background:#f5f4ee;color:#282828;font:500 1.4rem HG,sans-serif;cursor:pointer;opacity:0;pointer-events:none}.montado .rever{opacity:1;transition:opacity .3s;pointer-events:auto}@media(max-width:991px){.rever{right:1.6rem;bottom:1.6rem;min-height:44px;font-size:14px;padding:0 14px}}</style>
</head>`);
h=h.replace('</body>',`<script>
// montagem: cada parte chega solta e encaixa na moldura
(()=>{const hi=document.querySelector('.hero-img'),g=[...hi.querySelectorAll('[data-pt]')],guia=hi.querySelector('[data-guia]'),calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
// cotas acompanham o tamanho novo
const ct=(q,css)=>{const e=hi.querySelector('.hero-dims '+q);Object.assign(e.style,css);e.querySelectorAll('i,em').forEach(x=>['left','top'].forEach(k=>{const v=x.style[k];if(v.endsWith('rem')&&parseFloat(v))x.style[k]=parseFloat(v)*1.2+'rem'}))};
const sp={top:'calc(50% - 16.45rem)',height:'34.32rem'};ct('.rgt',{left:'125.1rem',...sp});ct('.lft',{width:'42.8rem',...sp});ct('.bot',{left:'48.52rem',width:'73.92rem',top:'calc(50% + 17.9rem)'});ct('.top',{left:'48.52rem',width:'73.92rem',bottom:'calc(50% + 13.6rem)'});
const b=document.createElement('button');b.className='rever';b.textContent='Montar de novo';hi.append(b);let tl;
const solta=()=>{const k=innerWidth>991?.88:.22;g.forEach(e=>{const[x,y,r]=e.dataset.pt.split(',').map(Number);gsap.set(e,{x:x*k,y:y*.88,rotation:r,transformOrigin:'50% 50%'});
// se a tela for baixa ou estreita, puxa a parte para dentro da área do desenho
const a=hi.getBoundingClientRect(),c=e.getBoundingClientRect(),u=hi.querySelector('.hero-art svg').getBoundingClientRect().width/690,f=14,d=(i,j,A,B)=>i<A+f?A+f-i:j>B-f?B-f-j:0;
gsap.set(e,{x:'+='+d(c.left,c.right,a.left,a.right)/u,y:'+='+d(c.top,c.bottom,a.top,a.bottom)/u})});gsap.set(guia,{opacity:.3});hi.classList.remove('montado')};
const monta=()=>{tl?.kill();solta();tl=gsap.timeline({onComplete:()=>hi.classList.add('montado')});g.forEach(e=>tl.to(e,{x:0,y:0,rotation:0,duration:1.15,ease:'power3.inOut'},.7+e.dataset.pt.split(',')[3]*.42));tl.to(guia,{opacity:0,duration:.4})};
b.onclick=monta;if(calmo){hi.classList.add('montado');return}
solta();const ver=()=>document.body.classList.contains('is-loading')?setTimeout(ver,60):monta();ver();window.__montar=()=>tl})();
</script>
</body>`);
if(process.argv[2]){const F="'Hanken Grotesk', sans-serif";fs.writeFileSync(process.argv[2],`<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<title>Hero: site no traço da casa</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;600&display=swap">
<style>
body{margin:0}
a{color:#282828}a:hover{color:#282828}
</style>
</helmet>
<div ref="{{ raiz }}" style="position: relative; width: 1440px; height: 900px; overflow: hidden; background: #f5f4ee; color: #282828; font-family: ${F}">
<div role="img" aria-label="Partes soltas de um site, desenhadas em concreto e tinta, se encaixam até formar o site completo" style="position: absolute; left: 306px; top: 198px; width: 828px; height: 348px">${hero.replace(/<(rect|path|circle|polygon)([^>]*?)\s*\/>/g,'<$1$2></$1>')}</div>
<div style="position: absolute; left: 0; right: 0; bottom: 0; height: 142px; border-top: 1px solid #b3b3af"></div>
<h1 style="position: absolute; left: 32px; bottom: 28px; margin: 0; font-size: 50px; line-height: .96; font-weight: 600; letter-spacing: -0.02em; text-transform: uppercase">Um site que trabalha<br>todo dia pelo negócio</h1>
<button onClick="{{ repetir }}" style="position: absolute; right: 32px; bottom: 48px; min-height: 46px; padding: 0 22px; border: 1px solid #282828; background: #f5f4ee; color: #282828; font: 600 16px ${F}; cursor: pointer">Montar de novo</button>
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{"$preview":{"width":1440,"height":900}}'>
class Component extends DCLogic {
componentDidMount() { this.tocar(); }
componentWillUnmount() { cancelAnimationFrame(this.id); }
desenhar(s) {
const g = this.el.querySelectorAll('[data-pt]');
g.forEach(e => {
const [dx, dy, r, n] = e.dataset.pt.split(',').map(Number), v = Math.min(1, Math.max(0, (s - .7 - n*.42)/1.15));
const k = v < .5 ? 8*v*v*v*v : 1 - Math.pow(-2*v + 2, 4)/2, q = 1 - k, b = e.__b || (e.__b = e.getBBox());
e.setAttribute('transform', 'translate(' + dx*.68*q + ' ' + dy*.85*q + ') rotate(' + r*q + ' ' + (b.x + b.width/2) + ' ' + (b.y + b.height/2) + ')');
});
this.el.querySelector('[data-guia]').setAttribute('opacity', .3*Math.min(1, Math.max(0, (5 - s)/.4)));
}
tocar() {
cancelAnimationFrame(this.id);
if (!this.el) return;
if (matchMedia('(prefers-reduced-motion:reduce)').matches) { this.desenhar(9); return; }
let ini = 0;
const passo = agora => { ini = ini || agora; const s = (agora - ini)/1000; this.desenhar(s); if (s < 5.2) this.id = requestAnimationFrame(passo); };
this.desenhar(0);
this.id = requestAnimationFrame(passo);
}
renderVals() {
this.ligar = this.ligar || (el => { if (el) this.el = el; });
return { raiz: this.ligar, repetir: () => this.tocar() };
}
}
</script>
</body>
</html>
`)}
fs.mkdirSync(path.join(base,'ideias'),{recursive:true});fs.writeFileSync(path.join(base,'ideias/hero-mockup.html'),h);console.log('ideias/hero-mockup.html',Math.round(h.length/1024)+' KB');
