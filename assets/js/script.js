(()=> {
'use strict';

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

const year = $('#year');
if (year) year.textContent = new Date().getFullYear();

const prog = $('#progress');
const head = $('#header');
let busy = false;

function scroll() {
  const max = document.documentElement.scrollHeight - innerHeight;
  if (prog) prog.style.width = (max > 0 ? scrollY / max * 100 : 0) + '%';
  if (head) head.classList.toggle('scrolled', scrollY > 24);
  busy = false;
}

addEventListener('scroll', () => {
  if (!busy) {
    requestAnimationFrame(scroll);
    busy = true;
  }
}, { passive: true });

scroll();

/* Reveal animations: keep content visible unless JS is initialized. */
const rev = $$('.reveal');

if ('IntersectionObserver' in window && !reduce) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: .12, rootMargin: '0px 0px -30px' });

  rev.forEach(el => io.observe(el));
} else {
  rev.forEach(el => el.classList.add('show'));
}

/* This enables the CSS reveal hiding only after initialization. */
document.body.classList.add('js-ready');

const nav = $('#nav');
const links = nav ? $$('a', nav) : [];
const ind = $('#indicator');

function move(a) {
  if (!nav || !a || innerWidth <= 760 || !ind) return;
  const n = nav.getBoundingClientRect();
  const r = a.getBoundingClientRect();
  ind.style.width = r.width + 'px';
  ind.style.transform = 'translateX(' + (n.right - r.right) + 'px)';
}

function active(id) {
  const a = links.find(x => x.getAttribute('href') === '#' + id);
  if (!a) return;
  links.forEach(x => x.classList.toggle('active', x === a));
  move(a);
}

if ('IntersectionObserver' in window) {
  const si = new IntersectionObserver(entries => {
    const visible = entries
      .filter(x => x.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

    if (visible) active(visible.target.id);
  }, { rootMargin: '-25% 0px -55% 0px', threshold: [0, .1, .3, .5] });

  $$('main section[id]').forEach(x => si.observe(x));
}

links.forEach(a => a.addEventListener('click', e => {
  const href = a.getAttribute('href');

  if (href && href.startsWith('#')) {
    const target = $(href);

    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
      history.replaceState(null, '', href);
      active(target.id);
    }
  }

  if (nav) nav.classList.remove('open');

  const menu = $('#menu');
  if (menu) menu.setAttribute('aria-expanded', 'false');
}));

addEventListener('resize', () => {
  move(links.find(x => x.classList.contains('active')));
});

requestAnimationFrame(() => move(links[0]));

const menu = $('#menu');

if (menu) {
  menu.addEventListener('click', () => {
    const open = menu.getAttribute('aria-expanded') !== 'true';
    menu.setAttribute('aria-expanded', String(open));
    if (nav) nav.classList.toggle('open', open);
  });
}

document.addEventListener('click', e => {
  if (!e.target.closest('.header')) {
    if (nav) nav.classList.remove('open');
    if (menu) menu.setAttribute('aria-expanded', 'false');
  }
});

/* Theme toggle */
let light = false;

try {
  light = localStorage.getItem('ali-theme') === 'light';
} catch (e) {}

if (light) document.body.classList.add('light');

function themeIcon() {
  const b = $('#theme');
  if (b) b.textContent = document.body.classList.contains('light') ? '☀' : '☾';
}

themeIcon();

const theme = $('#theme');

if (theme) {
  theme.addEventListener('click', () => {
    document.body.classList.toggle('light');
    themeIcon();

    try {
      localStorage.setItem(
        'ali-theme',
        document.body.classList.contains('light') ? 'light' : 'dark'
      );
    } catch (e) {}

    if (theme.animate) {
      theme.animate(
        [
          { transform: 'rotate(0) scale(1)' },
          { transform: 'rotate(180deg) scale(.7)' },
          { transform: 'rotate(360deg) scale(1)' }
        ],
        { duration: 420 }
      );
    }
  });
}

/* Persian / English toggle */
let en = false;
const lang = $('#lang');

if (lang) {
  lang.addEventListener('click', () => {
    en = !en;

    document.documentElement.lang = en ? 'en' : 'fa';
    document.documentElement.dir = en ? 'ltr' : 'rtl';

    $$('[data-fa][data-en]').forEach(el => {
      el.innerHTML = en ? el.dataset.en : el.dataset.fa;
    });

    lang.innerHTML = en
      ? '<span>🇺🇸</span><b>FA</b>'
      : '<span>🇮🇷</span><b>EN</b>';

    move(links.find(x => x.classList.contains('active')));
  });
}

/* Typing animation */
const typed = $('#typed');

if (typed) {
  let phrase = 0;
  let pos = 0;
  let del = false;

  const words = {
    fa: ['سیستم‌های قدرت', 'انرژی خورشیدی', 'پایداری شبکه', 'کنترل تطبیقی'],
    en: ['Power Systems', 'Solar Energy', 'Grid Stability', 'Adaptive Control']
  };

  function type() {
    if (reduce) return;

    const arr = en ? words.en : words.fa;
    const word = arr[phrase % arr.length];

    pos += del ? -1 : 1;
    typed.textContent = word.slice(0, Math.max(0, pos));

    let wait = del ? 38 : 70;

    if (!del && pos >= word.length) {
      del = true;
      wait = 1300;
    } else if (del && pos <= 0) {
      del = false;
      phrase = (phrase + 1) % arr.length;
      wait = 280;
    }

    setTimeout(type, wait);
  }

  if (!reduce) setTimeout(type, 850);
}

