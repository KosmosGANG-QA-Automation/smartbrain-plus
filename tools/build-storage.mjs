// Копирует PDF из _extracted в server/storage/<slug>/ и пишет server/data/files.json
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto';
const ROOT = path.resolve(import.meta.dirname, '..', '..');
const SRC = path.join(ROOT, '_extracted');
const DST = path.resolve(import.meta.dirname, '..', 'server', 'storage');
const map = { // slug -> папка в _extracted (singles = номер, packs = номер)
  'philosophy-of-software-design':'01','functional-design-architecture':'02','prompt-engineering':'03',
  'system-design-interview':'04','ux-design-figma':'05','web-design-playground':'06','ciso-cyber-resilience':'07',
  'automotive-cybersecurity':'08','qradar-soc':'09','cyber-security-for-beginners':'10','cyber-threat-hunting':'11',
  'cybersecurity-strategies':'12','hands-on-ethical-hacking':'13','defense-in-depth':'14','99-bottles-of-oop':'18',
  'cpp-master-pack':'15','csharp-master-pack':'16','swift-master-pack':'17','python-master-pack':'19',
  'java-master-pack':'20','kotlin-master-pack':'21'};
const walk = d => fs.readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(d,e.name)):[path.join(d,e.name)]);
const clean = s => s.replace(/^[^\p{L}\p{N}]+/u,'').replace(/\s*\(\d{4}\)\s*,?\s*$/,'').trim();
const CUTS=[' Get started',' No Prior',' Build, deploy',' A Comprehensive',' A Step-by-Step',' Hands-on Production',' Scale, Resilience',' Learn iOS',' Mikey Ward',' Craft essential',' 130+',' A Hands-On',' How to Use',' Elevate your',' Use the newest',' Your Essential',' A how-to',' The automotive',' Accelerate',' User-Centered',' Tactics Strategies',' Learn to identify',' A Practical Guide'];
const shorten=t=>{let r=t;for(const c of CUTS){const i=r.indexOf(c);if(i>8)r=r.slice(0,i)}return r.replace(/[, ]+$/,'').replace(/^What is Distributed SQL.*/,'What is Distributed SQL?').replace(/^Swift Programming The Big Nerd Ranch Guide.*/,'Swift Programming: The Big Nerd Ranch Guide')};
const out = {}; let total = 0;
for (const [slug, num] of Object.entries(map)) {
  const pdfs = walk(path.join(SRC,num)).filter(f=>f.toLowerCase().endsWith('.pdf'));
  fs.mkdirSync(path.join(DST,slug),{recursive:true});
  out[slug] = pdfs.map((f,i)=>{
    const id = crypto.createHash('sha1').update(slug+f).digest('hex').slice(0,10);
    const name = `${String(i+1).padStart(2,'0')}-${id}.pdf`;
    fs.copyFileSync(f, path.join(DST,slug,name));
    const size = fs.statSync(f).size; total += size;
    return { id, file:`${slug}/${name}`, title: shorten(clean(path.basename(path.dirname(f)))), downloadName: path.basename(f).replace(/[^\w.\-()+ ]+/g,'_'), size };
  });
}
fs.writeFileSync(path.resolve(import.meta.dirname,'..','server','data','files.json'), JSON.stringify(out,null,1));
console.log(Object.entries(out).map(([k,v])=>k+': '+v.length).join('\n')); console.log('MB', (total/1048576).toFixed(0));
// Названия книг в паках для витрины (без путей и токенов)
const pub = Object.fromEntries(Object.entries(out).filter(([k])=>k.endsWith('-pack')).map(([k,v])=>[k,v.map(x=>({title:x.title,size:x.size}))]));
fs.writeFileSync(path.resolve(import.meta.dirname,'..','web','src','data','packContents.json'), JSON.stringify(pub,null,1));
