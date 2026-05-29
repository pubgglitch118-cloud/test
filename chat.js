# Tenvora — منصة التسويق بالذكاء الاصطناعي (دليل التشغيل والمفاتيح)

تم بناء النظام بالكامل بأسلوب احترافي وقابل للتوسّع. يعمل الآن في **وضع المحاكاة**
(بدون مفاتيح)، وبمجرد أن تحصل على المفاتيح وترسلها لي، سأفعّل النشر الحقيقي فوراً.

> 🎵🚫 **قاعدة ثابتة:** كل الفيديوهات تُنتَج **بدون موسيقى نهائياً** — مفروضة في
> محرك الفيديو (`audio_policy: 'no_music'`) وفي طبقة المعالجة.

---

## ما الذي تم إنجازه في هذه المرحلة

### 1) الصفحة الرئيسية أصبحت هي البداية + زر رجوع في كل صفحة
- `index.html` = الصفحة الرئيسية (الهوم). صفحة الدخول صارت `login.html`.
- زر **رجوع** عائم واحترافي في كل صفحة (`portal-back.js`) — ذكي يرجع للصفحة السابقة.

### 2) نظام الباقات والصلاحيات (الأهم)
- كل باقة لها **صلاحيات (entitlements)** محفوظة في `plan_settings.entitlements`،
  تتحكم بها من **لوحة الأدمن** (عدد القنوات، عدد الفيديوهات شهرياً، النشر التلقائي،
  الجدولة، الرد الآلي للتعليقات/الرسائل، التحليلات، صوت العلامة، الدعم...).
- المستخدم في الباقة الأقل **لا يحصل** أبداً على مزايا الباقة الأعلى — الحماية مطبّقة
  في الواجهة وفي الخادم (RPC + الـ worker يفحص الصلاحيات في كل خطوة).

### 3) استوديو الذكاء الاصطناعي (`app/index.html`)
تطبيق كامل بأقسام، كلها محكومة بالباقة:
- **القنوات:** ربط YouTube / TikTok / Instagram.
- **هوية العلامة (Brand Brief):** استمارة ذكية + رفع صور/شعار العلامة، يستخدمها الـ AI.
- **استوديو المحتوى:** الذكاء الاصطناعي يكتب ويصمم وينتج فيديوهات (بدون موسيقى).
- **الجدولة الذكية:** اختيار وقت، أو "دع الـ AI يختار أفضل وقت".
- **الرد الآلي:** على التعليقات والرسائل، مع خيار "ادعُهم إلى الخاص".
- **التحليلات:** حسب مستوى الباقة.

### 4) محرك الذكاء الاصطناعي في الخادم (`backend/src/ai/`)
- `marketing-brain.js`: عقل التسويق (هوكس، سكربتات، هاشتاجات، أفضل أوقات النشر) —
  مبني على أفضل ممارسات التسويق الرقمي العالمية (المحفوظة في `marketing-skills/`).
- `providers/video-provider.js`: إنتاج الفيديو (المجاني الافتراضي = برمجي HTML→MP4،
  وقابل للتبديل إلى Veo/Sora/Runway/HeyGen). **بدون موسيقى.**
- `providers/social-publisher.js`: النشر على المنصات الثلاث (محاكاة الآن).
- `worker.js`: العامل المستقل — ينتج، يجدول، ينشر تلقائياً، ويرد على الرسائل.

---

## خطوات التشغيل على Supabase
نفّذ في **SQL Editor** بالترتيب:
1. `SUPABASE_ALL_IN_ONE.sql`  (الأساس — نفّذته سابقاً)
2. `SUPABASE_AI_PLATFORM.sql` (الجديد — الصلاحيات + القنوات + المحتوى + الرد الآلي)

---

## كيف تحصل على المفاتيح (خطوة بخطوة)

### أ) Supabase Service Role (للـ worker)
1. Supabase → **Project Settings → API**.
2. انسخ **Project URL** → `SUPABASE_URL`.
3. انسخ **service_role secret** → `SUPABASE_SERVICE_ROLE_KEY` (سرّي جداً، الخادم فقط).

