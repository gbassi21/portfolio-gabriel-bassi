// Servidor local simples: node tools/server.mjs [porta]
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..'), port=+process.argv[2]||4321, FORMA=process.env.FORMA||'C:/Users/gbass/Documents/Codex/2026-12-13/a/outputs/index.html';
const T={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.mjs':'text/javascript','.svg':'image/svg+xml','.woff2':'font/woff2','.png':'image/png','.jpg':'image/jpeg'};
http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split('?')[0]); if(p.endsWith('/'))p+='index.html';
 // /editor: abre o Forma (arquivo original, só lido) e já importa forma/Gabriel Bassi.html
 if(p==='/editor'){if(!fs.existsSync(FORMA)){r.writeHead(404);return r.end('Forma nao encontrado: '+FORMA)} r.writeHead(200,{'Content-Type':T['.html'],'Cache-Control':'no-store'});
  return r.end(fs.readFileSync(FORMA,'utf8').replace(/<\/body>(?![\s\S]*<\/body>)/,()=>`<script>fetch('/forma/Gabriel%20Bassi.html').then(x=>x.blob()).then(b=>{const d=new DataTransfer();d.items.add(new File([b],'Gabriel Bassi.html',{type:'text/html'}));const i=document.getElementById('importFile');i.files=d.files;i.dispatchEvent(new Event('change'))})</script></body>`))}
 const f=path.join(root,p); if(!f.startsWith(root)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);return r.end('404')}
 r.writeHead(200,{'Content-Type':T[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'}); fs.createReadStream(f).pipe(r)}).listen(port,'127.0.0.1',()=>console.log('http://localhost:'+port));
