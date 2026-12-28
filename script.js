const b=document.getElementById('lang');let fa=false;
b.onclick=()=>{fa=!fa;document.body.classList.toggle('fa',fa);document.documentElement.lang=fa?'fa':'en';b.textContent=fa?'English':'فارسی';
document.querySelectorAll('[data-en]').forEach(e=>e.textContent=fa?e.dataset.fa:e.dataset.en);};
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.animate([{opacity:0,transform:'translateY(18px)'},{opacity:1,transform:'none'}],{duration:600,easing:'ease-out',fill:'both'});io.unobserve(e.target)}}),{threshold:.1});
document.querySelectorAll('section,article').forEach(e=>io.observe(e));

const menu=document.getElementById('menu'),nav=document.getElementById('nav');
menu.onclick=()=>{const o=nav.classList.toggle('open');menu.setAttribute('aria-expanded',o);menu.textContent=o?'✕':'☰'};
nav.querySelectorAll('a').forEach(a=>a.onclick=()=>{nav.classList.remove('open');menu.textContent='☰'});
document.querySelectorAll('section,article').forEach((e,i)=>{e.classList.add('reveal');e.style.transitionDelay=(i%5)*60+'ms'});
const io2=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io2.unobserve(e.target)}}),{threshold:.08});
document.querySelectorAll('.reveal').forEach(e=>io2.observe(e));
