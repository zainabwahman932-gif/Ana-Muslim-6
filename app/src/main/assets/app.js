
const app = {
  currentPage: "home",

  navigate(page) {
    this.currentPage = page;
    this.render();
  },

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

    main.innerHTML = (pages[this.currentPage] || this.homePage).call(this);

    if (this.currentPage === "home") {
      this.loadPrayerTimes();
    }
  },

  homePage() {
    return `
      <section class="welcome">
        <h2>السلام عليكم ورحمة الله وبركاته 🌙</h2>
        <p>مرحبًا بك في تطبيق أنا مسلم V8.0</p>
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

        <p id="prayer-status">المواقيت حسب موقعك الجغرافي.</p>
      </section>

      <section class="menu-grid">
        ${this.card("quran","📖","القرآن الكريم")}
        ${this.card("azkar","📿","الأذكار")}
        ${this.card("hadith","📚","الأحاديث")}
        ${this.card("prophets","🕌","قصص الأنبياء")}
        ${this.card("islamic","☪️","معلومات إسلامية")}
      </section>
    `;
  },

  async loadPrayerTimes() {
    const locationText = document.getElementById("prayer-location");
    const status = document.getElementById("prayer-status");

    if (!locationText || !navigator.geolocation) {
      if (locationText) locationText.textContent = "الموقع غير مدعوم.";
      return;
    }

    locationText.textContent = "جارٍ تحديد موقعك...";

    navigator.geolocation.getCurrentPosition(async (position) => {
      try {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;

        if (window.Android?.requestExactAlarmPermission) {
          Android.requestExactAlarmPermission();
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
          if (!response.ok) throw new Error("Network error");

          const result = await response.json();
          if (result.code !== 200) throw new Error("Invalid response");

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
              "Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"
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
                Android.schedulePrayer(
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
          status.textContent = "حاول فتح التطبيق مرة أخرى.";
        }
      }

    }, () => {
      locationText.textContent =
        "يرجى السماح للتطبيق باستخدام الموقع.";

      if (status) {
        status.textContent =
          "افتح إعدادات التطبيق وفعّل إذن الموقع.";
      }
    }, {
      enableHighAccuracy: true,
      timeout: 20000,
      maximumAge: 300000
    });
  },

  card(page, icon, title) {
    return `
      <button class="menu-card"
        onclick="app.navigate('${page}')">
        <span>${icon}</span>
        <strong>${title}</strong>
      </button>
    `;
  },

  quranPage() {
    const surahs = window.QuranModule?.surahs || [];

    return `
      <h2>📖 القرآن الكريم</h2>
      <p>عدد السور: ${surahs.length}</p>
      <div class="list">
        ${surahs.map((s, i) => `
          <div class="list-item">
            <strong>${i + 1}. ${this.escape(s.name)}</strong>
            <span>${s.verses} آية - ${s.type}</span>
          </div>
        `).join("")}
      </div>
    `;
  },

  azkarPage() {
    const items = window.AzkarModule?.azkar || [];

    return `
      <h2>📿 الأذكار</h2>
      <div class="list">
        ${items.map(z => `
          <article class="list-item">
            <h3>${this.escape(z.text)}</h3>
            <p>التكرار: ${z.count}</p>
            <small>${this.escape(z.source || "")}</small>
          </article>
        `).join("")}
      </div>
    `;
  },

  hadithPage() {
    const items = window.HadithModule?.hadiths || [];

    return `
      <h2>📚 الأحاديث النبوية</h2>
      <div class="list">
        ${items.map(h => `
          <article class="list-item">
            <p>${this.escape(h.text)}</p>
            <small>
              ${this.escape(h.source || "")}
              - ${this.escape(h.grade || "")}
            </small>
          </article>
        `).join("")}
      </div>
    `;
  },

  prophetsPage() {
    const items = window.ProphetsModule?.prophets || [];

    return `
      <h2>🕌 الأنبياء المذكورون في القرآن</h2>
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

  islamicPage() {
    const data = window.IslamicModule;

    if (!data) return "<p>المعلومات غير متاحة.</p>";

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

  morePage() {
    return `
      <h2>المزيد</h2>
      ${this.card("prophets","🕌","قصص الأنبياء")}
      ${this.card("islamic","☪️","معلومات إسلامية")}
    `;
  },

  list(items) {
    return `
      <div class="list">
        ${(items || []).map(x => `
          <div class="list-item">${this.escape(x)}</div>
        `).join("")}
      </div>
    `;
  },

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

document.addEventListener("DOMContentLoaded", () => app.render());
