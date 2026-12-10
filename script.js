const progress=document.getElementById("progress");
window.addEventListener("scroll",()=>{const h=document.documentElement.scrollHeight-innerHeight;progress.style.width=(scrollY/h*100)+"%"});

const drawer=document.getElementById("drawer"),shade=document.getElementById("shade");
function toggleDrawer(open){drawer.classList.toggle("open",open);shade.classList.toggle("show",open);drawer.setAttribute("aria-hidden",String(!open))}
document.getElementById("indexBtn").onclick=()=>toggleDrawer(true);
document.getElementById("closeDrawer").onclick=()=>toggleDrawer(false);
shade.onclick=()=>toggleDrawer(false);
drawer.querySelectorAll("a").forEach(a=>a.onclick=()=>toggleDrawer(false));

const revealObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add("visible")}),{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>revealObserver.observe(el));

document.querySelectorAll(".lang").forEach(btn=>btn.addEventListener("click",()=>{
  document.querySelectorAll(".lang").forEach(b=>b.classList.remove("active"));btn.classList.add("active");
  const lang=btn.dataset.lang; document.documentElement.lang=lang; localStorage.setItem("jrl-lang",lang);
  document.querySelectorAll("[data-ko][data-en]").forEach(el=>el.innerHTML=el.dataset[lang]);
}));
if(localStorage.getItem("jrl-lang")==="en"){const b=document.querySelector('.lang[data-lang="en"]');if(b)b.click()}

const modal=document.getElementById("modal");
function openModal(){modal.classList.add("open");modal.setAttribute("aria-hidden","false")}
function closeModal(){modal.classList.remove("open");modal.setAttribute("aria-hidden","true")}
document.querySelector(".zoomable").onclick=openModal;
document.querySelector(".open-note").onclick=openModal;
document.getElementById("closeModal").onclick=closeModal;
modal.addEventListener("click",e=>{if(e.target===modal)closeModal()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){closeModal();toggleDrawer(false)}});