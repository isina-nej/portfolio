const b=document.getElementById('lang');let fa=false;
b.onclick=()=>{fa=!fa;document.body.classList.toggle('fa',fa);document.documentElement.lang=fa?'fa':'en';b.textContent=fa?'English':'فارسی';
document.querySelectorAll('[data-en]').forEach(e=>e.textContent=fa?e.dataset.fa:e.dataset.en);};
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.animate([{opacity:0,transform:'translateY(18px)'},{opacity:1,transform:'none'}],{duration:600,easing:'ease-out',fill:'both'});io.unobserve(e.target)}}),{threshold:.1});
document.querySelectorAll('section,article').forEach(e=>io.observe(e));
