(()=>{"use strict";const root=document.documentElement,picker=document.getElementById("locale-picker"),nav=document.querySelector(".site-nav"),toggle=document.querySelector(".menu-toggle");const supported=["en","zh-Hant","zh-Hans"];function locale(l){return supported.includes(l)?l:"en"}function apply(l,save){l=locale(l);root.lang=l;if(picker)picker.value=l;if(save){try{localStorage.setItem("shiba-corporate-lang",l);localStorage.setItem("shiba-lang",l==="zh-Hans"?"zh-Hant":l);const u=new URL(location.href);u.searchParams.set("lang",l);history.replaceState(null,"",u)}catch(e){}}}apply(root.lang,false);picker?.addEventListener("change",()=>apply(picker.value,true));function close(){nav?.classList.remove("menu-open");toggle?.setAttribute("aria-expanded","false")}toggle?.addEventListener("click",()=>{const open=nav.classList.toggle("menu-open");toggle.setAttribute("aria-expanded",String(open))});document.addEventListener("keydown",e=>{if(e.key==="Escape")close()});document.querySelectorAll("#primary-nav a").forEach(a=>a.addEventListener("click",close));window.matchMedia("(min-width:901px)").addEventListener?.("change",close);document.querySelectorAll(".stack-list details").forEach(d=>d.addEventListener("toggle",()=>{if(d.open)d.parentElement.querySelectorAll("details").forEach(other=>{if(other!==d)other.open=false})}));})();const tabs=[...document.querySelectorAll('.deck button')], panels=document.querySelectorAll('.scene');
tabs.forEach((tab,i)=>tab.onclick=()=>tabs.forEach((button,j)=>{button.setAttribute('aria-pressed',i===j);panels[j].hidden=i!==j}));
document.querySelectorAll('[data-filter]').forEach(el=>el.onclick=()=>{
 document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',b===el));
 document.querySelectorAll('[data-kind]').forEach(a=>a.hidden=el.dataset.filter!=='all'&&el.dataset.filter!==a.dataset.kind);
});
const viewer=document.querySelector('#viewer');
if(viewer){
 const stage=viewer.querySelector('div');
 viewer.querySelector('.dismiss').onclick=()=>viewer.close();
 viewer.onclick=e=>{if(e.target===viewer)viewer.close()};
 viewer.onclose=()=>{stage.replaceChildren();document.body.style.overflow=''};
 document.querySelectorAll('[data-film],[data-still]').forEach(b=>b.onclick=()=>{
 const film=b.dataset.film;
 const elem=document.createElement(film?'video':'img');
 if(film){elem.controls=true;elem.playsInline=true;elem.autoplay=true;elem.src='/work/'+film+'.mp4'}
 else{elem.src=b.dataset.still;elem.alt=b.getAttribute('aria-label')}
 stage.replaceChildren(elem);viewer.showModal();document.body.style.overflow='hidden'
 });
}
