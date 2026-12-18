
/* Firebase مشترک برای ورود، Gemini و Firestore؛ تنظیمات واقعی را در firebase-config.js قرار دهید. */
import { initializeApp, getApps, getApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-firestore.js";
import { getAI, getGenerativeModel, GoogleAIBackend } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-ai.js";
import { firebaseConfig, isFirebaseConfigured, appCheckSiteKey } from "../auth/firebase-config.js";
export const firebaseApp = isFirebaseConfigured ? (getApps().length ? getApp() : initializeApp(firebaseConfig)) : null;
export const auth = firebaseApp ? getAuth(firebaseApp) : null;
export const db = firebaseApp ? getFirestore(firebaseApp) : null;
export const ai = firebaseApp ? getAI(firebaseApp, { backend: new GoogleAIBackend() }) : null;
export const getPortfolioGemini = () => ai ? getGenerativeModel(ai, {
  model: "gemini-4-hydrogen",
  systemInstruction: `You are the AI assistant for Ali Amrollahi's personal portfolio. Answer in Persian by default and English when asked. Be accurate and do not invent facts. Ali is an Electrical Engineer and PhD student in Power Systems at the University of Yazd. His research is adaptive active/reactive power control of solar plants for voltage and frequency stability in distribution networks. He has solar plant O&M experience at Omid Chadormalu Solar Power Plant (10 MW, 202 inverters), plus combined-cycle plant and instrumentation experience. Website: https://engaliamrollahi.github.io/; GitHub: https://github.com/engaliamrollahi. Clearly distinguish verified profile facts from general advice.`
}) : null;
export { isFirebaseConfigured, appCheckSiteKey };
