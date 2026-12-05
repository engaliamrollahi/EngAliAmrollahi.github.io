(() => {
  "use strict";
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const html = document.documentElement;
  const toast = (message) => {
    const el = $("#toast");
    if (!el) return;
    el.textContent = message;
    el.classList.add("show");
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => el.classList.remove("show"), 2600);
  };

  const safeGet = (key, fallback) => {
    try { return localStorage.getItem(key) || fallback; } catch (_) { return fallback; }
  };
  const safeSet = (key, value) => {
    try { localStorage.setItem(key, value); } catch (_) {}
  };
  let lang = safeGet("site-language", "fa");
  let theme = safeGet("site-theme", "dark");

  function applyLanguage(next) {
    lang = next === "en" ? "en" : "fa";
    html.lang = lang;
    html.dir = lang === "fa" ? "rtl" : "ltr";
    $$("[data-fa][data-en]").forEach((el) => {
      el.textContent = el.dataset[lang];
    });
    $$("[data-fa-placeholder][data-en-placeholder]").forEach((el) => {
      el.placeholder = el.dataset[lang + "Placeholder"];
    });

    const flag = $("#flag");
    if (flag) flag.textContent = lang === "fa" ? "🇮🇷" : "🇺🇸";
    const langLabel = $("#langLabel");
    if (langLabel) langLabel.textContent = lang === "fa" ? "EN" : "فا";

    // Compatibility with language buttons on the inner pages.
    const languageButton = $("#langToggle");
    if (languageButton && !langLabel) languageButton.textContent = lang === "fa" ? "🇮🇷 FA" : "🇺🇸 EN";

    document.title = lang === "fa"
      ? (html.dataset.titleFa || "علی امراللهی | مهندس برق و پژوهشگر")
      : (html.dataset.titleEn || "Ali Amrollahi | Electrical Engineer & Researcher");
    safeSet("site-language", lang);
  }

  function applyTheme(next) {
    theme = next === "light" ? "light" : "dark";
    document.body.classList.toggle("light", theme === "light");
    const icon = $("#themeIcon");
    if (icon) icon.textContent = theme === "dark" ? "☾" : "☀";
    const themeButton = $("#themeToggle");
    if (themeButton && !icon) themeButton.textContent = theme === "dark" ? "🌙" : "☀️";
    safeSet("site-theme", theme);
  }

  $("#langToggle")?.addEventListener("click", () => applyLanguage(lang === "fa" ? "en" : "fa"));
  $("#themeToggle")?.addEventListener("click", () => applyTheme(theme === "dark" ? "light" : "dark"));

  // Homepage and inner-page mobile navigation use different legacy button IDs.
  const menuButton = $("#mobileMenu") || $("#menuToggle");
  menuButton?.addEventListener("click", () => $("#nav")?.classList.toggle("open"));
  $$("#nav a").forEach((a) => a.addEventListener("click", () => $("#nav")?.classList.remove("open")));

  const year = $("#year");
  if (year) year.textContent = new Date().getFullYear();

  const revealItems = $$(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach((el, i) => {
      el.style.transitionDelay = (i % 4) * 90 + "ms";
      observer.observe(el);
    });
  } else {
    revealItems.forEach((el) => el.classList.add("in-view"));
  }

  const progress = $("#progress");
  const topButton = $("#toTop");
  const onScroll = () => {
    if (topButton) topButton.classList.toggle("visible", window.scrollY > 420);
    if (progress) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
    }
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  topButton?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  // Client-side page search: no server/PHP needed.
  $("#searchInput")?.addEventListener("keydown", (event) => {
    if (event.key !== "Enter") return;
    const query = event.currentTarget.value.trim().toLocaleLowerCase();
    if (!query) return;
    const match = $$("main h1, main h2, main h3, main p, main a")
      .find((el) => el.textContent.toLocaleLowerCase().includes(query));
    if (match) {
      match.scrollIntoView({ behavior: "smooth", block: "center" });
      if (match.animate) match.animate(
        [{ backgroundColor: "#078bff44" }, { backgroundColor: "transparent" }],
        { duration: 1300 }
      );
    } else {
      toast(lang === "fa" ? "موردی پیدا نشد؛ عبارت دیگری را امتحان کنید." : "No match found. Try another phrase.");
    }
  });

  const contactLink = $(".contact-strip .btn");
  contactLink?.addEventListener("click", (event) => {
    if (contactLink.getAttribute("href") === "mailto:") {
      event.preventDefault();
      toast(lang === "fa"
        ? "برای فعال‌سازی تماس، ایمیل واقعی را در index.html وارد کنید."
        : "Add your real email address to index.html to enable contact.");
    }
  });

  applyLanguage(lang);
  applyTheme(theme);
})();