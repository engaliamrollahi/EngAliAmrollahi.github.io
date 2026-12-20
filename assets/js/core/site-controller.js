/* ==========================================================
   راه‌اندازی سایت: ترجمه، پوسته، منوی موبایل، انیمیشن و داده‌ها
   ========================================================== */
(() => {
  'use strict';
  // اطلاعات پروژه‌ها؛ آیکون‌ها همگی محلی هستند و بدون اینترنت نمایش داده می‌شوند.
  // فهرست پروژه‌ها: برای افزودن پروژه، یک شیء جدید با عنوان فارسی و انگلیسی به این آرایه اضافه کنید.
  const projects = [
    {icon:'chadormalu',fa:'سوپر اپلیکیشن چادرملو',en:'Chadormalu Super App',catFa:'اپلیکیشن اندروید',catEn:'Android Application',descFa:'اپلیکیشن مهندسی و آموزشی برای محیط‌های معدنی و صنعتی، تجهیزات و محتوای تخصصی.',descEn:'An engineering and learning app for mining and industrial environments, equipment, and technical content.'},
    {icon:'war-chess',fa:'شطرنج جنگی',en:'War Chess',catFa:'بازی اندروید',catEn:'Android Game',descFa:'بازی استراتژیک شطرنج با حالت‌های دوبعدی و سه‌بعدی و شخصی‌سازی ارتش‌ها.',descEn:'A strategy chess game featuring 2D and 3D modes and customizable armies.'},
    {icon:'bashghahchi',fa:'باشگاه‌چی',en:'Bashghahchi',catFa:'سلامت و تناسب اندام',catEn:'Fitness & Wellness',descFa:'دستیار هوشمند تمرین، تغذیه، برنامه‌ریزی و پیگیری پیشرفت ورزشی.',descEn:'An intelligent assistant for workouts, nutrition, planning, and fitness progress.'},
    {icon:'moshaereh',fa:'مشاعره',en:'Moshaereh',catFa:'بازی واژگانی',catEn:'Word & Poetry Game',descFa:'بازی فارسی مشاعره با محور شعر و رقابت واژگانی.',descEn:'A Persian poetry game built around verses and word-based competition.'},
    {icon:'goal-list',fa:'لیست اهداف',en:'Goal List',catFa:'بهره‌وری شخصی',catEn:'Personal Productivity',descFa:'برنامه‌ریزی هدف‌ها، زیرمرحله‌ها، ثبت پیشرفت و دستیار هوشمند.',descEn:'Goal planning, subtasks, progress tracking, and an intelligent assistant.'},
    {icon:'esm-famil',fa:'اسم‌فامیل',en:'Esm Famil',catFa:'بازی اندروید',catEn:'Android Game',descFa:'نسخه تعاملی بازی کلاسیک اسم‌فامیل با قابلیت‌های هوشمند و بازی گروهی.',descEn:'An interactive version of the classic Name-Family game with smart and multiplayer features.'},
    {icon:'personal-app',fa:'اپلیکیشن وب‌سایت شخصی',en:'Personal Website App',catFa:'اندروید و وب',catEn:'Android & Web',descFa:'پروژه همراه وب‌سایت شخصی برای ارائه سوابق، پروژه‌ها و اطلاعات حرفه‌ای.',descEn:'A companion project for presenting professional profile, experience, and projects.'},
    {icon:'unhider',fa:'UnHider',en:'UnHider',catFa:'ابزار ویندوز',catEn:'Windows Utility',descFa:'ابزار خط فرمان برای نمایش دوباره فایل‌ها و پوشه‌های مخفی در مسیر جاری.',descEn:'A command-line utility to unhide files and folders in the current directory.'},
    {icon:'battery',fa:'Battery Health Reporter',en:'Battery Health Reporter',catFa:'ابزار ویندوز',catEn:'Windows Utility',descFa:'ابزار سبک برای تولید گزارش وضعیت سلامت باتری.',descEn:'A lightweight utility that reports battery health information.'},
    {icon:'show-ip',fa:'Show IP',en:'Show IP',catFa:'ابزار شبکه',catEn:'Network Utility',descFa:'ابزار ساده برای نمایش آدرس IP سیستم.',descEn:'A simple utility for displaying the system IP address.'},
    {icon:'website',fa:'وب‌سایت شخصی',en:'Personal Website',catFa:'وب‌سایت',catEn:'Website',descFa:'وب‌سایت رزومه و نمونه‌کارهای مهندسی، انرژی و توسعه نرم‌افزار.',descEn:'A portfolio website for engineering, energy, and software development.'}
  ];
  // فهرست مهارت‌ها: عنوان، توضیح و برچسب‌های هر مهارت در این آرایه نگهداری می‌شود.
  const skills = [
    {icon:'☀',fa:'مدیریت نیروگاه خورشیدی',en:'Solar Plant Management',descFa:'بهره‌برداری، کنترل، پایش تجهیزات و پیگیری رخدادهای عملیاتی.',descEn:'Plant operations, control, equipment monitoring, and event follow-up.',tagsFa:['اتاق فرمان','مانیتورینگ','نگهداری'],tagsEn:['Control room','Monitoring','Maintenance']},
    {icon:'⚡',fa:'مهندسی برق و سیستم‌های قدرت',en:'Electrical & Power Systems',descFa:'مبانی سیستم قدرت، اتصال منابع تجدیدپذیر و مطالعه پایداری شبکه.',descEn:'Power systems fundamentals, renewable integration, and grid stability.',tagsFa:['توان اکتیو/راکتیو','پایداری شبکه'],tagsEn:['Active/reactive power','Grid stability']},
    {icon:'⌁',fa:'ابزار دقیق و اتوماسیون',en:'Instrumentation & Automation',descFa:'تجهیزات اندازه‌گیری، کالیبراسیون، PLC و سامانه‌های پنوماتیکی.',descEn:'Measurement devices, calibration, PLCs, and pneumatic systems.',tagsFa:['کالیبراسیون','PLC','پنوماتیک'],tagsEn:['Calibration','PLC','Pneumatics']},
    {icon:'⌘',fa:'توسعه اندروید',en:'Android Development',descFa:'توسعه اپلیکیشن‌های کاربردی و بازی‌های اندرویدی در پروژه‌های شخصی.',descEn:'Building practical Android applications and games for personal projects.',tagsFa:['اپلیکیشن','بازی','Kotlin'],tagsEn:['Apps','Games','Kotlin']},
    {icon:'⌘',fa:'توسعه وب',en:'Web Development',descFa:'طراحی وب‌سایت‌های واکنش‌گرا، HTML، CSS و JavaScript.',descEn:'Responsive websites using HTML, CSS, and JavaScript.',tagsFa:['HTML','CSS','JavaScript'],tagsEn:['HTML','CSS','JavaScript']},
    {icon:'▤',fa:'گزارش‌نویسی و تحلیل فنی',en:'Technical Reporting & Analysis',descFa:'ثبت رخدادها، تدوین گزارش‌های فنی و تحلیل اولیه وضعیت تجهیزات.',descEn:'Event logging, technical reports, and initial equipment analysis.',tagsFa:['گزارش شیفت','عیب‌یابی'],tagsEn:['Shift reports','Troubleshooting']},
    {icon:'∿',fa:'الکترونیک و مبدل‌ها',en:'Electronics & Converters',descFa:'تجربه آموزشی و پروژه‌ای در مدارهای الکترونیکی و مبدل AC–AC.',descEn:'Academic and project experience with electronic circuits and AC–AC conversion.',tagsFa:['مدار','الکترونیک قدرت'],tagsEn:['Circuits','Power electronics']},
    {icon:'⌬',fa:'پژوهش و مدل‌سازی',en:'Research & Modeling',descFa:'مسیر پژوهشی در کنترل تطبیقی و مدل‌سازی با MATLAB / Simulink.',descEn:'Research direction in adaptive control and MATLAB / Simulink modeling.',tagsFa:['پژوهش دکتری','MATLAB'],tagsEn:['PhD research','MATLAB']}
  ];
  const projectGrid = document.getElementById('projectGrid');
  const skillsGrid = document.getElementById('skillsGrid');
  let language = 'fa'; // هر بار ورود به سایت، زبان پیش‌فرض فارسی است.
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ساخت کارت پروژه‌ها با آیکون محلی اختصاصی، نه اسکرین‌شات مخزن
  function renderProjects() {
    projectGrid.innerHTML = projects.map((p, i) => `
      <article class="project-card content-card reveal" id="project-${p.icon}" style="--delay:${i * 45}ms">
        <img class="project-icon" src="assets/images/project-icons/${p.icon}.svg" alt="${p.en} project icon" width="78" height="78">
        <div><span class="project-category" data-fa="${p.catFa}" data-en="${p.catEn}">${p[language === 'fa' ? 'catFa' : 'catEn']}</span>
        <h3 data-fa="${p.fa}" data-en="${p.en}">${p[language]}</h3><p data-fa="${p.descFa}" data-en="${p.descEn}">${p[language === 'fa' ? 'descFa' : 'descEn']}</p></div>
      </article>`).join('');
  }
  // ساخت کارت مهارت‌ها و برچسب‌های مرتبط با پروژه‌های واقعی
  function renderSkills() {
    skillsGrid.innerHTML = skills.map((s, i) => {
      const tags = language === 'fa' ? s.tagsFa : s.tagsEn;
      return `<article class="skill-card content-card reveal" style="--delay:${i * 45}ms"><span class="skill-icon" aria-hidden="true">${s.icon}</span><h3 data-fa="${s.fa}" data-en="${s.en}">${s[language]}</h3><p data-fa="${s.descFa}" data-en="${s.descEn}">${language === 'fa' ? s.descFa : s.descEn}</p><div class="skill-tags">${tags.map(t => `<span>${t}</span>`).join('')}</div></article>`;
    }).join('');
  }
  // ترجمه تمام اجزایی که دو نسخه زبانی دارند؛ شامل جهت صفحه و عنوان سند
  // تغییر زبان: متن‌ها، جهت صفحه (راست‌به‌چپ/چپ‌به‌راست) و عنوان تب مرورگر را به‌روز می‌کند.
  function setLanguage(next, animate = true) {
    language = next;
    const root = document.documentElement;
    root.lang = next;
    root.dir = next === 'fa' ? 'rtl' : 'ltr';
    document.title = next === 'fa' ? 'علی امراللهی | مهندسی برق، انرژی و توسعه نرم‌افزار' : 'Ali Amrollahi | Electrical Engineering, Energy & Software';
    document.querySelectorAll('[data-fa][data-en]').forEach(el => {
      const value = el.dataset[next];
      if (value == null) return;
      if (/<\/?(em|strong|b|i|span)>/.test(value)) el.innerHTML = value;
      else el.textContent = value;
      if (animate && !reducedMotion) {
        el.classList.remove('language-transition');
        void el.offsetWidth;
        el.classList.add('language-transition');
      }
    });
    const languageButton = document.getElementById('languageToggle');
    languageButton.classList.remove('is-changing');
    if (animate && !reducedMotion) { void languageButton.offsetWidth; languageButton.classList.add('is-changing'); }
    languageButton.setAttribute('aria-label', next === 'fa' ? 'Switch language to English' : 'تغییر زبان به فارسی');
    languageButton.setAttribute('aria-pressed', String(next === 'en'));
    languageButton.title = next === 'fa' ? 'فارسی' : 'English';
    renderProjects(); renderSkills(); observeReveals();
    if (typeof applyVisualSettings === 'function') applyVisualSettings();
    try { localStorage.setItem('ali-site-language', next); } catch (_) { /* در مرورگرهای بدون ذخیره‌سازی، زبان فقط برای همین نشست اعمال می‌شود. */ }
  }
  // تغییر زبان با افکت بلور سراسری، مکث یک‌ثانیه‌ای و محوشدن نرم؛ از کلیک‌های تکراری جلوگیری می‌شود.
  let languageChangePending = false;
  function toggleLanguage() {
    if (languageChangePending) return;
    const button = document.getElementById('languageToggle');
    const next = language === 'fa' ? 'en' : 'fa';
    languageChangePending = true;
    button.disabled = true;
    button.setAttribute('aria-busy', 'true');
    document.documentElement.classList.add('language-blur-active');
    // حتی با تنظیم کاهش حرکت، تغییر زبان سریع و قابل‌فهم باقی می‌ماند.
    if (reducedMotion) document.documentElement.classList.add('language-no-blur');
    window.setTimeout(() => {
      setLanguage(next, false);
      document.documentElement.classList.remove('language-blur-active');
      document.documentElement.classList.add('language-blur-out');
      window.setTimeout(() => {
        document.documentElement.classList.remove('language-blur-out', 'language-no-blur');
        button.disabled = false;
        button.removeAttribute('aria-busy');
        languageChangePending = false;
      }, reducedMotion ? 20 : 460);
    }, reducedMotion ? 250 : 1000);
  }
  // تغییر پوسته با موج دایره‌ای؛ در مرورگرهای فاقد پشتیبانی نیز پوسته عوض می‌شود.
  // کلید تم: بین حالت تاریک و روشن جابه‌جا می‌شود و انتخاب را در مرورگر ذخیره می‌کند.
  function toggleTheme(event) {
    const root = document.documentElement;
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    const button = document.getElementById('themeToggle');
    if (!reducedMotion) {
      const rect = button.getBoundingClientRect();
      const ripple = document.createElement('span');
      ripple.className = 'theme-ripple';
      ripple.style.left = `${rect.left + rect.width / 2 - 12}px`;
      ripple.style.top = `${rect.top + rect.height / 2 - 12}px`;
      ripple.style.background = next === 'dark' ? '#081421' : '#f5f8fc';
      document.body.appendChild(ripple);
      window.setTimeout(() => ripple.remove(), 750);
    }
    root.dataset.theme = next;
    button.setAttribute('aria-pressed', String(next === 'dark'));
    try { localStorage.setItem('ali-site-theme', next); } catch (_) { /* سایت بدون ذخیره‌سازی هم کار می‌کند. */ }
  }
  // نمایش تدریجی کارت‌ها هنگام اسکرول؛ فاصله کوتاه برای ورود مرتب کارت‌ها
  let observer;
  // انیمیشن اسکرول: کارت‌ها وقتی وارد محدوده دید می‌شوند، آرام ظاهر می‌شوند.
  function observeReveals() {
    if (observer) observer.disconnect();
    const items = document.querySelectorAll('.reveal:not(.is-visible)');
    if (reducedMotion || !('IntersectionObserver' in window)) {
      items.forEach(el => el.classList.add('is-visible'));
      return;
    }
    observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const delay = parseInt(getComputedStyle(entry.target).getPropertyValue('--delay'), 10) || 0;
          window.setTimeout(() => entry.target.classList.add('is-visible'), Math.min(delay, 280));
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    items.forEach(el => observer.observe(el));
  }
  // منوی موبایل به‌صورت کشویی و با بسته‌شدن بعد از انتخاب بخش
  const mobileMenu = document.getElementById('mobileMenu');
  const nav = document.getElementById('mainNav');
  mobileMenu.addEventListener('click', () => {
    const opened = nav.classList.toggle('open');
    mobileMenu.setAttribute('aria-expanded', String(opened));
    mobileMenu.textContent = opened ? '×' : '☰';
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open'); mobileMenu.setAttribute('aria-expanded', 'false'); mobileMenu.textContent = '☰';
  }));
  // نوار پیشرفت اسکرول
  const progress = document.getElementById('scrollProgress');
  window.addEventListener('scroll', () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const amount = max > 0 ? (window.scrollY / max) * 100 : 0;
    progress.style.width = `${amount}%`;
  }, { passive: true });
  // پنل تنظیمات ظاهری؛ ترجیحات در مرورگر کاربر ذخیره می‌شوند.
  const settingsDialog = document.getElementById('settingsDialog');
  const settingsButton = document.getElementById('settingsButton');
  const settingsClose = document.getElementById('settingsClose');
  const setting = id => document.getElementById(id);
  const defaultSettings = {persianFont:'Vazirmatn',englishFont:'Manrope',fontSize:16,headingScale:100,lineHeight:18.5,contentWidth:'1160px',highContrast:false};
  let visualSettings = {...defaultSettings};
  // اعمال تنظیمات ظاهری: فونت‌ها، اندازه نوشته، فاصله خطوط و عرض محتوا را تنظیم می‌کند.
  function applyVisualSettings() {
    const root = document.documentElement;
    const selectedFont = language === 'en' ? visualSettings.englishFont : visualSettings.persianFont;
    root.style.setProperty('--site-font', `"${selectedFont}", Tahoma, "Segoe UI", Arial, sans-serif`);
    root.style.setProperty('--site-font-size', `${visualSettings.fontSize}px`);
    root.style.setProperty('--site-heading-scale', `${visualSettings.headingScale / 100}`);
    root.style.setProperty('--site-line-height', `${Number(visualSettings.lineHeight) / 10}`);
    root.style.setProperty('--page', visualSettings.contentWidth);
    root.classList.toggle('high-contrast', Boolean(visualSettings.highContrast));
    setting('fontSizeValue').textContent = `${visualSettings.fontSize}px`;
    setting('headingScaleValue').textContent = `${visualSettings.headingScale}%`;
    setting('lineHeightValue').textContent = (Number(visualSettings.lineHeight)/10).toFixed(2);
  }
  function fillSettingsForm() {
    Object.entries(visualSettings).forEach(([key,value]) => {
      const el = setting(key);
      if (!el) return;
      if (el.type === 'checkbox') el.checked = Boolean(value); else el.value = String(value);
    });
    applyVisualSettings();
  }
  function readSettingsForm() {
    visualSettings = {
      persianFont:setting('persianFont').value, englishFont:setting('englishFont').value,
      fontSize:Number(setting('fontSize').value), headingScale:Number(setting('headingScale').value),
      lineHeight:Number(setting('lineHeight').value), contentWidth:setting('contentWidth').value,
      highContrast:setting('highContrast').checked
    };
    applyVisualSettings();
  }
  // باز و بسته کردن پنجره تنظیمات شخصی‌سازی.
  function openSettings() { fillSettingsForm(); settingsDialog.hidden = false; document.body.style.overflow = 'hidden'; settingsClose.focus(); }
  function closeSettings() { settingsDialog.hidden = true; document.body.style.overflow = ''; settingsButton.focus(); }
  settingsButton.addEventListener('click', openSettings);
  settingsClose.addEventListener('click', closeSettings);
  settingsDialog.addEventListener('click', event => { if (event.target === settingsDialog) closeSettings(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && !settingsDialog.hidden) closeSettings(); });
  ['persianFont','englishFont','fontSize','headingScale','lineHeight','contentWidth','highContrast'].forEach(id => setting(id).addEventListener('input', readSettingsForm));
  setting('saveSettings').addEventListener('click', () => {
    readSettingsForm();
    try { localStorage.setItem('ali-site-visual-settings', JSON.stringify(visualSettings)); } catch (_) {}
    closeSettings();
  });
  setting('resetSettings').addEventListener('click', () => {
    visualSettings = {...defaultSettings};
    try { localStorage.removeItem('ali-site-visual-settings'); } catch (_) {}
    fillSettingsForm();
    const customStyle = document.getElementById('custom-font-face'); if (customStyle) customStyle.remove();
    setting('customFontFile').value = '';
  });
  setting('customFontFile').addEventListener('change', async event => {
    const file = event.target.files && event.target.files[0];
    if (!file) return;
    const valid = /\.(woff2?|ttf|otf)$/i.test(file.name);
    if (!valid) { alert(language === 'fa' ? 'لطفاً فایل فونت WOFF، WOFF2، TTF یا OTF انتخاب کن.' : 'Choose a WOFF, WOFF2, TTF, or OTF font file.'); event.target.value=''; return; }
    const fontName = 'AliCustomFont';
    try {
      const font = new FontFace(fontName, `url(${URL.createObjectURL(file)})`);
      await font.load(); document.fonts.add(font);
      let style = document.getElementById('custom-font-face');
      if (!style) { style = document.createElement('style'); style.id='custom-font-face'; document.head.appendChild(style); }
      style.textContent = `html[lang="fa"] body, html[lang="en"] body { font-family: "${fontName}", var(--site-font), sans-serif !important; }`;
      document.documentElement.style.setProperty('--site-font', `"${fontName}", Tahoma, Arial, sans-serif`);
      if (language === 'fa') visualSettings.persianFont = fontName; else visualSettings.englishFont = fontName;
      const fontSelect = setting(language === 'fa' ? 'persianFont' : 'englishFont');
      if (![...fontSelect.options].some(option => option.value === fontName)) fontSelect.add(new Option(language === 'fa' ? 'فونت بارگذاری‌شده' : 'Uploaded font', fontName));
      fontSelect.value = fontName;
    } catch (_) { alert(language === 'fa' ? 'بارگذاری این فایل فونت ممکن نشد.' : 'Could not load this font file.'); }
  });
  try {
    const stored = JSON.parse(localStorage.getItem('ali-site-visual-settings') || 'null');
    if (stored && typeof stored === 'object') visualSettings = {...defaultSettings, ...stored};
  } catch (_) {}
  applyVisualSettings();

  // جستجوی محلی: متن بخش‌های سایت را می‌گردد؛ نیازی به سرور یا موتور جستجوی خارجی نیست.
  const searchForm = document.getElementById('siteSearchForm');
  const searchInput = document.getElementById('siteSearchInput');
  if (searchForm && searchInput) {
    searchForm.addEventListener('submit', event => {
      event.preventDefault();
      const query = searchInput.value.trim().toLocaleLowerCase();
      document.querySelectorAll('.search-match').forEach(el => el.classList.remove('search-match'));
      if (!query) { searchInput.focus(); return; }
      const candidates = [...document.querySelectorAll('main section, main article, main .project-card, main .skill-card')];
      const target = candidates.find(el => (el.innerText || el.textContent || '').toLocaleLowerCase().includes(query));
      if (target) { target.scrollIntoView({behavior:'smooth', block:'center'}); target.classList.add('search-match'); window.setTimeout(() => target.classList.remove('search-match'), 2200); }
      else alert(language === 'fa' ? 'موردی پیدا نشد. عبارت دیگری را جستجو کن.' : 'No results found. Try another search term.');
    });
    searchInput.addEventListener('keydown', event => { if (event.key === 'Escape') { searchInput.value=''; searchInput.blur(); } });
  }
  document.querySelectorAll('[data-placeholder-fa]').forEach(el => { el.placeholder = language === 'fa' ? el.dataset.placeholderFa : el.dataset.placeholderEn; });

  // سال جاری در پاورقی
  const currentYear = new Date().getFullYear();
  document.getElementById('currentYear').textContent = currentYear;
  document.getElementById('copyrightYear').textContent = currentYear;
  document.getElementById('languageToggle').addEventListener('click', toggleLanguage);
  document.getElementById('themeToggle').addEventListener('click', toggleTheme);
  // بازیابی تنظیمات قبلی، در صورت فعال بودن localStorage
  try {
    const savedTheme = localStorage.getItem('ali-site-theme');
    if (savedTheme === 'dark' || savedTheme === 'light') document.documentElement.dataset.theme = savedTheme;
    // زبان ذخیره‌شده عمداً بازیابی نمی‌شود؛ هر بار ورود، فارسی نمایش داده می‌شود.
    language = 'fa';
  } catch (_) { /* تنظیمات پیش‌فرض حفظ می‌شود. */ }
  renderProjects(); renderSkills(); setLanguage(language, false); observeReveals();
})();


