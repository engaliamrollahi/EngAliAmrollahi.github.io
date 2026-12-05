(() => {
  const $ = (s, root=document) => root.querySelector(s);
  const $$ = (s, root=document) => [...root.querySelectorAll(s)];
  const html = document.documentElement;
  const toast = (message) => { const el=$("#toast"); if(!el)return; el.textContent=message; el.classList.add("show"); clearTimeout(toast.timer); toast.timer=setTimeout(()=>el.classList.remove("show"),2400); };
  let lang = localStorage.getItem("site-language") || "fa";
  let theme = localStorage.getItem("site-theme") || "dark";
  function applyLanguage(next) {
    lang = next; html.lang=lang; html.dir=lang==="fa"?"rtl":"ltr";
    $$("[data-fa][data-en]").forEach(el=>{el.textContent=el.dataset[lang];});
    $$("[data-fa-placeholder][data-en-placeholder]").forEach(el=>{el.placeholder=el.dataset[lang+"Placeholder"];});
    $("#flag").textContent=lang==="fa"?"🇮🇷":"🇺🇸";
    $("#langLabel").textContent=lang==="fa"?"EN":"فا";
    document.title=lang==="fa"?"علی امراللهی | مهندس برق و پژوهشگر":"Ali Amrollahi | Electrical Engineer & Researcher";
    localStorage.setItem("site-language",lang);
  }
  function applyTheme(next) {
    theme=next; document.body.classList.toggle("light",theme==="light");
    $("#themeIcon").textContent=theme==="dark"?"☾":"☀";
    localStorage.setItem("site-theme",theme);
  }
  $("#langToggle")?.addEventListener("click",()=>applyLanguage(lang==="fa"?"en":"fa"));
  $("#themeToggle")?.addEventListener("click",()=>applyTheme(theme==="dark"?"light":"dark"));
  $("#mobileMenu")?.addEventListener("click",()=>$("#nav")?.classList.toggle("open"));
  $$("#nav a").forEach(a=>a.addEventListener("click",()=>$("#nav")?.classList.remove("open")));
  $("#year").textContent=new Date().getFullYear();
  const observer = "IntersectionObserver" in window ? new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("in-view");observer.unobserve(entry.target);}}),{threshold:.12}) : null;
  $$(".reveal").forEach((el,i)=>{el.style.transitionDelay=(i%4)*90+"ms"; if(observer)observer.observe(el);else el.classList.add("in-view");});
  const topBtn=$("#toTop");
  window.addEventListener("scroll",()=>topBtn?.classList.toggle("visible",window.scrollY>420),{passive:true});
  topBtn?.addEventListener("click",()=>window.scrollTo({top:0,behavior:"smooth"}));
  // Client-side search works without a server or PHP.
  $("#searchInput")?.addEventListener("keydown",e=>{
    if(e.key!=="Enter")return;
    const query=e.currentTarget.value.trim().toLocaleLowerCase();
    if(!query)return;
    const searchable=$$("main h1, main h2, main h3, main p, main a");
    const match=searchable.find(el=>el.textContent.toLocaleLowerCase().includes(query));
    if(match){match.scrollIntoView({behavior:"smooth",block:"center"});match.animate([{backgroundColor:"#078bff44"},{backgroundColor:"transparent"}],{duration:1300});}
    else toast(lang==="fa"?"موردی پیدا نشد؛ عبارت دیگری را امتحان کنید.":"No match found. Try another phrase.");
  });
  // Mailto composition: no backend needed; opens the visitor's configured mail app.
  const contactLink=$('.contact-strip .btn');
  contactLink?.addEventListener("click",e=>{
    if(contactLink.getAttribute("href")==="mailto:"){
      e.preventDefault(); toast(lang==="fa"?"برای فعال‌سازی تماس، ایمیل واقعی را در index.html وارد کنید.":"Add your real email address to index.html to enable contact.");
    }
  });
  applyLanguage(lang);applyTheme(theme);
})();