/* Pointer glow, card tilt and magnetic buttons */
const glow = $('#glow');

if (glow && matchMedia('(pointer:fine)').matches && !reduce) {
  document.addEventListener('pointermove', e => {
    glow.style.opacity = '.9';
    glow.style.left = e.clientX + 'px';
    glow.style.top = e.clientY + 'px';
  }, { passive: true });

  document.addEventListener('pointerleave', () => {
    glow.style.opacity = '0';
  });

  function tilt(el) {
    el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;

      el.style.transform =
        `perspective(850px) rotateX(${(.5-y)*4}deg) rotateY(${(x-.5)*5}deg) translateY(-3px)`;
    });

    el.addEventListener('pointerleave', () => {
      el.style.transform = '';
    });
  }

  $$('.research,.project').forEach(tilt);

  const pf = $('#portraitFrame');

  if (pf) {
    pf.addEventListener('pointermove', e => {
      const r = pf.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;

      pf.style.transform =
        `rotateX(${(.5-y)*5}deg) rotateY(${(x-.5)*6}deg)`;
    });

    pf.addEventListener('pointerleave', () => {
      pf.style.transform = '';
    });
  }

  $$('.magnetic').forEach(b => {
    b.addEventListener('pointermove', e => {
      const r = b.getBoundingClientRect();

      b.style.transform =
        `translate(${(e.clientX-r.left-r.width/2)*.06}px, ${(e.clientY-r.top-r.height/2)*.08}px) translateY(-2px)`;
    });

    b.addEventListener('pointerleave', () => {
      b.style.transform = '';
    });
  });
}

/* Load public GitHub repositories */
const repos = $('#repos');

if (repos) {
  const esc = s => String(s || '').replace(/[&<>"']/g, c => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[c]));

  fetch('https://api.github.com/users/engaliamrollahi/repos?sort=updated&per_page=6')
    .then(r => {
      if (!r.ok) throw Error('GitHub API unavailable');
      return r.json();
    })
    .then(rs => {
      const list = rs.filter(r => !r.fork).slice(0, 6);
      if (!list.length) throw Error('No repositories returned');

      repos.innerHTML = list.map((r, i) => `
        <a class="card project reveal"
           href="${esc(r.html_url)}"
           target="_blank"
           rel="noopener"
           style="transition-delay:${i*70}ms">
          <div class="ptop2">
            <span class="repoicon">⌘</span>
            <span class="repoarrow">↗</span>
          </div>
          <h3>${esc(r.name)}</h3>
          <p>${esc(r.description || (en ? 'Public GitHub repository' : 'مخزن عمومی GitHub'))}</p>
          <div class="meta">
            <span>☆ ${r.stargazers_count}</span>
            <span>⑂ ${r.forks_count}</span>
            <span>${esc(r.language || 'Code')}</span>
          </div>
        </a>
      `).join('');

      $$('.project.reveal', repos).forEach(el => {
        if ('IntersectionObserver' in window && !reduce) {
          const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
              if (entry.isIntersecting) {
                entry.target.classList.add('show');
                observer.unobserve(entry.target);
              }
            });
          }, { threshold: .08 });

          observer.observe(el);
        } else {
          el.classList.add('show');
        }
      });
    })
    .catch(() => {
      repos.innerHTML = `
        <a class="card project"
           href="https://github.com/engaliamrollahi"
           target="_blank"
           rel="noopener">
          <div class="ptop2">
            <span class="repoicon">⌘</span>
            <span class="repoarrow">↗</span>
          </div>
          <h3>engaliamrollahi</h3>
          <p>${en
            ? 'Browse all public repositories on GitHub.'
            : 'برای مشاهده پروژه‌ها و مخزن‌های عمومی به نمایه GitHub بروید.'}</p>
          <div class="meta">GitHub Profile</div>
        </a>
      `;
    });
}

/* Background particle animation */
const canvas = $('#particles');
const ctx = canvas && canvas.getContext('2d');

if (ctx && !reduce) {
  let w, h, dpr, pts = [];

  function size() {
    dpr = Math.min(devicePixelRatio || 1, 1.5);
    w = innerWidth;
    h = innerHeight;

    canvas.width = w * dpr;
    canvas.height = h * dpr;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    pts = Array.from(
      { length: Math.min(60, Math.floor(w * h / 19000)) },
      () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.4 + .3,
        vx: (Math.random() - .5) * .16,
        vy: (Math.random() - .5) * .16,
        a: Math.random() * .4 + .1
      })
    );
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);

    const color =
      getComputedStyle(document.body).getPropertyValue('--cyan').trim() || '#54e5e9';

    for (let i = 0; i < pts.length; i++) {
      const p = pts[i];

      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.globalAlpha = p.a;
      ctx.fillStyle = color;
      ctx.fill();

      if (w > 650) {
        for (let j = i + 1; j < pts.length; j++) {
          const q = pts[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const d = dx * dx + dy * dy;

          if (d < 8500) {
            ctx.globalAlpha = (1 - d / 8500) * .09;
            ctx.strokeStyle = color;
            ctx.lineWidth = .6;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }
      }
    }

    ctx.globalAlpha = 1;
    requestAnimationFrame(draw);
  }

  size();
  addEventListener('resize', size, { passive: true });
  draw();
}

})();
