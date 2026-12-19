{
const BUILD = "public-1.0";
const TZ = "Asia/Riyadh";
const LECTURES = [
  {id:"L01", title:"HPLC Fundamentals & Separation Science", date:"2026-12-25", cover:"cover-l01.jpg"},
  {id:"L02", title:"Instrumentation & Flow Path Mastery", date:"2027-01-01"},
  {id:"L03", title:"Method Parameters, SST & Run Control", date:"2027-01-08"},
  {id:"L04", title:"Pressure, Flow & Retention-Time", date:"2027-01-15"},
  {id:"L05", title:"Chromatogram Interpretation & Troubleshooting", date:"2027-01-22"},
  {id:"L06", title:"Pharmaceutical QC: Investigate & Decide", date:"2027-01-29"}
].map(l => ({...l,
  defaultRelease: l.date + "T22:15:00+03:00"}));
const ROUTES = {FOU:"Foundation", PRO:"Professional", ADV:"Advanced"};
const COLORS = ["#F5D76E","#3FD0E0","#FF7A59","#B3A8FF","#3DDC97","#4FC3F7"];
const OUTS = [["Explain the separation","Mobile phase, stationary phase and analyte behaviour, and why retention changes."],["Trace the flow path","Pump, injector, column, detector and CDS, and what each one can do wrong."],["Control the run","Method parameters, system suitability and when a run is fit to report."],["Diagnose pressure, flow and retention time","Locate the evidence before naming the faulty part."],["Interpret and troubleshoot chromatograms","Peak shape, baseline and integration problems, read in order."],["Investigate and decide","Pharmaceutical QC cases closed with a documented, defensible decision."]];
const ICONS = ['<circle cx="12" cy="12" r="8"/><path d="M8 12h8"/>','<path d="M3 12h4l3-6 4 12 3-6h4"/>','<rect x="4" y="5" width="16" height="14" rx="2"/><path d="M8 10l3 3 5-5"/>','<circle cx="12" cy="13" r="7"/><path d="M12 13l4-3M12 3v3"/>','<path d="M3 19h18M5 19C8 19 8 6 10 6s2 13 4 13 2-8 3-8 2 8 4 8"/>','<path d="M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM16 16l5 5"/>'];

const $ = id => document.getElementById(id);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const safeUrl = u => (typeof u === "string" && (u.startsWith("https://") || u.startsWith("/_blob/"))) ? u : "";
const fmt = iso => { if (!iso) return "—"; const d = new Date(iso); if (isNaN(d)) return "—";
  return d.toLocaleString(LOCALE(),{timeZone:TZ,weekday:"short",day:"numeric",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit"}) + (LANG === "ar" ? " بتوقيت الرياض" : " Riyadh"); };
const fmtDate = ymd => new Date(ymd + "T12:00:00+03:00").toLocaleDateString(LOCALE(),{timeZone:TZ,weekday:"short",day:"numeric",month:"short",year:"numeric"});
const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2,8);
const kb = n => n > 1048576 ? (n/1048576).toFixed(1)+" MB" : Math.round(n/1024)+" KB";


/* ---------- language ---------- */
const AR = {
 "Register now":"سجّل الآن","Register by email":"سجّل بالإيميل","Register by email, or book directly with the Pharma Pro team on WhatsApp.":"سجّل بالإيميل، أو احجز مباشرة مع فريق فارما برو على واتساب.",
 'Fill in your details: your email app opens a ready message to <b dir="ltr">yehiarashad@gmail.com</b>. Press send and we confirm your seat.':'املأ بياناتك وسيفتح تطبيق الإيميل رسالة جاهزة إلى <b dir="ltr">yehiarashad@gmail.com</b>. اضغط إرسال وسنؤكد مقعدك.',
 "Prepare my registration email":"جهّز إيميل التسجيل","<b>Your registration email is ready.</b>":"<b>إيميل التسجيل جاهز.</b>","Open my email app":"افتح تطبيق الإيميل","Copy the message":"انسخ الرسالة",
 'If your email app does not open, copy the message and send it to <b dir="ltr">yehiarashad@gmail.com</b>, or book on WhatsApp.':'لو تطبيق الإيميل لم يفتح، انسخ الرسالة وأرسلها إلى <b dir="ltr">yehiarashad@gmail.com</b>، أو احجز على واتساب.',
 "Copied. Paste it in an email to yehiarashad@gmail.com.":"تم النسخ. الصقها في إيميل إلى yehiarashad@gmail.com.","Copy was blocked; please write the details in an email.":"تعذّر النسخ؛ من فضلك اكتب البيانات في إيميل.",
 "Book your seat":"احجز مقعدك","How to join":"طريقة الاشتراك","Message the Pharma Pro team on WhatsApp to book your seat.":"راسل فريق فارما برو على واتساب لحجز مقعدك.",
 "After your booking is confirmed you receive your personal course portal access.":"بعد تأكيد الحجز تحصل على دخولك الخاص لمنصة الكورس.","Live sessions every Friday, 20:00–22:15 Riyadh time.":'حلقات مباشرة كل جمعة، <span dir="ltr">20:00–22:15</span> بتوقيت الرياض.',
 "Booking, payment questions and enquiries are handled by the Pharma Pro team on WhatsApp.":"الحجز وأسئلة الدفع والاستفسارات يتولاها فريق فارما برو على واتساب.",
 // header / nav
 "Menu":"القائمة","Outcomes":"المخرجات","Episodes":"الحلقات","Schedule":"المواعيد","Register":"التسجيل","Portal login":"دخول المنصة",
 // hero
 "Six-episode live course · Fridays · Online":"كورس مباشر من 6 حلقات · كل جمعة · أونلاين",
 'Read every chromatogram <span class="grad">like evidence.</span>':'اقرأ كل كروماتوجرام <span class="grad">كأنه دليل.</span>',
 "From the flow path to the final decision: separation science, instrumentation, method control, pressure and retention time, troubleshooting and pharmaceutical investigation.":"من مسار السريان حتى القرار النهائي: علم الفصل، والأجهزة، والتحكم في الـ method، والضغط والـ retention time، وحل المشكلات، والتحقيق في الجودة الدوائية.",
 "6 live episodes":"6 حلقات مباشرة","135 minutes each":"135 دقيقة لكل حلقة","3 assessment routes":"3 مستويات للتقييم","Your own results":"نتيجتك الخاصة",
 "DON'T GUESS. FOLLOW THE EVIDENCE.":"لا تخمّن. اتبع الدليل.",
 "Register with your email":"سجّل بإيميلك","See the six episodes":"شاهد الحلقات الست",
 "Different interactions with the column, different retention times: the idea every episode builds on.":"تفاعل مختلف مع العمود يعني retention time مختلف: الفكرة التي تُبنى عليها كل حلقة.",
 // outcomes
 "What you will be able to do":"ماذا ستستطيع أن تفعل",
 "Explain the separation":"تشرح عملية الفصل","Mobile phase, stationary phase and analyte behaviour, and why retention changes.":"الـ mobile phase والـ stationary phase وسلوك المادة، ولماذا يتغير الـ retention.",
 "Trace the flow path":"تتتبّع مسار السريان","Pump, injector, column, detector and CDS, and what each one can do wrong.":"الـ pump والـ injector والـ column والـ detector والـ CDS، وما الخطأ الذي قد يسببه كل منها.",
 "Control the run":"تتحكم في الـ run","Method parameters, system suitability and when a run is fit to report.":"إعدادات الـ method والـ system suitability، ومتى يكون الـ run صالحًا للإصدار.",
 "Diagnose pressure, flow and retention time":"تشخّص الضغط والسريان والـ retention time","Locate the evidence before naming the faulty part.":"حدّد مكان الدليل قبل أن تسمّي الجزء المعطّل.",
 "Interpret and troubleshoot chromatograms":"تفسّر الكروماتوجرام وتحل مشكلاته","Peak shape, baseline and integration problems, read in order.":"شكل الـ peak والـ baseline ومشكلات الـ integration، بترتيب منطقي.",
 "Investigate and decide":"تحقّق وتقرّر","Pharmaceutical QC cases closed with a documented, defensible decision.":"حالات QC دوائية تُغلق بقرار موثّق يمكن الدفاع عنه.",
 // band
 "Inside an episode":"من داخل الحلقة","Documentary-style slides, built from original schematics":"شرائح بأسلوب وثائقي، مرسومة من مخططات أصلية",
 "Every concept is shown as a mechanism you can follow, then tested on a real QC case.":"كل مفهوم يُعرض كآلية تتابعها خطوة بخطوة، ثم تختبره على حالة QC حقيقية.",
 "slides per episode":"شريحة في كل حلقة","marks per assessment":"درجة لكل تقييم","routes to choose":"مستويات للاختيار",
 "Episode 01, slide 7: why compounds elute at different times.":"الحلقة 01، الشريحة 7: لماذا تخرج المواد في أزمنة مختلفة.",
 // curriculum
 "Six episodes, one documentary series":"ست حلقات، سلسلة وثائقية واحدة",
 "Each live session runs 135 minutes and ends with a 100-mark assessment on one of three routes: Foundation, Professional or Advanced.":"كل حلقة مباشرة مدتها 135 دقيقة وتنتهي بتقييم من 100 درجة على أحد ثلاثة مستويات: Foundation أو Professional أو Advanced.",
 "Lecture materials unlock for enrolled trainees after each session. Previews stay locked on this page.":"تُفتح مواد كل محاضرة للمتدربين المسجلين بعد انتهاء الحلقة. المعاينات تبقى مغلقة في هذه الصفحة.",
 "Locked":"مغلق","Episode":"الحلقة",
 // schedule
 "Every Friday, 20:00–22:15 Riyadh time":'كل جمعة، <span dir="ltr">20:00–22:15</span> بتوقيت الرياض',"Six weekly live sessions. Dates follow course order and can still change.":"ست حلقات أسبوعية مباشرة. التواريخ بترتيب الكورس وقابلة للتعديل.",
 "Date":"التاريخ","Materials unlock":"فتح المواد","After the session, 22:15":"بعد الحلقة، 22:15",
 // register
 "Leave your details and we will confirm your seat by email. Once you are approved you get your own portal account; accounts are never shared.":"اترك بياناتك وسنؤكد مقعدك بالإيميل. بعد الموافقة تحصل على حساب خاص بك في المنصة، ولا تتم مشاركة الحسابات.",
 "One registration per email address":"تسجيل واحد لكل إيميل","Your details are visible only to the course team":"بياناتك لا يراها إلا فريق الكورس","Nothing is charged on this site":"لا يتم تحصيل أي مبلغ على هذا الموقع",
 "Full name":"الاسم بالكامل","Email":"الإيميل","Mobile / WhatsApp":"الموبايل / واتساب","Country":"الدولة","Choose":"اختر","Egypt":"مصر","Saudi Arabia":"السعودية","Other":"أخرى",
 "Company / university":"الشركة / الجامعة","Your level":"مستواك","Not sure":"لست متأكدًا",
 "I agree to be contacted by email about this course.":"أوافق على التواصل معي بالإيميل بخصوص هذا الكورس.","Send my registration":"أرسل التسجيل",
 "Please write your full name.":"من فضلك اكتب اسمك بالكامل.","Please check your email address.":"من فضلك راجع الإيميل.","Please check your phone number.":"من فضلك راجع رقم الموبايل.","Please tick the consent box.":"من فضلك وافق على التواصل.",
 "Sending…":"جارٍ الإرسال…","You are already registered. We will contact you by email.":"أنت مسجّل بالفعل. سنتواصل معك بالإيميل.",
 "Thank you. Your registration was received; we will confirm by email.":"شكرًا لك. تم استلام تسجيلك، وسنؤكد لك بالإيميل.",
 "Online registration is not open for this account yet.":"التسجيل الإلكتروني غير متاح لهذا الحساب بعد.","Please use the online form link.":"من فضلك استخدم رابط النموذج.","Please try again later.":"من فضلك حاول لاحقًا.",
 "To book your seat or ask a question, message the Pharma Pro team on WhatsApp:":"لحجز مقعدك أو للاستفسار، راسل فريق فارما برو على واتساب:",
 "Book your seat on WhatsApp":"احجز مقعدك على واتساب","For booking, questions and enquiries, message the Pharma Pro team:":"للحجز والأسئلة والاستفسارات، راسل فريق فارما برو:",
 "Or register with the online form":"أو سجّل من خلال النموذج الإلكتروني",
 "Not the production site.":"ليست النسخة النهائية من الموقع.",
 // portal (trainee)
 "Course portal":"منصة الكورس","Back to the public site":"العودة للموقع","Loading…":"جارٍ التحميل…","Checking your account…":"جارٍ التحقق من حسابك…",
 "My lectures":"محاضراتي","Assessments":"التقييمات","My results":"نتائجي","Announcements":"الإعلانات","Support":"الدعم",
 "Signed in. Your access ID: {x}":"تم تسجيل الدخول. رقم الدخول الخاص بك: {x}",
 "Sign in on claude.ai to use the portal. Access is by invitation only.":"سجّل الدخول على claude.ai لاستخدام المنصة. الدخول بدعوة فقط.",
 "Your account is suspended.":"حسابك موقوف.","Contact the course team.":"تواصل مع فريق الكورس.",
 "Your enrolment is not approved yet.":"لم تتم الموافقة على تسجيلك بعد.","Send this access ID to the course team so they can approve you:":"أرسل رقم الدخول هذا لفريق الكورس للموافقة عليك:",
 "Opens after the live session. Scheduled: {x}.":"تُفتح بعد الحلقة المباشرة. الموعد: {x}.","Released":"متاح","Released {x}":"أصبحت متاحة {x}","No files attached yet.":"لا توجد ملفات بعد.","Session recording":"تسجيل الحلقة",
 "No assessment is open yet. Each one opens when its lecture is released.":"لا يوجد تقييم مفتوح بعد. كل تقييم يُفتح مع إتاحة محاضرته.","Loading assessments…":"جارٍ تحميل التقييمات…",
 "{x} route":"مستوى {x}","Submitted {x}":"تم التسليم {x}","Start":"ابدأ","Your route has not been assigned yet.":"لم يتم تحديد مستواك بعد.","Open the Google Form":"افتح نموذج Google",
 "This assessment is not open.":"هذا التقييم غير مفتوح.",
 "100 marks: 80 marked automatically, 20 marked by your trainer. One submission only. Scores appear after the trainer releases them.":"100 درجة: 80 تُصحّح تلقائيًا و20 يصححها المدرب. تسليم واحد فقط. تظهر الدرجات بعد أن يعلنها المدرب.",
 "marks":"درجات","True":"صح","False":"خطأ","Submit answers":"سلّم الإجابات",
 "You already submitted {x}. Only your first submission counts.":"لقد سلّمت {x} من قبل. يُحتسب أول تسليم فقط.","Submitted. Your trainer will release your score.":"تم التسليم. سيعلن المدرب درجتك.",
 "Loading your results…":"جارٍ تحميل نتائجك…","Assessment":"التقييم","Auto (80)":"تلقائي (80)","Trainer (20)":"المدرب (20)","Total (100)":"المجموع (100)","No released results yet.":"لا توجد نتائج معلنة بعد.",
 "No announcements.":"لا توجد إعلانات.",
 "Need help?":"تحتاج مساعدة؟","For access or registration questions, reply to your confirmation email. Scientific questions go to your trainer during the live session.":"لأسئلة الدخول أو التسجيل، رد على إيميل التأكيد. الأسئلة العلمية تُطرح على المدرب أثناء الحلقة المباشرة.",
 "Your access ID:":"رقم الدخول الخاص بك:",
 "Coordinator accounts handle registration and enrolment only. Lecture materials, answer keys and results are not available to this role.":"حسابات المنسقين للتسجيل فقط. مواد المحاضرات ومفاتيح الإجابات والنتائج غير متاحة لهذا الدور."
};
let LANG = "en"; try { LANG = localStorage.getItem("hplc-lang") === "ar" ? "ar" : "en"; } catch {}
const t = (en, x) => { const s = (LANG === "ar" && AR[en]) || en; return x === undefined ? s : s.replace("{x}", x); };
const LOCALE = () => LANG === "ar" ? "ar-EG-u-nu-latn" : "en-GB";
function applyStatic() {
  document.documentElement.lang = LANG; document.documentElement.dir = LANG === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("header a, header button:not(#langBtn), #public b, #regForm div.msg > b, #public h1, #public h2, #public h3, #public p, #public li, #public th, #public label, #public option, #public button, #public a, #public figcaption, #public span, #portal > .wrap > .row h2, #portal > .wrap > .row a, #regForm span").forEach(el => {
    if (el.closest("#eps,#outs,#schedRows,svg") || el.id === "buildId" || el.id === "rMsg" || el.id === "extReg") return;
    if (el.dataset.en === undefined) { const h = el.innerHTML.trim(); if (!(h in AR)) return; el.dataset.en = h; }
    el.innerHTML = LANG === "ar" ? AR[el.dataset.en] : el.dataset.en;
  });
  const b = $("langBtn"); b.textContent = LANG === "ar" ? "English" : "عربي"; b.lang = LANG === "ar" ? "en" : "ar";
  document.title = LANG === "ar" ? "إتقان HPLC الاحترافي" : "HPLC Professional Mastery";
}

/* ---------- public page ---------- */
function renderPublic() {
$("buildId").textContent = BUILD;
$("outs").innerHTML = OUTS.map(([tt,d],i) => `<div class="card oc" style="--c:${COLORS[i]}"><div class="ic"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[i]}</svg></div><h3>${esc(t(tt))}</h3><p class="note">${esc(t(d))}</p></div>`).join("");
$("eps").innerHTML = LECTURES.map((l,i) => `<div class="ep" style="--c:${COLORS[i]}">
  <div class="thumb locked">${l.cover ? `<img src="${l.cover}" alt="">` : `<span class="no">0${i+1}</span>`}<span class="lock">${t("Locked")}</span></div>
  <div><span class="pill gold">${t("Episode")} 0${i+1} / 06</span><h3 style="margin-top:6px">${esc(l.title)}</h3></div>
  <div class="when">${fmtDate(l.date)}<br>20:00–22:15</div></div>`).join("");
$("schedRows").innerHTML = LECTURES.map((l,i) => `<tr><td>${fmtDate(l.date)}</td><td>${t("Episode")} 0${i+1}: ${esc(l.title)}</td><td>${t("After the session, 22:15")}</td></tr>`).join("");
}
renderPublic();
applyStatic();
$("langBtn").addEventListener("click", () => { LANG = LANG === "ar" ? "en" : "ar"; try { localStorage.setItem("hplc-lang", LANG); } catch {} applyStatic(); renderPublic();  });
const menu = $("menuBtn"), nav = $("nav");
menu.addEventListener("click", () => { const o = nav.classList.toggle("open"); menu.setAttribute("aria-expanded", o); });
nav.addEventListener("click", e => { if (e.target.closest("a")) { nav.classList.remove("open"); menu.setAttribute("aria-expanded", false); } });



/* ---------- registration by email (no server) ---------- */
const REG_TO = "yehiarashad@gmail.com";
const EMAIL_RE = /^[^\s@<>()]{1,64}@[^\s@<>()]{1,180}\.[a-z]{2,24}$/i;
let regText = "";
$("regForm").addEventListener("submit", e => {
  e.preventDefault();
  const m = $("rMsg"), v = {name:$("rName").value.trim(), email:$("rEmail").value.trim(), phone:$("rPhone").value.trim(), country:$("rCountry").value, org:$("rOrg").value.trim(), level:$("rRoute").value};
  if (v.name.length < 3) { m.textContent = t("Please write your full name."); $("rName").focus(); return; }
  if (!EMAIL_RE.test(v.email)) { m.textContent = t("Please check your email address."); $("rEmail").focus(); return; }
  if (v.phone && !/^[+\d][\d\s-]{5,28}$/.test(v.phone)) { m.textContent = t("Please check your phone number."); $("rPhone").focus(); return; }
  m.textContent = "";
  regText = `HPLC Professional Mastery — registration\n\nFull name: ${v.name}\nEmail: ${v.email}\nMobile / WhatsApp: ${v.phone || "-"}\nCountry: ${v.country || "-"}\nCompany / university: ${v.org || "-"}\nLevel: ${v.level || "Not sure"}\n`;
  const subject = "HPLC Mastery registration: " + v.name;
  $("rMail").href = "mailto:" + REG_TO + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(regText);
  $("rDone").hidden = false;
  $("rMail").focus();
});
$("rCopy").addEventListener("click", async () => {
  try { await navigator.clipboard.writeText("To: " + REG_TO + "\n\n" + regText); $("rMsg").textContent = t("Copied. Paste it in an email to yehiarashad@gmail.com."); }
  catch { $("rMsg").textContent = t("Copy was blocked; please write the details in an email."); }
});
}
