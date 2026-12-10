/* =========================================================
   Medicine Cabinet – landing page scripts
   ========================================================= */

/* ---------------------------------------------------------
   CONFIG – official app store URLs.
   - While a URL is empty (""), its button shows "Coming soon"
     and clicking it shows a friendly message instead of a link.
   - Do not invent URLs. Use the real ones from the stores:
       Google Play: https://play.google.com/store/apps/details?id=com.medicinecabinet.app
       App Store:   https://apps.apple.com/app/idYOUR_APP_ID
   --------------------------------------------------------- */
const CONFIG = {
  googlePlayUrl: "https://play.google.com/store/apps/details?id=com.medicinecabinet.app",
  appStoreUrl: "",
  comingSoonMessage: "Medicine Cabinet is in testing. Store links will be available soon.",
};

document.documentElement.classList.add("js");

const ARABIC_COPY = {
  "Medicine Cabinet – Your family's medicines, organized": "خزانة الأدوية – أدوية عائلتك منظمة",
  "Medicine Cabinet helps families organize medicines, track expiry dates and quantities, and set medication reminders in one shared household.": "يساعد تطبيق خزانة الأدوية العائلات على تنظيم الأدوية ومتابعة تواريخ الصلاحية والكميات وضبط مواعيد التذكير ضمن منزل مشترك.",
  "Skip to content": "تخطي إلى المحتوى",
  "Medicine Cabinet home": "الصفحة الرئيسية لخزانة الأدوية",
  "Main navigation": "القائمة الرئيسية",
  "Home": "الرئيسية",
  "About": "عن التطبيق",
  "Features": "المميزات",
  "How It Works": "كيف يعمل",
  "Contact": "تواصل معنا",
  "Download App": "حمّل التطبيق",
  "Dark mode": "الوضع الداكن",
  "Light mode": "الوضع الفاتح",
  "Open menu": "فتح القائمة",
  "Close menu": "إغلاق القائمة",
  "Available on Google Play": "متوفر على Google Play",
  "Your Family's Health, Organized in One Place.": "صحة عائلتك، منظمة في مكان واحد.",
  "Take control of your family's medications. Track medicines, monitor expiration dates, and never miss an important reminder.": "تحكّم في أدوية عائلتك. تابع الأدوية وتواريخ صلاحيتها، ولا تفوّت أي تذكير مهم.",
  "Explore Features": "اكتشف المميزات",
  "Join or create a household screen": "شاشة الانضمام إلى منزل أو إنشاء منزل جديد",
  "Medicine Cabinet home screen showing medicine count, expired and ended stock": "الشاشة الرئيسية لخزانة الأدوية وتعرض عدد الأدوية والمنتهي منها وما نفد مخزونه",
  "Expiry alert": "تنبيه انتهاء الصلاحية",
  "Spot expired medicines": "تعرّف على الأدوية منتهية الصلاحية",
  "Reminder set": "تم ضبط التذكير",
  "Alarm with your note": "منبّه مع ملاحظتك",
  "Low stock": "المخزون منخفض",
  "Know when it ends": "اعرف متى ينفد",
  "Medicine details screen with expiry date, quantity and owner": "شاشة تفاصيل الدواء وتاريخ صلاحيته وكميته ومالكه",
  "Simplifying Medicine Management for Every Family": "إدارة الأدوية بسهولة لكل عائلة",
  "Medicines pile up in drawers, bags and bathroom shelves. Nobody knows what is left, what has expired, or who bought what.": "تتراكم الأدوية في الأدراج والحقائب ورفوف الحمام، ولا يعرف أحد ما تبقّى منها أو ما انتهت صلاحيته أو من اشتراه.",
  "Medicine Cabinet puts everything in one shared household. Everyone sees the same list, the same quantities and the same expiry dates, so you always know what you have before you need it.": "يجمع تطبيق خزانة الأدوية كل شيء في منزل مشترك. يرى الجميع القائمة والكميات وتواريخ الصلاحية نفسها، لتعرف دائمًا ما لديك قبل أن تحتاج إليه.",
  "One shared list for the whole family": "قائمة واحدة مشتركة لجميع أفراد العائلة",
  "Clear status for every medicine: healthy, low or expired": "حالة واضحة لكل دواء: سليم أو منخفض أو منتهي الصلاحية",
  "Details, owner and storage place at a glance": "التفاصيل والمالك ومكان التخزين بنظرة واحدة",
  "Everything your cabinet needs": "كل ما تحتاج إليه خزانة أدويتك",
  "Seven simple tools that work together to keep your family's medicines under control.": "سبع أدوات سهلة تعمل معًا لتنظيم أدوية عائلتك.",
  "Household Management": "إدارة المنزل",
  "Create or join a household and manage shared medications with family members.": "أنشئ منزلًا أو انضم إلى منزل قائم، وأدر الأدوية المشتركة مع أفراد العائلة.",
  "Medicine Scanning": "مسح الأدوية",
  "Scan medicines to make adding and managing medication information easier.": "امسح الأدوية لتسهيل إضافتها وإدارة معلوماتها.",
  "Smart Reminders": "تذكيرات ذكية",
  "Stay on track with medication schedules and important reminders.": "التزم بمواعيد الأدوية والتذكيرات المهمة.",
  "Expiry Date Alerts": "تنبيهات الصلاحية",
  "Keep track of expiration dates and identify expired medicines.": "تابع تواريخ الصلاحية وتعرّف على الأدوية المنتهية.",
  "Quantity Tracking": "متابعة الكميات",
  "Monitor medicine quantities and get alerts when supplies are running low.": "تابع كميات الأدوية واحصل على تنبيه عند اقتراب نفادها.",
  "Medicine Search": "البحث عن الأدوية",
  "Find medicines quickly and view their details.": "اعثر على الأدوية بسرعة واطّلع على تفاصيلها.",
  "Family Members": "أفراد العائلة",
  "Manage household members and access shared medicine information.": "أدر أفراد المنزل واطّلع على معلومات الأدوية المشتركة.",
  "How it works": "كيف يعمل",
  "From sign-up to a fully organized cabinet in three steps.": "من إنشاء الحساب إلى تنظيم خزانة الأدوية، في ثلاث خطوات.",
  "Join or create a household": "الانضمام إلى منزل أو إنشاء منزل",
  "Create or Join Your Household": "أنشئ منزلك أو انضم إليه",
  "Start a new household, or join your family's with a household ID or QR code.": "أنشئ منزلًا جديدًا أو انضم إلى منزل عائلتك باستخدام معرّف المنزل أو رمز QR.",
  "Scan a medicine from the home screen": "امسح دواءً من الشاشة الرئيسية",
  "Add and Organize Your Medicines": "أضف أدويتك ونظّمها",
  "Scan a medicine and add it in seconds. Set its quantity and expiry date.": "امسح الدواء وأضفه خلال ثوانٍ، ثم حدّد كميته وتاريخ صلاحيته.",
  "Alerts screen listing medicines by status": "شاشة التنبيهات التي تعرض الأدوية حسب حالتها",
  "Track, Manage, and Stay Updated": "تابع وأدر أدويتك وابقَ على اطلاع",
  "Check status, set reminders and see what needs attention.": "تحقق من الحالة، واضبط التذكيرات، واعرف ما يحتاج إلى انتباهك.",
  "See the app": "تعرّف على التطبيق",
  "Real screens from Medicine Cabinet, in English and Arabic.": "شاشات حقيقية من تطبيق خزانة الأدوية باللغتين العربية والإنجليزية.",
  "App screenshots, scroll horizontally": "لقطات شاشة التطبيق، مرّر أفقيًا",
  "Splash screen": "شاشة البداية",
  "Welcome": "مرحبًا",
  "Introduction to organizing medicines in one cabinet": "مقدمة عن تنظيم الأدوية في خزانة واحدة",
  "Keep medicines in one place": "اجمع الأدوية في مكان واحد",
  "Store and organize your family's medicines together in one easy-to-find cabinet.": "احفظ أدوية عائلتك ونظّمها في خزانة واحدة يسهل الوصول إليها.",
  "Introduction to scanning medicine details": "مقدمة عن مسح تفاصيل الأدوية",
  "Scan medicine details": "امسح تفاصيل الدواء",
  "Take a photo to help identify medicine information and its expiry date.": "التقط صورة للمساعدة في تحديد معلومات الدواء وتاريخ صلاحيته.",
  "Introduction to tracking medicines and health": "مقدمة عن متابعة الأدوية والحالة الصحية",
  "Track medicines and health": "تابع الأدوية والحالة الصحية",
  "Review expiry dates and remaining quantities to see what needs attention.": "راجع تواريخ الصلاحية والكميات المتبقية لمعرفة ما يحتاج إلى انتباهك.",
  "Medicine Cabinet sign-in screen": "شاشة تسجيل الدخول إلى خزانة الأدوية",
  "Sign in securely": "سجّل الدخول بأمان",
  "Log in with email and password, recover a forgotten password, or continue with Google.": "سجّل الدخول ببريدك الإلكتروني وكلمة المرور، أو استعد كلمة مرورك، أو تابع باستخدام Google.",
  "Create account screen": "شاشة إنشاء حساب",
  "Create your account": "أنشئ حسابك",
  "Join a household using its ID or create a new household": "انضم إلى منزل باستخدام معرّفه أو أنشئ منزلًا جديدًا",
  "Join your household": "انضم إلى منزلك",
  "Create a household or join one using a household ID": "أنشئ منزلًا أو انضم إلى منزل باستخدام معرّفه",
  "Create or join a household": "أنشئ منزلًا أو انضم إليه",
  "Start a shared cabinet with a household name, or join your family's existing household using its ID.": "ابدأ خزانة مشتركة باسم للمنزل، أو انضم إلى منزل عائلتك الحالي باستخدام معرّفه.",
  "Home dashboard": "لوحة التحكم الرئيسية",
  "Searchable list of household medicines with quantities and expiry dates": "قائمة قابلة للبحث بأدوية المنزل وكمياتها وتواريخ صلاحيتها",
  "Browse your medicines": "تصفّح أدويتك",
  "Search the shared inventory and check each medicine's form, remaining quantity, expiry date, and owner.": "ابحث في المخزون المشترك وتحقق من شكل كل دواء وكميته المتبقية وتاريخ صلاحيته ومالكه.",
  "Medicine details in dark mode": "تفاصيل الدواء بالوضع الداكن",
  "Medicine details": "تفاصيل الدواء",
  "Alerts list in Arabic": "قائمة التنبيهات بالعربية",
  "Medicine status": "حالة الدواء",
  "List of medication schedules with actions to complete, edit, or delete": "قائمة مواعيد الأدوية مع خيارات الإكمال والتعديل والحذف",
  "Medication schedules": "جداول مواعيد الأدوية",
  "Review reminders, mark a dose as taken, or edit and remove a schedule.": "راجع التذكيرات، وسجّل الجرعة كمأخوذة، أو عدّل الجدول واحذفه.",
  "Create schedule time picker": "شاشة تحديد وقت الموعد",
  "Create a reminder": "أنشئ تذكيرًا",
  "Household members and their profiles": "أفراد المنزل وملفاتهم الشخصية",
  "Household members": "أفراد المنزل",
  "See who belongs to your household and keep shared medicine information connected to the right people.": "تعرّف على أفراد منزلك واربط معلومات الأدوية المشتركة بالأشخاص المناسبين.",
  "Member profile and medicines assigned to them": "ملف العضو والأدوية المخصصة له",
  "Member details": "تفاصيل العضو",
  "Review a member's profile and the medicines assigned to them.": "راجع الملف الشخصي للعضو والأدوية المخصصة له.",
  "Profile and app settings screen": "شاشة الملف الشخصي وإعدادات التطبيق",
  "Personalize your app": "خصّص تطبيقك",
  "Manage profile and household settings, choose a language, and switch the app's appearance.": "أدر إعدادات الملف الشخصي والمنزل، واختر اللغة ومظهر التطبيق.",
  "Household invitation QR code": "رمز QR لدعوة أفراد المنزل",
  "Invite family members": "ادعُ أفراد عائلتك",
  "Share a household invitation so family members can join the shared medicine cabinet.": "شارك دعوة المنزل لينضم أفراد العائلة إلى خزانة الأدوية المشتركة.",
  "Previous screenshots": "لقطات الشاشة السابقة",
  "Next screenshots": "لقطات الشاشة التالية",
  "Why choose Medicine Cabinet?": "لماذا تختار خزانة الأدوية؟",
  "Easy medicine organization": "تنظيم الأدوية بسهولة",
  "Every medicine in one tidy list with its details.": "كل دواء في قائمة مرتبة مع تفاصيله.",
  "Better household coordination": "تنسيق أفضل بين أفراد المنزل",
  "The whole family sees the same up-to-date cabinet.": "تطّلع العائلة كلها على خزانة محدّثة واحدة.",
  "Expiration date monitoring": "متابعة تواريخ الصلاحية",
  "Know what is healthy and what has expired.": "اعرف الأدوية السليمة والمنتهية الصلاحية.",
  "Convenient medicine tracking": "متابعة مريحة للأدوية",
  "Quantities and storage place, always at hand.": "الكميات ومكان التخزين، دائمًا في متناولك.",
  "Simple and friendly interface": "واجهة بسيطة وسهلة",
  "Clear screens that anyone in the family can use.": "شاشات واضحة يمكن لأي فرد في العائلة استخدامها.",
  "Take the First Step Toward Better Medicine Organization.": "ابدأ الآن نحو تنظيم أفضل للأدوية.",
  "Download Medicine Cabinet and make managing your family's medicines easier.": "حمّل خزانة الأدوية واجعل إدارة أدوية عائلتك أسهل.",
  "Google Play": "Google Play",
  "Get it on": "حمّله من",
  "Coming soon": "قريبًا",
  "App Store": "App Store",
  "Download on the": "حمّله من",
  "Get Medicine Cabinet on Google Play.": "حمّل خزانة الأدوية من Google Play.",
  "A family medicine manager that keeps every household's medicines, quantities and expiry dates in one place.": "تطبيق عائلي لإدارة الأدوية يجمع أدوية المنزل وكمياتها وتواريخ صلاحيتها في مكان واحد.",
  "Navigate": "التنقل",
  "Download": "تنزيل",
  "Egypt": "مصر",
  "Legal": "معلومات قانونية",
  "Privacy Policy": "سياسة الخصوصية",
  "Terms & Conditions": "الشروط والأحكام",
  "Medicine Cabinet. All rights reserved.": "خزانة الأدوية. جميع الحقوق محفوظة.",
  "Medicine Cabinet helps you organize your medicines. It does not replace advice from a doctor or pharmacist.": "يساعدك تطبيق خزانة الأدوية على تنظيم أدويتك، لكنه لا يغني عن استشارة الطبيب أو الصيدلي.",
  "Medicine Cabinet is in testing. Store links will be available soon.": "تطبيق خزانة الأدوية قيد الاختبار. ستتوفر روابط المتاجر قريبًا.",
  "Switch language to Arabic": "التبديل إلى العربية",
  "Switch language to English": "التبديل إلى الإنجليزية",
  "Switch to dark mode": "التبديل إلى الوضع الداكن",
  "Switch to light mode": "التبديل إلى الوضع الفاتح"
};

