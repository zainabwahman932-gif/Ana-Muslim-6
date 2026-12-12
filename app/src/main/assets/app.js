
const app = {
  currentPage: "home",
  darkMode: false,

  // التنقل بين الصفحات
  navigate(page) {
    this.currentPage = page;
    this.render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  },

  // الوضع الليلي
  toggleTheme() {
    this.darkMode = !this.darkMode;

    document.body.classList.toggle(
      "dark-mode",
      this.darkMode
    );

    const button = document.getElementById("theme-toggle");

    if (button) {
      button.textContent = this.darkMode ? "☀️" : "🌙";
    }
  },

  // تحديث التطبيق
  render() {
    const main = document.getElementById("main-content");
    if (!main) return;

    const pages = {
      home: this.homePage,
      quran: this.quranPage,
      azkar: this.azkarPage,
      hadith: this.hadithPage,
      more: this.morePage,
      prophets: this.prophetsPage,
      islamic: this.islamicPage
    };

    main.innerHTML =
      (pages[this.currentPage] || this.homePage).call(this);

    // تحديث شريط التنقل
    document.querySelectorAll(".nav-item").forEach(button => {
      button.classList.toggle(
        "active",
        button.dataset.page === this.currentPage
      );
    });

    if (this.currentPage === "home") {
      this.loadPrayerTimes();
    }
  },

  // الصفحة الرئيسية
  homePage() {
    return `
      <section class="welcome">
        <h2>السلام عليكم ورحمة الله وبركاته 🌙</h2>
        <p>مرحبًا بك في أنا مسلم PRO</p>
        <p>رفيقك في طريق الخير والإيمان</p>
      </section>

      <section class="prayer-panel">
        <h2>🕌 مواقيت الصلاة</h2>
        <p id="prayer-location">جارٍ تحديد موقعك...</p>

        <div class="prayer-times">
          <div>الفجر<strong id="prayer-fajr">--:--</strong></div>
          <div>الشروق<strong id="prayer-sunrise">--:--</strong></div>
          <div>الظهر<strong id="prayer-dhuhr">--:--</strong></div>
          <div>العصر<strong id="prayer-asr">--:--</strong></div>
          <div>المغرب<strong id="prayer-maghrib">--:--</strong></div>
          <div>العشاء<strong id="prayer-isha">--:--</strong></div>
        </div>

        <p id="prayer-status">
          المواقيت حسب موقعك الجغرافي.
        </p>
      </section>

      <h2 class="section-title">اكتشف محتوى التطبيق</h2>

      <section class="menu-grid">
        ${this.card("quran", "📖", "القرآن الكريم")}
        ${this.card("azkar", "📿", "الأذكار")}
        ${this.card("hadith", "📚", "الأحاديث النبوية")}
        ${this.card("prophets", "🕌", "قصص الأنبياء")}
        ${this.card("islamic", "☪️", "معلومات إسلامية")}
      </section>
    `;
  },

  // مواقيت الصلاة
  async loadPrayerTimes() {
    const locationText =
      document.getElementById("prayer-location");

    const status =
      document.getElementById("prayer-status");

    if (!locationText || !navigator.geolocation) {
      if (locationText) {
        locationText.textContent = "الموقع غير مدعوم.";
      }
      return;
    }

    locationText.textContent = "جارٍ تحديد موقعك...";

    navigator.geolocation.getCurrentPosition(
      async position => {
        try {
          const lat = position.coords.latitude;
          const lon = position.coords.longitude;

          if (window.Android?.requestExactAlarmPermission) {
            window.Android.requestExactAlarmPermission();
          }

          const prayerNames = {
            Fajr: ["الفجر", "prayer-fajr"],
            Sunrise: ["الشروق", "prayer-sunrise"],
            Dhuhr: ["الظهر", "prayer-dhuhr"],
            Asr: ["العصر", "prayer-asr"],
            Maghrib: ["المغرب", "prayer-maghrib"],
            Isha: ["العشاء", "prayer-isha"]
          };

          for (let day = 0; day < 2; day++) {
            const date = new Date();
            date.setDate(date.getDate() + day);

            const dateString = [
              String(date.getDate()).padStart(2, "0"),
              String(date.getMonth() + 1).padStart(2, "0"),
              date.getFullYear()
            ].join("-");

            const url =
              `https://api.aladhan.com/v1/timings/${dateString}` +
              `?latitude=${lat}&longitude=${lon}&method=5`;

            const response = await fetch(url);

            if (!response.ok) {
              throw new Error("Network error");
            }

            const result = await response.json();

            if (result.code !== 200) {
              throw new Error("Invalid response");
            }

            const timings = result.data.timings;

            if (day === 0) {
              for (const key of Object.keys(prayerNames)) {
                const element = document.getElementById(
                  prayerNames[key][1]
                );

                if (element) {
                  element.textContent =
                    String(timings[key]).split(" ")[0];
                }
              }

              locationText.textContent =
                "📍 مواقيت الصلاة حسب موقعك";
            }

            if (window.Android?.schedulePrayer) {
              for (const key of [
                "Fajr",
                "Dhuhr",
                "Asr",
                "Maghrib",
                "Isha"
              ]) {
                const time = String(timings[key] || "");
                const match = time.match(/^(\d{1,2}):(\d{2})/);

                if (!match) continue;

                const alarmDate = new Date(
                  date.getFullYear(),
                  date.getMonth(),
                  date.getDate(),
                  Number(match[1]),
                  Number(match[2]),
                  0
                );

                if (alarmDate.getTime() > Date.now()) {
                  window.Android.schedulePrayer(
                    prayerNames[key][0],
                    alarmDate.getTime()
                  );
                }
              }
            }
          }

          if (status) {
            status.textContent =
              "تم تحميل المواقيت وجدولة الصلوات القادمة.";
          }

        } catch (error) {
          locationText.textContent =
            "تعذر تحميل المواقيت. تحقق من الإنترنت.";

          if (status) {
            status.textContent =
              "حاول فتح التطبيق مرة أخرى.";
          }
        }
      },

      () => {
        locationText.textContent =
          "يرجى السماح للتطبيق باستخدام الموقع.";

        if (status) {
          status.textContent =
            "افتح إعدادات التطبيق وفعّل إذن الموقع.";
        }
      },

      {
        enableHighAccuracy: true,
        timeout: 20000,
        maximumAge: 300000
      }
    );
  },

  // بطاقات الأقسام
  card(page, icon, title) {
    return `
      <button class="menu-card"
        onclick="app.navigate('${page}')">
        <span>${icon}</span>
        <strong>${title}</strong>
      </button>
    `;
  },

  // القرآن الكريم
  quranPage() {
    const surahs = window.QuranModule?.surahs || [];

    if (!surahs.length) {
      return `
        <h2>📖 القرآن الكريم</h2>
        <p>تعذر تحميل فهرس السور.</p>
      `;
    }

    return `
      <h2>📖 القرآن الكريم</h2>
      <p>عدد سور القرآن الكريم: ${surahs.length}</p>

      <div class="list">
        ${surahs.map((s, i) => `
          <article class="list-item">
            <strong>${i + 1}. ${this.escape(s.name)}</strong>
            <span>${s.verses} آية - ${this.escape(s.type)}</span>
          </article>
        `).join("")}
      </div>
    `;
  },

  // الأذكار
  azkarPage() {
    const module = window.AzkarModule;

    const items = module?.items || module?.azkar || [];

    if (!items.length) {
      return `
        <h2>📿 الأذكار</h2>
        <p>لا توجد أذكار محمّلة حاليًا.</p>
      `;
    }

    return `
      <h2>📿 الأذكار والأدعية</h2>

      <div class="list">
        ${items.map(z => `
          <article class="list-item">
            <h3>${this.escape(z.text)}</h3>
            <p>التكرار: ${this.escape(z.count ?? "غير محدد")}</p>
            <small>${this.escape(z.source || "")}</small>
          </article>
        `).join("")}
      </div>
    `;
  },

  // الأحاديث النبوية
  hadithPage() {
    const items = window.HadithModule?.hadiths || [];

    if (!items.length) {
      return `
        <h2>📚 الأحاديث النبوية</h2>
        <p>لا توجد أحاديث محمّلة حاليًا.</p>
      `;
    }

    return `
      <h2>📚 الأحاديث النبوية</h2>

      <div class="list">
        ${items.map(h => `
          <article class="list-item">
            <p>${this.escape(h.text)}</p>
            <small>
              ${this.escape(h.source || "")}
              ${h.grade ? " - " + this.escape(h.grade) : ""}
            </small>
          </article>
        `).join("")}
      </div>
    `;
  },

  // قصص الأنبياء
  prophetsPage() {
    const items = window.ProphetsModule?.prophets || [];

    if (!items.length) {
      return `
        <h2>🕌 قصص الأنبياء</h2>
        <p>القصص غير متاحة حاليًا.</p>
      `;
    }

    return `
      <h2>🕌 قصص الأنبياء</h2>

      <div class="list">
        ${items.map(p => `
          <article class="list-item">
            <h3>${this.escape(p.name)}</h3>
            <p>${this.escape(p.summary)}</p>
          </article>
        `).join("")}
      </div>
    `;
  },

  // المعلومات الإسلامية
  islamicPage() {
    const data = window.IslamicModule;

    if (!data) {
      return `
        <h2>☪️ معلومات إسلامية</h2>
        <p>المعلومات غير متاحة حاليًا.</p>
      `;
    }

    return `
      <h2>☪️ معلومات إسلامية</h2>

      <h3>أركان الإسلام</h3>
      ${this.list(data.pillarsIslam)}

      <h3>أركان الإيمان</h3>
      ${this.list(data.pillarsIman)}

      <h3>أسماء الله الحسنى</h3>
      ${this.list(data.namesOfAllah)}

      <h3>الأشهر الهجرية</h3>
      ${this.list(data.islamicMonths)}
    `;
  },

  // المزيد
  morePage() {
    return `
      <h2>✨ المزيد من التطبيق</h2>

      <section class="menu-grid">
        ${this.card("prophets", "🕌", "قصص الأنبياء")}
        ${this.card("islamic", "☪️", "معلومات إسلامية")}
        ${this.card("quran", "📖", "القرآن الكريم")}
        ${this.card("azkar", "📿", "الأذكار")}
      </section>

      <article class="list-item">
        <h3>أنا مسلم V8.0 PRO</h3>
        <p>رفيقك في طريق الخير والإيمان.</p>
        <small>تطوير: الذكاء الاصطناعي (CHAT GPT)</small>
      </article>
    `;
  },

  // عرض القوائم
  list(items) {
    return `
      <div class="list">
        ${(items || []).map(x => `
          <div class="list-item">${this.escape(x)}</div>
        `).join("")}
      </div>
    `;
  },

  // حماية النصوص المعروضة
  escape(value) {
    return String(value ?? "").replace(/[&<>"']/g, c => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[c]);
  }
};

// تشغيل التطبيق بعد تحميل الصفحة
document.addEventListener("DOMContentLoaded", () => {
  app.render();
});
