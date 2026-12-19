"use strict";
const SVG={
 home:'<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>',
 search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
 shuffle:'<path d="M3 7h3c5 0 7 10 12 10h3m-4-4 4 4-4 4M3 17h3c2 0 4-2 5-4m2-3c2-2 3-3 5-3h3m-4-4 4 4-4 4"/>',
 bookmark:'<path d="M6 4h12v17l-6-4-6 4z"/>', saved:'<path d="M6 4h12v17l-6-4-6 4z"/><path d="m9 10 2 2 4-4"/>',
 send:'<path d="m22 2-7 20-4-9-9-4zM22 2 11 13"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4m0-14.2-1.4 1.4M6.3 17.7l-1.4 1.4"/>',
 moon:'<path d="M20.5 15.7A9.2 9.2 0 0 1 8.3 3.5a9.2 9.2 0 1 0 12.2 12.2z"/>',
 copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
 message:'<path d="M21 11a9 9 0 0 1-9 9H4l2.2-4A9 9 0 1 1 21 11z"/>',
 chevron:'<path d="m6 9 6 6 6-6"/>',
 left:'<path d="m15 18-6-6 6-6"/>',
 close:'<path d="m6 6 12 12M18 6 6 18"/>',
 share:'<path d="M4 17v3h16v-3M12 16V3m-5 5 5-5 5 5"/>',
 image:'<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>'
};
const icon=(name,sm=false)=>'<svg class="icon'+(sm?' sm':'')+'" viewBox="0 0 24 24" aria-hidden="true">'+SVG[name]+'</svg>';
const initialPosts=Object.freeze([
...Array.from({length:38},(_,i)=>{const n=45-i,topics=['ヒーローの練習','フリーバトル','味方との連携','シーズン衣装','ゲーム内の音楽','デッキ構成','カードの研究','バトルアリーナ'];const t=topics[i%topics.length];const body='架空のサンプル '+n+'：'+t+'について、もっといろいろ試してみたい。';return {id:String(n).padStart(4,'0'),date:'2026-12-'+String(19-Math.floor(i/4)).padStart(2,'0'),body:i%7===0?body+'普段の試合ではなかなか気づけないこともあると思う。いろいろな遊び方を試して、自分に合う戦い方を見つけたい。味方との連携やデッキの選び方にも工夫できる部分があるので、いつもとは少し違う構成で練習してみるのも楽しいと思う。新しい発見があると、次の試合にもつながっていく気がする。':body,comment:i%3===0?'架空の管理人コメント：そういう楽しみ方もいいね。':''}}),
 {id:'0007',date:'2026-12-19',body:'普段使わないヒーローを練習したら、いつもの立ち回りも変わる気がする。',comment:'新しい発見があると楽しいよね。'},
 {id:'0006',date:'2026-12-19',body:'昔のシーズン衣装を復刻してほしい。始めた時期が遅くて手に入れられなかった衣装がある。',comment:''},
 {id:'0005',date:'2026-12-18',body:'バトアリで味方と連携がうまくいった瞬間が一番好き。勝ち負けとは別に、いい試合だったなと思える。',comment:'連携できたときのうれしさ、分かる。'},
 {id:'0004',date:'2026-12-18',body:'初心者のころはカードの名前も効果も全然覚えられなかった。\n少しずつ覚えていくのが楽しかった。',comment:''},
 {id:'0003',date:'2026-12-17',body:'たまにはいつもと違うデッキを試してみたい。\n\nバトルアリーナでは普段の構成を使うけど、フリーバトルでいろいろ試していると、自分では気づかなかった選択肢が見えてくる。\n新しいヒーローやカードが増えたときに、みんなが色々な工夫をしているところを見るのも好き。\n\n強い構成だけではなく、自分に合う使い方が見つかるといいなと思う。',comment:'試行錯誤するのもゲームの楽しさの一つ。'},
 {id:'0002',date:'2026-12-16',body:'ゲーム内の音楽が好き。お気に入りの曲を聴くと、始めたころの気持ちを思い出す。',comment:''},
 {id:'0001',date:'2026-12-15',body:'今日は楽しい試合が多かった！😊\n「ありがとう」を伝えられる場面がもっと増えたらいいな。',comment:''}
]);
const SHEET_CSV_URL=window.HONNE_CONFIG.csvUrl;
const FIXED_X_URL=window.HONNE_CONFIG.fixedXUrl;
const FORM_URL=window.HONNE_CONFIG.formUrl||'';
const REPORT_FORM_URL=window.HONNE_CONFIG.reportFormUrl||'';
const DELETION_CSV_URL=window.HONNE_CONFIG.deletionCsvUrl||'';
const CREATOR_X_URL=window.HONNE_CONFIG.creatorXUrl||'';
const BOT_X_URL=window.HONNE_CONFIG.botXUrl||'';
const HERO_FINDER_URL=window.HONNE_CONFIG.heroFinderUrl||'';
const LOCAL=location.protocol==='file:';let posts=LOCAL?initialPosts:[];
let source=LOCAL?'sample':'pending',loading=false,lastSuccess='';
let postRowIssues=[],postFetchProblem='';
let connectionMessage=location.protocol==='file:'?'ローカル試作：直接取得はCORS制限が確認済みです。内蔵の架空45件で操作を確認できます。':'接続待ち。公開シートの取得を開始します。',connectionError=false;
async function fetchPublishedCsv(csvUrl,decode){
 const controller=new AbortController();
 const timer=setTimeout(()=>controller.abort(),12000);
 try{
  const u=new URL(csvUrl);
  if(u.origin!=='https://docs.google.com'||!/^\/spreadsheets\/d\/e\/[A-Za-z0-9_-]+\/pub$/.test(u.pathname)||u.searchParams.get('output')!=='csv'||!/^\d+$/.test(u.searchParams.get('gid')||''))throw new Error('公開CSV URLの形式が違います');
  const resp=await fetch(u.href,{credentials:'omit',cache:'no-store',signal:controller.signal,referrerPolicy:'no-referrer'});
  if(!resp.ok)throw new Error('通信エラー HTTP '+resp.status);
  const content=await resp.text();
  if(content.length>5*1024*1024)throw new Error('取得可能なデータ量を超えています。');
  return decode(content);
 }finally{clearTimeout(timer)}
}
function fetchSheetRows(){return fetchPublishedCsv(SHEET_CSV_URL,decodePostsReport)}
function describePostFetchProblem(e){
 if(e?.name==='AbortError')return '通信がタイムアウトしました。時間をおいて再読み込みしてください。';
 const m=String(e?.message||'');
 if(/^通信エラー HTTP \d{3}$/.test(m))return m+'。公開用シートの公開設定も確認してください。';
 if([
  '公開CSV URLの形式が違います','取得可能なデータ量を超えています。','公開CSVではなくウェブページが返されました。公開設定を確認してください。',
  '1行目は「本音番号,掲載日,本音,管理人の自我」の4項目にしてください。',
  '公開用CSVの見出しに余分な項目があります。A〜D列だけにしてください。',
  'CSVの引用符の後に不正な文字があります。','CSVの引用符の位置が不正です。','CSVの引用符が閉じられていません。'
 ].includes(m))return m;
 if(e?.name==='TypeError'||/failed to fetch|load failed|networkerror/i.test(m))return '公開CSVへの通信に失敗しました。通信状況とスプレッドシートのウェブ公開設定を確認してください。';
 return '公開CSVを読み込めませんでした。シートの公開設定と見出しを確認してください。';
}
async function refreshSheet(){
 if(loading)return;
 loading=true;connectionError=false;postFetchProblem='';connectionMessage='スプレッドシートから読み込み中…';render();
 try{
  const next=await fetchSheetRows();
  if(source!=='sheet'){saved=new Set(storage.get('hon-v07-live-bookmarks',[]));page=1}
  posts=next.posts;postRowIssues=next.issues;source='sheet';
  lastSuccess=new Date().toLocaleString('ja-JP');
  connectionMessage=posts.length+'件を取得しました。'+(postRowIssues.length?' '+postRowIssues.length+'行を除外しました。':'')+' 最終取得 '+lastSuccess;
  importStatus='CSVファイルも端末内で読み込み可能です。';
  importError=false;
 }catch(e){
  connectionError=true;
  const reason=describePostFetchProblem(e);postFetchProblem=reason;postRowIssues=[];
  if(!LOCAL){posts=[];source='error';connectionMessage='自動取得に失敗しました：'+reason+'\n投稿は表示せず、再取得をお待ちしています。'}else{connectionMessage='自動取得に失敗しました：'+reason+'\nローカル試作の内蔵・手動データを表示しています。'}
 }finally{loading=false;render()}
}

