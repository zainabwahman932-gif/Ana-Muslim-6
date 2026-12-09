
/* =====================================
   ANA MUSLIM V8.0
   HADITH MODULE
===================================== */

"use strict";

const HadithModule = {

  books: [
    "صحيح البخاري",
    "صحيح مسلم",
    "سنن أبي داود",
    "جامع الترمذي",
    "سنن النسائي",
    "سنن ابن ماجه",
    "الأربعون النووية"
  ],

  hadiths: [
    {
      id: 1,
      text: "إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى.",
      narrator: "عمر بن الخطاب رضي الله عنه",
      source: "صحيح البخاري",
      grade: "صحيح",
      topic: "الإخلاص والنية"
    },
    {
      id: 2,
      text: "الدِّينُ النَّصِيحَةُ.",
      narrator: "تميم الداري رضي الله عنه",
      source: "صحيح مسلم",
      grade: "صحيح",
      topic: "النصيحة"
    },
    {
      id: 3,
      text: "مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الْآخِرِ فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ.",
      narrator: "أبو هريرة رضي الله عنه",
      source: "صحيح البخاري وصحيح مسلم",
      grade: "صحيح",
      topic: "حفظ اللسان"
    },
    {
      id: 4,
      text: "لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لِأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ.",
      narrator: "أنس بن مالك رضي الله عنه",
      source: "صحيح البخاري وصحيح مسلم",
      grade: "صحيح",
      topic: "الأخوة"
    },
    {
      id: 5,
      text: "الْمُسْلِمُ مَنْ سَلِمَ الْمُسْلِمُونَ مِنْ لِسَانِهِ وَيَدِهِ.",
      narrator: "عبد الله بن عمرو رضي الله عنهما",
      source: "صحيح البخاري وصحيح مسلم",
      grade: "صحيح",
      topic: "حسن الخلق"
    },
    {
      id: 6,
      text: "الطُّهُورُ شَطْرُ الْإِيمَانِ.",
      narrator: "أبو مالك الأشعري رضي الله عنه",
      source: "صحيح مسلم",
      grade: "صحيح",
      topic: "الطهارة"
    },
    {
      id: 7,
      text: "مَنْ لَا يَرْحَمْ لَا يُرْحَمْ.",
      narrator: "جرير بن عبد الله رضي الله عنه",
      source: "صحيح البخاري وصحيح مسلم",
      grade: "صحيح",
      topic: "الرحمة"
    },
    {
      id: 8,
      text: "يَسِّرُوا وَلَا تُعَسِّرُوا، وَبَشِّرُوا وَلَا تُنَفِّرُوا.",
      narrator: "أنس بن مالك رضي الله عنه",
      source: "صحيح البخاري وصحيح مسلم",
      grade: "صحيح",
      topic: "التيسير"
    },
    {
      id: 9,
      text: "الْحَيَاءُ شُعْبَةٌ مِنَ الْإِيمَانِ.",
      narrator: "أبو هريرة رضي الله عنه",
      source: "صحيح البخاري وصحيح مسلم",
      grade: "صحيح",
      topic: "الحياء"
    },
    {
      id: 10,
      text: "كُلُّ مَعْرُوفٍ صَدَقَةٌ.",
      narrator: "جابر بن عبد الله رضي الله عنهما",
      source: "صحيح البخاري وصحيح مسلم",
      grade: "صحيح",
      topic: "الصدقة"
    },
    {
      id: 11,
      text: "مَنْ صَلَّى عَلَيَّ صَلَاةً صَلَّى اللَّهُ عَلَيْهِ بِهَا عَشْرًا.",
      narrator: "أبو هريرة رضي الله عنه",
      source: "صحيح مسلم",
      grade: "صحيح",
      topic: "الصلاة على النبي ﷺ"
    },
    {
      id: 12,
      text: "لَا تَغْضَبْ.",
      narrator: "أبو هريرة رضي الله عنه",
      source: "صحيح البخاري",
      grade: "صحيح",
      topic: "الأخلاق"
    }
  ],

  getAll() {
    return this.hadiths;
  },

  getByBook(book) {
    return this.hadiths.filter(
      item => item.source.includes(book)
    );
  },

  getByTopic(topic) {
    return this.hadiths.filter(
      item => item.topic.includes(topic)
    );
  },

  getById(id) {
    return this.hadiths.find(
      item => item.id === Number(id)
    ) || null;
  },

  search(query) {
    const term = query.trim();

    return this.hadiths.filter(item =>
      item.text.includes(term) ||
      item.topic.includes(term) ||
      item.narrator.includes(term)
    );
  }
};

if (typeof window !== "undefined") {
  window.HadithModule = HadithModule;
}
