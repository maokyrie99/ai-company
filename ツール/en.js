const {chromium}=require('playwright');
const Q=["What was it good not to rush today?","If I let go of one thing I own, what would it be?","What will I, ten years from now, thank today’s me for?","How do I behave when no one is watching?","When did I last feel that I had enough?","Is there something shared among the things I find beautiful?","Will today’s worry still be a worry a year from now?","What do I keep doing though I want to stop — and why?","What draws me to the people I admire?","Did I follow my intuition anywhere today?","Describe today without the word “busy.”","What does abundance mean to me?","What thoughts arrive in quiet moments?","If I weren’t afraid of failing, what would I begin?","Is there a “thank you” I have not yet said?","Where do others’ expectations and my own wishes part ways?","What was my body telling me today?","Can I allow myself a day of doing nothing?","Write one value I hold, in my own words.","Have I changed my mind about something lately?","If I stopped comparing, what would remain?","As a child, what made me lose track of time?","What hour of the day feels most like me?","Has anything grown by having less?","One small beauty I met today.","Beneath the anger or worry, what was I trying to protect?","Where could I be gentler with myself?","Choose one thing I keep saying I’ll do “someday.”","Even facing the end, which habit would I keep?","What have I noticed in these thirty days?"];
const css=`@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;1,400&family=Noto+Serif+JP:wght@300;500&display=swap');
@page{size:A5;margin:0}*{margin:0;box-sizing:border-box}body{font-family:'Cormorant Garamond',serif;color:#2b2926;background:#fbfaf7}
.pg{width:148mm;height:210mm;padding:22mm 18mm 16mm;position:relative;page-break-after:always;background:#fbfaf7}
.cover{display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center}
.jp{font-family:'Noto Serif JP',serif;font-weight:300;font-size:9pt;letter-spacing:.5em;margin-right:-.5em;color:#7a746b}
.cover h1{font-weight:500;font-size:30pt;letter-spacing:.12em;margin:8mm 0 0}.sub{font-style:italic;font-size:12pt;color:#7a746b;letter-spacing:.04em}
.rule{width:12mm;height:.3mm;background:#b9b1a4;margin:10mm auto}
.intro p,.end p{font-size:12.5pt;line-height:1.75;margin-bottom:4.5mm}h2{font-weight:500;font-size:15pt;letter-spacing:.15em;margin-bottom:10mm}
.day{font-size:9pt;letter-spacing:.3em;color:#9a9286}.q{font-weight:500;font-size:17pt;line-height:1.4;margin:6mm 0 10mm;min-height:16mm}
.line{border-bottom:.2mm solid #d9d3c8;height:9mm}.date{position:absolute;bottom:12mm;right:18mm;font-size:9pt;color:#9a9286;letter-spacing:.2em}`;
const L=n=>'<div class="line"></div>'.repeat(n);
const cover=`<div class="jp">問いの手帖</div><h1>Questions</h1><div class="rule"></div><div class="sub">Thirty days, living with one question</div>`;
let h=`<div class="pg cover">${cover}</div><div class="pg intro"><h2>How to use</h2><p>Read one question each day.</p><p>There is no need to hurry toward an answer. Write down a few lines of whatever comes. On days when nothing comes, leave the page empty.</p><p>There are no right answers — only your answer, on that day.</p><p>In Japanese, <i>ma</i> is the quiet space between things. Let these pages be that space.</p><p>After thirty days, return to the first page.</p></div>`;
Q.forEach((q,i)=>h+=`<div class="pg"><div class="day">DAY ${String(i+1).padStart(2,'0')}</div><div class="q">${q}</div>${L(12)}<div class="date">DATE&nbsp;&nbsp;&nbsp;&nbsp;/&nbsp;&nbsp;&nbsp;&nbsp;/</div></div>`);
h+=`<div class="pg" style="display:flex;flex-direction:column;justify-content:center"><h2>After thirty days</h2><p style="font-size:12.5pt">The question that stayed with me most, and why.</p><div style="margin-top:8mm">${L(10)}</div></div>`;
const O='/home/user/toi-no-techo/english/';
(async()=>{const b=await chromium.launch();const p=await b.newPage();
await p.setContent(`<style>${css}</style>${h}`,{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);
await p.pdf({path:O+'Questions-30-day-journal.pdf',format:'A5',printBackground:true});
for(const [name,inner,sc] of [['cover.png',`<div class="pg cover">${cover}</div>`,1.25],['sample.png',`<div class="pg"><div class="day">DAY 21</div><div class="q">${Q[20]}</div>${L(12)}<div class="date">DATE&nbsp;&nbsp;&nbsp;&nbsp;/&nbsp;&nbsp;&nbsp;&nbsp;/</div></div>`,1.4]]){
const t=await b.newPage({viewport:{width:1200,height:1200}});
await t.setContent(`<style>${css}body{margin:0;background:#ece8e1}.w{width:1200px;height:1200px;display:flex;align-items:center;justify-content:center}.w>.pg{transform:scale(${sc});box-shadow:0 14px 40px rgba(0,0,0,.1)}</style><div class="w">${inner}</div>`,{waitUntil:'networkidle'});await t.evaluate(()=>document.fonts.ready);
await t.screenshot({path:O+name});}
await b.close()})();
