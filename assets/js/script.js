(() => {
  const $ = (s, root=document) => root.querySelector(s);
  const $$ = (s, root=document) => [...root.querySelectorAll(s)];
  const root = document.documentElement;
  const savedLang = localStorage.getItem('site-language') || 'fa';
  const savedTheme = localStorage.getItem('site-theme') || 'dark';
  let lang = savedLang;

  function setLanguage(next) {
    lang = next;
    root.lang = lang;
    root.dir = lang === 'fa' ? 'rtl' : 'ltr';
    $$('[data-fa][data-en]').forEach(el => {
      const value = el.dataset[lang];
      if (value !== undefined) el.textContent = value;
    });
    const toggle = $('#langToggle');
    if (toggle) toggle.textContent = lang === 'fa' ? '🇮🇷 FA' : '🇺🇸 EN';
    localStorage.setItem('site-language', lang);
    document.title = document.title; 
  }
  function setTheme(next) {
    root.dataset.theme = next;
    const btn = $('#themeToggle');
    if (btn) btn.textContent = next === 'dark' ? '☀️' : '🌙';
    localStorage.setItem('site-theme', next);
  }
  setLanguage(lang);
  setTheme(savedTheme);
  $('#langToggle')?.addEventListener('click', () => setLanguage(lang === 'fa' ? 'en' : 'fa'));
  $('#themeToggle')?.addEventListener('click', () => setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark'));
  $('#menuToggle')?.addEventListener('click', () => $('#nav')?.classList.toggle('open'));

  const progress = $('#progress');
  const updateProgress = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    if (progress) progress.style.width = (max > 0 ? scrollY / max * 100 : 0) + '%';
  };
  addEventListener('scroll', updateProgress, {passive:true}); updateProgress();

  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {threshold: 0.12});
  $$('.reveal').forEach(el => revealObserver.observe(el));

  const year = $('#year'); if (year) year.textContent = new Date().getFullYear();

  $('#contactForm')?.addEventListener('submit', event => {
    event.preventDefault();
    const name = $('#name').value.trim();
    const email = $('#email').value.trim();
    const message = $('#message').value.trim();
    // Set the real destination email before publishing the site.
    const destination = 'YOUR_EMAIL@example.com';
    if (destination.includes('YOUR_EMAIL')) {
      const note = $('#formNote');
      if (note) note.textContent = lang === 'fa'
        ? 'برای فعال‌شدن این فرم، نشانی ایمیل مقصد را در فایل assets/js/script.js جایگزین YOUR_EMAIL@example.com کنید.'
        : 'To activate this form, replace YOUR_EMAIL@example.com in assets/js/script.js with your destination email.';
      return;
    }
    const subject = encodeURIComponent((lang === 'fa' ? 'پیام از وب‌سایت - ' : 'Website message - ') + name);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    location.href = `mailto:${destination}?subject=${subject}&body=${body}`;
  });
})();