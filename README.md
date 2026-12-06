# مدى (Mada) — واجهة الموقع (SRS-WEB-FE-001)

Next.js 15 (App Router) + TypeScript strict + Tailwind + next-intl (`/ar` و `/en`) + React Hook Form + Zod.

## التشغيل على Docker (الأسرع)

```bash
cp .env.example .env        # اختياري، عدّل NEXT_PUBLIC_SITE_URL عند النشر
docker compose up --build
```

افتح: http://localhost:3000  (يحوّلك تلقائياً إلى `/ar`)

مع Nginx أمام التطبيق على المنفذ 80:

```bash
docker compose --profile proxy up --build
```

> `NEXT_PUBLIC_*` تُدمج وقت البناء، فإذا غيّرتها أعد البناء: `docker compose up --build`.

## التشغيل بدون Docker

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
npm run lint && npm run typecheck
```

## الهيكل

```
src/app/[locale]/...     الصفحات (الرئيسية، من نحن، الخدمات، المشاريع، المدونة، الوظائف، تواصل، عرض سعر، FAQ، قانوني، 404، 500)
src/app/api/forms/[type] استقبال النماذج + تحقق Zod في الخادم + Honeypot + Turnstile + تحديد معدل
src/services/            طبقة الخدمات: local.ts (الآن) و remote.ts (ASP.NET لاحقاً) — التبديل بـ DATA_SOURCE
src/data/content.ts      المحتوى التجريبي (استبدله)
messages/ar.json, en.json  نصوص الواجهة
openapi.yaml             مسودة العقد مع الخادم (REQ-25)
```

## الانتقال إلى الخادم لاحقاً

1. اتفقوا على `openapi.yaml`.
2. اضبط `DATA_SOURCE=remote` و `API_BASE_URL=https://api.yourdomain.com/v1`.
3. لا تغيير في الصفحات؛ فقط `src/services/remote.ts` إن اختلف شكل الردود.

## قرارات SRS المفتوحة (القيم الافتراضية الحالية)

- **وجهة النماذج:** تُتحقق وتُسجَّل في سجل الحاوية (`docker logs mada-web`) فقط. اربطها ببريد أو خدمة نماذج أو الخادم في `localApi.submitForm`.
- **السيرة الذاتية:** حقل رابط بدل الرفع (بديل 2.4 المسموح به).
- **Turnstile:** معطّل حتى تضبط `NEXT_PUBLIC_TURNSTILE_SITE_KEY` و `TURNSTILE_SECRET_KEY`.

## قبل الإطلاق

- استبدل المحتوى التجريبي (الخدمات والمشاريع والآراء والفريق) وبيانات التواصل في `src/lib/site.ts`.
- الآراء الحالية **نماذج تجريبية** معلَّمة في الواجهة؛ لا تنشرها كما هي.
- صفحتا الخصوصية والشروط مسودة تحتاج مراجعة قانونية.
- استبدل `public/og.png` والأيقونة `public/icon.png` بالهوية الرسمية.
- روبوت الدردشة (REQ-16) وزر الوضع الداكن: الدردشة اختيارية ولم تُنفَّذ؛ الوضع الداكن منفَّذ.
- المدونة بنصوص من ملف TypeScript (كتل h2/p/ul). الانتقال إلى MDX يتم داخل `services/` فقط.
