# وب‌سایت شخصی علی امراللهی

این مخزن با الگوی پوشه‌بندی مخزن مرجع `oldpersiangames.github.io` مرتب شده است: `components`, `composables`, `content/blog`, `i18n/locales`, `layouts`, `pages`, `public`, `scripts`, `server` و فایل‌های پیکربندی در ریشه.

## نمایش مستقیم در GitHub Pages
فایل `index.html` در ریشه، ورودی مستقیم GitHub Pages است و فایل‌های استاتیک را از `public/assets/` می‌خواند.

## توسعه با Nuxt
نیازمند Node.js است: `npm install` سپس `npm run dev`. برای خروجی استاتیک: `npm run generate`.

**نکته:** GitHub Pages کد PHP یا سرور Nuxt را اجرا نمی‌کند؛ برای استفاده از نسخه Nuxt باید خروجی استاتیک تولید و پوشه خروجی منتشر شود.
# Nuxt 3 Minimal Starter

Look at the [Nuxt 3 documentation](https://nuxt.com/docs/getting-started/introduction) to learn more.

## Setup

Make sure to install the dependencies:

```bash
# yarn
yarn install

# npm
npm install

# pnpm
pnpm install
```

## Development Server

Start the development server on `http://localhost:3000`

```bash
npm run dev
```

## Production

Build the application for production:

```bash
npm run build
```

Locally preview production build:

```bash
npm run preview
```

Check out the [deployment documentation](https://nuxt.com/docs/getting-started/deployment) for more information.
