// JRL Research Notes — notes/index.json 의 목록을 읽고, 각 마크다운 파일을 불러와 보여줍니다.
const progress=document.getElementById("progress");
window.addEventListener("scroll",()=>{const h=document.documentElement.scrollHeight-innerHeight;progress.style.width=(h>0?scrollY/h*100:0)+"%"});

const esc=s=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
function inline(s){
  return esc(s)
    .replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g,(m,a,src)=>`<img src="${src.startsWith("http")||src.startsWith("/")?src:"notes/"+src}" alt="${a}" loading="lazy">`)
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g,(m,t,h)=>/^https?:/.test(h)?`<a href="${h}" target="_blank" rel="noopener">${t}</a>`:`<a href="${h}">${t}</a>`)
    .replace(/`([^`]+)`/g,"<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>")
    .replace(/\*([^*]+)\*/g,"<em>$1</em>");
}
function markdown(md){
  const lines=md.replace(/\r/g,"").split("\n"),out=[];let i=0;
  while(i<lines.length){
    const l=lines[i];
    if(!l.trim()){i++;continue}
    let m;
    if(m=l.trim().match(/^https?:\/\/(?:www\.)?(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w-]{11})\S*$/)){out.push(`<div class="video"><iframe src="https://www.youtube-nocookie.com/embed/${m[1]}" title="YouTube video" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe></div>`);i++;continue}
    if(m=l.match(/^(#{1,4})\s+(.*)/)){out.push(`<h${m[1].length+1}>${inline(m[2])}</h${m[1].length+1}>`);i++;continue}
    if(/^>\s?/.test(l)){const b=[];while(i<lines.length&&/^>\s?/.test(lines[i]))b.push(lines[i++].replace(/^>\s?/,""));out.push(`<blockquote>${inline(b.join(" "))}</blockquote>`);continue}
    if(/^\s*[-*]\s+/.test(l)){const b=[];while(i<lines.length&&/^\s*[-*]\s+/.test(lines[i]))b.push(`<li>${inline(lines[i++].replace(/^\s*[-*]\s+/,""))}</li>`);out.push(`<ul>${b.join("")}</ul>`);continue}
    if(/^\s*\d+[.)]\s+/.test(l)){const b=[];while(i<lines.length&&/^\s*\d+[.)]\s+/.test(lines[i]))b.push(`<li>${inline(lines[i++].replace(/^\s*\d+[.)]\s+/,""))}</li>`);out.push(`<ol>${b.join("")}</ol>`);continue}
    if(/^\|/.test(l)){const rows=[];while(i<lines.length&&/^\|/.test(lines[i]))rows.push(lines[i++]);
      const cells=r=>r.replace(/^\||\|$/g,"").split("|").map(c=>inline(c.trim()));
      const body=rows.filter((r,k)=>!(k===1&&/^[|\s:-]+$/.test(r)));
      out.push("<table>"+body.map((r,k)=>"<tr>"+cells(r).map(c=>k===0?`<th>${c}</th>`:`<td>${c}</td>`).join("")+"</tr>").join("")+"</table>");continue}
    const p=[];while(i<lines.length&&lines[i].trim()&&!/^(#{1,4}\s|>|\s*[-*]\s|\s*\d+[.)]\s|\|)/.test(lines[i]))p.push(lines[i++]);
    out.push(`<p>${inline(p.join(" "))}</p>`);
  }
  return out.join("\n");
}
function parse(text){
  const meta={};let body=text;
  const m=text.match(/^---\n([\s\S]*?)\n---\n?/);
  if(m){m[1].split("\n").forEach(r=>{const k=r.indexOf(":");if(k>0)meta[r.slice(0,k).trim()]=r.slice(k+1).trim().replace(/^["']|["']$/g,"")});body=text.slice(m[0].length)}
  return {meta,body};
}

const list=document.getElementById("notes"),filter=document.getElementById("filter");
const T={ko:{all:"전체",empty:"아직 등록된 연구노트가 없습니다.",fail:"연구노트를 불러오지 못했습니다.",only:"이 노트는 아직 한국어로만 작성되어 있습니다.",read:"READ NOTE ↓",close:"CLOSE ↑"},
         en:{all:"All",empty:"No research notes yet.",fail:"Could not load the research notes.",only:"This note is available in Korean only for now.",read:"READ NOTE ↓",close:"CLOSE ↑"}};
let notes=[],current="ALL",lang=(new URLSearchParams(location.search).get("lang")||localStorage.getItem("jrl-lang"))==="en"?"en":"ko";
const view=n=>lang==="en"&&n.en?n.en:n.ko;
function render(){
  if(!list)return;
  const t=T[lang],shown=notes.filter(n=>current==="ALL"||n.key===current),open=new Set([...list.querySelectorAll(".note.open")].map(e=>e.id));
  list.innerHTML=shown.length?"":`<p class="notes-empty">${t.empty}</p>`;
  shown.forEach(n=>{
    const v=view(n),el=document.createElement("article");el.className="note";el.id=n.slug;
    const only=lang==="en"&&!n.en?`<p class="note-only">${t.only}</p>`:"";
    el.innerHTML=`<div class="note-meta"><time>${esc(v.date)}</time>${v.project?`<span class="project">${esc(v.project)}</span>`:""}${n.awards.map(a=>`<span class="award">🏆 ${esc(a[lang])}</span>`).join("")}</div>
      <h3>${esc(v.title)}</h3>${v.summary?`<p class="note-summary">${esc(v.summary)}</p>`:""}
      <div class="note-body">${only}${markdown(v.body)}</div><button class="note-toggle">${t.read}</button>`;
    const btn=el.querySelector(".note-toggle"),tg=()=>{el.classList.toggle("open");btn.textContent=el.classList.contains("open")?t.close:t.read};
    el.querySelector("h3").onclick=tg;btn.onclick=tg;
    if(open.has(n.slug))tg();
    list.appendChild(el);
  });
}
function renderFilter(){
  if(!filter)return;
  filter.innerHTML="";
  const keys=["ALL",...new Set(notes.map(n=>n.key).filter(Boolean))];
  keys.forEach(k=>{const b=document.createElement("button");
    b.textContent=k==="ALL"?T[lang].all:view(notes.find(n=>n.key===k)).project;b.className=k===current?"active":"";
    b.onclick=()=>{current=k;renderFilter();render()};filter.appendChild(b)});
}
let awards=[],media=[];
const mediaBox=document.getElementById("media"),mediaList=document.getElementById("mediaList");
const ytId=u=>(u.match(/(?:youtu\.be\/|v=)([\w-]{11})/)||[])[1];
function renderMedia(){
  if(!mediaBox)return;
  mediaBox.hidden=!media.length;
  mediaList.innerHTML=media.map(m=>`<figure><div class="video"><iframe src="https://www.youtube-nocookie.com/embed/${ytId(m.url)}${m.start?`?start=${+m.start}`:""}" title="${esc(m[lang])}" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe></div><figcaption>${m.year?`<time>${esc(m.year.split(" · ")[lang==="en"?1:0]||m.year)}</time>`:""}${esc(m[lang])}</figcaption></figure>`).join("");
}
const awardBox=document.getElementById("awards"),awardList=document.getElementById("awardList");
function renderAwards(){
  if(!awardBox)return;
  awardBox.hidden=!awards.length;
  awardList.innerHTML=awards.map(a=>`<li><time>${esc(a.year)}</time><span>${a.note?`<a href="notes.html#${a.note}">${esc(a[lang])}</a>`:esc(a[lang])}${a.note?` <small>· ${esc(view(notes.find(n=>n.slug===a.note)||{ko:{project:""}}).project)}</small>`:a.for?` <small>· ${esc(a.for[lang])}</small>`:""}</span></li>`).join("");
}
let books=[];
const bookList=document.getElementById("bookList");
const BT={ko:{soon:"출판 예정",toc:"목차",buy:"YES24에서 보기"},en:{soon:"Coming soon",toc:"Contents",buy:"View on YES24"}};
function renderBooks(){
  if(!bookList)return;const t=BT[lang];
  bookList.innerHTML=books.map(b=>{const v=b[lang]||b.ko;return `<article class="book">
    <div class="book-cover">${b.cover?`<img src="notes/${b.cover}" alt="${esc(v.title)}">`:`<span>${esc(v.title)}</span>`}</div>
    <div class="book-info"><div class="note-meta"><time>${esc(b.date||"")}</time>${b.upcoming?`<span class="award">${t.soon}</span>`:""}${b.publisher?`<span>${esc(b.publisher)}</span>`:""}</div>
    <h3>${esc(v.title)}</h3>${v.subtitle?`<p class="book-sub">${esc(v.subtitle)}</p>`:""}
    <div class="note-body" style="display:block">${markdown(v.intro||"")}${v.toc&&v.toc.length?`<h4>${t.toc}</h4><ol class="toc">${v.toc.map(x=>`<li>${esc(x)}</li>`).join("")}</ol>`:""}</div>
    ${b.link?`<a class="book-link" href="${b.link}" target="_blank" rel="noopener">${t.buy} ↗</a>`:""}</div></article>`}).join("");
}
let reading=[],readCur="all";
const readList=document.getElementById("readList"),readFilter=document.getElementById("readFilter");
const RT={ko:{all:"전체",want:"읽고 싶음",reading:"읽는 중",done:"다 읽음",empty:"곧 책 목록이 올라옵니다."},en:{all:"All",want:"Want to read",reading:"Reading",done:"Finished",empty:"The list is coming soon."}};
function renderReading(){
  if(!readList)return;const t=RT[lang];
  readFilter.innerHTML=["all","want","reading","done"].map(s=>`<button class="${s===readCur?"active":""}" data-s="${s}">${t[s]} ${s==="all"?reading.length:reading.filter(b=>(b.status||"want")===s).length}</button>`).join("");
  readFilter.querySelectorAll("button").forEach(x=>x.onclick=()=>{readCur=x.dataset.s;renderReading()});
  const items=reading.filter(b=>readCur==="all"||(b.status||"want")===readCur);
  readList.innerHTML=items.length?items.map(b=>{const s=b.status||"want",why=b.why?(b.why[lang]||b.why.ko):"";const ttl=lang==="en"&&b.title_en?b.title_en:b.title;
    return `<li class="read-item"><div class="read-side">${b.cover?`<img src="notes/${b.cover}" alt="${esc(ttl)}" loading="lazy">`:""}<span class="read-status ${s}">${t[s]}</span></div><div><h3>${b.link?`<a href="${b.link}" target="_blank" rel="noopener">${esc(ttl)}</a>`:esc(ttl)}</h3>${b.author?`<p class="read-author">${esc(b.author)}</p>`:""}${why?`<p class="read-why">${esc(why)}</p>`:""}</div></li>`}).join(""):`<li class="notes-empty">${t.empty}</li>`;
}
let histData=[];
const historyList=document.getElementById("historyList");
const HT={ko:{tbd:"시기 확인 중",more:"자세히 ↗"},en:{tbd:"Date TBC",more:"More ↗"}};
function renderHistory(){
  if(!historyList)return;const t=HT[lang];
  historyList.innerHTML=histData.map(p=>`<section class="hist-period"><header><h3>${esc(p.period[lang])}</h3>${p.range?`<span>${p.range}</span>`:""}</header><ol>${p.items.map(it=>`<li class="hist-item ${it.tag||""}"><time class="${it.when?"":"tbd"}">${esc(it.when?it.when[lang]:t.tbd)}</time><p>${esc(it[lang]||it.ko)}${it.link?` <a href="${it.link}">${t.more}</a>`:""}</p></li>`).join("")}</ol></section>`).join("");
}
function setLang(l){
  lang=l;localStorage.setItem("jrl-lang",l);document.documentElement.lang=l;
  document.querySelectorAll(".lang").forEach(b=>b.classList.toggle("active",b.dataset.lang===l));
  document.querySelectorAll("[data-ko][data-en]").forEach(el=>el.innerHTML=el.dataset[l]);
  if(notes.length){renderFilter();render()}
  if(awards.length)renderAwards();
  if(media.length)renderMedia();
  if(books.length)renderBooks();
  renderReading();
  renderHistory();
}
document.querySelectorAll(".lang").forEach(b=>b.onclick=()=>setLang(b.dataset.lang));
setLang(lang);
const load=f=>fetch("notes/"+f).then(r=>r.ok?r.text():null).then(t=>{if(!t)return null;const {meta,body}=parse(t);
  return {date:meta.date||"",title:meta.title||f,project:meta.project||"",summary:meta.summary||"",body}}).catch(()=>null);
fetch("notes/history.json").then(r=>r.ok?r.json():[]).catch(()=>[]).then(h=>{histData=h;renderHistory()});
fetch("notes/reading.json").then(r=>r.ok?r.json():[]).catch(()=>[]).then(b=>{reading=b;renderReading()});
fetch("notes/books.json").then(r=>r.ok?r.json():[]).catch(()=>[]).then(b=>{books=b;renderBooks()});
fetch("notes/media.json").then(r=>r.ok?r.json():[]).catch(()=>[]).then(m=>{media=m;renderMedia();return fetch("notes/awards.json")}).then(r=>r.ok?r.json():[]).catch(()=>[]).then(a=>{awards=a;return fetch("notes/index.json")}).then(r=>r.json()).then(files=>Promise.all(files.map(f=>Promise.all([load(f),load(f.replace(/\.md$/,".en.md"))])
  .then(([ko,en])=>({slug:f.replace(/\.md$/,""),key:ko.project,date:ko.date,ko,en,awards:[]})))))
.then(all=>{notes=all.sort((a,b)=>b.date.localeCompare(a.date));
  awards.forEach(a=>{const n=notes.find(n=>n.slug===a.note);if(n)n.awards.push(a)});renderAwards();renderFilter();render();
  openHash()})
.catch(()=>{if(list)list.innerHTML=`<p class="notes-empty">${T[lang].fail}</p>`});
function openHash(){if(!location.hash)return;const el=document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if(!el)return;if(el.classList.contains("note")&&!el.classList.contains("open"))el.querySelector(".note-toggle").click();el.scrollIntoView()}
if(list)window.addEventListener("hashchange",()=>{current="ALL";renderFilter();render();openHash()});
