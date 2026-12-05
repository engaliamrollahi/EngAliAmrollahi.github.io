# وب‌سایت شخصی علی امراللهی

نسخه سازمان‌دهی‌شده برای GitHub Pages؛ بدون PHP و بدون نیاز به فرایند build.

## ساختار پوشه‌ها

```text
/
├── index.html                 # تنها فایل HTML در ریشه
├── pages/
│   ├── about.html
│   ├── projects.html
│   ├── skills.html
│   └── contact.html
├── assets/
│   ├── css/
│   ├── js/
│   ├── images/
│   └── image/
└── README.md
```

## انتشار
1. از مخزن فعلی نسخه پشتیبان بگیرید.
2. محتویات این پوشه را با مخزن مقایسه کنید و فایل‌های اختصاصی موجود در مخزن آنلاین را که این نسخه ندارد، حذف نکنید.
3. فایل‌ها را در ریشه مخزن `engaliamrollahi/EngAliAmrollahi.github.io` قرار دهید و commit کنید.
4. در GitHub Pages شاخه `main` و مسیر `/ (root)` را انتخاب کنید.

## نکته
- `index.html` در ریشه باقی مانده است.
- صفحات دیگر در پوشه `pages/` هستند و لینک‌های داخلی و مسیر assetها برای ساختار جدید به‌روزرسانی شده‌اند.
- عکس واقعی داخل `assets/images/ali-portrait.jpg` حفظ شده است، اگر این فایل در منبع موجود بوده باشد.
- GitHub Pages PHP اجرا نمی‌کند؛ تعاملات فرانت‌اند با HTML/CSS/JavaScript انجام می‌شوند.
