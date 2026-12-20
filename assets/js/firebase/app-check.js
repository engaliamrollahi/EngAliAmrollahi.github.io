
/* App Check وب: در کنسول Firebase برای برنامه وب، reCAPTCHA Enterprise را ثبت کنید. */
import { initializeAppCheck, ReCaptchaEnterpriseProvider } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app-check.js";
import { firebaseApp, isFirebaseConfigured, appCheckSiteKey } from "./firebase-core.js";
let appCheckInstance = null;
if (firebaseApp && isFirebaseConfigured && appCheckSiteKey && !appCheckSiteKey.includes("YOUR_RECAPTCHA")) {
  try { appCheckInstance = initializeAppCheck(firebaseApp, { provider: new ReCaptchaEnterpriseProvider(appCheckSiteKey), isTokenAutoRefreshEnabled: true }); }
  catch (error) { console.warn("Firebase App Check:", error?.message || error); }
}
export { appCheckInstance };
