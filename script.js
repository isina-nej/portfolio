const T={
en:{skip:"Skip to content",navWork:"Work",navExp:"Experience",navSkills:"Skills",navContact:"Contact",avail:"Available for hire — Remote / Relocation",loc:"Ahvaz, Iran · Full-Stack & Mobile Engineer",h1a:"Software,",h1b:"carefully built.",lead:"I'm Sina Nejadhoseini, co-founder & tech lead at Nodia. I design, build and deploy complete products — web platforms, Flutter apps and AI automation that employers can ship with confidence.",hire:"Hire me →",hire2:"Hire me →",resume:"Download résumé ↓",resume2:"Résumé ↓",s1:"years leading products",s2:"automated tests shipped",s3:"PRs on one platform",s4:"AI tools in open source",workMeta:"Selected work",workH:"Projects with outcomes",expMeta:"Experience",expH:"Nodia — Co-founder & Tech Lead",expP:"Since 2024, leading a team of three. End-to-end ownership: product, architecture, code review, deployment on Linux/Docker. BSc Computer Engineering, Khatam al-Anbia University of Behbahan, 2021–2025.",langP:"Persian native · Arabic comprehension · English basic, improving daily.",skMeta:"Expertise",skH:"Skills employers ask for",next:"Your next hire?",talk:"Let's talk"},
fa:{skip:"رفتن به محتوا",navWork:"پروژه‌ها",navExp:"تجربه",navSkills:"مهارت‌ها",navContact:"تماس",avail:"آماده همکاری — ریموت / جابه‌جایی",loc:"اهواز، ایران · مهندس فول‌استک و موبایل",h1a:"نرم‌افزار،",h1b:"با دقت ساخته‌شده.",lead:"من سینا نژادحسینی‌ام، هم‌بنیان‌گذار و لید فنی نودیا. محصول کامل طراحی، توسعه و منتشر می‌کنم؛ پلتفرم وب، اپ فلاتر و اتوماسیون هوش مصنوعی که کارفرما با خیال راحت عرضه‌اش می‌کند.",hire:"استخدامم کن ←",hire2:"استخدامم کن ←",resume:"دانلود رزومه ↓",resume2:"رزومه ↓",s1:"سال رهبری محصول",s2:"تست خودکار منتشرشده",s3:"پول‌ریکوئست روی یک پلتفرم",s4:"ابزار AI متن‌باز",workMeta:"پروژه‌های منتخب",workH:"پروژه‌هایی با نتیجه واقعی",expMeta:"تجربه",expH:"نودیا — هم‌بنیان‌گذار و لید فنی",expP:"از ۲۰۲۴ رهبر تیم سه‌نفره‌ام. مالکیت کامل: محصول، معماری، ریویوی کد و انتشار روی لینوکس و داکر. کارشناسی مهندسی کامپیوتر، دانشگاه خاتم‌الانبیا بهبهان، ۱۴۰۰ تا ۱۴۰۴.",langP:"فارسی زبان مادری · درک عربی · انگلیسی پایه و در حال پیشرفت روزانه.",skMeta:"تخصص",skH:"مهارت‌هایی که کارفرما می‌خواهد",next:"استخدام بعدی شما؟",talk:"صحبت کنیم"}};
const P=[
{n:"Accessory AS",en:"Next.js e-commerce store, MariaDB + Docker, protected by 57 automated tests.",fa:"فروشگاه نکست‌جی‌اس با MariaDB و داکر، محافظت‌شده با ۵۷ تست خودکار.",tag:"57 tests"},
{n:"FireDNS",en:"Flutter DNS utility, bilingual RTL, live in production.",fa:"ابزار DNS فلاتری، دوزبانه و راست‌چین، زنده در محیط واقعی.",tag:"fire-dns.ir",url:"https://fire-dns.ir"},
{n:"NotTik",en:"Offline, privacy-first Android notification history. Flutter + Kotlin, zero telemetry.",fa:"تاریخچه اعلان آفلاین و حریم‌خصوصی‌محور اندروید؛ فلاتر و کاتلین، بدون ردیابی.",tag:"nottik.app",url:"https://nottik.app"},
{n:"Pishro Capital",en:"Fintech web platform refined through 59 pull requests.",fa:"پلتفرم وب فین‌تک که با ۵۹ پول‌ریکوئست بالغ شد.",tag:"59 PRs"},
{n:"claude-host-mcp",en:"Open-source MCP server: 24 controlled AI tools on Linux, with audit & approvals.",fa:"سرور MCP متن‌باز: ۲۴ ابزار کنترل‌شده هوش مصنوعی روی لینوکس با ممیزی و تأیید.",tag:"Open source"}];
const SKILLS=["Next.js","React","TypeScript","Node.js","Flutter","Dart","Python","FastAPI","PostgreSQL","Docker","Linux","AI Agents","MCP","n8n"];
let lang=localStorage.getItem("lang")||(navigator.language.startsWith("fa")?"fa":"en");
function render(){
 document.documentElement.lang=lang;document.documentElement.dir=lang==="fa"?"rtl":"ltr";
 document.querySelectorAll("[data-i]").forEach(e=>e.textContent=T[lang][e.dataset.i]||e.textContent);
 document.title=lang==="fa"?"سینا نژادحسینی — مهندس فول‌استک و موبایل":"Sina Nejadhoseini — Full-Stack & Mobile Engineer";
 const r=lang==="fa"?"../../portfolio-recode/resume-fa.pdf":"../../portfolio-recode/resume-en.pdf";
 resumeBtn.href=r;resumeBtn2.href=r;
 projects.innerHTML=P.map((p,i)=>`<article class="card reveal in"><span class="num">0${i+1}</span><h3>${p.url?`<a href="${p.url}" target="_blank" rel="noopener">${p.n}</a>`:p.n}</h3><p>${p[lang]}</p><span class="tag">${p.tag}</span></article>`).join("");
 chips.innerHTML=SKILLS.map(s=>`<li>${s}</li>`).join("");
 const seq=SKILLS.map(s=>`<span>${s} ✦</span>`).join("");track.innerHTML=seq+seq;
 localStorage.setItem("lang",lang);
}
langBtn=document.getElementById("lang");langBtn.onclick=()=>{lang=lang==="fa"?"en":"fa";nav.classList.remove("open");menu.setAttribute("aria-expanded","false");render()};
const nav=document.getElementById("nav"),menu=document.getElementById("menu");
menu.onclick=()=>{const o=nav.classList.toggle("open");menu.setAttribute("aria-expanded",o)};
nav.querySelectorAll("a").forEach(a=>a.onclick=()=>nav.classList.remove("open"));
addEventListener("scroll",()=>hdr.classList.toggle("scrolled",scrollY>10),{passive:true});
render();
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll(".reveal").forEach(e=>io.observe(e));
document.querySelectorAll("[data-count]").forEach(el=>{const end=+el.dataset.count;let v=0;const t=setInterval(()=>{v+=Math.max(1,Math.round(end/28));if(v>=end){v=end;clearInterval(t)}el.textContent=v+"+"},36)});
