أنا مسلم V4.6 - مشروع Android

محتويات المشروع:
- app/src/main/assets/index.html : كود التطبيق HTML كامل.
- MainActivity.java : شاشة Android WebView التي تشغل التطبيق.
- GitHub Actions workflow : يبني APK تلقائيًا.

طريقة استخراج APK:
1) أنشئ مستودع GitHub جديدًا.
2) ارفع كل محتويات هذا المجلد إلى المستودع، وليس ملف ZIP فقط.
3) افتح تبويب Actions.
4) اختر Build Ana Muslim APK ثم Run workflow.
5) بعد نجاح البناء افتح نتيجة التشغيل (Run).
6) من Artifacts نزّل Ana-Muslim-V4.6-APK.zip.
7) فك الضغط وثبّت app-debug.apk على هاتف Android.

ملاحظات:
- يحتاج التطبيق إلى الإنترنت لجلب القرآن ومواقيت الصلاة.
- الأذان التلقائي داخل صفحة WebView يعتمد على بقاء التطبيق مفتوحًا وقد يتأثر بقيود تشغيل الصوت في Android.
- هذا بناء Debug للتجربة، وليس إصدار متجر Play موقّعًا.
