/* ==========================================================
   پیکربندی Firebase — مقادیر این فایل را از تنظیمات پروژه خودتان کپی کنید.
   این اطلاعات برای برنامه وب قابل مشاهده‌اند؛ هرگز کلید خصوصی سرور را اینجا نگذارید.
   ========================================================== */
export const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  appId: "YOUR_WEB_APP_ID",
  // اگر Firebase تنظیمات اختیاری را نمایش داد، آن‌ها را هم از کنسول کپی کنید:
  // storageBucket: "YOUR_PROJECT_ID.firebasestorage.app",
  // messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
};

export const appCheckSiteKey = "YOUR_RECAPTCHA_ENTERPRISE_SITE_KEY";

export const isFirebaseConfigured =
  firebaseConfig.apiKey !== "YOUR_API_KEY" &&
  firebaseConfig.projectId !== "YOUR_PROJECT_ID" &&
  firebaseConfig.appId !== "YOUR_WEB_APP_ID";
