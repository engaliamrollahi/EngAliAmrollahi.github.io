/* لایه کتابخانه‌های کمکی: Bootstrap، Lucide، AOS، Swiper، GSAP و Chart.js.
   توضیح ساده: این فایل افکت اسکرول، اسلایدر مقالات، انیمیشن تیتر و نمودار نمونه را فعال می‌کند.
   اگر یکی از کتابخانه‌ها بارگیری نشود، محتوای اصلی سایت همچنان باید قابل مشاهده باشد. */
(() => {
  'use strict';
  const ready = (fn) => document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', fn, { once: true }) : fn();
  ready(() => {
    // Lucide icons are progressive enhancement; existing inline SVGs remain as fallback.
    if (window.lucide?.createIcons) {
      document.querySelectorAll('[data-lucide]').forEach((el) => { el.setAttribute('aria-hidden', 'true'); });
      window.lucide.createIcons();
    }

    // AOS: ظاهر شدن تدریجی بخش‌ها هنگام اسکرول صفحه.
    if (window.AOS?.init) {
      window.AOS.init({ duration: 720, easing: 'ease-out-cubic', once: true, offset: 55, disable: () => window.matchMedia('(prefers-reduced-motion: reduce)').matches });
    }

    // Swiper: تبدیل کارت‌های مقالات و تحقیقات به اسلایدر قابل پیمایش.
    if (window.Swiper && document.querySelector('.publication-swiper')) {
      new window.Swiper('.publication-swiper', {
        slidesPerView: 1,
        spaceBetween: 18,
        speed: 650,
        grabCursor: true,
        watchOverflow: true,
        autoplay: { delay: 5200, disableOnInteraction: false, pauseOnMouseEnter: true },
        navigation: { nextEl: '.publication-next', prevEl: '.publication-prev' },
        pagination: { el: '.publication-pagination', clickable: true },
        breakpoints: { 720: { slidesPerView: 2 }, 1050: { slidesPerView: 3 } },
        a11y: { enabled: true }
      });
    }

    // Small entrance motion, respecting reduced-motion preferences.
    // GSAP: انیمیشن نرم برای تیتر اصلی و شاخص‌های صفحه اول.
    if (window.gsap && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const heroTitle = document.querySelector('.power-hero h1');
      if (heroTitle) window.gsap.fromTo(heroTitle, { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: .85, ease: 'power3.out', delay: .12 });
      window.gsap.utils.toArray('.hero-metrics > div').forEach((item, index) => {
        window.gsap.fromTo(item, { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: .55, delay: .28 + index * .1, ease: 'power2.out' });
      });
    }

    // Example-only dataset: explicitly marked as illustrative, not plant telemetry.
    // Chart.js: رسم نمودار نمایشی؛ داده‌ها واقعی نیستند و صرفاً نمونه رابط کاربری‌اند.
    const canvas = document.getElementById('voltageChart');
    if (window.Chart && canvas) {
      const isEnglish = document.documentElement.lang === 'en';
      const labels = isEnglish ? ['0 s', '1 s', '2 s', '3 s', '4 s', '5 s', '6 s'] : ['۰ ثانیه', '۱ ثانیه', '۲ ثانیه', '۳ ثانیه', '۴ ثانیه', '۵ ثانیه', '۶ ثانیه'];
      const chart = new window.Chart(canvas, {
        type: 'line',
        data: { labels, datasets: [
          { label: isEnglish ? 'Illustrative controlled response' : 'پاسخ کنترلی فرضی', data: [0.91, 0.96, 0.985, 0.997, 1.002, 1.0, 1.0], borderColor: '#22d3ee', backgroundColor: 'rgba(34,211,238,.12)', fill: true, tension: .38, borderWidth: 3, pointRadius: 3, pointHoverRadius: 6 },
          { label: isEnglish ? 'Illustrative reference' : 'مرجع فرضی', data: [1, 1, 1, 1, 1, 1, 1], borderColor: '#93a4ba', borderDash: [6, 6], borderWidth: 1.5, pointRadius: 0, fill: false }
        ] },
        options: { responsive: true, maintainAspectRatio: false, interaction: { intersect: false, mode: 'index' }, plugins: { legend: { labels: { color: getComputedStyle(document.documentElement).getPropertyValue('--ink').trim() || '#edf5fc', usePointStyle: true, boxWidth: 8, padding: 18 } }, tooltip: { callbacks: { label: (ctx) => `${ctx.dataset.label}: ${ctx.parsed.y.toFixed(3)} p.u. (demo)` } } }, scales: { x: { grid: { color: 'rgba(130,160,190,.12)' }, ticks: { color: '#91a5ba' }, title: { display: true, text: isEnglish ? 'Time (illustrative)' : 'زمان (نمایشی)', color: '#91a5ba' } }, y: { min: .88, max: 1.04, grid: { color: 'rgba(130,160,190,.12)' }, ticks: { color: '#91a5ba' }, title: { display: true, text: isEnglish ? 'Normalized voltage (p.u.)' : 'ولتاژ نرمال‌شده (p.u.)', color: '#91a5ba' } } } }
      });
      // Keep chart language aligned with the site's language toggle.
      document.getElementById('languageToggle')?.addEventListener('click', () => {
        window.setTimeout(() => {
          const en = document.documentElement.lang === 'en';
          chart.data.labels = en ? ['0 s', '1 s', '2 s', '3 s', '4 s', '5 s', '6 s'] : ['۰ ثانیه', '۱ ثانیه', '۲ ثانیه', '۳ ثانیه', '۴ ثانیه', '۵ ثانیه', '۶ ثانیه'];
          chart.data.datasets[0].label = en ? 'Illustrative controlled response' : 'پاسخ کنترلی فرضی';
          chart.data.datasets[1].label = en ? 'Illustrative reference' : 'مرجع فرضی';
          chart.options.scales.x.title.text = en ? 'Time (illustrative)' : 'زمان (نمایشی)';
          chart.options.scales.y.title.text = en ? 'Normalized voltage (p.u.)' : 'ولتاژ نرمال‌شده (p.u.)';
          chart.update();
        }, 30);
      });
    }
  });
})();
