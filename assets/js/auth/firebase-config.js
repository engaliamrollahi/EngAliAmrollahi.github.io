/* ==========================================================
   پیکربندی Firebase برای سایت Ali Amrollahi
   Web config برای کلاینت عمومی است؛ کلید خصوصی سرویس‌اکانت یا Gemini API key را اینجا قرار ندهید.
   ========================================================== */
export const firebaseConfig = {
  apiKey: "AIzaSyCnMTcw3NTzbSdcAZ6CbwzYlBOfJdJKtq0",
  authDomain: "ali-amrollahi-website.firebaseapp.com",
  projectId: "ali-amrollahi-website",
  storageBucket: "ali-amrollahi-website.firebasestorage.app",
  messagingSenderId: "1071727982719",
  appId: "1:1071727982719:web:4fa6a6033e8defc1b5274a",
  measurementId: "G-PMWNMET7YJ"
};

// برای Gemini باید Web app را در Firebase App Check با reCAPTCHA Enterprise ثبت کنید
// و Site key عمومی آن را اینجا وارد کنید. تا آن زمان خالی بماند.
export const appCheckSiteKey = "";

export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey &&
  firebaseConfig.authDomain &&
  firebaseConfig.projectId &&
  firebaseConfig.appId
);
