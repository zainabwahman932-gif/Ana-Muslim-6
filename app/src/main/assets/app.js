
"use strict";

/* =========================================
   أنا مسلم V8.0 PRO
   المطور: الذكاء الاصطناعي (CHAT GPT)
========================================= */

const app = {
  currentPage: "home",
  darkMode: false,
  prayerLoaded: false,
  tasbihCount: 0,
  lastSearchQuery: "",

  /* =========================================
     التخزين المحلي
  ========================================= */

  storage: {
    get(key, fallback = null) {
      try {
        const value = localStorage.getItem(key);
        return value === null ? fallback : JSON.parse(value);
      } catch (error) {
        return fallback;
      }
    },

    set(key, value) {
      try {
        localStorage.setItem(key, JSON.stringify(value));
      } catch (error) {
        console.warn("تعذر حفظ البيانات", error);
      }
    }
  },

  /* =========================================
     أدوات مساعدة
  ========================================= */

  escape(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[char]);
  },

  getModule(name) {
    return window[name] || {};
  },

  normalize(value) {
    return String(value ?? "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u064B-\u065F\u0670]/g, "")
      .replace(/[أإآ]/g, "ا")
      .replace(/ى/g, "ي")
      .replace(/ة/g, "ه")
      .trim();
  },

  getTodayKey() {
    const date = new Date();

    return [
      date.getFullYear(),
      String(date.getMonth() + 1).padStart(2, "0"),
      String(date.getDate()).padStart(2, "0")
    ].join("-");
  },

  /* =========================================
     التنقل
  ========================================= */

  navigate(page) {
    this.currentPage = page;
    this.render();

    try {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (error) {}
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
      islamic: this.islamicPage,
      tasbih: this.tasbihPage,
      wird: this.wirdPage,
      search: this.searchPage
    };

    const pageFunction = pages[this.currentPage] || this.homePage;

    try {
      main.innerHTML = pageFunction.call(this);
    } catch (error) {
      console.error("Page error:", error);

      main.innerHTML = `
        <section class="welcome">
          <h2>حدث خطأ أثناء فتح الصفحة</h2>
          <p>حاول الرجوع إلى الرئيسية.</p>
          <button onclick="app.navigate('home')">
            الرئيسية
          </button>
        </section>
      `;
    }

    document.querySelectorAll(".nav-item").forEach(button => {
      button.classList.toggle(
        "active",
        button.dataset.page === this.currentPage
      );
    });

    if (this.currentPage === "home") {
      this.loadPrayerTimes();
    }

    if (this.currentPage === "search") {
      const input = document.getElementById("global-search");
      if (input) input.focus();
    }
  },

  card(icon, title, page) {
    return `
      <button class="menu-card" onclick="app.navigate('${page}')">
        <span>${icon}</span>
        <strong>${this.escape(title)}</strong>
      </button>
    `;
  },

  /* =========================================
     التاريخ
  ========================================= */

  getDates() {
    const now = new Date();

    let hijri = "غير متاح";

    try {
      hijri = new Intl.DateTimeFormat("ar-EG-u-ca-islamic", {
        day: "numeric",
        month: "long",
        year: "numeric"
      }).format(now);
    } catch (error) {}

    const gregorian = new Intl.DateTimeFormat("ar-EG", {
      day: "numeric",
      month: "long",
      year: "numeric"
    }).format(now);

    return { hijri, gregorian };
  },

  /* =========================================
     آية ودعاء اليوم
  ========================================= */

  getDailyContent() {
    const verses = [
      {
        text: "أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ",
        source: "سورة الرعد - الآية 28"
      },
      {
        text: "فَإِنَّ مَعَ الْعُسْرِ يُسْرًا",
        source: "سورة الشرح - الآية 5"
      },
      {
        text: "وَلَا تَهِنُوا وَلَا تَحْزَنُوا وَأَنْتُمُ الْأَعْلَوْنَ إِنْ كُنْتُمْ مُؤْمِنِينَ",
        source: "سورة آل عمران - الآية 139"
      },
      {
        text: "فَاذْكُرُونِي أَذْكُرْكُمْ وَاشْكُرُوا لِي وَلَا تَكْفُرُونِ",
        source: "سورة البقرة - الآية 152"
      },
      {
        text: "إِنَّ اللَّهَ مَعَ الصَّابِرِينَ",
        source: "سورة البقرة - الآية 153"
      }
    ];

    const duas = [
      {
        text: "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ",
        source: "سورة البقرة - الآية 201"
      },
      {
        text: "رَبِّ اشْرَحْ لِي صَدْرِي ۝ وَيَسِّرْ لِي أَمْرِي",
        source: "سورة طه - الآيتان 25-26"
      },
      {
        text: "رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا وَهَبْ لَنَا مِنْ لَدُنْكَ رَحْمَةً",
        source: "سورة آل عمران - الآية 8"
      },
      {
        text: "رَبِّ زِدْنِي عِلْمًا",
        source: "سورة طه - الآية 114"
      },
      {
        text: "رَبَّنَا اغْفِرْ لَنَا ذُنُوبَنَا وَإِسْرَافَنَا فِي أَمْرِنَا",
        source: "سورة آل عمران - الآية 147"
      }
    ];

    const day = Math.floor(
      (new Date() - new Date(new Date().getFullYear(), 0, 0)) / 86400000
    );

    return {
      verse: verses[day % verses.length],
      dua: duas[day % duas.length]
    };
  },

  /* =========================================
     الصفحة الرئيسية
  ========================================= */

  homePage() {
    const dates = this.getDates();
    const daily = this.getDailyContent();
    const lastSurah = this.storage.get("lastSurah", null);
    const count = this.storage.get("tasbihCount", 0);

    return `
      <section class="welcome">
        <div class="welcome-content">
          <span>السلام عليكم ورحمة الله وبركاته</span>
          <h2>أهلًا بك في أنا مسلم ☪️</h2>
          <p>رفيقك في طريق الخير والإيمان</p>
        </div>
      </section>

      <section class="section-block">
        <button class="search-home-button"
          onclick="app.openSearch()">
          🔎 ابحث في القرآن والأحاديث والأذكار والأنبياء
        </button>
      </section>

      <section class="prayer-panel">
        <h3>🕌 مواقيت الصلاة</h3>
        <p id="prayer-location">جاري تحديد موقعك...</p>
        <div id="prayer-times" class="prayer-times">
          <p>جاري تحميل مواقيت الصلاة...</p>
        </div>
        <p id="prayer-error"></p>
      </section>

      <section class="date-panel">
        <h3>📅 التاريخ</h3>
        <p>الهجري: ${this.escape(dates.hijri)}</p>
        <p>الميلادي: ${this.escape(dates.gregorian)}</p>
      </section>

      <section class="daily-card">
        <div class="daily-heading">
          <span>📖</span>
          <h3>آية اليوم</h3>
        </div>
        <p class="daily-text">${this.escape(daily.verse.text)}</p>
        <small>${this.escape(daily.verse.source)}</small>
      </section>

      <section class="daily-card dua-card">
        <div class="daily-heading">
          <span>🤲</span>
          <h3>دعاء اليوم</h3>
        </div>
        <p class="daily-text">${this.escape(daily.dua.text)}</p>
        <small>${this.escape(daily.dua.source)}</small>
      </section>

      <section class="section-block">
        <h3 class="section-title">✨ أقسام التطبيق</h3>
        <div class="menu-grid">
          ${this.card("📖", "القرآن الكريم", "quran")}
          ${this.card("🤲", "الأذكار", "azkar")}
          ${this.card("📚", "الأحاديث النبوية", "hadith")}
          ${this.card("🌙", "قصص الأنبياء", "prophets")}
          ${this.card("☪️", "معلومات إسلامية", "islamic")}
          ${this.card("📿", "عداد التسبيح", "tasbih")}
          ${this.card("🎯", "وردي اليومي", "wird")}
          ${this.card("✨", "المزيد", "more")}
        </div>
      </section>

      <section class="section-block">
        <h3 class="section-title">📖 آخر قراءة</h3>
        ${
          lastSurah
            ? `
              <div class="list-item">
                <p>آخر سورة: ${this.escape(lastSurah.name)}</p>
                <button onclick="app.openSurah(${Number(lastSurah.index)})">
                  متابعة القراءة
                </button>
              </div>
            `
            : `<div class="list-item"><p>ابدأ رحلتك مع القرآن الكريم.</p></div>`
        }
      </section>

      <section class="section-block">
        <h3 class="section-title">📿 عداد التسبيح</h3>
        <div class="list-item">
          <p>عدد تسبيحاتك: <strong>${Number(count) || 0}</strong></p>
          <button onclick="app.navigate('tasbih')">افتح العداد</button>
        </div>
      </section>
    `;
  },

  /* =========================================
     مواقيت الصلاة
  ========================================= */

  async loadPrayerTimes() {
    if (this.prayerLoaded) return;

    const output = document.getElementById("prayer-times");
    const locationText = document.getElementById("prayer-location");

    if (!output) return;

    const showError = message => {
      const current = document.getElementById("prayer-times");
      if (current) {
        current.innerHTML = `<p>${this.escape(message)}</p>`;
      }
    };

    const load = async (latitude, longitude) => {
      try {
        const url =
          `https://api.aladhan.com/v1/timings?latitude=${latitude}` +
          `&longitude=${longitude}&method=5`;

        const response = await fetch(url);

        if (!response.ok) {
          throw new Error("فشل الاتصال بالخدمة");
        }

        const result = await response.json();

        if (result.code !== 200 || !result.data?.timings) {
          throw new Error("لم تصل مواقيت الصلاة");
        }

        const times = result.data.timings;

        const prayers = [
          ["الفجر", times.Fajr],
          ["الشروق", times.Sunrise],
          ["الظهر", times.Dhuhr],
          ["العصر", times.Asr],
          ["المغرب", times.Maghrib],
          ["العشاء", times.Isha]
        ];

        const current = document.getElementById("prayer-times");
        if (!current) return;

        current.innerHTML = prayers.map(([name, time]) => `
          <div class="prayer-item">
            <span>${name}</span>
            <strong>${this.escape(time)}</strong>
          </div>
        `).join("");

        if (locationText) {
          locationText.textContent = "مواقيت الصلاة حسب موقعك";
        }

        this.prayerLoaded = true;

        if (window.Android &&
            typeof window.Android.schedulePrayer === "function") {
          ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"].forEach(name => {
            try {
              window.Android.schedulePrayer(name, times[name]);
            } catch (error) {
              console.warn(error);
            }
          });
        }

      } catch (error) {
        console.error(error);
        showError("تعذر تحميل المواقيت. تحقق من الإنترنت.");
      }
    };

    if (!navigator.geolocation) {
      showError("تحديد الموقع غير متاح على هذا الجهاز.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      position => {
        load(
          position.coords.latitude,
          position.coords.longitude
        );
      },
      () => {
        if (locationText) {
          locationText.textContent = "تعذر تحديد الموقع";
        }

        showError("اسمح للتطبيق بالوصول إلى الموقع.");
      },
      {
        enableHighAccuracy: false,
        timeout: 12000,
        maximumAge: 600000
      }
    );
  },

  /* =========================================
     القرآن الكريم
  ========================================= */

  quranPage() {
    const module = this.getModule("QuranModule");
    const surahs = module.surahs || [];

    if (!surahs.length) {
      return `
        <section class="section-block">
          <h2>📖 القرآن الكريم</h2>
          <p>تعذر تحميل فهرس السور. راجع data/quran.js.</p>
        </section>
      `;
    }

    return `
      <section class="section-block">
        <h2>📖 القرآن الكريم</h2>
        <p>فهرس سور القرآن الكريم</p>

        <input
          type="search"
          placeholder="ابحث عن سورة..."
          oninput="app.filterList('quran-list', this.value)"
        >

        <div id="quran-list" class="list">
          ${surahs.map((surah, index) => `
            <button
              class="list-item"
              data-search="${this.escape(surah.name)}"
              onclick="app.openSurah(${index})"
            >
              <span>${index + 1}. ${this.escape(surah.name)}</span>
              <small>
                ${Number(surah.verses) || 0} آية -
                ${this.escape(surah.type || "")}
              </small>
            </button>
          `).join("")}
        </div>
      </section>
    `;
  },

  openSurah(index) {
    const surahs = this.getModule("QuranModule").surahs || [];
    const surah = surahs[index];

    if (!surah) return;

    this.storage.set("lastSurah", {
      index,
      name: surah.name
    });

    this.currentPage = "surah";

    const main = document.getElementById("main-content");
    if (!main) return;

    main.innerHTML = `
      <section class="section-block">
        <button onclick="app.navigate('quran')">
          ← فهرس السور
        </button>

        <h2>سورة ${this.escape(surah.name)}</h2>

        <p>عدد الآيات: ${Number(surah.verses) || 0}</p>
        <p>نوع السورة: ${this.escape(surah.type || "غير محدد")}</p>

        <p>
          هذا الملف يحتوي على فهرس السورة فقط.
          يلزم إضافة نص القرآن والتفسير من مصدر موثوق لعرضهما.
        </p>
      </section>
    `;

    window.scrollTo(0, 0);
  },

  /* =========================================
     الأذكار
  ========================================= */

  azkarPage() {
    const module = this.getModule("AzkarModule");
    const items = module.items || module.azkar || [];

    if (!items.length) {
      return `
        <section class="section-block">
          <h2>🤲 الأذكار</h2>
          <p>لا توجد أذكار محملة. راجع data/azkar.js.</p>
        </section>
      `;
    }

    return `
      <section class="section-block">
        <h2>🤲 الأذكار</h2>
        <p>أذكار وأدعية المسلم</p>

        <input
          type="search"
          placeholder="ابحث في الأذكار..."
          oninput="app.filterList('azkar-list', this.value)"
        >

        <div id="azkar-list" class="list">
          ${items.map((item, index) => {
            const text = typeof item === "string"
              ? item
              : item.text || item.content || item.zekr || "";

            const title = typeof item === "object"
              ? item.title || item.category || ""
              : "";

            const repeat = typeof item === "object"
              ? item.repeat || item.count || ""
              : "";

            return `
              <article class="list-item"
                data-search="${this.escape(title + " " + text)}">
                ${title ? `<h3>${this.escape(title)}</h3>` : ""}
                <p>${this.escape(text)}</p>
                ${repeat
                  ? `<small>التكرار: ${this.escape(repeat)}</small>`
                  : ""}
              </article>
            `;
          }).join("")}
        </div>
      </section>
    `;
  },

  /* =========================================
     الأحاديث النبوية
  ========================================= */

  hadithPage() {
    const module = this.getModule("HadithModule");
    const hadiths = module.hadiths || module.items || [];

    if (!hadiths.length) {
      return `
        <section class="section-block">
          <h2>📚 الأحاديث النبوية</h2>
          <p>لا توجد أحاديث محملة. راجع data/hadith.js.</p>
        </section>
      `;
    }

    return `
      <section class="section-block">
        <h2>📚 الأحاديث النبوية</h2>

        <input
          type="search"
          placeholder="ابحث في الأحاديث..."
          oninput="app.filterList('hadith-list', this.value)"
        >

        <div id="hadith-list" class="list">
          ${hadiths.map((item, index) => {
            const text = typeof item === "string"
              ? item
              : item.text || item.hadith || item.content || "";

            const narrator = typeof item === "object"
              ? item.narrator || item.rawi || ""
              : "";

            const source = typeof item === "object"
              ? item.source || item.book || ""
              : "";

            return `
              <article
                class="list-item"
                data-search="${this.escape(text + " " + narrator + " " + source)}"
              >
                <h3>الحديث ${index + 1}</h3>
                <p>${this.escape(text)}</p>
                ${narrator
                  ? `<small>الراوي: ${this.escape(narrator)}</small>`
                  : ""}
                ${source
                  ? `<small>المصدر: ${this.escape(source)}</small>`
                  : ""}
              </article>
            `;
          }).join("")}
        </div>
      </section>
    `;
  },

  /* =========================================
     قصص الأنبياء
  ========================================= */

  prophetsPage() {
    const module = this.getModule("ProphetsModule");
    const prophets = module.prophets || module.items || [];

    if (!prophets.length) {
      return `
        <section class="section-block">
          <h2>🌙 قصص الأنبياء</h2>
          <p>لا توجد قصص محملة. راجع data/prophets.js.</p>
        </section>
      `;
    }

    return `
      <section class="section-block">
        <h2>🌙 قصص الأنبياء</h2>

        <input
          type="search"
          placeholder="ابحث عن نبي..."
          oninput="app.filterList('prophets-list', this.value)"
        >

        <div id="prophets-list" class="list">
          ${prophets.map((item, index) => {
            const name = typeof item === "string"
              ? item
              : item.name || `النبي ${index + 1}`;

            const story = typeof item === "object"
              ? item.story || item.text || item.description || ""
              : "";

            return `
              <article class="list-item"
                data-search="${this.escape(name + " " + story)}">
                <h3>${this.escape(name)}</h3>
                <p>${this.escape(story)}</p>
              </article>
            `;
          }).join("")}
        </div>
      </section>
    `;
  },

  /* =========================================
     المعلومات الإسلامية
  ========================================= */

  islamicPage() {
    const module = this.getModule("IslamicModule");

    const sections = [
      ["أركان الإسلام", module.pillarsOfIslam || module.islamPillars],
      ["أركان الإيمان", module.pillarsOfFaith || module.faithPillars],
      ["أسماء الله الحسنى", module.namesOfAllah || module.names],
      ["الأشهر الهجرية", module.hijriMonths || module.months]
    ];

    return `
      <section class="section-block">
        <h2>☪️ معلومات إسلامية</h2>

        ${sections.map(([title, data]) => {
          if (!Array.isArray(data) || !data.length) return "";

          return `
            <h3>${this.escape(title)}</h3>
            <div class="list">
              ${data.map(item => {
                const value = typeof item === "string"
                  ? item
                  : item.name || item.text || item.title || "";

                const description = typeof item === "object"
                  ? item.description || item.meaning || ""
                  : "";

                return `
                  <article class="list-item">
                    <strong>${this.escape(value)}</strong>
                    ${description
                      ? `<p>${this.escape(description)}</p>`
                      : ""}
                  </article>
                `;
              }).join("")}
            </div>
          `;
        }).join("")}

        <p>يمكن توسيع هذا القسم بإضافة معلومات موثوقة.</p>
      </section>
    `;
  },

  /* =========================================
     عداد التسبيح
  ========================================= */

  tasbihPage() {
    const count = Number(this.storage.get("tasbihCount", 0)) || 0;

    return `
      <section class="section-block">
        <h2>📿 عداد التسبيح</h2>
        <p>سبح الله واذكره في كل وقت</p>

        <div class="tasbih-counter">
          <h1 id="tasbih-number">${count}</h1>

          <button onclick="app.incrementTasbih()">
            📿 تسبيح
          </button>

          <button onclick="app.resetTasbih()">
            إعادة العداد
          </button>
        </div>

        <p>اللهم أعنا على ذكرك وشكرك وحسن عبادتك.</p>
      </section>
    `;
  },

  incrementTasbih() {
    let count = Number(this.storage.get("tasbihCount", 0)) || 0;
    count++;

    this.storage.set("tasbihCount", count);

    const number = document.getElementById("tasbih-number");
    if (number) number.textContent = count;
  },

  resetTasbih() {
    this.storage.set("tasbihCount", 0);

    const number = document.getElementById("tasbih-number");
    if (number) number.textContent = "0";
  },

  /* =========================================
     الورد اليومي
  ========================================= */

  wirdPage() {
    const today = this.getTodayKey();
    const tasks = this.storage.get("wird-" + today, {});

    const items = [
      "قراءة القرآن الكريم",
      "أذكار الصباح",
      "أذكار المساء",
      "الصلاة على النبي ﷺ",
      "الاستغفار",
      "المحافظة على الصلوات"
    ];

    const completed = items.filter((_, index) => tasks[index]).length;

    return `
      <section class="section-block">
        <h2>🎯 وردي اليومي</h2>
        <p>تابع أعمالك اليومية واجعل لك نصيبًا من الخير.</p>

        <h3 id="wird-progress">
          أنجزت ${completed} من ${items.length}
        </h3>

        <div class="list">
          ${items.map((item, index) => `
            <label class="list-item">
              <input
                type="checkbox"
                ${tasks[index] ? "checked" : ""}
                onchange="app.toggleWird(${index}, this.checked)"
              >
              ${this.escape(item)}
            </label>
          `).join("")}
        </div>
      </section>
    `;
  },

  toggleWird(index, checked) {
    const key = "wird-" + this.getTodayKey();
    const tasks = this.storage.get(key, {});

    tasks[index] = checked;
    this.storage.set(key, tasks);

    const completed = Object.values(tasks).filter(Boolean).length;
    const progress = document.getElementById("wird-progress");

    if (progress) {
      progress.textContent = `أنجزت ${completed} من 6`;
    }
  },

  /* =========================================
     المزيد
  ========================================= */

  morePage() {
    return `
      <section class="section-block">
        <h2>✨ المزيد</h2>

        <div class="menu-grid">
          ${this.card("🌙", "قصص الأنبياء", "prophets")}
          ${this.card("☪️", "معلومات إسلامية", "islamic")}
          ${this.card("📿", "عداد التسبيح", "tasbih")}
          ${this.card("🎯", "وردي اليومي", "wird")}
          ${this.card("🔎", "البحث الشامل", "search")}
        </div>

        <div class="section-block">
          <h3>عن التطبيق</h3>
          <p>أنا مسلم - رفيقك في طريق الخير والإيمان.</p>
          <p>الإصدار: V8.0 PRO</p>
          <p>المطور: الذكاء الاصطناعي (CHAT GPT)</p>
        </div>
      </section>
    `;
  },

  /* =========================================
     البحث داخل القوائم
  ========================================= */

  filterList(listId, query) {
    const list = document.getElementById(listId);
    if (!list) return;

    const value = this.normalize(query);

    list.querySelectorAll("[data-search]").forEach(item => {
      const content = this.normalize(item.dataset.search);
      item.style.display = content.includes(value) ? "" : "none";
    });
  },

  /* =========================================
     البحث الشامل
  ========================================= */

  searchPage() {
    return `
      <section class="section-block">
        <h2>🔎 البحث الشامل</h2>

        <input
          type="search"
          id="global-search"
          placeholder="ابحث عن سورة أو حديث أو ذكر أو نبي..."
          oninput="app.searchAll(this.value)"
        >

        <div id="global-results" class="list">
          <p>اكتب كلمة للبحث في محتويات التطبيق.</p>
        </div>

        <button onclick="app.navigate('home')">
          ← العودة للرئيسية
        </button>
      </section>
    `;
  },

  searchAll(query) {
    this.lastSearchQuery = String(query || "");

    const value = this.normalize(query);
    const results = [];

    if (!value) {
      this.renderSearchResults([]);
      return;
    }

    const add = (category, title, content, page) => {
      const searchable = this.normalize(title + " " + content);

      if (searchable.includes(value)) {
        results.push({
          category,
          title,
          content,
          page
        });
      }
    };

    const quran = this.getModule("QuranModule");

    (quran.surahs || []).forEach(item => {
      add(
        "القرآن الكريم",
        item.name,
        `${item.verses || ""} آية`,
        "quran"
      );
    });

    const hadith = this.getModule("HadithModule");

    (hadith.hadiths || hadith.items || []).forEach((item, index) => {
      const content = typeof item === "string"
        ? item
        : item.text || item.hadith || item.content || "";

      const narrator = typeof item === "object"
        ? item.narrator || item.rawi || ""
        : "";

      const source = typeof item === "object"
        ? item.source || item.book || ""
        : "";

      add(
        "الأحاديث النبوية",
        `الحديث ${index + 1}`,
        `${content} ${narrator} ${source}`,
        "hadith"
      );
    });

    const azkar = this.getModule("AzkarModule");

    (azkar.items || azkar.azkar || []).forEach((item, index) => {
      const content = typeof item === "string"
        ? item
        : item.text || item.content || item.zekr || "";

      const title = typeof item === "object"
        ? item.title || item.category || `ذكر ${index + 1}`
        : `ذكر ${index + 1}`;

      add("الأذكار", title, content, "azkar");
    });

    const prophets = this.getModule("ProphetsModule");

    (prophets.prophets || prophets.items || []).forEach((item, index) => {
      const name = typeof item === "string"
        ? item
        : item.name || `النبي ${index + 1}`;

      const story = typeof item === "object"
        ? item.story || item.text || item.description || ""
        : "";

      add("قصص الأنبياء", name, story, "prophets");
    });

    const islamic = this.getModule("IslamicModule");

    const islamicLists = [
      islamic.pillarsOfIslam || islamic.islamPillars || [],
      islamic.pillarsOfFaith || islamic.faithPillars || [],
      islamic.namesOfAllah || islamic.names || [],
      islamic.hijriMonths || islamic.months || []
    ];

    islamicLists.forEach((list, index) => {
      if (!Array.isArray(list)) return;

      list.forEach(item => {
        const title = typeof item === "string"
          ? item
          : item.name || item.title || item.text || "";

        const description = typeof item === "object"
          ? item.description || item.meaning || ""
          : "";

        add("معلومات إسلامية", title, description, "islamic");
      });
    });

    this.renderSearchResults(results);
  },

  renderSearchResults(results) {
    const container = document.getElementById("global-results");
    if (!container) return;

    if (!results.length) {
      container.innerHTML = `
        <p>
          ${this.lastSearchQuery.trim()
            ? "لا توجد نتائج مطابقة. جرّب كلمة أخرى."
            : "اكتب كلمة للبحث في محتويات التطبيق."}
        </p>
      `;
      return;
    }

    container.innerHTML = results.map(item => `
      <article class="list-item">
        <small>${this.escape(item.category)}</small>
        <h3>${this.escape(item.title)}</h3>
        <p>${this.escape(item.content)}</p>
        <button onclick="app.navigate('${item.page}')">
          فتح القسم
        </button>
      </article>
    `).join("");
  },

  openSearch() {
    this.lastSearchQuery = "";
    this.navigate("search");
  },

  /* =========================================
     الوضع الليلي
  ========================================= */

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

    this.storage.set("darkMode", this.darkMode);
  },

  loadTheme() {
    this.darkMode = this.storage.get("darkMode", false) === true;

    document.body.classList.toggle(
      "dark-mode",
      this.darkMode
    );

    const button = document.getElementById("theme-toggle");

    if (button) {
      button.textContent = this.darkMode ? "☀️" : "🌙";
    }
  }
};

/* =========================================
   تشغيل التطبيق
========================================= */

window.app = app;

document.addEventListener("DOMContentLoaded", () => {
  app.loadTheme();
  app.render();
});
