# 🚀 نشر Tenvora على Netlify (مجاني بالكامل)

Netlify يحل كل مشاكلك: رابط **https دائم مجاني** (لا ngrok)، والموقع + OAuth + العامل
يعملون كلهم على Netlify.

تم تجهيز كل شيء:
- ✅ الموقع الثابت ينشر مباشرة.
- ✅ ربط Instagram عبر **Netlify Functions** (`/oauth/instagram/start` و `/callback`).
- ✅ العامل (توليد/نشر/رد تلقائي) عبر **Scheduled Function** كل دقيقة — **اختُبر ونجح ✅**.

---

## الخطوة 1: ارفع الكود على GitHub
1. أنشئ مستودعاً (repo) جديداً على [github.com](https://github.com).
2. ارفع كل ملفات المشروع إليه.

> 💡 **مهم:** لا ترفع ملف `backend/.env` (يحتوي أسراراً). تأكد أن فيه `.gitignore`.
> المفاتيح ستضعها في Netlify كـ Environment Variables (الخطوة 3).

## الخطوة 2: اربط المستودع بـ Netlify
1. ادخل [netlify.com](https://netlify.com) → سجّل (مجاناً، بحساب GitHub).
2. **Add new site → Import an existing project → GitHub** → اختر مستودعك.
3. إعدادات البناء (ستُقرأ تلقائياً من `netlify.toml`):
   - Build command: (اتركه فارغاً)
   - Publish directory: `.`
   - Functions directory: `netlify/functions`
4. اضغط **Deploy**.

سيعطيك Netlify رابطاً مثل: `https://tenvora.netlify.app` (يمكنك تغييره أو ربط نطاقك).

## الخطوة 3: أضف المفاتيح (Environment Variables) — مهم جداً
في Netlify: **Site settings → Environment variables → Add a variable**، أضف:

| المفتاح | القيمة |
|---|---|
| `SUPABASE_URL` | `https://qndyofwwsyoteslhckrq.supabase.co` |
| `SUPABASE_SERVICE_ROLE_KEY` | (مفتاح service_role من Supabase) |
| `GEMINI_API_KEY` | (مفتاح Google AI Studio) |
| `AI_VIDEO_API_KEY` | (نفس مفتاح Gemini) |
| `AI_VIDEO_PROVIDER` | `veo` |
| `META_APP_ID` | `2300846733779312` |
| `META_APP_SECRET` | (سر تطبيق Meta) |
| `GEMINI_TEXT_MODEL` | `gemini-2.5-flash` |
| `GEMINI_VIDEO_MODEL` | `veo-3.0-generate-001` |

> `PUBLIC_URL` غير مطلوب — الدوال تكتشف رابط موقعك تلقائياً.
> بعد إضافة المتغيرات، اضغط **Trigger deploy → Deploy site** لإعادة النشر.

## الخطوة 4: حدّث رابط OAuth في Meta
في لوحة Meta → تطبيقك → **Facebook Login → Settings → Valid OAuth Redirect URIs**، أضف:
```
https://اسم-موقعك.netlify.app/oauth/instagram/callback
```
واحفظ. (ضع رابط موقعك الفعلي من Netlify.)

## الخطوة 5: جرّب! 🎉
1. افتح `https://اسم-موقعك.netlify.app`
2. سجّل دخول → استوديو AI → القنوات → **اربط Instagram**.
3. صفحة فيسبوك الحقيقية → وافق → يرجع الحساب مربوطاً ✅.
4. أنشئ فيديو بالذكاء الاصطناعي → العامل (كل دقيقة) يولّده وينشره ويرد على التعليقات.

---

## ملاحظات
- **حسابك أنت يعمل فوراً** (التطبيق في وضع Development). لإتاحته لكل العملاء:
  App Review + Business Verification من Meta (مجاني، يأخذ وقتاً). بعدها يعمل للجميع.
- **Privacy Policy:** Meta تطلب رابط سياسة خصوصية للمراجعة. أنشئ صفحة بسيطة على موقعك
  (مثلاً `/privacy.html`) — أخبرني وأبنيها لك.
- **Scheduled Functions مجانية** على Netlify (تشغيل كل دقيقة).

## 🔒 تدوير المفاتيح (بعد التأكد أن كل شيء يعمل)
المفاتيح ظهرت في المحادثة — جدّدها من لوحاتها (Gemini / Meta secret / Supabase service_role)
وحدّث قيمها في Netlify Environment Variables.