// === Template 1 (Persian Default) / Template 2 (English) & Theme Sync ===
(function initTemplateAndThemeSync() {
  const root = document.documentElement;
  const savedTemplate = localStorage.getItem('siteTemplate') || (root.lang === 'en' ? 'template2' : 'template1');
  root.setAttribute('data-template', savedTemplate);

  const select = document.getElementById('siteTemplate');
  if (select) {
    select.value = savedTemplate;
    select.addEventListener('change', () => {
      const val = select.value;
      root.setAttribute('data-template', val);
      localStorage.setItem('siteTemplate', val);
    });
  }

  // Observe lang changes so switching FA -> template1 and EN -> template2 automatically
  const obs = new MutationObserver((mutations) => {
    for (const m of mutations) {
      if (m.attributeName === 'lang') {
        const nextTemplate = root.lang === 'en' ? 'template2' : 'template1';
        root.setAttribute('data-template', nextTemplate);
        localStorage.setItem('siteTemplate', nextTemplate);
        if (select) select.value = nextTemplate;
        // Also translate <option> texts inside #siteTemplate
        if (select) {
          Array.from(select.options).forEach(opt => {
            const label = opt.dataset[root.lang];
            if (label) opt.textContent = label;
          });
        }
      }
    }
  });
  obs.observe(root, { attributes: true, attributeFilter: ['lang'] });
})();
