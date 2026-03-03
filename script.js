/* ============================================================
   NEXOVA CONSULTING — main.js
   ============================================================
   01. Hamburger / Mobile Nav Toggle
   02. Mobile Accordion Submenus   (tsub)
   03. Scroll Reveal               (IntersectionObserver)
   ============================================================ */

/* --- 01. HAMBURGER / MOBILE NAV TOGGLE --- */
const hbg=document.getElementById('hbg'),mn=document.getElementById('mobNav');let no=false;
hbg.addEventListener('click',()=>{no=!no;mn.classList.toggle('open',no);const s=hbg.querySelectorAll('span');if(no){s[0].style.transform='rotate(45deg) translate(5px,5px)';s[1].style.opacity='0';s[2].style.transform='rotate(-45deg) translate(5px,-5px)'}else{s.forEach(x=>{x.style.transform='';x.style.opacity=''})}});
/* --- 02. MOBILE ACCORDION SUBMENUS (called via onclick="tsub('id')") --- */
function tsub(id){const s=document.getElementById(id),o=s.classList.contains('open');document.querySelectorAll('.mob-sub').forEach(x=>x.classList.remove('open'));if(!o)s.classList.add('open')}
const obs=new IntersectionObserver(e=>{e.forEach(x=>{if(x.isIntersecting)x.target.classList.add('visible')})},{threshold:.1,rootMargin:'0px 0px -30px 0px'});
document.querySelectorAll('.reveal').forEach(el=>obs.observe(el));