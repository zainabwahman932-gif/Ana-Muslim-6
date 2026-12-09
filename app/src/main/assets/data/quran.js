
/* =====================================
   ANA MUSLIM V8.0
   QURAN MODULE
===================================== */

"use strict";

const QuranModule = {

  totalSurahs: 114,

  surahs: [
    {number:1,name:"الفاتحة",english:"Al-Fatihah",verses:7,type:"مكية"},
    {number:2,name:"البقرة",english:"Al-Baqarah",verses:286,type:"مدنية"},
    {number:3,name:"آل عمران",english:"Ali Imran",verses:200,type:"مدنية"},
    {number:4,name:"النساء",english:"An-Nisa",verses:176,type:"مدنية"},
    {number:5,name:"المائدة",english:"Al-Maidah",verses:120,type:"مدنية"},
    {number:6,name:"الأنعام",english:"Al-Anam",verses:165,type:"مكية"},
    {number:7,name:"الأعراف",english:"Al-Araf",verses:206,type:"مكية"},
    {number:8,name:"الأنفال",english:"Al-Anfal",verses:75,type:"مدنية"},
    {number:9,name:"التوبة",english:"At-Tawbah",verses:129,type:"مدنية"},
    {number:10,name:"يونس",english:"Yunus",verses:109,type:"مكية"},
    {number:11,name:"هود",english:"Hud",verses:123,type:"مكية"},
    {number:12,name:"يوسف",english:"Yusuf",verses:111,type:"مكية"},
    {number:13,name:"الرعد",english:"Ar-Rad",verses:43,type:"مدنية"},
    {number:14,name:"إبراهيم",english:"Ibrahim",verses:52,type:"مكية"},
    {number:15,name:"الحجر",english:"Al-Hijr",verses:99,type:"مكية"},
    {number:16,name:"النحل",english:"An-Nahl",verses:128,type:"مكية"},
    {number:17,name:"الإسراء",english:"Al-Isra",verses:111,type:"مكية"},
    {number:18,name:"الكهف",english:"Al-Kahf",verses:110,type:"مكية"},
    {number:19,name:"مريم",english:"Maryam",verses:98,type:"مكية"},
    {number:20,name:"طه",english:"Ta-Ha",verses:135,type:"مكية"},
    {number:21,name:"الأنبياء",english:"Al-Anbiya",verses:112,type:"مكية"},
    {number:22,name:"الحج",english:"Al-Hajj",verses:78,type:"مدنية"},
    {number:23,name:"المؤمنون",english:"Al-Muminun",verses:118,type:"مكية"},
    {number:24,name:"النور",english:"An-Nur",verses:64,type:"مدنية"},
    {number:25,name:"الفرقان",english:"Al-Furqan",verses:77,type:"مكية"},
    {number:26,name:"الشعراء",english:"Ash-Shuara",verses:227,type:"مكية"},
    {number:27,name:"النمل",english:"An-Naml",verses:93,type:"مكية"},
    {number:28,name:"القصص",english:"Al-Qasas",verses:88,type:"مكية"},
    {number:29,name:"العنكبوت",english:"Al-Ankabut",verses:69,type:"مكية"},
    {number:30,name:"الروم",english:"Ar-Rum",verses:60,type:"مكية"},
    {number:31,name:"لقمان",english:"Luqman",verses:34,type:"مكية"},
    {number:32,name:"السجدة",english:"As-Sajdah",verses:30,type:"مكية"},
    {number:33,name:"الأحزاب",english:"Al-Ahzab",verses:73,type:"مدنية"},
    {number:34,name:"سبأ",english:"Saba",verses:54,type:"مكية"},
    {number:35,name:"فاطر",english:"Fatir",verses:45,type:"مكية"},
    {number:36,name:"يس",english:"Ya-Sin",verses:83,type:"مكية"},
    {number:37,name:"الصافات",english:"As-Saffat",verses:182,type:"مكية"},
    {number:38,name:"ص",english:"Sad",verses:88,type:"مكية"},
    {number:39,name:"الزمر",english:"Az-Zumar",verses:75,type:"مكية"},
    {number:40,name:"غافر",english:"Ghafir",verses:85,type:"مكية"},
    {number:41,name:"فصلت",english:"Fussilat",verses:54,type:"مكية"},
    {number:42,name:"الشورى",english:"Ash-Shura",verses:53,type:"مكية"},
    {number:43,name:"الزخرف",english:"Az-Zukhruf",verses:89,type:"مكية"},
    {number:44,name:"الدخان",english:"Ad-Dukhan",verses:59,type:"مكية"},
    {number:45,name:"الجاثية",english:"Al-Jathiyah",verses:37,type:"مكية"},
    {number:46,name:"الأحقاف",english:"Al-Ahqaf",verses:35,type:"مكية"},
    {number:47,name:"محمد",english:"Muhammad",verses:38,type:"مدنية"},
    {number:48,name:"الفتح",english:"Al-Fath",verses:29,type:"مدنية"},
    {number:49,name:"الحجرات",english:"Al-Hujurat",verses:18,type:"مدنية"},
    {number:50,name:"ق",english:"Qaf",verses:45,type:"مكية"},
    {number:51,name:"الذاريات",english:"Adh-Dhariyat",verses:60,type:"مكية"},
    {number:52,name:"الطور",english:"At-Tur",verses:49,type:"مكية"},
    {number:53,name:"النجم",english:"An-Najm",verses:62,type:"مكية"},
    {number:54,name:"القمر",english:"Al-Qamar",verses:55,type:"مكية"},
    {number:55,name:"الرحمن",english:"Ar-Rahman",verses:78,type:"مدنية"},
    {number:56,name:"الواقعة",english:"Al-Waqiah",verses:96,type:"مكية"},
    {number:57,name:"الحديد",english:"Al-Hadid",verses:29,type:"مدنية"},
    {number:58,name:"المجادلة",english:"Al-Mujadilah",verses:22,type:"مدنية"},
    {number:59,name:"الحشر",english:"Al-Hashr",verses:24,type:"مدنية"},
    {number:60,name:"الممتحنة",english:"Al-Mumtahanah",verses:13,type:"مدنية"},
    {number:61,name:"الصف",english:"As-Saff",verses:14,type:"مدنية"},
    {number:62,name:"الجمعة",english:"Al-Jumuah",verses:11,type:"مدنية"},
    {number:63,name:"المنافقون",english:"Al-Munafiqun",verses:11,type:"مدنية"},
    {number:64,name:"التغابن",english:"At-Taghabun",verses:18,type:"مدنية"},
    {number:65,name:"الطلاق",english:"At-Talaq",verses:12,type:"مدنية"},
    {number:66,name:"التحريم",english:"At-Tahrim",verses:12,type:"مدنية"},
    {number:67,name:"الملك",english:"Al-Mulk",verses:30,type:"مكية"},
    {number:68,name:"القلم",english:"Al-Qalam",verses:52,type:"مكية"},
    {number:69,name:"الحاقة",english:"Al-Haqqah",verses:52,type:"مكية"},
    {number:70,name:"المعارج",english:"Al-Maarij",verses:44,type:"مكية"},
    {number:71,name:"نوح",english:"Nuh",verses:28,type:"مكية"},
    {number:72,name:"الجن",english:"Al-Jinn",verses:28,type:"مكية"},
    {number:73,name:"المزمل",english:"Al-Muzzammil",verses:20,type:"مكية"},
    {number:74,name:"المدثر",english:"Al-Muddaththir",verses:56,type:"مكية"},
    {number:75,name:"القيامة",english:"Al-Qiyamah",verses:40,type:"مكية"},
    {number:76,name:"الإنسان",english:"Al-Insan",verses:31,type:"مدنية"},
    {number:77,name:"المرسلات",english:"Al-Mursalat",verses:50,type:"مكية"},
    {number:78,name:"النبأ",english:"An-Naba",verses:40,type:"مكية"},
    {number:79,name:"النازعات",english:"An-Naziat",verses:46,type:"مكية"},
    {number:80,name:"عبس",english:"Abasa",verses:42,type:"مكية"},
    {number:81,name:"التكوير",english:"At-Takwir",verses:29,type:"مكية"},
    {number:82,name:"الانفطار",english:"Al-Infitar",verses:19,type:"مكية"},
    {number:83,name:"المطففين",english:"Al-Mutaffifin",verses:36,type:"مكية"},
    {number:84,name:"الانشقاق",english:"Al-Inshiqaq",verses:25,type:"مكية"},
    {number:85,name:"البروج",english:"Al-Buruj",verses:22,type:"مكية"},
    {number:86,name:"الطارق",english:"At-Tariq",verses:17,type:"مكية"},
    {number:87,name:"الأعلى",english:"Al-Ala",verses:19,type:"مكية"},
    {number:88,name:"الغاشية",english:"Al-Ghashiyah",verses:26,type:"مكية"},
    {number:89,name:"الفجر",english:"Al-Fajr",verses:30,type:"مكية"},
    {number:90,name:"البلد",english:"Al-Balad",verses:20,type:"مكية"},
    {number:91,name:"الشمس",english:"Ash-Shams",verses:15,type:"مكية"},
    {number:92,name:"الليل",english:"Al-Layl",verses:21,type:"مكية"},
    {number:93,name:"الضحى",english:"Ad-Duha",verses:11,type:"مكية"},
    {number:94,name:"الشرح",english:"Ash-Sharh",verses:8,type:"مكية"},
    {number:95,name:"التين",english:"At-Tin",verses:8,type:"مكية"},
    {number:96,name:"العلق",english:"Al-Alaq",verses:19,type:"مكية"},
    {number:97,name:"القدر",english:"Al-Qadr",verses:5,type:"مكية"},
    {number:98,name:"البينة",english:"Al-Bayyinah",verses:8,type:"مدنية"},
    {number:99,name:"الزلزلة",english:"Az-Zalzalah",verses:8,type:"مدنية"},
    {number:100,name:"العاديات",english:"Al-Adiyat",verses:11,type:"مكية"},
    {number:101,name:"القارعة",english:"Al-Qariah",verses:11,type:"مكية"},
    {number:102,name:"التكاثر",english:"At-Takathur",verses:8,type:"مكية"},
    {number:103,name:"العصر",english:"Al-Asr",verses:3,type:"مكية"},
    {number:104,name:"الهمزة",english:"Al-Humazah",verses:9,type:"مكية"},
    {number:105,name:"الفيل",english:"Al-Fil",verses:5,type:"مكية"},
    {number:106,name:"قريش",english:"Quraysh",verses:4,type:"مكية"},
    {number:107,name:"الماعون",english:"Al-Maun",verses:7,type:"مكية"},
    {number:108,name:"الكوثر",english:"Al-Kawthar",verses:3,type:"مكية"},
    {number:109,name:"الكافرون",english:"Al-Kafirun",verses:6,type:"مكية"},
    {number:110,name:"النصر",english:"An-Nasr",verses:3,type:"مدنية"},
    {number:111,name:"المسد",english:"Al-Masad",verses:5,type:"مكية"},
    {number:112,name:"الإخلاص",english:"Al-Ikhlas",verses:4,type:"مكية"},
    {number:113,name:"الفلق",english:"Al-Falaq",verses:5,type:"مكية"},
    {number:114,name:"الناس",english:"An-Nas",verses:6,type:"مكية"}
  ],

  search(value) {
    const term = value.trim();

    return this.surahs.filter(surah =>
      surah.name.includes(term) ||
      surah.english.toLowerCase().includes(term.toLowerCase()) ||
      String(surah.number) === term
    );
  },

  getSurah(number) {
    return this.surahs.find(
      surah => surah.number === Number(number)
    ) || null;
  }
};

if (typeof window !== "undefined") {
  window.QuranModule = QuranModule;
}
