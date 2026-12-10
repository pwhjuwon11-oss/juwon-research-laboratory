// JRL Research Notes — notes/index.json 의 목록을 읽고, 각 마크다운 파일을 불러와 보여줍니다.
const progress=document.getElementById("progress");
window.addEventListener("scroll",()=>{const h=document.documentElement.scrollHeight-innerHeight;progress.style.width=(h>0?scrollY/h*100:0)+"%"});

const esc=s=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
function inline(s){
  return esc(s)
    .replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g,(m,a,src)=>`<img src="${src.startsWith("http")||src.startsWith("/")?src:"notes/"+src}" alt="${a}" loading="lazy">`)
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g,'<a href="$2" target="_blank" rel="noopener">$1</a>')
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
let notes=[],current="ALL";
function render(){
  const shown=notes.filter(n=>current==="ALL"||n.project===current);
  list.innerHTML=shown.length?"":'<p class="notes-empty">아직 등록된 연구노트가 없습니다.</p>';
  shown.forEach(n=>{
    const el=document.createElement("article");el.className="note";el.id=n.slug;
    el.innerHTML=`<div class="note-meta"><time>${esc(n.date)}</time>${n.project?`<span class="project">${esc(n.project)}</span>`:""}</div>
      <h3>${esc(n.title)}</h3>${n.summary?`<p class="note-summary">${esc(n.summary)}</p>`:""}
      <div class="note-body">${markdown(n.body)}</div><button class="note-toggle">READ NOTE ↓</button>`;
    const t=()=>{el.classList.toggle("open");el.querySelector(".note-toggle").textContent=el.classList.contains("open")?"CLOSE ↑":"READ NOTE ↓"};
    el.querySelector("h3").onclick=t;el.querySelector(".note-toggle").onclick=t;
    list.appendChild(el);
  });
  if(location.hash){const t=document.getElementById(location.hash.slice(1));if(t&&!t.classList.contains("open")){t.querySelector(".note-toggle").click();t.scrollIntoView()}}
}
function renderFilter(){
  const projects=["ALL",...new Set(notes.map(n=>n.project).filter(Boolean))];
  filter.innerHTML="";
  projects.forEach(p=>{const b=document.createElement("button");b.textContent=p==="ALL"?"전체":p;b.className=p===current?"active":"";
    b.onclick=()=>{current=p;renderFilter();render()};filter.appendChild(b)});
}
fetch("notes/index.json").then(r=>r.json()).then(files=>Promise.all(files.map(f=>fetch("notes/"+f).then(r=>r.text()).then(t=>{
  const {meta,body}=parse(t);return {slug:f.replace(/\.md$/,""),date:meta.date||"",title:meta.title||f,project:meta.project||"",summary:meta.summary||"",body};
})))).then(all=>{notes=all.sort((a,b)=>b.date.localeCompare(a.date));renderFilter();render()})
.catch(()=>{list.innerHTML='<p class="notes-empty">연구노트를 불러오지 못했습니다. (로컬에서 열 때는 간단한 웹 서버가 필요합니다: <code>python3 -m http.server</code>)</p>'});
