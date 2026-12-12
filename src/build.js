const fs=require('fs'),path=require('path');
const dir=__dirname,root=path.join(dir,'..');
const plan=fs.readFileSync(path.join(dir,'plan.js'),'utf8');
const core=fs.readFileSync(path.join(dir,'core.js'),'utf8');
// evaluate plan + core for checks
const P=new Function(plan+core+';return {QUARTERS,WEEKS,READY,MIG,LEVEL,grade};')();
const {DAYS}=require('./legacy21.js');
const pad=n=>String(n).padStart(2,'0');
const errs=[];
function lessonOK(id,x){
  if(!x){errs.push(id+' missing');return}
  if(!x.e)errs.push(id+' e');
  if(!Array.isArray(x.p)||x.p.length!==3)errs.push(id+' p');
  if(!Array.isArray(x.s)||x.s.length!==5)errs.push(id+' s');
  (x.s||[]).forEach(s=>{if(!s[0]||!s[1])errs.push(id+' s item');const g=P.grade(s[0],s[0]);if(g.sc!==100)errs.push(id+' selfscore '+s[0])});
  if(!x.r||!x.r.k||!x.r.w||!Array.isArray(x.r.l)||x.r.l.length<5)errs.push(id+' r');
  (x.r&&x.r.l||[]).forEach(l=>{if(l[0]==='m'){if(!l[2])errs.push(id+' r ko');const g=P.grade(l[1],l[1]);if(g.sc!==100)errs.push(id+' selfscore role '+l[1])}else if(l[0]!=='p')errs.push(id+' r who')});
  if(!x.a||!x.a.k||!x.a.s||!x.a.o)errs.push(id+' a');
}
for(const q of [1,2,3,4]){
  const f=path.join(dir,'q'+q+'.js');if(!fs.existsSync(f))continue;
  const {REUSE,L,M}=require(f);const out=[];
  for(let w=(q-1)*13+1;w<=q*13;w++){
    for(let k=1;k<=5;k++){
      const id=`w${pad(w)}d${k}`;let x;
      if(REUSE[id]){const o=DAYS[+REUSE[id].slice(1)-1];x={e:o.e,p:o.p,s:o.s,r:{k:o.r.k,w:o.r.w,l:o.r.l},a:o.a}}
      else x=L[id];
      lessonOK(id,x);if(x)out.push({id,...x});
    }
    const mid=`w${pad(w)}m`,m=M[mid];
    if(!m||!m.k||!m.o||!Array.isArray(m.h)||m.h.length!==3||!m.s)errs.push(mid+' mission');else out.push({id:mid,...m});
  }
  const extra=Object.keys(L).filter(k=>!out.find(o=>o.id===k));if(extra.length)errs.push('unused '+extra);
  fs.mkdirSync(path.join(root,'data'),{recursive:true});
  fs.writeFileSync(path.join(root,'data','q'+q+'.json'),'[\n'+out.map(o=>JSON.stringify(o)).join(',\n')+'\n]\n');
  console.log('q'+q,out.length,'records',(fs.statSync(path.join(root,'data','q'+q+'.json')).size/1024).toFixed(1)+'KB');
}
if(P.WEEKS.length!==52)errs.push('weeks '+P.WEEKS.length);
P.WEEKS.forEach((w,i)=>{if(!w.t||!w.e||!w.g||w.d.length!==5)errs.push('week '+(i+1))});
const tpl=path.join(dir,'app.html');
const crypto=require('crypto');
if(fs.existsSync(tpl)){
  const base=fs.readFileSync(tpl,'utf8').replace('/*PLAN*/',()=>plan).replace('/*CORE*/',()=>core);
  // 1) Claude artifact build -> ./index.html + ./data/
  const art=base.replace('/*ENV*/','artifact').replace('/*HEAD*/','').replace('/*VER*/','claude');
  fs.writeFileSync(path.join(root,'index.html'),art);console.log('artifact index.html',(art.length/1024).toFixed(1)+'KB');
  // 2) standalone web app -> ./docs/ (GitHub Pages)
  const site=path.join(root,'docs');fs.mkdirSync(path.join(site,'data'),{recursive:true});fs.mkdirSync(path.join(site,'icons'),{recursive:true});
  const head=['<link rel="manifest" href="manifest.webmanifest">','<link rel="apple-touch-icon" href="icons/icon-180.png">','<link rel="icon" type="image/png" href="icons/icon-192.png">','<meta name="theme-color" content="#e0412b">','<meta name="apple-mobile-web-app-capable" content="yes">','<meta name="mobile-web-app-capable" content="yes">','<meta name="apple-mobile-web-app-title" content="매일 말하기">'].join('\n');
  const sa0=base.replace('/*ENV*/','standalone').replace('/*HEAD*/',()=>head);
  const vh=crypto.createHash('sha1');vh.update(sa0);vh.update(fs.readFileSync(path.join(dir,'asr-worker.js')));const shortVer=vh.digest('hex').slice(0,6);
  const sa=sa0.replace('/*VER*/',shortVer);
  fs.writeFileSync(path.join(site,'index.html'),sa);
  const dataFiles=fs.readdirSync(path.join(root,'data')).filter(f=>/^q\d\.json$/.test(f)).sort();
  dataFiles.forEach(f=>fs.copyFileSync(path.join(root,'data',f),path.join(site,'data',f)));
  ['icon-180.png','icon-192.png','icon-512.png','icon-512-maskable.png'].forEach(f=>{const src=path.join(dir,'icons',f);if(fs.existsSync(src))fs.copyFileSync(src,path.join(site,'icons',f))});
  fs.writeFileSync(path.join(site,'manifest.webmanifest'),JSON.stringify({name:"매일 말하기 - 52주 영어 말하기",short_name:"매일 말하기",lang:"ko",start_url:"./",scope:"./",display:"standalone",background_color:"#ffffff",theme_color:"#e0412b",icons:[{src:"icons/icon-192.png",sizes:"192x192",type:"image/png"},{src:"icons/icon-512.png",sizes:"512x512",type:"image/png"},{src:"icons/icon-512-maskable.png",sizes:"512x512",type:"image/png",purpose:"maskable"}]},null,2));
  const h=crypto.createHash('sha1');h.update(sa);h.update(fs.readFileSync(path.join(dir,'asr-worker.js')));dataFiles.forEach(f=>h.update(fs.readFileSync(path.join(site,'data',f))));const ver=h.digest('hex').slice(0,10);
  fs.copyFileSync(path.join(dir,'asr-worker.js'),path.join(site,'asr-worker.js'));
  const coreFiles=["./","index.html","asr-worker.js","manifest.webmanifest","icons/icon-180.png","icons/icon-192.png","icons/icon-512.png",...dataFiles.map(f=>"data/"+f)];
  fs.writeFileSync(path.join(site,'sw.js'),`// 매일 말하기 service worker: network first for app files, cached copy when offline
const V="speak-${ver}",CDN="speak-cdn-1";
const CORE=${JSON.stringify(coreFiles)};
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V&&k!==CDN).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  const r=e.request;if(r.method!=="GET")return;
  const u=new URL(r.url);
  if(u.origin===location.origin){
    e.respondWith(fetch(r.mode==="navigate"?new Request(r.url,{cache:"no-cache",credentials:"same-origin"}):new Request(r,{cache:"no-cache"})).then(res=>{if(res.ok){const c=res.clone();caches.open(V).then(x=>x.put(r,c))}return res})
      .catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||(r.mode==="navigate"?caches.match("index.html"):null)).then(m=>m||Response.error())));
  }else if(/^(fonts\\.googleapis\\.com|fonts\\.gstatic\\.com|cdn\\.jsdelivr\\.net)$/.test(u.host)){
    e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok||res.type==="opaque"){const c=res.clone();caches.open(CDN).then(x=>x.put(r,c))}return res})));
  }
});
`);
  fs.writeFileSync(path.join(site,'.nojekyll'),'');
  console.log('docs/ site version',ver,'app',shortVer,'data',dataFiles.join(','));
}
console.log(errs.length?errs:'no data errors');