### ب) YouTube (YouTube Data API v3)
1. ادخل [Google Cloud Console](https://console.cloud.google.com) → أنشئ مشروعاً.
2. **APIs & Services → Library** → فعّل **YouTube Data API v3**.
3. **OAuth consent screen** → اضبطه (External) وأضف بريدك كـ Test user.
4. **Credentials → Create Credentials → OAuth client ID** (نوع: Web).
   - Authorized redirect URI: `https://نطاقك/oauth/youtube/callback`.
5. انسخ **Client ID / Secret** → `YOUTUBE_CLIENT_ID` / `YOUTUBE_CLIENT_SECRET`.

### ج) TikTok (Content Posting API)
1. [TikTok for Developers](https://developers.tiktok.com) → **Manage apps → Create app**.
2. أضف منتج **Content Posting API** (وقد يتطلب مراجعة/تفعيل الصلاحيات).
3. من إعدادات التطبيق انسخ **Client Key / Client Secret**
   → `TIKTOK_CLIENT_KEY` / `TIKTOK_CLIENT_SECRET`.
4. أضف redirect URI: `https://نطاقك/oauth/tiktok/callback`.

### د) Instagram (Instagram Graph API عبر Meta)
> يتطلب حساب Instagram **Business/Creator** مرتبطاً بصفحة فيسبوك.
1. [Meta for Developers](https://developers.facebook.com) → **My Apps → Create App** (Business).
2. أضف منتج **Instagram Graph API** + **Facebook Login**.
3. من **App Settings → Basic** انسخ **App ID / App Secret**
   → `META_APP_ID` / `META_APP_SECRET`.
4. redirect URI: `https://نطاقك/oauth/instagram/callback`.

### هـ) مزوّد فيديو AI (اختياري — المجاني يعمل بدون مفتاح)
- **المجاني الافتراضي:** `AI_VIDEO_PROVIDER=programmatic` (بدون مفتاح، جودة عالية).
  لتفعيل الإخراج الفعلي MP4: داخل `backend` نفّذ `npm i hyperframes`.
- **للجودة السينمائية لاحقاً:** اضبط `AI_VIDEO_PROVIDER=veo` (أو sora/runway) وضع
  `AI_VIDEO_API_KEY`، أو `heygen` مع `HEYGEN_API_KEY`.

---

## بعد حصولك على المفاتيح
1. ضعها في `backend/.env` (انسخ من `backend/.env.example`).
2. شغّل الخادم والعامل:
   ```bash
   cd backend
   npm install
   npm start        # الواجهة الخلفية
   npm run worker   # عامل الذكاء الاصطناعي (نشر/توليد/رد تلقائي)
   ```
3. اضبط `SOCIAL_LIVE=1` لتفعيل النشر الحقيقي بدل المحاكاة.

**أرسل لي المفاتيح عندما تجهز، وسأكمل ربط نقاط OAuth وواجهات النشر الحقيقية فوراً.**

---

## أين مزايا كل باقة؟
كلها قابلة للتعديل من **لوحة الأدمن → Plan settings** لكل باقة:
| الميزة | starter | growth | pro | enterprise |
|---|---|---|---|---|
| عدد القنوات | 1 | 3 | غير محدود | غير محدود |
| فيديوهات/شهر | 5 | 20 | 50 | غير محدود |
| النشر التلقائي | ✗ | ✓ | ✓ | ✓ |
| الجدولة | ✗ | ✓ | ✓ | ✓ |
| رد التعليقات | ✓ | ✓ | ✓ | ✓ |
| رد الرسائل | ✗ | ✓ | ✓ | ✓ |
| صوت العلامة AI | ✗ | ✗ | ✓ | ✓ |
| التحليلات | — | basic | advanced | advanced |

(الباقات السنوية ترث نفس مزايا نظيرتها الشهرية.)

---

## تحديثات هذه المرحلة (التوجيه + الباقات + القنوات)

### 1) زر الرجوع
أصبح يأخذك إلى **الصفحة السابقة المنطقية المحددة** (وليس خطوة في تاريخ المتصفح):
- استوديو AI → لوحة الحساب · الحساب → اللوحة · الاشتراك → الأسعار · رفع الإيصال → الاشتراك ... إلخ.

### 2) الباقات والمزايا
- **نفس الأسعار** (شهري 199/499/899/1999 — سنوي 1990/4990/8990/19990).
- **مزايا الشهري = مزايا السنوي** لكل فئة.
- كل فئة تفتح **مزاياها فقط** (محكومة عبر entitlements).
- ▶ شغّل ملف **`SUPABASE_PLANS_REFRESH.sql`** في Supabase (بعد الملفين السابقين).

### 3) إدارة القنوات
- بطاقات احترافية لكل منصة (YouTube/TikTok/Instagram) بألوان كل منصة، حالة الاتصال،
  ومؤشرات (الصحة/النشر/الردود)، وأزرار: **ربط / فتح القناة / فصل** + نافذة ربط أنيقة.

### 4) التوجيه التلقائي
- بمجرد دخول المستخدم المسجَّل إلى الصفحة الرئيسية يُحوَّل تلقائياً إلى **صفحة التحكم**
  (استوديو AI). للبقاء في الصفحة الرئيسية: افتحها بـ `?stay=1` أو برابط قسم `#pricing`.

### ترتيب تشغيل ملفات SQL النهائي
1. `SUPABASE_ALL_IN_ONE.sql`
2. `SUPABASE_AI_PLATFORM.sql`
3. `SUPABASE_PLANS_REFRESH.sql`  ← الجديد
