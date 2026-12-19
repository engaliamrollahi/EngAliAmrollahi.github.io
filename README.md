# وب‌سایت شخصی علی امراللهی

وب‌سایت رزومه و نمونه‌کارهای علی امراللهی، مهندس برق و دانشجوی دکتری سیستم‌های قدرت. سایت با طراحی واکنش‌گرا، رابط فارسی/انگلیسی، تم تاریک، انیمیشن‌های تعاملی و بخش‌های تخصصی مهندسی، انرژی و توسعه نرم‌افزار ارائه می‌شود.

## امکانات
- صفحه معرفی حرفه‌ای، تحصیلات، سوابق، مهارت‌ها و پروژه‌ها
- بخش مستقل مقالات و تحقیقات برای تکمیل محتوا در آینده
- جستجوی محلی در محتوای سایت
- تنظیمات شخصی‌سازی فونت، اندازه متن، تیترها، فاصله خطوط و عرض محتوا
- تم تاریک و روشن، تغییر زبان فارسی/انگلیسی و طراحی واکنش‌گرا
- انیمیشن‌های CSS و GSAP، انیمیشن اسکرول با AOS و اسلایدر Swiper
- آیکون‌های Lucide، اجزای واکنش‌گرا با Bootstrap و نمودار تعاملی Chart.js
- ورود و ثبت‌نام قابل اتصال به Firebase Authentication پس از پیکربندی

## فناوری‌ها
HTML5، CSS3، JavaScript، CSS Animations، Bootstrap 5، Lucide Icons، AOS، Swiper، GSAP و Chart.js.

## انتشار
این پروژه برای GitHub Pages طراحی شده است. فایل `index.html` در ریشه پوشه `ali_resume_site` قرار دارد. راهنمای کامل راه‌اندازی و اتصال سرویس‌ها در انتهای همین فایل آمده است.

## یادداشت داده‌ها
نمودار مهندسی فعلی صرفاً نمونه نمایشی برای نشان‌دادن قابلیت نمودار است و داده اندازه‌گیری‌شده نیروگاه یا نتیجه شبیه‌سازی واقعی نیست. کارت‌های مقالات و تحقیقات نیز جایگاه‌های آماده برای افزودن محتوای تأییدشده هستند.


## راهنمای ساختار پوشه‌ها (برای مبتدی‌ها)

- `index.html`: اسکلت صفحه و متن‌ها؛ هر بخش با توضیح فارسی در کامنت مشخص شده است.
- `assets/css/core/base.css`: رنگ‌ها، چیدمان، اندازه‌ها و طراحی اصلی.
- `assets/css/core/enhancements.css`: استایل‌های تکمیلی و افکت‌های بصری.
- `assets/js/core/site-controller.js`: کنترل‌های اصلی سایت مانند تغییر زبان و تم، جستجو، منوی موبایل و تنظیمات.
- `assets/js/core/library-enhancements.js`: فعال‌سازی کتابخانه‌های AOS، Swiper، GSAP و Chart.js.
- `assets/js/auth/`: فایل‌های اتصال حساب کاربری به Firebase؛ تنظیمات محرمانه یا کلید خصوصی در این مخزن قرار ندهید.
- `assets/images/profile/`: عکس پروفایل.
- `assets/images/project-icons/`: آیکون‌های پروژه‌ها.
- `assets/images/`: تصویرسازی‌ها و favicon.
- `assets/css/features/` و `assets/js/features/`: پوشه‌های موضوعی برای تفکیک مرحله‌ای قابلیت‌ها؛ توضیح هرکدام داخل `README-fa.md` قرار دارد. برای حفظ پایداری فعلی، منطق تعاملی موجود فعلاً در دو فایل اصلی `assets/js/core/` متمرکز است.

## دستیار هوشمند و حساب کاربری
نسخه وب دارای رابط دستیار Gemini، ورود با Google/ایمیل و ذخیره تاریخچه گفت‌وگو برای هر حساب است. برای فعال‌شدن سرویس‌های آنلاین باید پروژه Firebase شخصی را در `assets/js/auth/firebase-config.js` بررسی کنید، Firebase AI Logic و App Check را فعال کنید و قوانین Firestore موجود در `assets/firebase/firestore.rules` را منتشر کنید. تا قبل از این تنظیمات، کدها و رابط آماده‌اند اما سرویس ابری فعال نیست.

برای آماده‌سازی همگام‌سازی با نسخه اندروید، پوشه `assets/android-integration/` شامل نمونه مخزن تاریخچه و راهنمای اتصال است. در مخزن Android فعلی Auth و Firestore هنوز به‌طور کامل به تاریخچه گفت‌وگو متصل نشده‌اند؛ مراحل تکمیل در راهنما مشخص شده‌اند.


---

# راهنمای راه‌اندازی و انتشار (انتهای معرفی پروژه)