let currentLanguage = "en";

function applyLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const sourceText = element.dataset.i18n;
    const translatedText = language === "ar" ? ARABIC_COPY[sourceText] : sourceText;
    const attribute = element.dataset.i18nAttr;
    if (attribute) {
      element.setAttribute(attribute, translatedText);
      return;
    }

    const textNode = [...element.childNodes].find((node) => node.nodeType === Node.TEXT_NODE && node.textContent.trim());
    if (!textNode) {
      element.textContent = translatedText;
      return;
    }

    const leadingSpace = textNode.textContent.match(/^\s*/)[0];
    const trailingSpace = textNode.textContent.match(/\s*$/)[0];
    textNode.textContent = `${leadingSpace}${translatedText}${trailingSpace}`;
  });

  document.title = language === "ar"
    ? ARABIC_COPY["Medicine Cabinet – Your family's medicines, organized"]
    : "Medicine Cabinet – Your family's medicines, organized";
  document.getElementById("languageToggle").textContent = language === "ar" ? "English" : "العربية";
  document.getElementById("languageToggle").lang = language === "ar" ? "en" : "ar";
  const languageLabel = language === "ar" ? "Switch language to English" : "Switch language to Arabic";
  document.getElementById("languageToggle").setAttribute(
    "aria-label",
    language === "ar" ? ARABIC_COPY[languageLabel] : languageLabel
  );

  const navToggle = document.getElementById("navToggle");
  const menuLabel = navToggle.getAttribute("aria-expanded") === "true" ? "Close menu" : "Open menu";
  navToggle.setAttribute("aria-label", language === "ar" ? ARABIC_COPY[menuLabel] : menuLabel);
  const isDark = document.documentElement.dataset.theme === "dark";
  document.getElementById("themeLabel").textContent = language === "ar"
    ? ARABIC_COPY[isDark ? "Light mode" : "Dark mode"]
    : isDark ? "Light mode" : "Dark mode";
  const themeLabel = isDark ? "Switch to light mode" : "Switch to dark mode";
  document.getElementById("themeToggle").setAttribute(
    "aria-label",
    language === "ar" ? ARABIC_COPY[themeLabel] : themeLabel
  );
  localStorage.setItem("medicineCabinetLanguage", language);
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const isDark = theme === "dark";
  const themeToggle = document.getElementById("themeToggle");
  const themeLabel = document.getElementById("themeLabel");
  themeToggle.querySelector("i").className = `fa-solid ${isDark ? "fa-sun" : "fa-moon"}`;
  themeLabel.textContent = currentLanguage === "ar"
    ? ARABIC_COPY[isDark ? "Light mode" : "Dark mode"]
    : isDark ? "Light mode" : "Dark mode";
  const themeLabelKey = isDark ? "Switch to light mode" : "Switch to dark mode";
  themeToggle.setAttribute(
    "aria-label",
    currentLanguage === "ar" ? ARABIC_COPY[themeLabelKey] : themeLabelKey
  );
  document.querySelector('meta[name="theme-color"]').content = isDark ? "#0c1510" : "#2E8B57";
  localStorage.setItem("medicineCabinetTheme", theme);
}

