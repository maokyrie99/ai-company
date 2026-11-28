// 使いかた: node ツール/book.js 商品/002-人の手帖
// questions.json（企画部）と design.json（デザイン部）から、001と同じ型で日英のPDF・表紙・見本を作る。
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const D=path.resolve(process.argv[2]);const J=f=>JSON.parse(fs.readFileSync(path.join(D,f),'utf8'));
const q=J('questions.json'),d=J('design.json');
const F="@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;1,400&family=Noto+Serif+JP:wght@300;500&display=swap');";
const base=`@page{size:A5;margin:0}*{margin:0;box-sizing:border-box}.pg{width:148mm;height:210mm;padding:22mm 18mm 16mm;position:relative;page-break-after:always;background:#fbfaf7}
.cover{display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center}.rule{width:12mm;height:.3mm;background:#b9b1a4;margin:10mm auto}
.line{border-bottom:.2mm solid #d9d3c8;height:9mm}.end{display:flex;flex-direction:column;justify-content:center}`;
const L=n=>'<div class="line"></div>'.repeat(n),day=i=>`DAY ${String(i+1).padStart(2,'0')}`;
const V={
ja:{css:`body{font-family:'Noto Serif JP',serif;font-weight:300;color:#2b2926;background:#fbfaf7}
.cover h1{font-weight:500;font-size:26pt;letter-spacing:.4em;margin-right:-.4em}.cover .sub{margin-top:10mm;font-size:9pt;letter-spacing:.25em;color:#7a746b}
.intro p,.end p{font-size:9.5pt;line-height:2.1;margin-bottom:5mm}h2{font-weight:500;font-size:12pt;letter-spacing:.2em;margin-bottom:10mm}
.day{font-size:8pt;letter-spacing:.3em;color:#9a9286}.q{font-weight:500;font-size:13pt;line-height:1.8;word-break:auto-phrase;margin:6mm 0 10mm;min-height:16mm}
.date{position:absolute;bottom:12mm;right:18mm;font-size:7.5pt;color:#9a9286;letter-spacing:.2em}`,
 cover:`<h1>${q.title_ja}</h1><div class="rule"></div><div class="sub">${d.sub_ja}</div>`,howto:'使いかた',after:'三十日を終えて',date:'　　年　　月　　日',
 Q:q.ja,intro:d.intro_ja,end:d.end_ja,out:path.join(D,d.file_ja+'.pdf'),cv:path.join(D,'サムネイル.png'),sm:path.join(D,'中身サンプル.png'),ss:1.45},
en:{css:`body{font-family:'Cormorant Garamond',serif;color:#2b2926;background:#fbfaf7}
.jp{font-family:'Noto Serif JP',serif;font-weight:300;font-size:9pt;letter-spacing:.5em;margin-right:-.5em;color:#7a746b}
.cover h1{font-weight:500;font-size:30pt;letter-spacing:.12em;margin:8mm 0 0;line-height:1.25}.sub{font-style:italic;font-size:12pt;color:#7a746b;letter-spacing:.04em}
.intro p,.end p{font-size:12.5pt;line-height:1.75;margin-bottom:4.5mm}h2{font-weight:500;font-size:15pt;letter-spacing:.15em;margin-bottom:10mm}
.day{font-size:9pt;letter-spacing:.3em;color:#9a9286}.q{font-weight:500;font-size:17pt;line-height:1.4;margin:6mm 0 10mm;min-height:16mm}
.date{position:absolute;bottom:12mm;right:18mm;font-size:9pt;color:#9a9286;letter-spacing:.2em}`,
 cover:`<div class="jp">${q.title_ja}</div><h1>${q.title_en.replace(/ (?=\S+$)/,'<br>')}</h1><div class="rule"></div><div class="sub">${d.sub_en}</div>`,howto:'How to use',after:'After thirty days',date:'DATE&nbsp;&nbsp;&nbsp;&nbsp;/&nbsp;&nbsp;&nbsp;&nbsp;/',
 Q:q.en.map(t=>t.replace(/'/g,'’')),intro:d.intro_en,end:d.end_en,out:path.join(D,'english',d.file_en+'.pdf'),cv:path.join(D,'english','cover.png'),sm:path.join(D,'english','sample.png'),ss:1.4}};
const page=(v,i)=>`<div class="pg"><div class="day">${day(i)}</div><div class="q">${v.Q[i]}</div>${L(12)}<div class="date">${v.date}</div></div>`;
(async()=>{const b=await chromium.launch();
for(const v of Object.values(V)){if(v.Q.length!==30)throw new Error('問いが30個ではありません');
 const css=F+base+v.css;
 let h=`<div class="pg cover">${v.cover}</div><div class="pg intro"><h2>${v.howto}</h2>${v.intro.map(t=>`<p>${t}</p>`).join('')}</div>`;
 v.Q.forEach((_,i)=>h+=page(v,i));
 h+=`<div class="pg end"><h2>${v.after}</h2><p>${v.end}</p><div style="margin-top:8mm">${L(10)}</div></div>`;
 const p=await b.newPage();await p.setContent(`<html lang="${v===V.ja?'ja':'en'}"><style>${css}</style>${h}`,{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);
 await p.pdf({path:v.out,format:'A5',printBackground:true});
 for(const [file,inner,sc] of [[v.cv,`<div class="pg cover">${v.cover}</div>`,1.25],[v.sm,page(v,d.sample-1),v.ss]]){
  const t=await b.newPage({viewport:{width:1200,height:1200}});
  await t.setContent(`<html lang="${v===V.ja?'ja':'en'}"><style>${css}body{margin:0;background:#ece8e1}.w{width:1200px;height:1200px;display:flex;align-items:center;justify-content:center}.w>.pg{transform:scale(${sc});box-shadow:0 14px 40px rgba(0,0,0,.1)}</style><div class="w">${inner}</div>`,{waitUntil:'networkidle'});
  await t.evaluate(()=>document.fonts.ready);await t.screenshot({path:file});}}
await b.close()})();
