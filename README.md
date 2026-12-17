# وب‌سایت شخصی علی امراللهی

این مخزن با الگوی پوشه‌بندی مخزن مرجع `oldpersiangames.github.io` مرتب شده است: `components`, `composables`, `content/blog`, `i18n/locales`, `layouts`, `pages`, `public`, `scripts`, `server` و فایل‌های پیکربندی در ریشه.

## نمایش مستقیم در GitHub Pages
فایل `index.html` در ریشه، ورودی مستقیم GitHub Pages است و فایل‌های استاتیک را از `public/assets/` می‌خواند.

## توسعه با Nuxt
نیازمند Node.js است: `npm install` سپس `npm run dev`. برای خروجی استاتیک: `npm run generate`.

**نکته:** GitHub Pages کد PHP یا سرور Nuxt را اجرا نمی‌کند؛ برای استفاده از نسخه Nuxt باید خروجی استاتیک تولید و پوشه خروجی منتشر شود.


## نکتهٔ انتشار روی GitHub Pages
اگر در Settings → Pages منبع انتشار روی شاخهٔ `main` و پوشهٔ ریشه (`/(root)`) است، فایل `index.html` ریشه مستقیماً اجرا می‌شود و مسیر فایل‌های استاتیک باید `/public/assets/...` باشد. این نسخه مسیرهای صفحهٔ اصلی را اصلاح می‌کند. GitHub Pages کد PHP یا سرور Nuxt را اجرا نمی‌کند.