(function initPreferences() {
  const savedLanguage = localStorage.getItem("medicineCabinetLanguage");
  const savedTheme = localStorage.getItem("medicineCabinetTheme");
  applyTheme(savedTheme === "dark" ? "dark" : "light");
  applyLanguage(savedLanguage === "ar" ? "ar" : "en");

  document.getElementById("languageToggle").addEventListener("click", () => {
    applyLanguage(currentLanguage === "en" ? "ar" : "en");
  });
  document.getElementById("themeToggle").addEventListener("click", () => {
    applyTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
  });
})();

/* ---------- Store buttons ---------- */
(function initStoreButtons() {
  const urls = { googlePlay: CONFIG.googlePlayUrl, appStore: CONFIG.appStoreUrl };
  const note = document.getElementById("storeNote");
  let anyLive = false;

  document.querySelectorAll("[data-store]").forEach((btn) => {
    const url = (urls[btn.dataset.store] || "").trim();
    if (url) {
      anyLive = true;
      btn.href = url;
      btn.target = "_blank";
      btn.rel = "noopener noreferrer";
      btn.classList.add("is-live");
    } else {
      btn.setAttribute("aria-disabled", "true");
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        showToast(currentLanguage === "ar" ? ARABIC_COPY[CONFIG.comingSoonMessage] : CONFIG.comingSoonMessage);
      });
    }
  });

  if (anyLive && note) note.hidden = true;
})();