let importStatus='架空サンプル45件。CSVの内容は端末内だけで処理します。',importError=false,page=1;const PAGE_SIZE=20;
function parseCSV(input){
 const t=input.replace(/^\uFEFF/,'');let rows=[],row=[],field='',inQuote=false,closed=false;
 const pushField=()=>{row.push(field);field='';closed=false};
 const pushRow=()=>{pushField();rows.push(row);row=[]};
 for(let i=0;i<t.length;i++){
  const c=t[i];
  if(inQuote){if(c==='"'){if(t[i+1]==='"'){field+='"';i++}else{inQuote=false;closed=true}}else if(c==='\r'&&t[i+1]==='\n'){field+='\n';i++}else field+=c;continue}
  if(c===','){pushField();continue}
  if(c==='\r'||c==='\n'){if(c==='\r'&&t[i+1]==='\n')i++;pushRow();continue}
  if(closed)throw new Error('CSVの引用符の後に不正な文字があります。');
  if(c==='"'){if(field!=='')throw new Error('CSVの引用符の位置が不正です。');inQuote=true}
  else field+=c;
 }
 if(inQuote)throw new Error('CSVの引用符が閉じられていません。');
 if(field!==''||row.length||closed)pushRow();
 return rows;
}
// 公開データは有効な行だけを表示し、入力不備のある行を個別に報告する。
function decodePostsReport(text){
 if(/^\s*(?:<!doctype\s+html|<html(?:\s|>))/i.test(text.replace(/^\uFEFF/,'')))throw new Error('公開CSVではなくウェブページが返されました。公開設定を確認してください。');
 const rows=parseCSV(text);
 const header=['本音番号','掲載日','本音','管理人の自我'];
 if(!rows.length||rows[0].length<4||header.some((v,i)=>rows[0][i].trim()!==v))throw new Error('1行目は「本音番号,掲載日,本音,管理人の自我」の4項目にしてください。');
 if(rows[0].slice(4).some(v=>v.trim()))throw new Error('公開用CSVの見出しに余分な項目があります。A〜D列だけにしてください。');
 const idOf=raw=>/^\d{1,12}$/.test(raw)&&Number(raw)>0?String(Number(raw)).padStart(4,'0'):null;
 const idCounts=new Map();
 // 番号の衝突は片方を勝手に選ばない。重複した番号の全行を除外する。
 for(const r of rows.slice(1)){
  const id=idOf((r[0]||'').trim());if(id)idCounts.set(id,(idCounts.get(id)||0)+1);
 }
 const result=[],issues=[];
 for(let i=1;i<rows.length;i++){
  const r=rows[i],n=i+1;
  if(r.every(v=>v.trim()===''))continue;
  const reasons=[],rawId=(r[0]||'').trim(),rawDate=(r[1]||'').trim(),body=r[2]||'',comment=r[3]||'';
  if(r.slice(4).some(v=>v.trim()))reasons.push('E列以降に入力があります（A〜D列だけにしてください）');
  const id=idOf(rawId);
  if(!id)reasons.push('A列：本音番号は1以上の整数にしてください');
  else if(idCounts.get(id)>1)reasons.push('A列：本音番号が重複しています（該当番号の全行を除外）');
  const m=rawDate.match(/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})$/);
  let date='';
  if(!m)reasons.push('B列：掲載日は YYYY/MM/DD 形式にしてください');
  else{
   const y=Number(m[1]),mo=Number(m[2]),d=Number(m[3]),dt=new Date(Date.UTC(y,mo-1,d));
   if(y<1000||y>9999||dt.getUTCFullYear()!==y||dt.getUTCMonth()!==mo-1||dt.getUTCDate()!==d)reasons.push('B列：存在しない日付です');
   else date=m[1]+'-'+String(mo).padStart(2,'0')+'-'+String(d).padStart(2,'0');
  }
  if(!body.trim())reasons.push('C列：本音の本文が空欄です');
  if(reasons.length){issues.push({row:n,reason:reasons.join('／')});continue}
  result.push({id,date,body,comment});
 }
 return {posts:result.sort((a,b)=>Number(b.id)-Number(a.id)),issues};
}
function decodePosts(text){
 // ローカルCSVの手動インポートは従来通り検査し、不備がある場合は以前の表示を維持。
 const report=decodePostsReport(text);
 if(report.issues.length)throw new Error(report.issues.slice(0,8).map(x=>x.row+'行目：'+x.reason).join('\n')+(report.issues.length>8?'\nほか '+(report.issues.length-8)+'行':''));
 return report.posts;
}
function decodeDeletions(text){
 const rows=parseCSV(text),head=rows[0]?.map(v=>v.trim())||[];
 if(![2,3].includes(head.length)||head[0]!=='本音番号'||head[1]!=='対応日'||(head.length===3&&!['削除理由','理由区分'].includes(head[2])))throw new Error('削除履歴ヘッダー不一致');
 const result=[],ids=new Set();
 for(let i=1;i<rows.length;i++){
  const r=rows[i];if(r.every(v=>!v.trim()))continue;
  if(r.length!==head.length)throw new Error('削除履歴の列数エラー');
  const [raw,d,reason='']=r.map(v=>v.trim());
  if(!/^\d{1,12}$/.test(raw)||Number(raw)<1)throw new Error('削除履歴の番号エラー');
  const id=String(Number(raw)).padStart(4,'0');
  const m=d.match(/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})$/);
  if(!m||ids.has(id))throw new Error('削除履歴の日付・番号重複エラー');
  const y=Number(m[1]),mo=Number(m[2]),day=Number(m[3]),dt=new Date(Date.UTC(y,mo-1,day));
  if(y<1000||y>9999||dt.getUTCFullYear()!==y||dt.getUTCMonth()!==mo-1||dt.getUTCDate()!==day)throw new Error('削除履歴の日付エラー');
  ids.add(id);result.push({id,date:m[1]+'-'+String(mo).padStart(2,'0')+'-'+String(day).padStart(2,'0'),reason});
 }
 return result.sort((a,b)=>b.date.localeCompare(a.date)||Number(b.id)-Number(a.id));
}
let deletionRows=[],deletionStatus='idle',deletionOpen=false,deletionLimit=20;
async function refreshDeletions(){
 if(LOCAL||deletionStatus==='loading')return;
 deletionStatus='loading';deletionRows=[];deletionLimit=20;paintDeletions();
 try{deletionRows=await fetchPublishedCsv(DELETION_CSV_URL,decodeDeletions);deletionStatus='ready'}
 catch(e){deletionRows=[];deletionStatus='error';console.warn('削除履歴取得エラー');}
 finally{paintDeletions()}
}

