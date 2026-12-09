
/* =====================================
   ANA MUSLIM V8.0
   AZKAR DATABASE
===================================== */

"use strict";

const AzkarModule = {

  categories: [
    { id: "morning", name: "أذكار الصباح", icon: "🌅" },
    { id: "evening", name: "أذكار المساء", icon: "🌙" },
    { id: "sleep", name: "أذكار النوم", icon: "🛏️" },
    { id: "wake", name: "أذكار الاستيقاظ", icon: "☀️" },
    { id: "prayer", name: "أذكار بعد الصلاة", icon: "🕌" },
    { id: "general", name: "أذكار متنوعة", icon: "📿" }
  ],

  items: [
    {
      id: 1,
      category: "morning",
      text: "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ.",
      count: 1,
      source: "من أذكار الصباح"
    },
    {
      id: 2,
      category: "morning",
      text: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ.",
      count: 100,
      source: "صحيح مسلم"
    },
    {
      id: 3,
      category: "morning",
      text: "اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ النُّشُورُ.",
      count: 1,
      source: "سنن أبي داود والترمذي"
    },
    {
      id: 4,
      category: "morning",
      text: "رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ ﷺ نَبِيًّا.",
      count: 3,
      source: "سنن أبي داود والترمذي"
    },
    {
      id: 5,
      category: "evening",
      text: "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ.",
      count: 1,
      source: "من أذكار المساء"
    },
    {
      id: 6,
      category: "evening",
      text: "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ.",
      count: 3,
      source: "صحيح مسلم"
    },
    {
      id: 7,
      category: "sleep",
      text: "بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا.",
      count: 1,
      source: "صحيح البخاري"
    },
    {
      id: 8,
      category: "sleep",
      text: "اللَّهُمَّ قِنِي عَذَابَكَ يَوْمَ تَبْعَثُ عِبَادَكَ.",
      count: 1,
      source: "سنن أبي داود"
    },
    {
      id: 9,
      category: "wake",
      text: "الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ.",
      count: 1,
      source: "صحيح البخاري"
    },
    {
      id: 10,
      category: "prayer",
      text: "أَسْتَغْفِرُ اللَّهَ.",
      count: 3,
      source: "صحيح مسلم"
    },
    {
      id: 11,
      category: "prayer",
      text: "اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ، تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ.",
      count: 1,
      source: "صحيح مسلم"
    },
    {
      id: 12,
      category: "general",
      text: "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.",
      count: 100,
      source: "صحيح البخاري وصحيح مسلم"
    },
    {
      id: 13,
      category: "general",
      text: "أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ.",
      count: 100,
      source: "صحيح البخاري"
    }
  ],

  getCategory(id) {
    return this.items.filter(item => item.category === id);
  },

  getItem(id) {
    return this.items.find(item => item.id === Number(id));
  },

  getCategories() {
    return this.categories;
  },

  getAll() {
    return this.items;
  },

  search(query) {
    const term = query.trim();

    return this.items.filter(item =>
      item.text.includes(term)
    );
  }
};

if (typeof window !== "undefined") {
  window.AzkarModule = AzkarModule;
}