/* ---------- Toast ---------- */
let toastTimer;
function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 3200);
}

/* ---------- Mobile menu ---------- */
(function initNav() {
  const nav = document.getElementById("nav");
  const toggle = document.getElementById("navToggle");
  const links = document.getElementById("navLinks");

  function setOpen(open) {
    links.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    const label = open ? "Close menu" : "Open menu";
    toggle.setAttribute("aria-label", currentLanguage === "ar" ? ARABIC_COPY[label] : label);
  }

  toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
  links.querySelectorAll("a, button").forEach((item) => item.addEventListener("click", () => setOpen(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setOpen(false); });
  document.addEventListener("click", (e) => { if (!nav.contains(e.target)) setOpen(false); });

  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* Highlight the link of the section currently in view */
  const navLinks = [...links.querySelectorAll(".nav__link")];
  const map = new Map(navLinks.map((a) => [a.getAttribute("href").slice(1), a]));
  const sections = ["home", "about", "features", "how-it-works"].map((id) => document.getElementById(id)).filter(Boolean);
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((a) => a.classList.remove("is-active"));
      const link = map.get(entry.target.id);
      if (link) link.classList.add("is-active");
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach((s) => spy.observe(s));
})();

/* ---------- Scroll reveal ---------- */
(function initReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) { items.forEach((el) => el.classList.add("is-in")); return; }
  const io = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add("is-in"); obs.unobserve(entry.target); }
    });
  }, { threshold: 0.12 });
  items.forEach((el) => io.observe(el));
})();

/* ---------- Gallery arrows ---------- */
(function initGallery() {
  const gallery = document.getElementById("gallery");
  const prev = document.getElementById("galPrev");
  const next = document.getElementById("galNext");
  if (!gallery) return;
  const step = () => Math.max(gallery.clientWidth * 0.6, 280);
  prev.addEventListener("click", () => gallery.scrollBy({ left: -step(), behavior: "smooth" }));
  next.addEventListener("click", () => gallery.scrollBy({ left: step(), behavior: "smooth" }));
  gallery.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") gallery.scrollBy({ left: step(), behavior: "smooth" });
    if (e.key === "ArrowLeft") gallery.scrollBy({ left: -step(), behavior: "smooth" });
  });
})();

/* ---------- Footer year ---------- */
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();
