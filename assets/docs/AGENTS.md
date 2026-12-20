# Project guide

- This repository publishes a static Persian/English engineering portfolio. `netlify.toml` publishes only `site/`; no compile or server step is required.
- `site/index.html` contains the landing dashboard and the original portfolio's detailed sections. Keep existing section IDs so dashboard links and old anchors continue to work. Use `data-fa` and `data-en` for translated content; Persian is the initial language and uses RTL.
- `site/assets/css/core/power-dashboard.css` owns the landing design and responsive layout. `base.css` and `enhancements.css` retain styles for the original sections and dialogs. The hero composition has a fixed visual left/right orientation independent of content direction.
- `site/assets/js/core/site-controller.js` maintains language, theme, search, visual settings, and the project/skills data. `library-enhancements.js` initializes optional third-party visual enhancements; the voltage chart is explicitly illustrative.
- `site/img/` contains publication-ready hero, brand, and research assets. The formal portrait was generated using the owner's supplied photo as the facial reference; the raw upload is not published. Keep responsive portrait requests on the Netlify Image CDN with the local image as fallback.
- The Firebase client modules were retained from the original project without its configuration. Login and chat are inactive on this site. Do not add credentials to files or expose them to the client.