راهنمای راه‌اندازی وب‌سایت علی امراللهی
========================================

این فایل برای راه‌اندازی و انتشار وب‌سایت است. معرفی پروژه و قابلیت‌های آن در README.md قرار دارد.

1) انتشار روی GitHub Pages
--------------------------
1. مخزن زیر را باز کنید:
   https://github.com/engaliamrollahi/EngAliAmrollahi.github.io
2. فایل‌های این بسته را در ریشه مخزن قرار دهید؛ index.html باید مستقیماً در ریشه باشد.
3. تغییرات را Commit و به شاخه اصلی (معمولاً main) Push کنید.
4. در GitHub به Settings > Pages بروید.
5. در بخش Build and deployment، گزینه Deploy from a branch را انتخاب کنید.
6. شاخه main و پوشه /(root) را انتخاب و ذخیره کنید.
7. پس از پایان انتشار، سایت را در نشانی زیر بررسی کنید:
   https://engaliamrollahi.github.io/EngAliAmrollahi.github.io/

2) پیکربندی Firebase Authentication
------------------------------------
Firebase فقط برای قابلیت‌های واقعی حساب کاربری لازم است. بدون این تنظیمات، بخش‌های نمایشی سایت همچنان بارگذاری می‌شوند، اما ورود واقعی کار نخواهد کرد.

الف) ساخت پروژه و برنامه وب
1. به https://console.firebase.google.com/ بروید و یک پروژه Firebase بسازید.
2. در نمای پروژه، گزینه افزودن برنامه وب (علامت </>) را انتخاب کنید.
3. یک نام مانند Ali Amrollahi Website وارد و برنامه وب را ثبت کنید.
4. تنظیمات Firebase برای برنامه وب را کپی کنید.

ب) بررسی فایل تنظیمات
1. فایل `assets/js/auth/firebase-config.js` از قبل با تنظیمات Web App پروژه `ali-amrollahi-website` تکمیل شده است.
2. اگر مقادیر پروژه در Firebase تغییر کرد، همین فایل را به‌روزرسانی کنید.
3. کلید خصوصی سرویس‌اکانت یا Gemini API key را به این فایل اضافه نکنید.

توجه امنیتی: تنظیمات Firebase Web config به‌طور معمول در سمت کاربر استفاده می‌شوند؛ کلید خصوصی سرویس‌اکانت، رمزها یا اطلاعات محرمانه سمت سرور را هرگز داخل سایت قرار ندهید.

ج) فعال‌سازی روش‌های ورود
1. در Firebase Console وارد Authentication شوید.
2. گزینه Get started را انتخاب کنید، سپس به Sign-in method بروید.
3. روش Google را فعال کنید.
4. روش Email/Password را نیز فعال کنید.
5. تغییرات را ذخیره کنید.

د) افزودن دامنه مجاز
1. در Authentication وارد Settings و سپس Authorized domains شوید.
2. دامنه زیر را اضافه کنید:
   engaliamrollahi.github.io
3. دامنه را بدون https:// وارد کنید.
4. اگر از دامنه سفارشی استفاده می‌کنید، آن دامنه را هم اضافه کنید.

3) آزمایش قابلیت‌ها
-------------------
پس از انتشار و تکمیل Firebase:
- ورود با حساب Google را آزمایش کنید.
- ثبت‌نام با ایمیل و گذرواژه را آزمایش کنید.
- ورود با حساب ایمیلی و خروج از حساب را بررسی کنید.
- بازیابی گذرواژه را آزمایش کنید.
- خطاهای احتمالی را در Console مرورگر و Firebase Console بررسی کنید.

4) اعلان‌ها
-----------
اعلان‌های فعلی نمونه‌های محلی مرورگر هستند و وضعیت خوانده‌شدن در localStorage ذخیره می‌شود. برای اعلان‌های واقعی و همگام‌شده میان دستگاه‌ها باید یک سرویس ذخیره‌سازی مانند Cloud Firestore به همراه قوانین امنیتی مناسب طراحی و راه‌اندازی شود. این قابلیت در نسخه فعلی متصل نیست.

5) مستندات رسمی
---------------
Firebase Web setup:
https://firebase.google.com/docs/web/setup

Firebase Google sign-in:
https://firebase.google.com/docs/auth/web/google-signin

Firebase authorized domains and troubleshooting:
https://firebase.google.com/docs/auth/faq-and-troubleshooting

GitHub Pages:
https://docs.github.com/pages

افزونه‌های طراحی و نمودار
------------------------
این نسخه برای Bootstrap 5، Lucide، AOS، Swiper، GSAP و Chart.js از CDN استفاده می‌کند. برای بارگیری این کتابخانه‌ها در مرورگر، اتصال اینترنت لازم است؛ ساختار اصلی سایت و CSS/JavaScript محلی بدون این کتابخانه‌ها نیز باقی می‌ماند، اما اسلایدر و نمودار به کتابخانه‌های مربوطه وابسته‌اند.

