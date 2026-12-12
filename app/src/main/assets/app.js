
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

  getTodayKey() {
    const date = new Date();
    return [
      date.getFullYear(),
      String(date.getMonth() + 1).padStart(2, "0"),
      String(date.getDate()).padStart(2, "0")
    ].join("-");
  },

  /* =========================================
     التنقل بين الصفحات
  ========================================= */

  navigate(page) {
    this.currentPage = page;
    this.render();

    try {
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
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
      wird: this.wirdPage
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
  },

  /* =========================================
     التاريخ الهجري والميلادي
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
     الصفحة الرئيسية
  ========================================= *
    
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
        ${this.card("📚", "المزيد", "more")}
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
    const errorText = document.getElementById("prayer-error");

    if (!output) return;

    const showError = message => {
      const currentOutput = document.getElementById("prayer-times");
      const currentError = document.getElementById("prayer-error");

      if (currentOutput) {
        currentOutput.innerHTML = `<p>${this.escape(message)}</p>`;
      }
      if (currentError) currentError.textContent = "";
    };

    const load = async (latitude, longitude) => {
      try {
        const url =
          `https://api.aladhan.com/v1/timings?latitude=${latitude}` +
          `&longitude=${longitude}&method=5`;

        const response = await fetch(url);
        if (!response.ok) throw new Error("فشل الاتصال بالخدمة");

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

        const currentOutput = document.getElementById("prayer-times");
        if (!currentOutput) return;

        currentOutput.innerHTML = prayers.map(([name, time]) => `
          <div class="prayer-item">
            <span>${name}</span>
            <strong>${this.escape(time)}</strong>
          </div>
        `).join("");

        if (locationText) {
          locationText.textContent = "مواقيت الصلاة حسب موقعك";
        }

        if (errorText) errorText.textContent = "";

        this.prayerLoaded = true;

        if (window.Android &&
            typeof window.Android.schedulePrayer === "function") {
          ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"].forEach(name => {
            try {
              window.Android.schedulePrayer(name, times[name]);
            } catch (error) {
              console.warn("Prayer scheduling error:", error);
            }
          });
        }

      } catch (error) {
        showError("تعذر تحميل مواقيت الصلاة. تحقق من الإنترنت.");
        console.error(error);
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
        showError("اسمح للتطبيق بالوصول إلى الموقع لعرض المواقيت.");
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
          <p>تعذر تحميل فهرس السور. تحقق من ملف data/quran.js.</p>
        </section>
      `;
    }

    return `
      <section class="section-block">
        <h2>📖 القرآن الكريم</h2>
        <p>فهرس سور القرآن الكريم</p>

        <input
          type="search"
          id="quran-search"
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

  searchAll(query) {
    this.lastSearchQuery = String(query || "");
    const value = this.lastSearchQuery.trim().toLowerCase();

    if (!value) {
      this.renderSearchResults([]);
      return;
    }

    const results = [];

    const add = (category, title, content, page) => {
      const text = `${title} ${content}`.toLowerCase();

      if (text.includes(value)) {
        results.push({ category, title, content, page });
      }
    };

    const surahs = this.getModule("QuranModule").surahs || [];

    surahs.forEach(item => {
      add(
        "القرآن الكريم",
        item.name,
        `${item.verses || ""} آية`,
        "quran"
      );
    });

    const hadiths = this.getModule("HadithModule");

    (hadiths.hadiths || hadiths.items || []).forEach((item, index) => {
      const content = typeof item === "string"
        ? item
        : item.text || item.hadith || item.content || "";

      const narrator = typeof item === "object"
        ? item.narrator || item.rawi || ""
        : "";

      add("الأحاديث", `الحديث ${index + 1}`, `${content} ${narrator}`, "hadith");
    });

    const azkar = this.getModule("AzkarModule");

    (azkar.items || azkar.azkar || []).forEach((item, index) => {
      const content = typeof item === "string"
        ? item
        : item.text || item.content || item.zekr || "";

      add("الأذكار", `ذكر ${index + 1}`, content, "azkar");
    });

    const prophets = this.getModule("ProphetsModule");

    (prophets.prophets || prophets.items || []).forEach(item => {
      const name = typeof item === "string" ? item : item.name || "";

      const story = typeof item === "object"
        ? item.story || item.text || item.description || ""
        : "";

      add("قصص الأنبياء", name, story, "prophets");
    });

    this.renderSearchResults(results);
  },

  renderSearchResults(results) {
    const container = document.getElementById("global-results");
    if (!container) return;

    container.innerHTML = results.length
      ? results.map(item => `
          <article class="list-item">
            <small>${this.escape(item.category)}</small>
            <h3>${this.escape(item.title)}</h3>
            <p>${this.escape(item.content)}</p>
            <button onclick="app.navigate('${item.page}')">
              فتح القسم
            </button>
          </article>
        `).join("")
      : `<p>لا توجد نتائج مطابقة. جرّب كلمة أخرى.</p>`;
  },

  openSearch() {
    this.lastSearchQuery = "";
    this.currentPage = "search";

    const main = document.getElementById("main-content");
    if (!main) return;

    main.innerHTML = `
      <section class="section-block">
        <h2>🔎 البحث الشامل</h2>

        <input
          type="search"
          id="global-search"
          placeholder="ابحث عن سورة أو حديث أو ذكر..."
          oninput="app.searchAll(this.value)"
        >

        <div id="global-results" class="list">
          <p>اكتب كلمة للبحث في محتويات التطبيق.</p>
        </div>

        <button onclick="app.navigate('home')">
          العودة للرئيسية
        </button>
      </section>
    `;

    document.getElementById("global-search")?.focus();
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
          <p>لا توجد أذكار محملة. راجع ملف data/azkar.js.</p>
        </section>
      `;
    }

    return `
      <section class="section-block">
        <h2>🤲 الأذكار</h2>
        <p>أذكار وأدعية المسلم</p>

        <div class="list">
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
              <article class="list-item">
                ${title ? `<h3>${this.escape(title)}</h3>` : ""}
                <p>${this.escape(text)}</p>
                ${repeat ? `<small>التكرار: ${this.escape(repeat)}</small>` : ""}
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
          <p>لا توجد أحاديث محملة. راجع ملف data/hadith.js.</p>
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
                ${narrator ? `<small>الراوي: ${this.escape(narrator)}</small>` : ""}
                ${source ? `<small>المصدر: ${this.escape(source)}</small>` : ""}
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
          <p>لا توجد قصص محملة. راجع ملف data/prophets.js.</p>
        </section>
      `;
    }

    return `
      <section class="section-block">
        <h2>🌙 قصص الأنبياء</h2>

        <div class="list">
          ${prophets.map((item, index) => {
            const name = typeof item === "string"
              ? item
              : item.name || `النبي ${index + 1}`;

            const story = typeof item === "object"
              ? item.story || item.text || item.description || ""
              : "";

            return `
              <article class="list-item">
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

        <p>يمكن توسيع هذا القسم بإضافة المزيد من المعلومات الموثوقة.</p>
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
    let tasks = this.storage.get("wird-" + today, {});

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
     صفحة المزيد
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

  
  searchAll(query) {
    const value = String(query || "").trim().toLowerCase();
    const main = document.getElementById("main-content");

    if (!main) return;

    if (!value) {
      this.renderSearchResults([]);
      return;
    }

    const results = [];
    const add = (category, title, content, page) => {
      const text = `${title} ${content}`;

      if (text.toLowerCase().includes(value)) {
        results.push({ category, title, content, page });
      }
    };

    const surahs = this.getModule("QuranModule").surahs || [];
    surahs.forEach((item, index) => {
      add("القرآن الكريم", item.name, `${item.verses || ""} آية`, "quran");
    });

    const hadiths = this.getModule("HadithModule");
    (hadiths.hadiths || hadiths.items || []).forEach((item, index) => {
      const content = typeof item === "string"
        ? item
        : item.text || item.hadith || item.content || "";

      const narrator = typeof item === "object"
        ? item.narrator || item.rawi || ""
        : "";

      add("الأحاديث", `الحديث ${index + 1}`, `${content} ${narrator}`, "hadith");
    });

    const azkar = this.getModule("AzkarModule");
    (azkar.items || azkar.azkar || []).forEach((item, index) => {
      const content = typeof item === "string"
        ? item
        : item.text || item.content || item.zekr || "";

      add("الأذكار", `ذكر ${index + 1}`, content, "azkar");
    });

    const prophets = this.getModule("ProphetsModule");
    (prophets.prophets || prophets.items || []).forEach(item => {
      const name = typeof item === "string" ? item : item.name || "";
      const story = typeof item === "object"
        ? item.story || item.text || item.description || ""
        : "";

      add("قصص الأنبياء", name, story, "prophets");
    });

    this.renderSearchResults(results);
  },

  renderSearchResults(results) {
    const main = document.getElementById("main-content");
    if (!main) return;

    main.innerHTML = `
      <section class="section-block">
        <h2>🔎 البحث الشامل</h2>

        <input
          type="search"
          id="global-search"
          placeholder="ابحث عن سورة أو حديث أو ذكر..."
          oninput="app.searchAll(this.value)"
        >

        <div id="global-results" class="list">
          ${
            results.length
              ? results.map(item => `
                <article class="list-item">
                  <small>${this.escape(item.category)}</small>
                  <h3>${this.escape(item.title)}</h3>
                  <p>${this.escape(item.content)}</p>
                  <button onclick="app.navigate('${item.page}')">
                    فتح القسم
                  </button>
                </article>
              `).join("")
              : `<p>اكتب كلمة للبحث في محتويات التطبيق.</p>`
          }
        </div>
      </section>
    `;

    const input = document.getElementById("global-search");
    if (input) {
      input.focus();
      input.value = this.lastSearchQuery || "";
      input.setSelectionRange(input.value.length, input.value.length);
    }
  },

  openSearch() {
    this.lastSearchQuery = "";
    this.currentPage = "search";
    this.renderSearchResults([]);
  },


  /* =========================================
     الوضع الليلي
  ========================================= */

  toggleTheme() {
    this.darkMode = !this.darkMode;

    document.body.classList.toggle("dark-mode", this.darkMode);

    const button = document.getElementById("theme-toggle");
    if (button) {
      button.textContent = this.darkMode ? "☀️" : "🌙";
    }

    this.storage.set("darkMode", this.darkMode);
  },

  loadTheme() {
    this.darkMode = this.storage.get("darkMode", false) === true;

    document.body.classList.toggle("dark-mode", this.darkMode);

    const button = document.getElementById("theme-toggle");
    if (button) {
      button.textContent = this.darkMode ? "☀️" : "🌙";
    }
  }
};

/* =========================================
   تشغيل التطبيق
========================================= */

document.addEventListener("DOMContentLoaded", () => {
  app.loadTheme();
  app.render();
});

window.app = app;
