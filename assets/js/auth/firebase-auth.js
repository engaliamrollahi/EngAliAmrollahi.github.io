/* ==========================================================
   حساب کاربری و ورود Firebase — نیازمند پیکربندی واقعی Firebase
   قابلیت‌های این فایل: ورود گوگل، ثبت‌نام/ورود ایمیلی، بازیابی گذرواژه، خروج
   ========================================================== */
import {
  GoogleAuthProvider, signInWithPopup, createUserWithEmailAndPassword,
  signInWithEmailAndPassword, sendPasswordResetEmail, updateProfile,
  onAuthStateChanged, signOut
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";
import { auth as sharedAuth, db as sharedDb, isFirebaseConfigured } from "../firebase/firebase-core.js";
import { doc, getDoc, setDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-firestore.js";

const $ = (id) => document.getElementById(id);
const overlay = $("authOverlay");
const modalTitle = $("authTitle");
const subtitle = $("authSubtitle");
const warning = $("authConfigWarning");
const message = $("authMessage");
const googleButton = $("googleSignIn");
const form = $("emailAuthForm");
const nameInput = $("authName");
const nameLabel = $("authNameLabel");
const submitButton = $("emailSubmit");
const modeToggle = $("authModeToggle");
const resetButton = $("resetPassword");
const signedCard = $("signedInCard");
const accountButton = $("accountButton");
let auth = null;
let mode = "login";

// نمایش پیام کوتاه به کاربر؛ خطاهای Firebase به متن فارسی قابل‌فهم تبدیل می‌شوند.
function showMessage(text, isError = false) {
  message.textContent = text;
  message.classList.toggle("error", isError);
}
function translateError(error) {
  const code = error?.code || "";
  const map = {
    "auth/invalid-email": "آدرس ایمیل معتبر نیست.",
    "auth/missing-password": "گذرواژه را وارد کنید.",
    "auth/weak-password": "گذرواژه باید دست‌کم ۶ نویسه داشته باشد.",
    "auth/email-already-in-use": "این ایمیل قبلاً ثبت شده است؛ وارد حساب شوید.",
    "auth/invalid-credential": "ایمیل یا گذرواژه صحیح نیست.",
    "auth/user-not-found": "حسابی با این مشخصات پیدا نشد.",
    "auth/wrong-password": "گذرواژه صحیح نیست.",
    "auth/popup-closed-by-user": "پنجره ورود گوگل بسته شد.",
    "auth/popup-blocked": "مرورگر پنجره ورود را مسدود کرد؛ اجازه بازشدن پنجره را بدهید.",
    "auth/unauthorized-domain": "دامنه سایت در Firebase مجاز نشده است.",
    "auth/network-request-failed": "اتصال شبکه برقرار نیست؛ دوباره تلاش کنید.",
    "auth/too-many-requests": "تعداد تلاش‌ها زیاد است؛ کمی بعد دوباره امتحان کنید."
  };
  return map[code] || `ورود انجام نشد. ${error?.message || "تنظیمات Firebase را بررسی کنید."}`;
}
function setMode(next) {
  mode = next;
  const signup = mode === "signup";
  modalTitle.textContent = signup ? "ساخت حساب کاربری" : "ورود به حساب";
  subtitle.textContent = signup ? "برای ایجاد حساب، نام، ایمیل و گذرواژه را وارد کنید." : "با حساب Google یا ایمیل خود وارد شوید.";
  nameInput.hidden = !signup;
  nameLabel.hidden = !signup;
  nameInput.required = signup;
  nameInput.autocomplete = signup ? "name" : "off";
  submitButton.textContent = signup ? "ثبت‌نام" : "ورود";
  modeToggle.textContent = signup ? "از قبل حساب دارم" : "ساخت حساب جدید";
  resetButton.hidden = signup;
  $("authPassword").autocomplete = signup ? "new-password" : "current-password";
  showMessage("");
}
function openModal() {
  overlay.hidden = false;
  document.body.style.overflow = "hidden";
  if (auth?.currentUser) renderUser(auth.currentUser);
  else setMode("login");
  setTimeout(() => $("authEmail").focus(), 50);
}
function closeModal() {
  overlay.hidden = true;
  document.body.style.overflow = "";
}
function renderUser(user) {
  const loggedIn = Boolean(user);
  accountButton.querySelector("#accountButtonText").textContent = loggedIn ? (user.displayName || "حساب من") : "ورود / ثبت‌نام";
  const avatar = $("accountAvatar");
  avatar.innerHTML = "";
  if (loggedIn && user.photoURL) {
    const img = document.createElement("img"); img.src = user.photoURL; img.alt = ""; avatar.appendChild(img);
  } else avatar.textContent = loggedIn ? (user.displayName || user.email || "ع").trim().charAt(0).toUpperCase() : "ع";
  signedCard.hidden = !loggedIn;
  form.hidden = loggedIn;
  googleButton.hidden = loggedIn;
  document.querySelector(".auth-divider").hidden = loggedIn;
  modeToggle.hidden = loggedIn;
  resetButton.hidden = loggedIn;
  warning.hidden = isFirebaseConfigured;
  if (loggedIn) {
    $("signedInName").textContent = user.displayName || "کاربر سایت";
    $("signedInEmail").textContent = user.email || "";
    const avatarBox = $("signedInAvatar"); avatarBox.innerHTML = "";
    if (user.photoURL) { const img = document.createElement("img"); img.src = user.photoURL; img.alt = ""; avatarBox.appendChild(img); }
    else avatarBox.textContent = (user.displayName || user.email || "ع").trim().charAt(0).toUpperCase();
    modalTitle.textContent = "حساب کاربری شما";
    subtitle.textContent = "وضعیت ورود شما فعال است.";
  } else {
    form.hidden = false; googleButton.hidden = false;
    document.querySelector(".auth-divider").hidden = false;
    modeToggle.hidden = false;
    setMode(mode);
  }
}


// ذخیره حداقلی پروفایل در Firestore؛ اطلاعات حساس یا گذرواژه ذخیره نمی‌شود.
async function syncUserProfile(user) {
  if (!user || !sharedDb) return;
  const profileRef = doc(sharedDb, "users", user.uid);
  const existing = await getDoc(profileRef);
  const profile = {
    uid: user.uid,
    displayName: user.displayName || "",
    email: user.email || "",
    photoURL: user.photoURL || "",
    providerIds: (user.providerData || []).map(provider => provider.providerId),
    updatedAt: serverTimestamp()
  };
  if (!existing.exists()) profile.createdAt = serverTimestamp();
  await setDoc(profileRef, profile, { merge: true });
}

$("accountButton").addEventListener("click", openModal);
$("authClose").addEventListener("click", closeModal);
overlay.addEventListener("click", (event) => { if (event.target === overlay) closeModal(); });
document.addEventListener("keydown", (event) => { if (event.key === "Escape" && !overlay.hidden) closeModal(); });
modeToggle.addEventListener("click", () => setMode(mode === "login" ? "signup" : "login"));

// رابط اعلان‌ها در حالت مستقل کار می‌کند؛ نشان تعداد خوانده‌نشده در مرورگر ذخیره می‌شود.
const noticeButton = $("notificationButton");
const noticePanel = $("notificationPanel");
const noticeBadge = $("notificationBadge");
try { if (localStorage.getItem("ali-notifications-read") === "yes") { document.querySelectorAll(".notification-item").forEach(n => n.classList.remove("unread")); noticeBadge.hidden = true; } } catch (_) {}
noticeButton.addEventListener("click", () => {
  const open = noticePanel.hidden;
  noticePanel.hidden = !open;
  noticeButton.setAttribute("aria-expanded", String(open));
});
document.addEventListener("click", (event) => {
  if (!noticePanel.hidden && !noticePanel.contains(event.target) && !noticeButton.contains(event.target)) {
    noticePanel.hidden = true; noticeButton.setAttribute("aria-expanded", "false");
  }
});
$("markNotificationsRead").addEventListener("click", () => {
  document.querySelectorAll(".notification-item").forEach(n => n.classList.remove("unread"));
  noticeBadge.hidden = true;
  try { localStorage.setItem("ali-notifications-read", "yes"); } catch (_) {}
});

// اگر هنوز پروژه Firebase تنظیم نشده باشد، فرم فقط رابط آماده را نمایش می‌دهد و ورود را شبیه‌سازی نمی‌کند.
if (!isFirebaseConfigured) {
  warning.hidden = false;
  const explain = () => showMessage("برای ورود واقعی، ابتدا مراحل README را انجام دهید و فایل firebase-config.js را تکمیل کنید.", true);
  googleButton.addEventListener("click", explain);
  form.addEventListener("submit", (event) => { event.preventDefault(); explain(); });
  resetButton.addEventListener("click", explain);
  $("signOutButton").addEventListener("click", () => { closeModal(); });
} else {
  try {
    auth = sharedAuth;
    const googleProvider = new GoogleAuthProvider();
    googleProvider.setCustomParameters({ prompt: "select_account" });
    warning.hidden = true;

    googleButton.addEventListener("click", async () => {
      googleButton.disabled = true; showMessage("در حال اتصال به Google…");
      try { await signInWithPopup(auth, googleProvider); showMessage("ورود با موفقیت انجام شد."); }
      catch (error) { showMessage(translateError(error), true); }
      finally { googleButton.disabled = false; }
    });
    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      submitButton.disabled = true;
      try {
        if (mode === "signup") {
          const credential = await createUserWithEmailAndPassword(auth, $("authEmail").value.trim(), $("authPassword").value);
          const displayName = nameInput.value.trim();
          if (displayName) await updateProfile(credential.user, { displayName });
          renderUser(auth.currentUser); showMessage("حساب کاربری با موفقیت ساخته شد.");
        } else {
          await signInWithEmailAndPassword(auth, $("authEmail").value.trim(), $("authPassword").value);
          renderUser(auth.currentUser); showMessage("ورود با موفقیت انجام شد.");
        }
      } catch (error) { showMessage(translateError(error), true); }
      finally { submitButton.disabled = false; }
    });
    resetButton.addEventListener("click", async () => {
      const email = $("authEmail").value.trim();
      if (!email) { showMessage("ابتدا آدرس ایمیل خود را وارد کنید.", true); return; }
      try { await sendPasswordResetEmail(auth, email); showMessage("اگر این ایمیل ثبت شده باشد، لینک بازیابی گذرواژه ارسال می‌شود."); }
      catch (error) { showMessage(translateError(error), true); }
    });
    $("signOutButton").addEventListener("click", async () => {
      try { await signOut(auth); showMessage("از حساب خارج شدید."); renderUser(null); }
      catch (error) { showMessage(translateError(error), true); }
    });
    onAuthStateChanged(auth, async (user) => {
      renderUser(user);
      if (user) {
        warning.hidden = true;
        try { await syncUserProfile(user); }
        catch (error) {
          console.error("Firestore profile sync failed", error);
          showMessage("ورود انجام شد، اما ذخیره پروفایل در Firestore ناموفق بود؛ قوانین دسترسی را بررسی کنید.", true);
        }
      }
    });
  } catch (error) {
    warning.hidden = false;
    showMessage("پیکربندی Firebase نامعتبر است؛ فایل firebase-config.js را بررسی کنید.", true);
    console.error("Firebase initialization error", error);
  }
}
