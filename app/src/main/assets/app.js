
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
  },

  homePage() {
    return `
      <section class="welcome">
        <h2>السلام عليكم ورحمة الله وبركاته 🌙</h2>
        <p>مرحبًا بك في تطبيق أنا مسلم V8.0</p>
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

  card(page, icon, title) {
    return `<button class="menu-card" onclick="app.navigate('${page}')">
      <span>${icon}</span><strong>${title}</strong>
    </button>`;
  },

  quranPage() {
    const surahs = window.QuranModule?.surahs || [];
    return `<h2>📖 القرآن الكريم</h2>
      <p>عدد السور: ${surahs.length}</p>
      <div class="list">
        ${surahs.map((s, i) => `
          <div class="list-item">
            <strong>${i + 1}. ${this.escape(s.name)}</strong>
            <span>${s.verses} آية - ${s.type}</span>
          </div>`).join("")}
      </div>`;
  },

  azkarPage() {
    const items = window.AzkarModule?.azkar || [];
    return `<h2>📿 الأذكار</h2>
      <div class="list">
        ${items.map(z => `
          <article class="list-item">
            <h3>${this.escape(z.text)}</h3>
            <p>التكرار: ${z.count}</p>
            <small>${this.escape(z.source || "")}</small>
          </article>`).join("")}
      </div>`;
  },

  hadithPage() {
    const items = window.HadithModule?.hadiths || [];
    return `<h2>📚 الأحاديث النبوية</h2>
      <div class="list">
        ${items.map(h => `
          <article class="list-item">
            <p>${this.escape(h.text)}</p>
            <small>${this.escape(h.source || "")} - ${this.escape(h.grade || "")}</small>
          </article>`).join("")}
      </div>`;
  },

  prophetsPage() {
    const items = window.ProphetsModule?.prophets || [];
    return `<h2>🕌 الأنبياء المذكورون في القرآن</h2>
      <div class="list">
        ${items.map(p => `
          <article class="list-item">
            <h3>${this.escape(p.name)}</h3>
            <p>${this.escape(p.summary)}</p>
          </article>`).join("")}
      </div>`;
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
    return `<h2>المزيد</h2>
      ${this.card("prophets","🕌","قصص الأنبياء")}
      ${this.card("islamic","☪️","معلومات إسلامية")}`;
  },

  list(items) {
    return `<div class="list">${items.map(x =>
      `<div class="list-item">${this.escape(x)}</div>`
    ).join("")}</div>`;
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
