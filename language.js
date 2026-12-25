(() => {
  const button = document.querySelector(".lang-toggle");
  if (!button) return;
  const translations = {
    fa: {
      nav: ["امکانات", "راهنمای شروع", "پرسش‌های متداول", "دانلود ↗"],
      eyebrow: "ابزار پایش سیستم ویندوز",
      heroTitle: "سیستم شما؛<br><em>همه‌چیز در یک نگاه.</em>",
      heroDesc: "یک داشبورد دسکتاپ متمرکز برای موارد مهم: پردازنده، حافظه، فضای ذخیره‌سازی، فرایندها و فعالیت شبکه. اطلاعات روشن، بدون شلوغی.",
      get: "دریافت ZCore", explore: "مشاهده امکانات",
      pills: ["● ویندوز ۶۴ بیتی", "● نسخه رایگان", "● ساخته‌شده توسط Zyvora"],
      strip: "یک فضای کاری ساده <b>•</b> نمای زنده از سیستم <b>•</b> ساخته‌شده توسط ZYVORA",
      featuresEyebrow: "۰۱ / امکانات", featuresTitle: "هرآنچه مهم است؛<br><em>بدون موارد اضافی.</em>",
      featuresIntro: "بخش‌های مهم رایانه‌تان را از طریق یک رابط تاریک و متمرکز زیر نظر بگیرید.",
      featureLabels: ["۰۱ — عملکرد","۰۲ — فرایندها","۰۳ — فضای ذخیره‌سازی","۰۴ — شبکه","۰۵ — نمای جمع‌وجور"],
      featureTitles: ["از وضعیت رایانه‌تان باخبر شوید.","ببینید چه چیزهایی در حال اجرا هستند.","فضای ذخیره‌سازی را مدیریت کنید.","فعالیت شبکه را دنبال کنید.","همیشه در دسترس داشته باشید."],
      featureDescs: ["میزان استفاده از پردازنده، حافظه و تاریخچه فعالیت را در یک نما دنبال کنید.","فرایندهای فعال را جست‌وجو کنید و شناسه و میزان استفاده از منابع آن‌ها را ببینید.","درایوها، فایل‌سیستم، فضای استفاده‌شده و ظرفیت آزاد را مشاهده کنید.","سرعت انتقال داده و آمار رابط‌های شبکه را ببینید.","مصرف پردازنده و رم را در نمای جمع‌وجور مشاهده کنید."],
      howEyebrow: "۰۲ / شروع کار", howTitle: "در چند قدم<br><em>آماده استفاده شوید.</em>",
      howDesc: "نسخه موردنظر را دریافت و روی رایانه ویندوزی نصب کنید؛ سپس نمای کلی سیستم را باز کنید.",
      howLink: "رفتن به بخش دانلود ↗", steps: ["دریافت فایل","نصب","پایش سیستم"],
      stepDesc: ["نسخه نصب ۶۴ بیتی را دانلود کنید.","فایل نصب را اجرا کنید و مراحل نصب را انجام دهید.","ZCore را باز کنید و داشبورد سیستم را بررسی کنید."],
      downloadEyebrow: "● مرکز دانلود", downloadTitle: "نسخه موردنظر<br><em>خود را انتخاب کنید.</em>",
      downloadDesc: "بسته ویندوز متناسب با نیازتان را انتخاب کنید. هر دو فایل روی UUpload میزبانی می‌شوند.",
      downloadPills: ["ساخته‌شده توسط ZYVORA","دانلودهای رسمی"],
      installer: "ویندوز ۶۴ بیتی · نصبی", portable: "نسخه قابل‌حمل · بدون نصب",
      android: "اندروید · به‌زودی", linux: "لینوکس · به‌زودی",
      downloadNote: "بسته‌های ویندوز روی UUpload میزبانی می‌شوند. نسخه‌های اندروید و لینوکس هنوز منتشر نشده‌اند.",
      disclosure: "توجه درباره میزبانی شخص ثالث:",
      disclosureText: "UUpload فقط میزبان فایل‌هاست و اسپانسر، شریک تجاری یا تأییدکننده ZCore و Zyvora نیست.",
      faqEyebrow: "۰۳ / پرسش‌ها", faqTitle: "خوب است <em>بدانید.</em>",
      faqIntro: "پاسخ کوتاه به پرسش‌های مربوط به ZCore، سازگاری و دانلود.",
      questions: ["ZCore چیست؟","چه نسخه‌هایی از ویندوز پشتیبانی می‌شوند؟","آیا ZCore رایگان است؟","آیا نمایش دمای پردازنده روی همه رایانه‌ها کار می‌کند؟","آیا برنامه اطلاعات سیستم را از طریق اینترنت ارسال می‌کند؟"],
      answers: ["ZCore ابزار دسکتاپ پایش سیستم ویندوز از Zyvora است.","ZCore برای ویندوز ۶۴ بیتی طراحی شده است.","بله. بسته‌های فعلی ویندوز رایگان هستند.","خیر. دما فقط در صورت پشتیبانی سنسور سخت‌افزاری نمایش داده می‌شود.","داشبورد اطلاعات محلی سیستم را می‌خواند."],
      lastEyebrow: "ZYVORA / بساز · خلق کن · نوآوری کن",
      lastTitle: "شفافیت برای<br><em>رایانه روزمره شما.</em>",
      lastButton: "مشاهده ZCore ↑", footer: "بساز. خلق کن. نوآوری کن.",
      github: "Zyvora در گیت‌هاب ↗", copyright: "تمام حقوق محفوظ است.",
      title: "ZCore | ابزار پایش سیستم ویندوز — زیوورا",
      description: "ZCore ابزار رایگان پایش سیستم ویندوز از Zyvora؛ مشاهده وضعیت پردازنده، رم، فضای ذخیره‌سازی، فرایندها و شبکه."
    },
    en: {
      nav: ["Features","How it works","FAQ","Download ↗"],
      eyebrow: "WINDOWS SYSTEM MONITOR",
      heroTitle: "Your system.<br><em>At a glance.</em>",
      heroDesc: "A focused desktop dashboard for the essentials: CPU, memory, storage, processes and network activity. Clear system insight, without the clutter.",
      get: "Get ZCore", explore: "Explore features",
      pills: ["● Windows x64","● Free build","● By Zyvora"],
      strip: "ONE CLEAN WORKSPACE <b>•</b> REAL-TIME SYSTEM SNAPSHOT <b>•</b> BUILT WITH ZYVORA",
      featuresEyebrow: "01 / CAPABILITIES", featuresTitle: "Everything important.<br><em>Nothing in the way.</em>",
      featuresIntro: "Keep an eye on the parts of your PC that matter, from one dark, focused interface.",
      featureLabels: ["01 — PERFORMANCE","02 — PROCESSES","03 — STORAGE","04 — NETWORK","05 — COMPACT VIEW"],
      featureTitles: ["See how your PC is doing.","Know what's running.","Understand your space.","Track network activity.","Keep it close."],
      featureDescs: ["Follow CPU load, memory usage and activity history in a single view.","Search active processes and inspect their IDs and resource usage.","Review detected volumes, file systems, used space and free capacity.","View transfer rates and available network interface statistics.","View CPU and RAM usage in the compact widget."],
      howEyebrow: "02 / GET STARTED", howTitle: "Up and running<br><em>in a few steps.</em>",
      howDesc: "Download the latest build, install it on your Windows PC, and open your system overview.",
      howLink: "Go to download ↗", steps: ["Download","Install","Monitor"],
      stepDesc: ["Get the x64 installer from the download link.","Run the setup package and follow the installer.","Open ZCore and explore your system dashboard."],
      downloadEyebrow: "● DOWNLOAD CENTER", downloadTitle: "Choose your<br><em>platform.</em>",
      downloadDesc: "Choose the Windows package that fits your needs. Both downloads are hosted by UUpload.",
      downloadPills: ["BY ZYVORA","OFFICIAL DOWNLOADS"],
      installer: "Windows 64-bit · Installer", portable: "Portable · No installation",
      android: "Android · Coming soon", linux: "Linux · Coming soon",
      downloadNote: "Windows packages are hosted on UUpload. Android and Linux versions are not available yet.",
      disclosure: "Third-party hosting notice:",
      disclosureText: "UUpload only hosts the files. UUpload is not a sponsor, partner, or endorser of ZCore or Zyvora.",
      faqEyebrow: "03 / QUESTIONS", faqTitle: "Good to <em>know.</em>",
      faqIntro: "Short answers about ZCore, compatibility and downloads.",
      questions: ["What is ZCore?","Which Windows versions are supported?","Is ZCore free?","Does CPU temperature work on every PC?","Does the app send system telemetry online?"],
      answers: ["ZCore is a Windows desktop system monitor by Zyvora.","ZCore targets 64-bit Windows.","Yes. The current Windows packages are provided free.","No. Temperature is displayed only when compatible hardware sensors expose a readable value.","The dashboard reads local system metrics."],
      lastEyebrow: "ZYVORA / BUILD · CREATE · INNOVATE",
      lastTitle: "Clarity for your<br><em>everyday machine.</em>",
      lastButton: "Explore ZCore ↑", footer: "Build. Create. Innovate.",
      github: "Zyvora on GitHub ↗", copyright: "All rights reserved.",
      title: "ZCore — Official Website | Zyvora",
      description: "ZCore by Zyvora is a free Windows system monitor for CPU, RAM, storage, processes and network activity."
    }
  };
  const setText = (selector, value, html = false) => {
    const el = document.querySelector(selector);
    if (el) html ? el.innerHTML = value : el.textContent = value;
  };
  const apply = lang => {
    const t = translations[lang];
    const fa = lang === "fa";
    document.documentElement.lang = lang;
    document.documentElement.dir = fa ? "rtl" : "ltr";
    button.textContent = fa ? "English" : "فارسی";
    button.setAttribute("aria-label", fa ? "Switch language to English" : "تغییر زبان به فارسی");
    button.setAttribute("aria-pressed", String(fa));
    document.querySelectorAll("nav a").forEach((el,i) => { if (t.nav[i]) el.textContent = t.nav[i]; });
    setText(".skip", fa ? "رفتن به محتوای اصلی" : "Skip to content");
    setText(".hero .eyebrow", t.eyebrow + " BY ZYVORA");
    setText(".hero h1", t.heroTitle, true); setText(".copy>p",t.heroDesc);
    const heroBtns=document.querySelectorAll(".hero .actions .btn");
    if(heroBtns[0])heroBtns[0].innerHTML=t.get+" <strong>↓</strong>";
    if(heroBtns[1])heroBtns[1].textContent=t.explore+" ↘";
    document.querySelectorAll(".copy .pills span").forEach((e,i)=>e.textContent=t.pills[i]||"");
    setText(".strip .wrap",t.strip,true);
    setText("#features .eyebrow",t.featuresEyebrow);setText("#features h2",t.featuresTitle,true);setText("#features .heading>p",t.featuresIntro);
    document.querySelectorAll(".features article").forEach((e,i)=>{const a=e.querySelector("small"),b=e.querySelector("h3"),c=e.querySelector("p");if(a)a.textContent=t.featureLabels[i]||"";if(b)b.textContent=t.featureTitles[i]||"";if(c)c.textContent=t.featureDescs[i]||"";});
    setText("#how .eyebrow",t.howEyebrow);setText("#how h2",t.howTitle,true);setText("#how .howgrid>div:first-child>p",t.howDesc);setText("#how .link",t.howLink);
    document.querySelectorAll(".steps article").forEach((e,i)=>{const h=e.querySelector("h3"),p=e.querySelector("p");if(h)h.textContent=t.steps[i]||"";if(p)p.textContent=t.stepDesc[i]||"";});
    setText("#download .eyebrow",t.downloadEyebrow);setText("#download h2",t.downloadTitle,true);setText(".downloadbox p",t.downloadDesc);
    document.querySelectorAll(".downloadbox .pills span").forEach((e,i)=>e.textContent=t.downloadPills[i]||"");
    const db=document.querySelectorAll(".download-options .btn");[t.installer,t.portable,t.android,t.linux].forEach((v,i)=>{if(db[i])db[i].textContent=v;});
    setText(".download-options small",t.downloadNote);
    const notice=document.querySelector(".notice span");if(notice)notice.innerHTML="<b>"+t.disclosure+"</b> "+t.disclosureText;
    setText("#faq .eyebrow",t.faqEyebrow);setText("#faq h2",t.faqTitle,true);setText("#faq .heading>p",t.faqIntro);
    document.querySelectorAll(".questions details").forEach((e,i)=>{const s=e.querySelector("summary"),p=e.querySelector("p");if(s)s.innerHTML=t.questions[i]+'<b>＋</b>';if(p)p.textContent=t.answers[i]||"";});
    setText(".last .eyebrow",t.lastEyebrow);setText(".last h2",t.lastTitle,true);setText(".last .btn",t.lastButton);
    setText(".foot>p",t.footer);setText(".foot>div a",t.github);
    const cp=document.querySelector(".copyright span");if(cp)cp.innerHTML="© "+new Date().getFullYear()+" Zyvora. "+t.copyright;
    document.title=t.title;
    const desc=document.querySelector('meta[name="description"]');if(desc)desc.content=t.description;
    try{localStorage.setItem("zcore-language",lang);}catch(e){}
  };
  button.addEventListener("click", () => apply(document.documentElement.lang === "fa" ? "en" : "fa"));
  let initial="en";try{initial=localStorage.getItem("zcore-language")||"en";}catch(e){}
  apply(initial === "fa" ? "fa" : "en");
})();