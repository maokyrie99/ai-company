const {chromium}=require('playwright');
const Q=[
"今日、急がなくてよかったことは何か。","持ち物をひとつ手放すなら、何を選ぶか。","十年後の自分が、今日の自分に感謝することは何か。","誰にも見られていないとき、私はどう振る舞っているか。","最近「足りている」と感じた瞬間はいつか。","私が美しいと思うものに、共通点はあるか。","今の悩みは、一年後も悩みだろうか。","やめたいのに続けていることは何か。その理由は。","尊敬する人の、どこに惹かれているのか。","今日、自分の直感に従った場面はあったか。",
"「忙しい」を使わずに、今日を説明するとしたら。","私にとって、豊かさとは何か。","静かな時間に、どんな考えが浮かんでくるか。","失敗を恐れなければ、何を始めるか。","誰かに言えずにいる「ありがとう」はあるか。","他人の期待と自分の望みが、重ならないところはどこか。","今日、身体は何を伝えていたか。","何もしない一日を、自分に許せるか。","大切にしている価値を、自分の言葉でひとつ書く。","最近、考えを変えたことはあるか。",
"比べることをやめたら、何が残るか。","子どもの頃、時間を忘れて没頭したことは何か。","一日のうち、いちばん私らしい時間はいつか。","減らすことで、増えたものはあるか。","今日出会った、小さな美しさを記す。","怒りや不安の奥で、何を守ろうとしていたか。","自分に、もっと優しくできるところはどこか。","「いつか」と言っていることを、ひとつ選ぶ。","終わりを意識しても、続けたい習慣は何か。","この三十日で、私は何に気づいたか。"];
const css=`@import url('https://fonts.googleapis.com/css2?family=Noto+Serif+JP:wght@300;500&display=swap');
@page{size:A5;margin:0}*{margin:0;box-sizing:border-box}body{font-family:'Noto Serif JP',serif;font-weight:300;color:#2b2926;background:#fbfaf7}
.pg{width:148mm;height:210mm;padding:22mm 18mm 16mm;position:relative;page-break-after:always;background:#fbfaf7}
.cover{display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center}
.cover h1{font-weight:500;font-size:26pt;letter-spacing:.4em;margin-right:-.4em}.cover .sub{margin-top:10mm;font-size:9pt;letter-spacing:.25em;color:#7a746b}
.rule{width:12mm;height:.3mm;background:#b9b1a4;margin:10mm auto}
.intro p{font-size:9.5pt;line-height:2.1;margin-bottom:5mm}.intro h2,.end h2{font-weight:500;font-size:12pt;letter-spacing:.2em;margin-bottom:10mm}
.day{font-size:8pt;letter-spacing:.3em;color:#9a9286}.q{font-weight:500;font-size:13pt;line-height:1.8;margin:6mm 0 10mm;min-height:16mm}
.line{border-bottom:.2mm solid #d9d3c8;height:9mm}.date{position:absolute;bottom:12mm;right:18mm;font-size:7.5pt;color:#9a9286;letter-spacing:.2em}
.end{display:flex;flex-direction:column;justify-content:center}.end p{font-size:9.5pt;line-height:2.1}`;
const lines=n=>'<div class="line"></div>'.repeat(n);
let h=`<div class="pg cover"><h1>問いの手帖</h1><div class="rule"></div><div class="sub">三十日、ひとつの問いと暮らす</div></div>
<div class="pg intro"><h2>使いかた</h2><p>一日にひとつ、問いを読みます。</p><p>答えを急ぐ必要はありません。思い浮かんだことを、数行だけ書きとめてください。書けない日は、空白のままで構いません。</p><p>正しい答えはありません。あるのは、その日のあなたの答えだけです。</p><p>三十日後、最初のページに戻ってみてください。</p></div>`;
Q.forEach((q,i)=>{h+=`<div class="pg"><div class="day">DAY ${String(i+1).padStart(2,'0')}</div><div class="q">${q}</div>${lines(12)}<div class="date">　　年　　月　　日</div></div>`});
h+=`<div class="pg end"><h2>三十日を終えて</h2><p>いちばん心に残った問いと、その理由。</p><div style="margin-top:8mm">${lines(10)}</div></div>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage();
await p.setContent(`<html><head><style>${css}</style></head><body>${h}</body></html>`,{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);
await p.pdf({path:'/home/user/toi-no-techo/問いの手帖.pdf',format:'A5',printBackground:true});
const t=await b.newPage({viewport:{width:1200,height:1200}});
await t.setContent(`<html><head><style>${css}
body{margin:0;background:#ece8e1}.w{width:1200px;height:1200px;display:flex;align-items:center;justify-content:center;gap:60px}
.s{box-shadow:0 20px 50px rgba(0,0,0,.12);transform:scale(1.25);transform-origin:center}.s2{transform:scale(1.25) rotate(3deg)}</style></head><body><div class="w">
<div class="pg cover s">${h.match(/<div class="pg cover">([\s\S]*?)<\/div><\/div>/)[1]}</div></div></div>
<div class="pg s s2" style="display:none"></div></div></body></html>`,{waitUntil:'networkidle'});await t.evaluate(()=>document.fonts.ready);
await t.screenshot({path:'/home/user/toi-no-techo/サムネイル.png'});
const s=await b.newPage({viewport:{width:1200,height:1200}});
await s.setContent(`<html><head><style>${css}body{margin:0;background:#ece8e1}.w{width:1200px;height:1200px;display:flex;align-items:center;justify-content:center}.s{transform:scale(1.45);box-shadow:0 10px 30px rgba(0,0,0,.1)}</style></head><body><div class="w"><div class="pg s"><div class="day">DAY 06</div><div class="q">${Q[5]}</div>${lines(12)}<div class="date">　　年　　月　　日</div></div></div></body></html>`,{waitUntil:'networkidle'});await s.evaluate(()=>document.fonts.ready);
await s.screenshot({path:'/home/user/toi-no-techo/中身サンプル.png'});
await b.close()})();