function importPanel(){
 const panel=el('section','import-panel'),top=el('div','import-top');
 top.append(el('strong','',LOCAL?'スプレッドシート連携テスト':'公開テスト・データ取得状況'));
 const reload=btn(loading?'取得中…':'シートを更新',null,'import-btn',refreshSheet);reload.disabled=loading;
 top.append(reload);
 const mode=location.protocol==='file:'?'起動方式：解凍したHTML（file://）':'起動方式：ウェブサイト（'+location.protocol+'）';const connection=el('p','import-status'+(connectionError?' error':''),mode+'\n'+connectionMessage);connection.setAttribute('role','status');
 const file=el('input');file.type='file';file.accept='.csv,text/csv';file.hidden=true;
 const pick=btn('CSVを選択',null,'import-btn',()=>file.click());pick.disabled=loading;
 const status=el('p','import-status'+(importError?' error':''),importStatus);status.setAttribute('role','status');
 file.onchange=async()=>{const f=file.files[0];if(!f)return;try{if(f.size>5*1024*1024)throw new Error('試作の上限は5MBです。');const next=decodePosts(await f.text());posts=next;source='csv';connectionError=false;postRowIssues=[];postFetchProblem='';connectionMessage='手動CSV表示中。シートを更新するとオンラインデータに切り替わります。';importStatus=next.length+'件を読み込みました。端末内の試作のみ反映されています。';importError=false;view='home';listView='home';search='';page=1;saved=new Set();history.replaceState(null,'',location.href.split('#')[0]);render();}catch(e){importStatus='読み込みできませんでした。以前の表示を維持します。\n'+e.message;importError=true;status.textContent=importStatus;status.classList.add('error');file.value='';}};
 if(LOCAL){top.append(pick,file);panel.append(top,connection,status)}else panel.append(top,connection);return panel;
}
const storage={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}}};
const initial=storage.get('hon-demo-theme',null);
let dark=initial==='dark'||(!initial&&matchMedia('(prefers-color-scheme: dark)').matches);
let saved=new Set(storage.get(LOCAL?'hon-demo-bookmarks':'hon-v07-live-bookmarks',[]));let view='home',listView='home',search='',ascending=false,sharePost=null,shareCanvases=[],toastTimer,includeComment=false;
let recentSearches=storage.get('hon-v06-searches',[]);if(!Array.isArray(recentSearches))recentSearches=[];recentSearches=recentSearches.filter(x=>typeof x==='string').slice(0,10);
const el=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!=null)n.textContent=txt;return n};
function btn(label,name,cls,callback){const b=el('button',cls);b.type='button';b.setAttribute('aria-label',label);b.title=label;if(name)b.innerHTML=icon(name);else b.textContent=label;b.addEventListener('click',callback);return b}
function toast(msg){const t=document.getElementById('toast');t.textContent=msg;t.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('show'),2600)}
function theme(){document.documentElement.dataset.theme=dark?'dark':'light';const b=document.getElementById('theme');b.innerHTML=icon(dark?'sun':'moon');b.setAttribute('aria-label',dark?'ライトモードに切り替え':'ダークモードに切り替え')}
theme();document.getElementById('theme').onclick=()=>{dark=!dark;storage.set('hon-demo-theme',dark?'dark':'light');theme()};
document.getElementById('count').textContent=posts.length+'件';
// ランダム遭遇履歴：通常閲覧・検索には影響しない。公開用とローカル確認用は分離。
const randomMemory=Object.create(null),randomWriteFailed=Object.create(null);
function randomHistoryKey(){return 'compass-honne-random-v1-'+(source==='sheet'?'live':source==='csv'?'csv':'demo')}
function readRandomState(key){
 const fallback=randomMemory[key]||{seen:[],last:null};
 return randomWriteFailed[key]?fallback:storage.get(key,fallback);
}
function writeRandomState(key,state){
 randomMemory[key]=state;
 const persisted=storage.set(key,state);
 randomWriteFailed[key]=!persisted;
 return persisted;
}
function getRandomProgress(data,state){
 const seen=new Set(Array.isArray(state?.seen)?state.seen:[]);
 return {encountered:data.filter(p=>seen.has(p.id)).length,total:data.length,hasHistory:seen.size>0||!!state?.last};
}
function resetRandomHistory(){
 const key=randomHistoryKey(),state=readRandomState(key);
 if(!getRandomProgress(posts,state).hasHistory)return;
 if(!window.confirm('ランダムで遭遇した履歴をすべて削除しますか？\n保存済みの本音や検索履歴は削除されません。'))return;
 const persisted=writeRandomState(key,{seen:[],last:null});
 resetRandomTrail();
 render();
 toast(persisted?'ランダム履歴をリセットしました':'ランダム履歴をリセットしました（現在の画面内のみ）');
}
function randomHistoryPanel(inRandom=false){
 const state=readRandomState(randomHistoryKey()),progress=getRandomProgress(posts,state);
 const panel=el('section','random-history'+(inRandom?' random-current':''));panel.setAttribute('aria-label',inRandom?'ランダム表示':'ランダム遭遇履歴');
 const info=el('div','random-history-info');info.append(el('strong','',inRandom?'ランダム表示':'ランダム遭遇履歴'),el('small','',progress.encountered+' / '+progress.total+'件に遭遇済み'));
 const reset=btn('履歴をリセット',null,'random-reset',resetRandomHistory);reset.disabled=!progress.hasHistory;
 panel.append(info,reset);
 if(inRandom){
  panel.append(el('p','random-remaining',progress.total===0?'現在掲載中の本音がありません。':progress.encountered===progress.total?'一周完了！ 次は新しい一周を開始します。':'未遭遇 '+(progress.total-progress.encountered)+'件'));
  panel.append(el('p','random-help','下のボタンで次の未遭遇の本音へ。前への移動は過去の抽選結果を見直すだけです。'));
 }
 return panel;
}
function chooseUnseenPost(data,state,random=Math.random){
 if(!data.length)return null;
 const history=Array.isArray(state?.seen)?state.seen.filter(x=>typeof x==='string'&&/^\d{4,12}$/.test(x)):[];
 const seen=new Set(history);
 let pool=data.filter(p=>!seen.has(p.id)),cycleReset=false;
 if(!pool.length){
  cycleReset=true;seen.clear();
  // 次の一周では、ひとつ前の本音と連続しないようにする（2件以上の場合）。
  const withoutLast=data.filter(p=>p.id!==state?.last);
  pool=withoutLast.length?withoutLast:data;
 }
 const post=pool[Math.floor(random()*pool.length)];
 seen.add(post.id);
 return {post,state:{seen:[...seen],last:post.id},cycleReset};
}
// URLは通常の個別URLのまま、閲覧中のタブの履歴状態でランダム移動を識別する。
function activeRandomTrail(){
 const trail=history.state?.honneRandomTrail;
 if(!Array.isArray(trail)||!trail.length||location.hash!=='#post-'+trail[trail.length-1])return null;
 return trail;
}
function goRandomDetail(id,trail){
 const hash='#post-'+id,state={honneRandomTrail:trail.slice(-500)};
 if(location.hash===hash)history.replaceState(state,'',hash);else history.pushState(state,'',hash);
 render();window.scrollTo(0,0);
}
function previousRandomIndex(trail=activeRandomTrail()){
 if(!trail)return -1;
 const existing=new Set(posts.map(p=>p.id));
 for(let i=trail.length-2;i>=0;i--)if(existing.has(trail[i]))return i;
 return -1;
}
function goPreviousRandom(){
 const trail=activeRandomTrail(),index=previousRandomIndex(trail);
 if(index<0)return;
 // 以前の抽選結果を見直すだけなので、遭遇件数は追加しない。
 goRandomDetail(trail[index],trail.slice(0,index+1));
}
function resetRandomTrail(){
 const trail=activeRandomTrail();
 if(trail)history.replaceState({honneRandomTrail:[trail[trail.length-1]]},'',location.href);
}
function openRandomPost(){
 if(!posts.length){toast('本音がありません。');return}
 const key=randomHistoryKey(),state=readRandomState(key);
 const next=chooseUnseenPost(posts,state);
 if(!next)return;
 writeRandomState(key,next.state);
 if(next.cycleReset)toast('全件に遭遇しました。次の一周を開始します。');
 const trail=activeRandomTrail()||[];
 goRandomDetail(next.post.id,[...trail,next.post.id]);
}
const navItems=[['home','home','ホーム'],['random','shuffle','ランダム'],['saved','bookmark','保存済み'],['submit','send','本音を送る']];
function renderNav(){for(const id of ['desktop-nav','mobile-nav']){const nav=document.getElementById(id);nav.replaceChildren();for(const [key,ic,label] of navItems){const b=btn(label,ic,'nav-btn'+((view===key||(key==='random'&&view==='detail'&&activeRandomTrail()))?' active':''),()=>{if(key==='random'){openRandomPost()}else if(key==='submit'){openForm()}else{view=key;listView=key;search='';page=1;if(location.hash){history.pushState(null,'',location.href.split('#')[0])}render();window.scrollTo(0,0)}});b.append(el('span','',label));nav.append(b)}}}
function localLink(id,href=location.href){const u=new URL(href);u.search='';u.hash='';if(u.pathname.endsWith('/index.html'))u.pathname=u.pathname.slice(0,-10);u.hash='post-'+id;return u.href}
async function copyText(t){if(location.protocol==='file:'){toast('ローカル確認中は共有用URLを取得できません。');return}try{await navigator.clipboard.writeText(t);toast('個別URLをコピーしました')}catch{const ta=el('textarea');ta.value=t;ta.style.cssText='position:fixed;opacity:0;left:0;top:0';document.body.append(ta);ta.select();const ok=document.execCommand('copy');ta.remove();toast(ok?'個別URLをコピーしました':'コピーできませんでした')}}
function toggleSaved(id,b){if(saved.has(id))saved.delete(id);else saved.add(id);let persisted=source==='sheet'?storage.set('hon-v07-live-bookmarks',[...saved]):source==='sample'&&storage.set('hon-demo-bookmarks',[...saved]);const isSaved=saved.has(id);b.classList.toggle('saved',isSaved);b.innerHTML=icon(isSaved?'saved':'bookmark');b.setAttribute('aria-label',isSaved?'保存を解除':'本音を保存');b.setAttribute('aria-pressed',String(isSaved));toast((isSaved?'保存しました':'保存を解除しました')+(persisted?'':'（現在の画面内のみ）'));if(view==='saved')render()}
function makePost(p,full=false){
 const a=el('article','post');a.dataset.id=p.id;
 const head=el('div','post-head'),id=btn('No.'+p.id,null,'post-id',()=>{const hash='#post-'+p.id;if(location.hash===hash)return;history.pushState(null,'',hash);render();window.scrollTo(0,0)});head.append(id,el('time','date',p.date.replaceAll('-','/')));a.append(head);
 const displayTags=postTags(p).filter(t=>t==='#自我あり'||t==='#新着'||t==='#長文');if(displayTags.length){const tagrow=el('div','post-tags');for(const t of displayTags){const b=btn(t,null,'post-tag',()=>{view='home';listView='home';search=t;page=1;history.replaceState(null,'',location.href.split('#')[0]);render();window.scrollTo(0,0)});tagrow.append(b)}a.append(tagrow)}
 const para=el('p','body');const chars=Array.from(p.body);const clipped=!full&&chars.length>150;
 para.textContent=clipped?chars.slice(0,150).join('')+'…':p.body;a.append(para);
 if(clipped){const more=btn('続きを読む',null,'more-btn',()=>{const open=more.textContent==='続きを読む';para.textContent=open?p.body:chars.slice(0,150).join('')+'…';more.textContent=open?'閉じる':'続きを読む';more.setAttribute('aria-expanded',String(open))});more.setAttribute('aria-expanded','false');a.append(more)}
 if(p.comment.trim()){const d=el('details','ego'),s=el('summary');d.open=queryParts(search).tags.includes('#自我あり');s.innerHTML=icon('message',true);s.append(el('span','','管理人の自我'));const ch=el('span','chev');ch.innerHTML=icon('chevron',true);s.append(ch);d.append(s,el('div','comment',p.comment));a.append(d)}
 const actions=el('div','actions'),share=btn('Xに画像で共有',null,'share-btn',()=>openShare(p));share.innerHTML=icon('share',true);share.append(el('span','','Xに画像で共有'));actions.append(share);
 actions.append(btn('個別URLをコピー','copy','icon-btn',()=>copyText(localLink(p.id))));
 const b=btn(saved.has(p.id)?'保存を解除':'本音を保存',saved.has(p.id)?'saved':'bookmark','icon-btn'+(saved.has(p.id)?' saved':''),()=>toggleSaved(p.id,b));b.setAttribute('aria-pressed',String(saved.has(p.id)));actions.append(b);a.append(actions);return a
}
const norm=s=>String(s).normalize('NFKC').toLocaleLowerCase('ja');
const TAGS=['#自我あり','#自我なし','#新着','#今週','#長文'];
function jstDay(date=new Date()){const f=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Tokyo',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(date);const get=k=>f.find(x=>x.type===k).value;return get('year')+'-'+get('month')+'-'+get('day')}
function lengthNoNewlines(text){return Array.from(text.replace(/[\r\n]/g,'')).length}
function postTags(p,today=jstDay()){
 const tags=[p.comment.trim()?'#自我あり':'#自我なし'];
 const diff=(Date.parse(today+'T00:00:00Z')-Date.parse(p.date+'T00:00:00Z'))/86400000;
 if(diff===0)tags.push('#新着');if(diff>=0&&diff<=6)tags.push('#今週');
 if(lengthNoNewlines(p.body)>=150)tags.push('#長文');return tags;
}
function queryParts(q){const tokens=norm(q).trim().split(/\s+/).filter(Boolean);return {tags:[...new Set(tokens.filter(t=>TAGS.includes(t)))],words:tokens.filter(t=>!TAGS.includes(t))}}
function matching(data,q,{ascending=false,onlySaved=false,bookmarks=new Set(),includeComment=false,today=jstDay()}={}){
 const {tags,words}=queryParts(q);return data.filter(p=>{
 if(onlySaved&&!bookmarks.has(p.id))return false;
 const pt=postTags(p,today);if(!tags.every(t=>pt.includes(t)))return false;
 const text=norm(p.id+' '+p.body+(includeComment?' '+p.comment:''));
 return words.every(w=>{const id=w.match(/^no\.?([0-9]+)$/);return id?Number(p.id)===Number(id[1]):text.includes(w)});
 }).sort((a,b)=>ascending?Number(a.id)-Number(b.id):Number(b.id)-Number(a.id));
}
function pageData(data,pageNumber,size=20){const totalPages=Math.max(1,Math.ceil(data.length/size)),current=Math.min(totalPages,Math.max(1,pageNumber));return {totalPages,current,items:data.slice((current-1)*size,current*size),start:data.length?(current-1)*size+1:0,end:Math.min(current*size,data.length)}}
function filtered(){return matching(posts,search,{ascending,onlySaved:view==='saved',bookmarks:saved,includeComment})}
function rememberSearch(){const q=search.trim();if(!q)return;recentSearches=[q,...recentSearches.filter(x=>x!==q)].slice(0,10);storage.set('hon-v06-searches',recentSearches)}
function removeHistory(q){recentSearches=recentSearches.filter(x=>x!==q);storage.set('hon-v06-searches',recentSearches)}
function fillList(){
 const list=document.getElementById('posts');if(!list)return;
 const data=filtered(),p=pageData(data,page,PAGE_SIZE);page=p.current;
 document.getElementById('results').textContent=data.length+'件の本音'+(data.length?'（'+p.start+'〜'+p.end+'件を表示）':'');
 list.replaceChildren();
 const pager=document.getElementById('pagination');pager.replaceChildren();
 if(!data.length){const e=el('div','empty');e.append(el('strong','',source==='pending'?'本音を取得中…':source==='error'?'本音を取得できませんでした':view==='saved'&&!search?'保存済みの本音はありません':'本音が見つかりません'),el('span','',source==='pending'?'しばらくお待ちください。':source==='error'?'ページを更新して再度お試しください。':view==='saved'&&!search?'気になる本音の保存マークを押すと、ここに表示されます。':'別の言葉やタグで検索してください。'));list.append(e);return}
 for(const x of p.items)list.append(makePost(x));
 if(p.totalPages<=1)return;
 const go=n=>{page=n;fillList();window.scrollTo(0,0)};
 const prev=btn('前のページ','left','page-button',()=>go(page-1));prev.disabled=page===1;pager.append(prev);
 const nums=[...new Set([1,page-1,page,page+1,p.totalPages].filter(n=>n>=1&&n<=p.totalPages))].sort((a,b)=>a-b);
 for(let i=0;i<nums.length;i++){const n=nums[i];if(i&&n>nums[i-1]+1)pager.append(el('span','','…'));const b=btn(String(n),null,'page-button'+(n===page?' selected':''),()=>go(n));b.setAttribute('aria-label',n+'ページ');if(n===page)b.setAttribute('aria-current','page');pager.append(b)}
 const next=btn('次のページ',null,'page-button',()=>go(page+1));next.textContent='›';next.disabled=page===p.totalPages;pager.append(next)
}
function renderList(){
 const main=document.getElementById('main'),area=el('section','search-area'),searchbox=el('div','search-box'),drop=el('div','search-dropdown');drop.hidden=true;
 const input=el('input');input.type='search';input.placeholder='本音のキーワード・番号を検索';input.setAttribute('aria-label','本音を検索');input.value=search;
 const open=btn('タグ・検索履歴','search','search-open',()=>{drop.hidden=!drop.hidden;if(!drop.hidden)drawOptions()});open.setAttribute('aria-expanded','false');
 function setOpen(v){drop.hidden=!v;open.setAttribute('aria-expanded',String(v));if(v)drawOptions()}
 open.onclick=null; // button helper owns its listener
 open.addEventListener('click',()=>open.setAttribute('aria-expanded',String(!drop.hidden)));
 searchbox.append(open,input);
 const clear=btn('検索をクリア','close','',()=>{input.value='';search='';page=1;fillList();setOpen(true);input.focus()});searchbox.append(clear);
 const active=el('div','active-tags');
 function drawActive(){active.replaceChildren();for(const t of queryParts(search).tags){const b=btn(t+' ×',null,'filter-chip active',()=>toggleTag(t));active.append(b)}}
 function update(q,commit=false){search=q;input.value=q;page=1;if(commit)rememberSearch();drawActive();fillList();if(!drop.hidden)drawOptions()}
 function toggleTag(t){let words=norm(search).trim().split(/\s+/).filter(Boolean);if(words.includes(t))words=words.filter(x=>x!==t);else{if(t==='#自我あり')words=words.filter(x=>x!=='#自我なし');if(t==='#自我なし')words=words.filter(x=>x!=='#自我あり');words.push(t)}update(words.join(' '));}
 function drawOptions(){
  drop.replaceChildren();drop.append(el('div','search-subhead','絞り込み'));const chiprow=el('div','tag-buttons');
  for(const t of TAGS){const b=btn(t,null,'filter-chip'+(queryParts(search).tags.includes(t)?' active':''),()=>toggleTag(t));b.setAttribute('aria-pressed',String(queryParts(search).tags.includes(t)));chiprow.append(b)}drop.append(chiprow);
  const lab=el('label','include-comment'),cb=el('input');cb.type='checkbox';cb.checked=includeComment;cb.onchange=()=>{includeComment=cb.checked;page=1;fillList()};lab.append(cb,document.createTextNode('管理人の自我も検索する'));drop.append(lab);
  const rh=el('div','search-subhead');rh.append(el('span','','最近の検索'));const all=btn('履歴を削除',null,'quiet-button',()=>{recentSearches=[];storage.set('hon-v06-searches',[]);drawOptions()});all.disabled=!recentSearches.length;rh.append(all);drop.append(rh);
  if(!recentSearches.length)drop.append(el('p','import-status','Enterで確定した検索を端末内に保存します。'));
  for(const term of recentSearches){const line=el('div','history-line');line.append(btn(term,null,'history-query',()=>{update(term,true);setOpen(false)}),btn('履歴から削除','close','history-remove',()=>{removeHistory(term);drawOptions()}));drop.append(line)}
 }
 input.addEventListener('focus',()=>setOpen(true));input.oninput=()=>{search=input.value;page=1;drawActive();fillList();if(!drop.hidden)drawOptions()};input.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();rememberSearch();setOpen(false);input.blur()}else if(e.key==='Escape'){setOpen(false);input.blur()}};
 area.addEventListener('focusout',e=>{if(e.relatedTarget&&!area.contains(e.relatedTarget))setOpen(false)});
 area.append(searchbox,active,drop);drawActive();
 const head=el('div','list-top'),left=el('div');left.append(el('h1','',view==='saved'?'保存済み':'最新の本音'));const count=el('small');count.id='results';count.setAttribute('aria-live','polite');left.append(count);head.append(left);const sort=el('select','sort');sort.setAttribute('aria-label','並び順');for(const [v,t] of [['new','新しい順'],['old','古い順']]){const op=el('option','',t);op.value=v;sort.append(op)}sort.value=ascending?'old':'new';sort.onchange=()=>{ascending=sort.value==='old';page=1;fillList()};head.append(sort);const list=el('div','posts');list.id='posts';const pager=el('nav','pagination');pager.id='pagination';pager.setAttribute('aria-label','ページ切り替え');main.append(area,head,list,pager);fillList()
}
function openForm(){if(FORM_URL){window.open(FORM_URL,'_blank','noopener,noreferrer')}else{const callout=document.getElementById('form-callout');if(callout)callout.scrollIntoView({behavior:'smooth'});toast('回答者用フォームのURLは準備中です。')}}
function publicLink(label,url,cls='form-secondary'){
 const a=el('a',cls,label);a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a
}
function paintDeletions(){
 const body=document.getElementById('deletion-log-body');if(!body)return;body.replaceChildren();
 if(LOCAL){body.append(el('p','','ローカル確認中は公開履歴を取得しません。'));return}
 if(deletionStatus==='idle'||deletionStatus==='loading'){body.append(el('p','','削除履歴を読み込んでいます…'));return}
 if(deletionStatus==='error'){body.append(el('p','','削除履歴を読み込めませんでした。時間をおいて再度お試しください。'))}
 else{
  const activeIds=new Set(posts.map(p=>p.id)),visible=deletionRows.filter(r=>!activeIds.has(r.id));
  body.append(el('p','',visible.length?visible.length+'件の対応履歴':'削除履歴はありません。'));
  for(const r of visible.slice(0,deletionLimit)){const item=el('div','deletion-row');item.append(el('strong','','No.'+r.id),el('span','',r.date.replaceAll('-','/')));if(r.reason)item.append(el('div','deletion-reason',r.reason));body.append(item)}
  if(visible.length>deletionLimit)body.append(btn('さらに表示',null,'import-btn',()=>{deletionLimit+=20;paintDeletions()}));
 }
 body.append(btn('履歴を更新',null,'import-btn',refreshDeletions))
}
function deletionPanel(){
 const d=el('details','footer-section deletion-log');d.open=deletionOpen;
 const title=el('summary','','削除履歴');const arrow=el('span');arrow.innerHTML=icon('chevron',true);title.append(arrow);
 const box=el('div','deletion-log-body');box.append(el('p','','対応済みの番号・日付と、理由がある場合はその概要を掲載します。削除した本文や通報者の情報は公開しません。'));
 const content=el('div');content.id='deletion-log-body';box.append(content);d.append(title,box);
 d.addEventListener('toggle',()=>{if(!d.isConnected)return;deletionOpen=d.open;if(d.open){if(deletionStatus==='idle'&&!LOCAL)refreshDeletions();else paintDeletions()}});
 if(d.open)queueMicrotask(()=>{if(!d.isConnected)return;if(deletionStatus==='idle'&&!LOCAL)refreshDeletions();else paintDeletions()});
 return d
}
// 配布した版の主な変更だけを記載する。
const UPDATE_LOG=Object.freeze([
 {version:'v0.9.0',date:'2026/12/20',items:['一部の投稿に入力不備があるとき、正常な投稿は引き続き表示するよう改善。','読み込み失敗・入力不備の原因と行番号を確認できるように変更。']},
 {version:'v0.8.9',date:'2026/12/20',items:['iPhone・Android・パソコンそれぞれの画像保存とXへの添付手順を追加。']},
 {version:'v0.8.8',date:'2026/12/20',items:['画像の保存からXでの引用・画像添付までの手順を、共有画面で分かりやすく案内。']},
 {version:'v0.8.7',date:'2026/12/20',items:['スマホの共有メニューから画像を保存できる機能を追加。','画像プレビューの長押し保存に対応し、従来のファイル保存も維持。']},
 {version:'v0.8.6',date:'2026/12/20',items:['ランダム表示と番号順の表示を区別し、遭遇済み・未遭遇件数、次の抽選、履歴リセットの位置を改善。']},
 {version:'v0.8.5',date:'2026/12/19',items:['ランダム表示の個別ページから「次のランダム」へ進んだときも遭遇履歴に加算されるよう改善。']},
 {version:'v0.8.4',date:'2026/12/19',items:['画像共有時、管理人の自我を含めるか選択できるように変更。','サイト下部に更新履歴を追加。']},
 {version:'v0.8.3',date:'2026/12/19',items:['ランダム遭遇済み件数と履歴リセット機能を追加。']},
 {version:'v0.8.2',date:'2026/12/19',items:['ランダム表示で、同じ本音に一周の間は重複して遭遇しないよう改善。']},
 {version:'v0.8.1',date:'2026/12/19',items:['削除理由を任意の自由記入に変更。']},
 {version:'v0.8',date:'2026/12/19',items:['通報・削除依頼フォーム、DMによる連絡案内、削除履歴を追加。']},
 {version:'v0.7',date:'2026/12/19',items:['スプレッドシート連携、個別ページ、Xの固定ポスト引用共有の公開試験。']}
]);
function updateEntry(entry){
 const row=el('div','update-entry'),head=el('div','update-entry-head');
 head.append(el('strong','',entry.version),el('time','',entry.date));row.append(head);
 const list=el('ul');for(const item of entry.items)list.append(el('li','',item));row.append(list);return row;
}
function updateLogPanel(){
 const panel=el('section','footer-section update-log');panel.append(el('h2','','更新履歴'),updateEntry(UPDATE_LOG[0]));
 const older=el('details','older-updates');older.append(el('summary','','過去の更新履歴'));
 for(const entry of UPDATE_LOG.slice(1))older.append(updateEntry(entry));panel.append(older);return panel;
}
function footer(){
 const f=el('footer','site-footer'),call=el('section','form-callout');call.id='form-callout';
 call.append(el('h2','','あなたの本音を聞かせてください'),el('p','','#コンパスで思ったこと。好きなところ、苦手なところ、普段は言いづらい意見も聞かせてください。'));
 const c=btn(FORM_URL?'本音を送る（Googleフォーム）':'本音を送る（リンク準備中）','send','large-form',openForm);c.append(el('span','',c.getAttribute('aria-label')));call.append(c);
 if(BOT_X_URL)call.append(publicLink('本音botのXを開く（DMでも受付）',BOT_X_URL));
 const rules=el('details','submission-rules');rules.append(el('summary','','投稿・掲載について'));
 const list=el('ul');for(const line of [
 'ゲームやキャラクターへの意見・感想を幅広く募集しています。投稿は管理人が確認し、掲載を判断します。',
 '特定のプレイヤーへの攻撃・晒し、個人情報、脅迫、差別的な内容、無断転載などは掲載しません。伏字であっても、個人を特定できる内容は掲載しません。',
 '表現を一部修正する場合があります。掲載後でも内容に問題があれば取り下げます。',
 '投稿内容はサイトやXで紹介される場合があります。公開に同意した内容だけを送ってください。DMでも本名や住所などの個人情報は送らないでください。'
 ])list.append(el('li','',line));rules.append(list);call.append(rules);f.append(call);
 const support=el('section','footer-section');support.id='report-section';
 support.append(el('h2','','通報・削除依頼'),el('p','','問題のある本音や、削除してほしい本音について、番号または個別URLを添えてご連絡ください。'));
 if(REPORT_FORM_URL)support.append(publicLink('通報・削除依頼フォーム',REPORT_FORM_URL));
 if(BOT_X_URL)support.append(publicLink('本音botのXで連絡する（DM）',BOT_X_URL));
 f.append(support,deletionPanel());
 const cols=el('div','footer-links'),oper=el('div'),creator=el('div');oper.append(el('p','footer-joke','↓給料出せ'),el('h3','','運営'),el('p','','コンパス本音bot'));creator.append(el('h3','','製作者（'+(window.HONNE_CONFIG.creatorName||'みつを')+'）'));
 function link(parent,label,url){if(!url)return;const a=el('a','',label+' ↗');a.href=url;a.target='_blank';a.rel='noopener noreferrer';parent.append(a)}
 link(oper,'Xアカウント',BOT_X_URL);link(creator,'製作者（みつを）のXアカウント',CREATOR_X_URL);link(creator,'非公式キャラ診断（タココまで）',HERO_FINDER_URL);
 function footerCode(label,value){if(!value)return;const item=el('div','footer-code'),heading=el('div','footer-code-label',label),line=el('div','footer-code-row');line.append(el('code','',value),btn(label+'をコピー','copy','footer-copy',async()=>{try{await navigator.clipboard.writeText(value);toast(label+'をコピーしました')}catch{const t=el('textarea');t.value=value;t.style.cssText='position:fixed;opacity:0;top:0;left:0';document.body.append(t);t.select();let ok=false;try{ok=document.execCommand('copy')}catch{}t.remove();toast(ok?label+'をコピーしました':'コピーできませんでした。長押し・選択でコピーしてください。')}}));item.append(heading,line);creator.append(item)}
 footerCode('フレンドコード',window.HONNE_CONFIG.creatorFriendCode);footerCode('応援コード',window.HONNE_CONFIG.creatorSupportCode);cols.append(oper,creator);f.append(cols,updateLogPanel(),el('div','footer-note','コンパス本音掲示板は非公式ファンサイトです。掲載内容は投稿者個人の意見です。'));return f
}
function randomDetailNav(){
 const n=el('div','detail-nav random-detail-nav');
 const progress=getRandomProgress(posts,readRandomState(randomHistoryKey()));
 const prev=btn('← 前に表示した本音',null,'random-prev',goPreviousRandom);prev.disabled=previousRandomIndex()<0;
 const next=btn(progress.total>0&&progress.encountered===progress.total?'次の一周へ →':'次の未遭遇本音 →',null,'random-next',openRandomPost);next.disabled=!posts.length;
 n.append(prev,next);return n;
}
function renderDetail(id){const main=document.getElementById('main');const top=el('div','detail-top');const back=btn('一覧へ戻る','left','back',()=>{history.pushState(null,'',location.href.split('#')[0]);view=listView;render();window.scrollTo(0,0)});back.append(el('span','','一覧へ戻る'));top.append(back);main.append(top);const inRandom=!!activeRandomTrail();if(inRandom&&['sheet','csv','sample'].includes(source))main.append(randomHistoryPanel(true));const p=posts.find(x=>x.id===id);if(!p){const e=el('div','empty');e.append(el('strong','',source==='pending'?'本音を取得中…':source==='error'?'本音を取得できませんでした':'本音が見つかりません'),el('span','',source==='pending'?'しばらくお待ちください。':source==='error'?'再取得してください。':'指定の本音は存在しないか、掲載されていません。'));main.append(e);if(inRandom&&posts.length)main.append(randomDetailNav());return}main.append(makePost(p,true));if(REPORT_FORM_URL)main.append(publicLink('No.'+p.id+' の通報・削除依頼',REPORT_FORM_URL,'report-detail'));if(inRandom){main.append(randomDetailNav())}
 else{
  main.append(el('p','sequence-hint','番号順の移動（ランダム遭遇履歴には加算されません）'));
  const n=el('div','detail-nav sequence-nav'),i=posts.indexOf(p);
  for(const [label,j] of [['← 前の本音',i+1],['次の本音 →',i-1]]){const b=btn(label,null,'',()=>{history.pushState(null,'','#post-'+posts[j].id);render();window.scrollTo(0,0)});b.disabled=!posts[j];n.append(b)}main.append(n);
 }
}
function postDataNotice(){
 if(connectionError){
  const error=el('section','public-error');error.setAttribute('role','status');
  error.append(el('strong','','本音を取得できませんでした'),el('p','','原因：'+(postFetchProblem||'公開CSVを読み込めませんでした。')),btn('再読み込み',null,'import-btn',refreshSheet));return error;
 }
 if(postRowIssues.length){
  const warning=el('section','public-error post-row-warning');warning.setAttribute('role','status');
  warning.append(el('strong','','一部の投稿を読み込めませんでした'),el('p','',posts.length+'件の正常な本音を表示しています。入力不備のある '+postRowIssues.length+'行を除外しました。'));
  const details=el('details','post-row-details');details.append(el('summary','','管理人向け：入力を確認する行'));
  const list=el('ul','post-row-list');
  for(const r of postRowIssues.slice(0,100))list.append(el('li','',r.row+'行目：'+r.reason));
  details.append(list);if(postRowIssues.length>100)details.append(el('p','','ほか '+(postRowIssues.length-100)+'行。修正後に再読み込みしてください。'));
  warning.append(details,btn('再読み込み',null,'import-btn',refreshSheet));return warning;
 }
 return null;
}
function render(){const m=document.getElementById('main');m.replaceChildren();document.getElementById('count').textContent=posts.length+'件';document.getElementById('source-status').textContent=source==='sheet'?'現在の掲載数':source==='csv'?'端末内のCSV':source==='sample'?'架空サンプル':source==='pending'?'取得中':'取得できませんでした';const reload=document.getElementById('reload-posts');reload.disabled=loading;reload.textContent=loading?'取得中':'更新';
 document.getElementById('local-preview-tag').hidden=!LOCAL;
 if(LOCAL)m.append(importPanel());else{const notice=postDataNotice();if(notice)m.append(notice)}const match=location.hash.match(/^#post-(\d{4,})$/);if(match){if(view!=='detail')listView=view;view='detail';renderDetail(match[1])}else{if(view==='detail')view=listView;renderList()}if(['sheet','csv','sample'].includes(source)&&!activeRandomTrail())m.append(randomHistoryPanel());m.append(footer());renderNav()}
document.addEventListener('pointerdown',e=>{const area=document.querySelector('.search-area');if(area&&!area.contains(e.target)){const d=area.querySelector('.search-dropdown');if(d)d.hidden=true;area.querySelector('.search-open')?.setAttribute('aria-expanded','false')}});window.addEventListener('hashchange',()=>{render();window.scrollTo(0,0)});window.addEventListener('popstate',render);document.getElementById('brand').onclick=()=>{view='home';listView='home';search='';page=1;history.pushState(null,'',location.href.split('#')[0]);render();window.scrollTo(0,0)};
function wrapText(ctx,str,maxWidth){const lines=[];const segmenter=typeof Intl.Segmenter==='function'?new Intl.Segmenter('ja',{granularity:'grapheme'}):null;for(const raw of str.split('\n')){let line='';const seq=segmenter?Array.from(segmenter.segment(raw),x=>x.segment):Array.from(raw);for(const ch of seq){if(line&&ctx.measureText(line+ch).width>maxWidth){lines.push(line);line=ch}else line+=ch}lines.push(line)}return lines}
// 本音本文と任意の管理人コメントを独立した種類の行として配置する。
function shareImagePages(bodyLines,commentLines=[],perPage=21){
 const pages=[];
 for(let i=0;i<bodyLines.length;i+=perPage)pages.push(bodyLines.slice(i,i+perPage).map(text=>({kind:'body',text})));
 if(!pages.length)pages.push([]);
 let offset=0;
 while(offset<commentLines.length){
  let page=pages[pages.length-1],room=perPage-page.length;
  // 自我の見出しだけが前の画像に残らないようにする。
  if(room<2){page=[];pages.push(page);room=perPage}
  page.push({kind:'egoHeading',text:offset===0?'管理人の自我':'管理人の自我（続き）'});
  const take=commentLines.slice(offset,offset+room-1);
  page.push(...take.map(text=>({kind:'ego',text})));
  offset+=take.length;
 }
 return pages;
}
function generateImages(p,includeEgo=false){
 const W=960,pad=62,lineH=49,font='32px system-ui, "Noto Sans JP", Meiryo, sans-serif',egoFont='28px system-ui, "Noto Sans JP", Meiryo, sans-serif';
 const scratch=document.createElement('canvas'),c=scratch.getContext('2d');
 c.font=font;const lines=wrapText(c,p.body,W-2*pad);
 let egoLines=[];
 if(includeEgo&&String(p.comment||'').trim()){c.font=egoFont;egoLines=wrapText(c,p.comment,W-2*pad)}
 const pages=shareImagePages(lines,egoLines);
 return pages.map((page,i)=>{
  const cv=document.createElement('canvas');cv.width=W;cv.height=Math.max(490,200+page.length*lineH+104);const ctx=cv.getContext('2d');
  ctx.fillStyle='#fff';ctx.fillRect(0,0,W,cv.height);ctx.fillStyle='#16796e';ctx.fillRect(0,0,12,cv.height);
  ctx.fillStyle='#16796e';ctx.font='bold 25px system-ui, Meiryo, sans-serif';ctx.fillText('コンパス本音bot',pad,70);
  ctx.fillStyle='#667085';ctx.font='22px system-ui, Meiryo, sans-serif';ctx.fillText('No.'+p.id+'  /  '+p.date,pad,106);
  ctx.strokeStyle='#e3e7ec';ctx.beginPath();ctx.moveTo(pad,132);ctx.lineTo(W-pad,132);ctx.stroke();
  page.forEach((line,j)=>{
   const y=186+j*lineH;
   if(line.kind==='egoHeading'){
    ctx.strokeStyle='#b7d7d1';ctx.beginPath();ctx.moveTo(pad,y-34);ctx.lineTo(W-pad,y-34);ctx.stroke();
    ctx.fillStyle='#16796e';ctx.font='bold 24px system-ui, "Noto Sans JP", Meiryo, sans-serif';
   }else if(line.kind==='ego'){ctx.fillStyle='#475467';ctx.font=egoFont}
   else{ctx.fillStyle='#1f2937';ctx.font=font}
   ctx.fillText(line.text,pad,y);
  });
  ctx.strokeStyle='#e3e7ec';ctx.beginPath();ctx.moveTo(pad,cv.height-100);ctx.lineTo(W-pad,cv.height-100);ctx.stroke();
  ctx.fillStyle='#667085';ctx.font='21px system-ui, Meiryo, sans-serif';ctx.fillText((LOCAL?'コンパス本音掲示板 ｜ 架空サンプル':'コンパス本音掲示板')+(pages.length>1?'  '+(i+1)+'/'+pages.length:''),pad,cv.height-57);return cv
 });
}
const dialog=document.getElementById('share-dialog');document.getElementById('close-modal').innerHTML=icon('close');document.getElementById('close-modal').onclick=()=>dialog.close();
const shareEgo=document.getElementById('share-ego'),nativeShareButton=document.getElementById('native-share-img'),downloadButton=document.getElementById('download-img');
let shareAssets=[];
function includesShareEgo(){return !!(sharePost&&String(sharePost.comment||'').trim()&&shareEgo.checked)}
function releaseShareAssets(){
 for(const a of shareAssets)if(a.objectUrl)try{URL.revokeObjectURL(a.url)}catch{}
 shareAssets=[];
}
function createShareAsset(canvas,name){
 const dataUrl=canvas.toDataURL('image/png');
 let file=null,url=dataUrl,objectUrl=false;
 // Fileを先に用意しておく。共有ボタンのクリック中に非同期の画像変換をしない。
 try{
  const binary=atob(dataUrl.slice(dataUrl.indexOf(',')+1)),bytes=new Uint8Array(binary.length);
  for(let i=0;i<binary.length;i++)bytes[i]=binary.charCodeAt(i);
  file=new File([bytes],name,{type:'image/png'});
  if(typeof URL.createObjectURL==='function'){url=URL.createObjectURL(file);objectUrl=true}
 }catch{}
 return {name,dataUrl,url,objectUrl,file,width:canvas.width,height:canvas.height};
}
function canShareAssets(assets){
 if(!assets.length||assets.some(a=>!a.file)||typeof navigator.share!=='function'||typeof navigator.canShare!=='function')return false;
 try{return navigator.canShare({files:assets.map(a=>a.file)})}catch{return false}
}
function shareNativeImages(assets){
 if(!canShareAssets(assets)){toast('共有メニューを利用できません。画像の長押し、またはファイル保存をお試しください。');return}
 const onError=e=>{if(e?.name!=='AbortError')toast('共有メニューで保存できない場合は、画像の長押しをお試しください。')};
 // ユーザーが押した瞬間に、画像ファイルだけを端末の共有機能に渡す。自動投稿しない。
 try{Promise.resolve(navigator.share({files:assets.map(a=>a.file)})).catch(onError)}catch(e){onError(e)}
}
function refreshSharePreview(){
 if(!sharePost)return;
 const include=includesShareEgo(),preview=document.getElementById('preview');
 releaseShareAssets();
 shareCanvases=generateImages(sharePost,include);
 shareAssets=shareCanvases.map((cv,i)=>createShareAsset(cv,'honne-'+sharePost.id+(include?'-with-ego':'')+'-'+(i+1)+'.png'));
 preview.replaceChildren();
 for(const [i,asset] of shareAssets.entries()){
  const item=el('div','share-image-item'),img=el('img','share-image');
  img.src=asset.url;img.alt='共有用画像 '+(i+1)+' / '+shareAssets.length+'枚';img.width=asset.width;img.height=asset.height;
  item.append(img);
  if(shareAssets.length>1&&canShareAssets([asset]))item.append(btn((i+1)+'枚目を保存・共有',null,'single-image-share',()=>shareNativeImages([asset])));
  preview.append(item);
 }
 const canNative=canShareAssets(shareAssets);
 nativeShareButton.hidden=!canNative;
 downloadButton.classList.toggle('primary',!canNative);
 const anyNative=shareAssets.some(a=>canShareAssets([a]));
 document.getElementById('img-note').textContent='画像 '+shareAssets.length+'枚 ｜ '+(include?'自我を含む':'本音のみ');
 document.getElementById('save-help').textContent=canNative
  ?'スマホでは「写真に保存・共有」から端末の共有メニューを開けます。保存項目がある場合は選択してください。Android・パソコンでは「ファイルに保存」も利用できます。詳しい手順は下の端末別案内をご覧ください。'
  :anyNative
   ?'各画像の下にある「○枚目を保存・共有」を押すと、対応端末の共有メニューから保存できます。まとめて保存できない場合は一枚ずつ操作するか、「ファイルに保存」を使ってください。'
   :'このブラウザでは端末の共有ボタンを利用できません。「ファイルに保存」を押してください。スマホでは上の画像の長押し、パソコンでは画像の右クリックから保存できる場合もあります。';
}
nativeShareButton.onclick=()=>shareNativeImages(shareAssets);
shareEgo.addEventListener('change',refreshSharePreview);
function openShare(p){
 sharePost=p;shareEgo.checked=false;
 document.getElementById('share-ego-option').hidden=!String(p.comment||'').trim();
 refreshSharePreview();dialog.showModal();
}
downloadButton.onclick=()=>{for(const asset of shareAssets){const a=el('a');a.download=asset.name;a.href=asset.dataUrl;a.click()}toast('ファイルの保存処理を開始しました')};
dialog.addEventListener('close',()=>{releaseShareAssets();shareCanvases=[];document.getElementById('preview').replaceChildren();sharePost=null});
document.getElementById('copy-local-link').onclick=()=>copyText(localLink(sharePost.id));document.getElementById('open-fixed-x').onclick=()=>window.open(FIXED_X_URL,'_blank','noopener,noreferrer');
function quoteTestIntent(id,href=location.href,fixed=FIXED_X_URL){const intent=new URL('https://x.com/intent/tweet');intent.searchParams.set('text',localLink(id,href));intent.searchParams.set('url',fixed);return intent.href}
document.getElementById('open-x-intent').onclick=()=>{if(LOCAL||source!=='sheet'||!sharePost){toast('公開ページで取得した本音のみ共有できます。');return}window.open(quoteTestIntent(sharePost.id),'_blank','noopener,noreferrer')};
document.getElementById('reload-posts').onclick=()=>{refreshSheet();if(deletionOpen&&!LOCAL)refreshDeletions()};
render();if(location.protocol!=='file:')refreshSheet();