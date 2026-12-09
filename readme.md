# 🏠 سندكم - Sundkom

**موقع سندكم لخدمات - كل أعمالك في مكان واحد**

🌐 **الموقع الحي:** https://sindkumtech-lang.github.io/sundkom/
📦 **الريبو:** https://github.com/sindkumtech-lang/sundkom

---

## 🎯 شنو هو سندكم؟

سندكم هو موقع متكامل لإدارة حياتك اليومية وأعمالك وعائلتك ومحاسبتك - كلو في مكان واحد، وبيشتغل من التلفون والكمبيوتر، وبدون نت بعد أول مرة.

---

## 🔗 كل الروابط - مرتبة من الأساسية للفرعية

### 1️⃣ الصفحات الأساسية

| الصفحة | الملف | الرابط |
|--------|-------|--------|
| صفحة الزباين - الرئيسية | `index.html` | [فتح](https://sindkumtech-lang.github.io/sundkom/index.html) |
| صفحة المدير | `Admin.html` | [فتح](https://sindkumtech-lang.github.io/sundkom/Admin.html) |
| كل الروابط | `links.html` | [فتح](https://sindkumtech-lang.github.io/sundkom/links.html) |
| صفحة سندكم | `sanadkom.html` | [فتح](https://sindkumtech-lang.github.io/sundkom/sanadkom.html) |
| الخدمات | `services.html` | [فتح](https://sindkumtech-lang.github.io/sundkom/services.html) |
| صفحة الزباين الاحتياطية | `index0.html` | [فتح](https://sindkumtech-lang.github.io/sundkom/index0.html) |

### 2️⃣ الأعمال والعائلة

| الصفحة | الملف | الرابط | شغلها شنو؟ |
|--------|-------|--------|-------------|
| إدارة أعمالي اليومية | `my-day.html` | [فتح](https://sindkumtech-lang.github.io/sundkom/my-day.html) | أعمالك مرتبة بالزمن، تراكمية، متابعة، تقارير، أعمال الأغنياء، مناسب الآن |
| شجرة العائلة | `family.html` | [فتح](https://sindkumtech-lang.github.io/sundkom/family.html) | أهلك، المخطط، القرابة، الورثة |

**روابط فرعية داخل `my-day.html`:**
- مناسب الآن: `my-day.html#now`
- أعمال الأغنياء: `my-day.html#rich`
- تقارير التنفيذ: `my-day.html#report`
- قائمة المتابعة: `my-day.html#follow`
- التراكمي: `my-day.html#cum`

### 3️⃣ المحاسبة الكاملة - سندكم

| الصفحة | الملف | الرابط | أقسامها |
|--------|-------|--------|---------|
| المحاسبة الأساسية | `accounting.html` | [فتح](https://sindkumtech-lang.github.io/sundkom/accounting.html) | المحاسبة الأساسية |
| محاسبة V1 | `v1-final.html` | [فتح](https://sindkumtech-lang.github.io/sundkom/v1-final.html) | لوحة - حسابات - قيود (دفتر الأستاذ) - تقارير - إعدادات |
| محاسبة V2 كاملة | `v2-kamel.html` | [فتح](https://sindkumtech-lang.github.io/sundkom/v2-kamel.html) | لوحة - حسابات - قيود (فواتير ومخزون - عملاء - رواتب - أصول) - تقارير - إعدادات |
| محاسبة V3 - الأحدث ⭐ | `v3.html` | [فتح](https://sindkumtech-lang.github.io/sundkom/v3.html) | لوحة - حسابات - قيود (فواتير ومخزون - عملاء - رواتب - أصول - موازنة) - تقارير - إعدادات |

---

## 📁 ملفات النظام

| الملف | شغلو شنو؟ |
|-------|-----------|
| `style.css` | الستايل الموحد لكل الصفحات - ألوان سندكم |
| `main.js` | التحكم الموحد - زر الرجوع + الشريط السفلي في كل الصفحات |
| `links.json` | ملف الروابط الموحد - كل روابط الموقع في مكان واحد |
| `manifest.json` | ملف التطبيق - بيخلي الموقع يشتغل كتطبيق في التلفون |
| `sw.js` | ملف الخدمة - بيخلي الموقع يشتغل بدون نت |
| `logo.png` | لوقو سندكم |
| `sitemap.xml` | خريطة الموقع لقوقل |
| `robots.txt` | تعليمات قوقل |
| `404.html` | صفحة الخطأ - لو الرابط غلط |
| `settings.json` | إعدادات الموقع - الاسم، التلفون، الواتساب، العنوان |
| `.nojekyll` | بيمنع GitHub من تخريب ملفاتك |

---

## 🧭 كيف تستخدم الموقع؟

### للزباين:
1. افتح: https://sindkumtech-lang.github.io/sundkom/
2. اختار الخدمة الدايرها من الأزرار
3. في أي صفحة، اضغط **◀️ رجوع للرئيسية** عشان ترجع

### للمدير:
1. افتح: https://sindkumtech-lang.github.io/sundkom/Admin.html
2. من هناك تقدر: تضيف رابط جديد، تعدل أي رابط، تحذف أي رابط
3. أو عدل مباشرة في GitHub: `Settings` → اختار الملف → `Edit` → `Commit`

### كيف تضيف صفحة جديدة؟
1. في GitHub: **Add file → Create new file** - مثلاً `sales.html`
2. في `index.html` أو `Admin.html` أو `links.html`: اضغط **➕ إضافة رابط جديد** واكتب الاسم والرابط `sales.html`
3. في `sitemap.xml`: ضيف رابط الصفحة الجديدة قبل `</urlset>`
4. خلاص - الصفحة بقت مربوطة بكل الموقع

### كيف تعمل صفحة جديدة بسرعة؟
```html
<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>صفحتي الجديدة</title>
<link rel="stylesheet" href="style.css">
<link rel="manifest" href="manifest.json">
</head><body>
<header><img src="logo.png"><h1>صفحتي الجديدة</h1></header>
<div class="card">محتوى الصفحة هنا...</div>
<script src="main.js"></script>
</body></html>