نمودار داخل بخش «نمایش داده مهندسی» صرفاً نمونه مفهومی است. قبل از استفاده پژوهشی یا انتشار نتیجه علمی، داده‌ها را با خروجی معتبر شبیه‌سازی یا اندازه‌گیری واقعی جایگزین کنید.

5) فعال‌سازی دستیار Gemini و تاریخچه گفت‌وگو
--------------------------------------------
این نسخه از Firebase AI Logic برای وب و مدل gemini-4-hydrogen استفاده می‌کند. نام مدل مطابق مستندات فعلی Firebase AI Logic انتخاب شده است. برای فعال‌سازی واقعی باید مراحل زیر را در همان پروژه Firebase انجام دهید:

الف) تکمیل پیکربندی وب
1. فایل `assets/js/auth/firebase-config.js` از قبل با تنظیمات Web App پروژه `ali-amrollahi-website` تکمیل شده است؛ اگر اطلاعات پروژه تغییر کرد، همان فایل را به‌روزرسانی کنید.
2. در Firebase Console > App Check، برنامه وب را با reCAPTCHA Enterprise ثبت کنید و **Site key عمومی** را در `appCheckSiteKey` همین فایل قرار دهید. تا قبل از این کار، Gemini عمداً پیام راهنما نشان می‌دهد و درخواست ارسال نمی‌کند.
3. Firebase AI Logic را از کنسول فعال کنید و Gemini Developer API را انتخاب کنید. از قرار دادن Gemini API key یا service-account key در کد سایت خودداری کنید.
5. در Authentication، روش Google و Email/Password را فعال و دامنه engaliamrollahi.github.io را در Authorized domains ثبت کنید.

ب) ایجاد پایگاه داده و قوانین امنیتی
1. در Firebase Console، Cloud Firestore را ایجاد کنید.
2. محتوای فایل assets/firebase/firestore.rules را در بخش Firestore > Rules منتشر کنید.
3. قوانین پروفایل را به `users/{uid}` و تاریخچه را به `users/{uid}/chats/{chatId}/messages/{messageId}` محدود می‌کند. کاربر فقط به داده‌هایی دسترسی دارد که UID آن با حساب واردشده برابر است.
4. پس از ورود، پروفایل پایه کاربر در `users/{uid}` و تاریخچه چت در مسیر `chats` ذخیره می‌شود.
5. پس از دریافت این نسخه، قوانین موجود در `assets/firebase/firestore.rules` را دوباره در Firestore > Rules منتشر کنید تا با مسیرهای کد هماهنگ باشند.

ج) آزمایش وب
- سایت را از طریق HTTPS منتشر کنید؛ اجرای ES modules و App Check را با بازکردن مستقیم فایل از file:// آزمایش نکنید.
- ورود با Google را آزمایش کنید.
- پنجره Gemini را باز کنید، چند پیام بفرستید، صفحه را تازه‌سازی و گفت‌وگوی قبلی را از فهرست انتخاب کنید.
- در Firestore بررسی کنید که اسناد زیر users/{UID}/chats ایجاد شده باشند.
- اگر درخواست Gemini رد شد، وضعیت Firebase AI Logic، App Check، دامنه مجاز و Console مرورگر را بررسی کنید.

6) همگام‌سازی تاریخچه با اپلیکیشن Android
----------------------------------------
مخزن Android موجود در نسخه بررسی‌شده، Firebase AI Logic و App Check را دارد، اما Firebase Authentication و Firestore در app/build.gradle.kts کامنت شده‌اند و ذخیره‌سازی مشترک تاریخچه در کد فعلی فعال نیست. این ZIP پوشه assets/android-integration/ChatHistoryRepository.kt و راهنمای فارسی آن را به‌عنوان پل پیاده‌سازی فراهم می‌کند.

برای همگام‌سازی واقعی، در Android Studio همان Firebase project را تنظیم کنید، Firebase Authentication و Firestore را فعال کنید، aliasهای وابستگی‌های Firebase Auth و Firestore را در Gradle اضافه کنید، و پس از ورود کاربر از همان UID و مسیر Firestore استفاده کنید. جزئیات گام‌به‌گام در assets/android-integration/README-fa.md آمده است. تا انجام این مراحل، تاریخچه وب و APK به‌صورت خودکار همگام نمی‌شوند.

7) منابع رسمی
--------------
Firebase AI Logic Web: https://firebase.google.com/docs/ai-logic/get-started?platform=web
Supported Gemini models: https://firebase.google.com/docs/ai-logic/models
Firebase App Check: https://firebase.google.com/docs/app-check
Cloud Firestore Security Rules: https://firebase.google.com/docs/firestore/security/get-started
