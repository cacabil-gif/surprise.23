window.NANA_CONFIG = {
  EDITING_MODE: true, // Ubah ke false saat siap dibagikan ke Nana (Birthday Mode)
  BIRTHDAY_DATE: "2027-01-23",
  TIMEZONE: "Asia/Makassar", // UTC+8 (WITA)
  TARGET_ISO: "2027-01-23T00:00:00+08:00",

  recipientName: "Nana",
  universeTitle: "A Little Universe Made for Nana",
  surpriseHeading: "Happy Birthday My Favorite Person! 🎂❤️",
  surpriseSubtext: "Di bawah langit yang sama, doa terbaik selalu menyertaimu.",

  // Audio latar belakang (global BGM)
  bgmSrc: "assets/bgm.mp3",

  // Slide 2: Kue Stroberi
  cakeAfterBlowText: "Lilinya sudah padam ✨ Semoga semua harapan Nana pelan-pelan jadi nyata.",

  // Slide 3: Scrapbook (6 foto + caption)
  scrapbook: [
    { photo: "assets/scrapbook-1.jpg", caption: "Tulis kenangan foto 1 di sini..." },
    { photo: "assets/scrapbook-2.jpg", caption: "Tulis kenangan foto 2 di sini..." },
    { photo: "assets/scrapbook-3.jpg", caption: "Tulis kenangan foto 3 di sini..." },
    { photo: "assets/scrapbook-4.jpg", caption: "Tulis kenangan foto 4 di sini..." },
    { photo: "assets/scrapbook-5.jpg", caption: "Tulis kenangan foto 5 di sini..." },
    { photo: "assets/scrapbook-6.jpg", caption: "Tulis kenangan foto 6 di sini..." }
  ],

  // Slide 4: Memory Jar (6 foto + 6 audio MP3 milikmu)
  memoryJar: [
    { title: "Kenangan #1", photo: "assets/jar-1.jpg", audio: "assets/audio-1.mp3", note: "Catatan singkat kenangan 1." },
    { title: "Kenangan #2", photo: "assets/jar-2.jpg", audio: "assets/audio-2.mp3", note: "Catatan singkat kenangan 2." },
    { title: "Kenangan #3", photo: "assets/jar-3.jpg", audio: "assets/audio-3.mp3", note: "Catatan singkat kenangan 3." },
    { title: "Kenangan #4", photo: "assets/jar-4.jpg", audio: "assets/audio-4.mp3", note: "Catatan singkat kenangan 4." },
    { title: "Kenangan #5", photo: "assets/jar-5.jpg", audio: "assets/audio-5.mp3", note: "Catatan singkat kenangan 5." },
    { title: "Kenangan #6", photo: "assets/jar-6.jpg", audio: "assets/audio-6.mp3", note: "Catatan singkat kenangan 6." }
  ],

  // Slide 5: A Letter for You
  letterTitle: "A Letter for You",
  letterBody: [
    "Hai Nana,",
    "Selamat ulang tahun ya. Aku bikin ruang kecil ini supaya kamu punya tempat pulang yang tenang kapan pun harimu terasa berat.",
    "Terima kasih sudah jadi sahabat yang hangat, lucu, dan selalu bertumbuh. Ganti seluruh paragraf ini dengan suratmu sendiri di config.js."
  ],

  // Slide 6: The Final Gift
  finalGiftMessage: "12 tangkai tulip ini buat Nana—semoga langkahmu selalu ringan dan penuh warna.",

  // Slide 7 (Halaman Paling Akhir): A Letter From My Heart
  heartLetter: {
    teaser: "One Last Thing For You...",
    buttonLabel: "Open Your Letter 💌",
    heading: "A Letter From My Heart",
    paragraphs: [
      "Tulis surat panjang dan paling tulus kamu untuk Nana di sini. Setiap item di dalam array ini akan otomatis jadi satu paragraf dengan jarak baca yang nyaman.",
      "Kamu boleh menambahkan koma, cerita lama, atau doa-doa kecil sebanyak yang kamu mau tanpa menyentuh desain halamannya.",
      "Di mana pun semesta membawamu nanti, semoga kamu selalu merasa cukup dan dicintai."
    ],
    closingLine: "Please stay, grow, and live a beautiful life. ❤️",
    signOff: "With lots of love, always."
  }
};
