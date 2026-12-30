(function(){
const $=s=>document.querySelector(s),K='belash-zgoda';
const czytaj=()=>{try{return localStorage.getItem(K)}catch(e){return null}},zapisz=v=>{try{localStorage.setItem(K,v)}catch(e){}};
// menu
const b=$('#burger'),n=$('#nav');
const menu=o=>{b.setAttribute('aria-expanded',o);n.classList.toggle('on',o)};
b.addEventListener('click',()=>menu(b.getAttribute('aria-expanded')!=='true'));
n.addEventListener('click',e=>{if(e.target.closest('a'))menu(false)});
document.addEventListener('click',e=>{if(!e.target.closest('#hd'))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
let y0=0;addEventListener('scroll',()=>{if(n.classList.contains('on')){if(Math.abs(scrollY-y0)>60)menu(false)}else y0=scrollY},{passive:true});
// zgoda i mapa
const c=$('#cookies'),m=$('#mapa');let stara=m&&m.innerHTML;
const mapa=()=>{if(!m||m.querySelector('iframe'))return;const f=document.createElement('iframe');f.title='Mapa dojazdu do BE LASH';f.loading='lazy';f.src='https://www.google.com/maps?q=Franciszka+Marii+Lanciego+16,+02-792+Warszawa&z=16&output=embed';m.replaceChildren(f)};
const przycisk=()=>{const p=$('#pokaz');if(p)p.addEventListener('click',()=>{zapisz('1');c.hidden=true;mapa()})};przycisk();
if(czytaj()==='1')mapa();
c.addEventListener('click',e=>{const z=e.target.dataset.z;if(!z)return;zapisz(z);c.hidden=true;if(z==='1')mapa();else if(m&&m.querySelector('iframe')){m.innerHTML=stara;przycisk()}});
$('#ustaw').addEventListener('click',()=>{c.hidden=false;c.querySelector('button').focus()});
// cennik na telefonie startuje zwiniety
if(innerWidth<700)document.querySelectorAll('details[open]').forEach(x=>x.open=false);
// przewijanie stylizacji
const r=$('#rail');
if(r)document.querySelectorAll('.str button').forEach(x=>x.addEventListener('click',()=>r.scrollBy({left:x.dataset.k*(r.firstElementChild.offsetWidth+20)*2,behavior:'smooth'})));
// dolny pasek dopiero za pierwszym ekranem
const h=$('.hero .btn'),ps=$('#pasek');
if(h&&ps&&'IntersectionObserver'in window)new IntersectionObserver(e=>ps.classList.toggle('on',!e[0].isIntersecting&&e[0].boundingClientRect.top<0)).observe(h);
// powiekszanie zdjec
const d=$('#lb');if(!d)return;
const im=d.querySelector('img'),op=d.querySelector('p');let g=[],i=0,sx=null;
const pokaz=k=>{i=(k+g.length)%g.length;im.src=g[i].href;im.alt=op.textContent=g[i].dataset.alt};
document.querySelectorAll('a.zoom').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();g=[...a.closest('section').querySelectorAll('a.zoom')];pokaz(g.indexOf(a));d.showModal()}));
d.querySelector('.po').onclick=()=>pokaz(i-1);d.querySelector('.na').onclick=()=>pokaz(i+1);d.querySelector('.x').onclick=()=>d.close();
d.addEventListener('click',e=>{if(e.target===d)d.close()});
d.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')pokaz(i-1);if(e.key==='ArrowRight')pokaz(i+1)});
d.addEventListener('pointerdown',e=>{sx=e.clientX});d.addEventListener('pointerup',e=>{if(sx===null)return;const x=e.clientX-sx;sx=null;if(Math.abs(x)>45)pokaz(i+(x<0?1:-1))});
im.addEventListener('dragstart',e=>e.preventDefault());
})();
