# 🆓 ربط Instagram مجاناً بالكامل (أبسط طريقة)

كل ما تملكه الآن **مجاني 100%**:
- ✅ Instagram API عبر Meta = مجاني تماماً.
- ✅ مفاتيحك (App ID + Secret) جاهزة ومحفوظة.
- ✅ الكود حقيقي وجاهز.

ينقصك شيء واحد فقط: **رابط https مجاني** يشير لجهازك (لأن Meta تطلب https).
الحل: **ngrok** (مجاني، 3 دقائق).

---

## الخطوات (مرة واحدة)

### 1) شغّل خادم Tenvora
```bash
cd backend
npm install
npm run app
```
سيعمل على `http://localhost:3000`.

### 2) شغّل ngrok (في نافذة Terminal أخرى)
- حمّله من: https://ngrok.com/download (مجاني، سجّل حساباً مجانياً).
- شغّل:
```bash
ngrok http 3000
```
- سيعطيك رابطاً مثل:
```
Forwarding   https://a1b2c3d4.ngrok-free.app -> http://localhost:3000
```
📋 **انسخ رابط الـ https هذا.**

### 3) ضعه في إعداداتك
افتح `backend/.env` وضع الرابط في `PUBLIC_URL`:
```
PUBLIC_URL=https://a1b2c3d4.ngrok-free.app
```
ثم أعد تشغيل الخادم (`Ctrl+C` ثم `npm run app`).

> 💡 أو فقط **أرسل لي رابط ngrok** وأنا أضعه لك في ثانية.

### 4) أضف الرابط في Meta (مرة واحدة)
في لوحة Meta → تطبيقك → **Facebook Login → Settings → Valid OAuth Redirect URIs**، أضف:
```
https://a1b2c3d4.ngrok-free.app/oauth/instagram/callback
```
واحفظ (Save changes).

### 5) جرّب!
- افتح الموقع من رابط ngrok: `https://a1b2c3d4.ngrok-free.app`
- ادخل حسابك → استوديو AI → القنوات → **اربط Instagram**.
- ستظهر صفحة تسجيل دخول فيسبوك الحقيقية → وافق → يرجع الحساب مربوطاً ✅.

---

## ⚠️ ملاحظات مهمة
1. **حسابك أنت يعمل فوراً** (التطبيق في وضع Development). لإتاحته لكل عملائك لاحقاً
   تحتاج App Review + Business Verification من Meta (مجاني أيضاً، لكن يأخذ وقتاً).
2. رابط ngrok المجاني **يتغيّر كل مرة تشغّله** — لو تغيّر، حدّث `PUBLIC_URL` ورابط Meta.
   (للحل الدائم: نطاق حقيقي عند النشر النهائي).
3. حساب Instagram يجب أن يكون **Business/Creator** ومربوطاً بصفحة فيسبوك (عملته سابقاً).

---

## الأسهل من كل هذا (اختياري)
لو سئمت من ngrok، عند نشر موقعك على استضافة حقيقية بنطاق (مثل `tenvora.online`)،
فقط ضع `PUBLIC_URL=https://tenvora.online` وكل شيء يعمل دائماً بدون ngrok.
