
/* ==========================================
   ANA MUSLIM V8.0
   Main Application Engine
========================================== */

"use strict";

const AnaMuslim = {
  version: "8.0",
  appName: "أنا مسلم",

  state: {
    currentPage: "home",
    dhikrCount: 0,
    favorites: [],
    search: "",
    darkMode: false
  },

  pages: {
    home: "الرئيسية",
    quran: "القرآن الكريم",
    azkar: "الأذكار",
    prayer: "الصلاة والأذان",
    hadith: "الأحاديث",
    prophets: "قصص الأنبياء",
    fiqh: "الفقه الإسلامي",
    dua: "الأدعية",
    names: "أسماء الله الحسنى",
    tasbeeh: "السبحة الإلكترونية",
    calendar: "التقويم الهجري",
    favorites: "المفضلة",
    settings: "الإعدادات"
  },

  init() {
    this.loadSettings();
    this.render();
    this.updateClock();
    setInterval(() => this.updateClock(), 1000);
    console.log("Ana Muslim V8.0 Started");
  },

  loadSettings() {
    try {
      this.state.favorites =
        JSON.parse(localStorage.getItem("ana_favorites")) || [];

      this.state.dhikrCount =
        Number(localStorage.getItem("ana_dhikr_count")) || 0;

      this.state.darkMode =
        localStorage.getItem("ana_dark") === "true";
    } catch (error) {
      console.error("Settings error", error);
    }

    document.body.classList.toggle(
      "dark",
      this.state.darkMode
    );
  },

  saveSettings() {
    localStorage.setItem(
      "ana_favorites",
      JSON.stringify(this.state.favorites)
    );

    localStorage.setItem(
      "ana_dhikr_count",
      this.state.dhikrCount
    );

    localStorage.setItem(
      "ana_dark",
      this.state.darkMode
    );
  },

  navigate(page) {
    if (!this.pages[page]) return;

    this.state.currentPage = page;
    this.render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  },

  render() {
    const root = document.getElementById("app");
    if (!root) return;

    root.innerHTML = `
      <header class="app-header">
        <div class="header-top">
          <div>
            <div class="app-logo">☪ أنا مسلم</div>
            <div class="app-subtitle">رفيقك إلى الخير</div>
          </div>

          <button class="icon-button"
            onclick="AnaMuslim.toggleDark()">
            ${this.state.darkMode ? "☀️" : "🌙"}
          </button>
        </div>

        <div class="welcome">
          <h2>السلام عليكم ورحمة الله وبركاته</h2>
          <p>أهلاً بك في تطبيق أنا مسلم V8.0</p>
        </div>
      </header>

      <main class="container">
        <div id="page-content"></div>
      </main>

      <nav class="bottom-nav">
        <button class="nav-item ${this.state.currentPage === "home" ? "active" : ""}"
          onclick="AnaMuslim.navigate('home')">
          <span>🏠</span>الرئيسية
        </button>

        <button class="nav-item"
          onclick="AnaMuslim.navigate('quran')">
          <span>📖</span>القرآن
        </button>

        <button class="nav-item"
          onclick="AnaMuslim.navigate('azkar')">
          <span>📿</span>الأذكار
        </button>

        <button class="nav-item"
          onclick="AnaMuslim.navigate('prayer')">
          <span>🕌</span>الصلاة
        </button>

        <button class="nav-item"
          onclick="AnaMuslim.navigate('settings')">
          <span>⚙️</span>الإعدادات
        </button>
      </nav>
    `;

    this.renderPage();
  },

  renderPage() {
    const content = document.getElementById("page-content");
    if (!content) return;

    const page = this.state.currentPage;

    const renderers = {
      home: () => this.homePage(),
      quran: () => this.quranPage(),
      azkar: () => this.azkarPage(),
      prayer: () => this.prayerPage(),
      hadith: () => this.hadithPage(),
      prophets: () => this.prophetsPage(),
      fiqh: () => this.fiqhPage(),
      dua: () => this.duaPage(),
      names: () => this.namesPage(),
      tasbeeh: () => this.tasbeehPage(),
      calendar: () => this.calendarPage(),
      favorites: () => this.favoritesPage(),
      settings: () => this.settingsPage()
    };

    content.innerHTML = renderers[page]
      ? renderers[page]()
      : this.homePage();
  },

  homePage() {
    const sections = [
      ["📖", "القرآن الكريم", "quran"],
      ["📿", "الأذكار", "azkar"],
      ["🕌", "الصلاة والأذان", "prayer"],
      ["📚", "السنة النبوية", "hadith"],
      ["🌙", "قصص الأنبياء", "prophets"],
      ["⚖️", "الفقه الإسلامي", "fiqh"],
      ["🤲", "الأدعية", "dua"],
      ["✨", "أسماء الله الحسنى", "names"],
      ["📿", "السبحة الإلكترونية", "tasbeeh"],
      ["📅", "التقويم الهجري", "calendar"],
      ["❤️", "المفضلة", "favorites"],
      ["⚙️", "الإعدادات", "settings"]
    ];

    return `
      <h3 class="section-title">🔎 ابحث في التطبيق</h3>

      <input class="search-box"
        placeholder="ابحث عن سورة أو ذكر أو حديث..."
        oninput="AnaMuslim.search(this.value)">

      <div class="prayer-card">
        <h3>🕌 مواقيت الصلاة</h3>
        <div class="prayer-info" id="home-prayer">
          افتح قسم الصلاة لمعرفة المواقيت حسب موقعك.
        </div>
      </div>

      <h3 class="section-title">أقسام التطبيق</h3>

      <div class="section-grid">
        ${sections.map(item => `
          <button class="section-card"
            onclick="AnaMuslim.navigate('${item[2]}')">
            <div class="section-icon">${item[0]}</div>
            <h3>${item[1]}</h3>
            <p>اضغط للفتح</p>
          </button>
        `).join("")}
      </div>

      <h3 class="section-title">🌿 ذكر الله</h3>

      <div class="daily-card">
        <div class="arabic">
          سُبْحَانَ اللَّهِ وَبِحَمْدِهِ
        </div>
        <p class="muted" style="text-align:center">
          من الأذكار العظيمة
        </p>
        <button class="primary-button"
          onclick="AnaMuslim.navigate('tasbeeh')">
          افتح السبحة
        </button>
      </div>
    `;
  },

  quranPage() {
    return `
      <h2 class="section-title">📖 القرآن الكريم</h2>
      <div class="content-card">
        <div class="arabic-text">
          بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
        </div>
        <p>المصحف الشريف</p>
        <p class="muted">
          سيضاف المصحف الكامل وفهرس السور والتفسير
          والتلاوات الصوتية في مرحلة بيانات القرآن.
        </p>
      </div>
    `;
  },

  azkarPage() {
    return `
      <h2 class="section-title">📿 الأذكار</h2>

      ${[
        ["أذكار الصباح", "morning"],
        ["أذكار المساء", "evening"],
        ["أذكار النوم", "sleep"],
        ["أذكار الصلاة", "prayer"]
      ].map(item => `
        <button class="content-card"
          style="width:100%;text-align:right"
          onclick="AnaMuslim.showAzkar('${item[1]}')">
          ${item[0]} ←
        </button>
      `).join("")}

      <div id="azkar-content"></div>
    `;
  },

  showAzkar(type) {
    const data = {
      morning: [
        "أصبحنا وأصبح الملك لله والحمد لله.",
        "سبحان الله وبحمده."
      ],
      evening: [
        "أمسينا وأمسى الملك لله والحمد لله.",
        "سبحان الله وبحمده."
      ],
      sleep: [
        "باسمك اللهم أموت وأحيا."
      ],
      prayer: [
        "أستغفر الله.",
        "اللهم أنت السلام ومنك السلام تباركت يا ذا الجلال والإكرام."
      ]
    };

    const area = document.getElementById("azkar-content");
    if (!area || !data[type]) return;

    area.innerHTML = data[type].map(text => `
      <div class="content-card arabic-text">
        ${text}
        <button class="primary-button"
          onclick="AnaMuslim.addFavorite('${text}')">
          إضافة للمفضلة ❤️
        </button>
      </div>
    `).join("");
  },

  prayerPage() {
    return `
      <h2 class="section-title">🕌 الصلاة والأذان</h2>

      <div class="content-card">
        <h3>مواقيت الصلاة</h3>
        <p id="prayer-location">
          لم يتم تحديد الموقع بعد.
        </p>

        <div id="prayer-times">
          اضغط على الزر لحساب المواقيت.
        </div>

        <button class="primary-button"
          onclick="AnaMuslim.getPrayerTimes()">
          تحديد المواقيت
        </button>
      </div>

      <div class="content-card">
        <h3>🧭 اتجاه القبلة</h3>
        <p>سيتم تفعيل البوصلة في مرحلة القبلة.</p>
      </div>

      <div class="content-card">
        <h3>🔔 تنبيهات الصلاة</h3>
        <p>سيتم إعداد تنبيهات الأذان في Android.</p>
      </div>
    `;
  },

  async getPrayerTimes() {
    const area = document.getElementById("prayer-times");

    if (!area) return;

    if (!navigator.geolocation) {
      area.textContent = "تحديد الموقع غير مدعوم.";
      return;
    }

    area.textContent = "جارٍ تحديد موقعك...";

    navigator.geolocation.getCurrentPosition(
      async position => {
        const { latitude, longitude } = position.coords;

        try {
          const today = new Date();
          const url =
            `https://api.aladhan.com/v1/timings/${Math.floor(today.getTime()/1000)}?latitude=${latitude}&longitude=${longitude}&method=5`;

          const response = await fetch(url);
          if (!response.ok) throw new Error("Network error");

          const result = await response.json();
          if (result.code !== 200) throw new Error("API error");

          const times = result.data.timings;
          const labels = {
            Fajr: "الفجر",
            Sunrise: "الشروق",
            Dhuhr: "الظهر",
            Asr: "العصر",
            Maghrib: "المغرب",
            Isha: "العشاء"
          };

          area.innerHTML = Object.entries(labels).map(
            ([key, label]) => `
              <div class="content-card">
                ${label}: <strong>
                  ${times[key]}
                </strong>
              </div>
            `
          ).join("");

        } catch (error) {
          area.textContent = "تعذر جلب مواقيت الصلاة.";
        }
      },

      () => {
        area.textContent =
          "لم تسمح بالوصول للموقع. تحقق من إعدادات الموقع.";
      },

      { enableHighAccuracy: true, timeout: 15000 }
    );
  },

  hadithPage() {
    return `
      <h2 class="section-title">📚 السنة النبوية</h2>
      <div class="content-card">
        <div class="arabic-text">
          إنما الأعمال بالنيات
        </div>
        <p>حديث نبوي صحيح، رواه البخاري ومسلم.</p>
        <p class="muted">
          سيتم إضافة كتب الحديث وفهارسها وتخريجها.
        </p>
      </div>
    `;
  },

  prophetsPage() {
    return `
      <h2 class="section-title">🌙 قصص الأنبياء</h2>
      <div class="content-card">
        قصص الأنبياء المذكورين في القرآن الكريم.
        <p class="muted">
          ستضاف القصص الكاملة الموثقة ومصادرها في مرحلة المحتوى.
        </p>
      </div>
    `;
  },

  fiqhPage() {
    return `
      <h2 class="section-title">⚖️ الفقه الإسلامي</h2>
      ${[
        "العقيدة والتوحيد",
        "الطهارة والوضوء",
        "الصلاة",
        "الصيام",
        "الزكاة",
        "الحج والعمرة",
        "المعاملات",
        "فقه الأسرة"
      ].map(x => `
        <div class="content-card">${x}</div>
      `).join("")}
    `;
  },

  duaPage() {
    return `
      <h2 class="section-title">🤲 الأدعية</h2>
      <div class="content-card">
        <div class="arabic-text">
          رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً
          وَفِي الْآخِرَةِ حَسَنَةً
          وَقِنَا عَذَابَ النَّارِ
        </div>
        <p>سورة البقرة: 201</p>
      </div>
    `;
  },

  namesPage() {
    return `
      <h2 class="section-title">✨ أسماء الله الحسنى</h2>
      <div class="content-card">
        الرحمن - الرحيم - الملك - القدوس - السلام.
        <p class="muted">
          ستضاف الأسماء كاملة مع معانيها.
        </p>
      </div>
    `;
  },

  tasbeehPage() {
    return `
      <h2 class="section-title">📿 السبحة الإلكترونية</h2>
      <div class="content-card counter">
        <div class="counter-number" id="counter">
          ${this.state.dhikrCount}
        </div>

        <p>عدد التسبيحات</p>

        <button class="counter-button"
          onclick="AnaMuslim.increment()">
          سبح
        </button>

        <button class="primary-button"
          onclick="AnaMuslim.resetCounter()">
          تصفير العداد
        </button>
      </div>
    `;
  },

  increment() {
    this.state.dhikrCount++;
    this.saveSettings();

    const counter = document.getElementById("counter");
    if (counter) {
      counter.textContent = this.state.dhikrCount;
    }
  },

  resetCounter() {
    this.state.dhikrCount = 0;
    this.saveSettings();

    const counter = document.getElementById("counter");
    if (counter) counter.textContent = "0";
  },

  calendarPage() {
    const now = new Date();

    const hijri = new Intl.DateTimeFormat(
      "ar-EG-u-ca-islamic",
      { dateStyle: "full" }
    ).format(now);

    const gregorian = new Intl.DateTimeFormat(
      "ar-EG",
      { dateStyle: "full" }
    ).format(now);

    return `
      <h2 class="section-title">📅 التقويم</h2>
      <div class="content-card">
        <h3>التاريخ الهجري</h3>
        ${hijri}
      </div>
      <div class="content-card">
        <h3>التاريخ الميلادي</h3>
        ${gregorian}
      </div>
    `;
  },

  favoritesPage() {
    return `
      <h2 class="section-title">❤️ المفضلة</h2>
      ${this.state.favorites.length
        ? this.state.favorites.map(item => `
          <div class="content-card">${this.escape(item)}</div>
        `).join("")
        : "<p>لا توجد عناصر محفوظة حتى الآن.</p>"
      }
    `;
  },

  addFavorite(value) {
    if (!this.state.favorites.includes(value)) {
      this.state.favorites.push(value);
      this.saveSettings();
    }
    alert("تم حفظ العنصر في المفضلة");
  },

  settingsPage() {
    return `
      <h2 class="section-title">⚙️ الإعدادات</h2>

      <div class="content-card">
        <h3>أنا مسلم V8.0</h3>
        <p>إصدار التطبيق ${this.version}</p>

        <button class="primary-button"
          onclick="AnaMuslim.toggleDark()">
          تغيير الوضع الليلي
        </button>
      </div>
    `;
  },

  toggleDark() {
    this.state.darkMode = !this.state.darkMode;

    document.body.classList.toggle(
      "dark",
      this.state.darkMode
    );

    this.saveSettings();
    this.render();
  },

  search(value) {
    this.state.search = value;
  },

  updateClock() {
    const now = new Date();
    document.title = "أنا مسلم V8.0";
  },

  escape(value) {
    return String(value).replace(/[&<>"']/g, char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[char]);
  }
};

document.addEventListener("DOMContentLoaded", () => {
  AnaMuslim.init();
});
