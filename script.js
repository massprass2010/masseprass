const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");
const themeToggle = document.getElementById("theme-toggle");
const languageToggle = document.getElementById("language-toggle");
const backToTop = document.getElementById("back-to-top");
const scrollProgress = document.getElementById("scroll-progress");
const typewriterEl = document.getElementById("typewriter-text");
const toastEl = document.getElementById("toast");

const projectModal = document.getElementById("project-modal");
const modalClose = document.getElementById("modal-close");
const modalBanner = document.getElementById("modal-banner");
const modalEmoji = document.getElementById("modal-emoji");
const modalCategory = document.getElementById("modal-category");
const modalTitle = document.getElementById("modal-title");
const modalDesc = document.getElementById("modal-desc");
const modalTags = document.getElementById("modal-tags");

const translations = {
  id: {
    metaDescription:
      "Portofolio Moh Eka Prastiya, siswa kelas XRPL 4 SMK Krian 1.",

    pageTitle:
      "Portofolio — Moh Eka Prastiya",

    navAbout:
      "Tentang Saya",

    navSkills:
      "Keahlian",

    navProjects:
      "Proyek",

    navAchievements:
      "Prestasi",

    navContact:
      "Kontak",

    profileAlt:
      "Foto profil Moh Eka Prastiya",

    schoolName:
      "SMK Krian 1",

    heroEyebrow:
      "SISWA PPLG · KELAS XRPL 4",

    heroGreeting:
      "Halo, saya",

    rolePrefix:
      "Fokus belajar:",

    heroDescription:
      "Selamat datang di portofolio pribadi saya. Di sini, saya berbagi sedikit tentang diri saya, hal-hal yang saya sukai, dan karya yang saya buat selama belajar.",

    viewWork:
      "Lihat karya saya",

    contactMe:
      "Hubungi saya",

    aboutEyebrow:
      "SEKILAS TENTANG SAYA",

    aboutTitle:
      "Tentang Saya",

    highlightClass:
      "Jurusan PPLG",

    highlightAbsen:
      "Nomor Absen",

    highlightHome:
      "Desa Becirongengor",

    highlightHobby:
      "Hobi Olahraga",

    aboutParagraph1:
      "Nama saya Moh Eka Prastiya. Saya adalah siswa SMK Krian 1 di kelas XRPL 4 dengan nomor absen 10. Saya tinggal di Desa Becirongengor, Wonoayu, dekat dengan teman sekelas saya, Irfan dan Riyan.",

    aboutParagraph2:
      "Saya ***** bermain voli. Sebelumnya saya bersekolah di SMPN 2 Wonoayu. Sekolah mengajarkan saya untuk mencoba hal baru, bekerja sama dengan teman, dan terus berusaha.",

    aboutParagraph3:
      "Saya sedang belajar pengembangan perangkat lunak dan gim. Saya ***** membuat situs web dan ingin meningkatkan kemampuan HTML, CSS, dan JavaScript. Portofolio ini menjadi tempat saya berbagi karya dan hal-hal yang saya pelajari.",

    eduNow:
      "Sekarang · SMK",

    eduSmkDesc:
      "Kompetensi Keahlian Pengembangan Perangkat Lunak dan Gim (PPLG) — Kelas XRPL 4.",

    eduPrev:
      "Alumni · SMP",

    eduSmpDesc:
      "Menyelesaikan pendidikan menengah pertama serta aktif dalam kegiatan olahraga voli dan kerja kelompok.",

    skillsEyebrow:
      "KEMAMPUAN BELAJAR",

    skillsTitle:
      "Keahlian Belajar",

    skillsIntro:
      "Kemampuan yang membantu saya",

    skillsSubIntro:
      "memahami materi dengan lebih baik.",

    projectsEyebrow:
      "KARYA SAYA",

    projectsTitle:
      "Proyek Pilihan",

    filterAll:
      "Semua",

    filterWeb:
      "Desain Web",

    projectSearchLabel:
      "Cari proyek",

    projectSearchPlaceholder:
      "Cari proyek...",

    projectNoResults:
      "Tidak ada proyek yang cocok.",

    viewDetails:
      "Lihat detail",

    achievementsEyebrow:
      "PRESTASI SAYA",

    achievementsTitle:
      "Prestasi & Sertifikat",

    achievementsIntro:
      "Kumpulan pencapaian",

    learningJourney:
      "dalam perjalanan belajar saya.",

    contactEyebrow:
      "PUNYA IDE?",

    contactTitle:
      "Mari berbincang",

    contactDescription:
      "Saya senang berbagi ide, belajar bersama, atau sekadar menyapa.",

    formNameLabel:
      "Nama Kamu",

    formNamePlaceholder:
      "Masukkan nama...",

    formMsgLabel:
      "Pesan",

    formMsgPlaceholder:
      "Tulis pesan atau ajakan kolaborasi...",

    sendEmail:
      "Kirim pesan",

    footerNote:
      "Terus belajar dan berkarya.",

    discussProject:
      "Diskusikan proyek ini",

    skillUnderstand: "Mudah Memahami Materi",
    skillUnderstandDesc: "Mampu menangkap penjelasan dan memahami inti materi dengan cukup cepat.",
    skillPractice: "Belajar dengan Praktik",
    skillPracticeDesc: "Lebih mudah memahami materi ketika langsung mencoba dan mempraktikkannya.",
    skillLogic: "Berpikir Logis",
    skillLogicDesc: "Mampu memahami hubungan antarbagian dan mencari solusi secara bertahap.",
    skillMemory: "Mengingat Materi",
    skillMemoryDesc: "Dapat mengingat materi yang sudah dipelajari terutama setelah melakukan latihan.",
    skillFocus: "Fokus Saat Belajar",
    skillFocusDesc: "Berusaha menjaga fokus agar dapat memahami materi dengan lebih maksimal.",
    skillDiscuss: "Bertanya & Berdiskusi",
    skillDiscussDesc: "Mau bertanya dan berdiskusi ketika ada materi yang belum dipahami.",
    projectCategoryGrowing: "UI/UX · APLIKASI",
    projectGrowingTitle: "Growing Space",
    projectGrowingDesc: "Aplikasi sederhana untuk membangun kebiasaan baik dan memantau kemajuan harian.",
    projectCategoryGallery: "DESAIN WEB · HALAMAN UTAMA",
    projectGalleryTitle: "Creative Gallery",
    projectGalleryDesc: "Ide halaman web untuk berbagi karya kreatif dari komunitas lokal.",
    projectCategoryReading: "WEB · RESPONSIF",
    projectReadingTitle: "Reading Break",
    projectReadingDesc: "Situs buku dengan desain sederhana yang nyaman digunakan di berbagai perangkat.",
    achievementPhoto1: "Foto prestasi 01",
    achievementPhoto2: "Foto prestasi 02",
    achievementPhoto3: "Foto prestasi 03",
    achievementPhoto4: "Foto prestasi 04",
    achievementPlaceholder: "Slot sertifikat atau dokumentasi lomba",
    contactLocation: "Desa Becirongengor, Wonoayu, Sidoarjo",
    mascotLabel: "Ajak maskot bermain",
    mascotHint: "Klik aku! ✨",
    instagramLabel: "Buka profil Instagram @llleonardo_d_cprio",
    mascotMessages: ["Hai! Senang bertemu! ✨", "Yuk, terus berkarya! 🚀", "Kamu keren banget! ⭐", "Klik lagi, ada kejutan! 🎉"],
    mailToast: "Membuka aplikasi email..."
  },

  en: {
    metaDescription:
      "Moh Eka Prastiya’s portfolio, a student in XRPL 4 at SMK Krian 1.",

    pageTitle:
      "Portfolio — Moh Eka Prastiya",

    navAbout:
      "About Me",

    navSkills:
      "Skills",

    navProjects:
      "Projects",

    navAchievements:
      "Achievements",

    navContact:
      "Contact",

    profileAlt:
      "Moh Eka Prastiya’s profile photo",

    schoolName:
      "Krian 1 Vocational High School",

    heroEyebrow:
      "PPLG STUDENT · XRPL 4 CLASS",

    heroGreeting:
      "Hello, I’m",

    rolePrefix:
      "Learning focus:",

    heroDescription:
      "Welcome to my personal portfolio. Here, I share a little about myself, the things I enjoy, and the work I create while learning.",

    viewWork:
      "View my work",

    contactMe:
      "Get in touch",

    aboutEyebrow:
      "A LITTLE ABOUT ME",

    aboutTitle:
      "About Me",

    highlightClass:
      "Software & Game Dev",

    highlightAbsen:
      "Student Number",

    highlightHome:
      "Becirongengor Village",

    highlightHobby:
      "Volleyball Hobby",

    aboutParagraph1:
      "My name is Moh Eka Prastiya. I am a student at Krian 1 Vocational High School in class XRPL 4, with student number 10.",

    aboutParagraph2:
      "I enjoy playing volleyball. I previously studied at SMPN 2 Wonoayu. School has taught me to try new things, work with friends, and keep doing my best.",

    aboutParagraph3:
      "I am learning software and game development. I enjoy making websites and want to improve my HTML, CSS, and JavaScript skills.",

    eduNow:
      "Present · Vocational High",

    eduSmkDesc:
      "Software and Game Development Department (PPLG) — XRPL 4 Class.",

    eduPrev:
      "Alumni · Junior High",

    eduSmpDesc:
      "Completed junior high school education while actively participating in volleyball and team projects.",

    skillsEyebrow:
      "LEARNING ABILITIES",

    skillsTitle:
      "Learning Skills",

    skillsIntro:
      "Abilities that help me",

    skillsSubIntro:
      "understand lessons better.",

    projectsEyebrow:
      "MY WORK",

    projectsTitle:
      "Selected Projects",

    filterAll:
      "All",

    filterWeb:
      "Web Design",

    projectSearchLabel:
      "Search projects",

    projectSearchPlaceholder:
      "Search projects...",

    projectNoResults:
      "No matching projects found.",

    viewDetails:
      "View details",

    achievementsEyebrow:
      "MY ACHIEVEMENTS",

    achievementsTitle:
      "Achievements & Certificates",

    achievementsIntro:
      "A collection of milestones",

    learningJourney:
      "from my learning journey.",

    contactEyebrow:
      "HAVE AN IDEA?",

    contactTitle:
      "Let’s talk",

    contactDescription:
      "I enjoy sharing ideas, learning together, or simply saying hello.",

    formNameLabel:
      "Your Name",

    formNamePlaceholder:
      "Enter your name...",

    formMsgLabel:
      "Message",

    formMsgPlaceholder:
      "Write a message or collaboration idea...",

    sendEmail:
      "Send message",

    footerNote:
      "Keep learning and creating.",

    discussProject:
      "Discuss this project",

    skillUnderstand: "Understanding Lessons",
    skillUnderstandDesc: "I can follow explanations and understand the key ideas fairly quickly.",
    skillPractice: "Learning by Practicing",
    skillPracticeDesc: "I understand lessons more easily when I try them out and practice.",
    skillLogic: "Logical Thinking",
    skillLogicDesc: "I can understand how things connect and work toward solutions step by step.",
    skillMemory: "Remembering Lessons",
    skillMemoryDesc: "I can remember what I have learned, especially after practicing.",
    skillFocus: "Staying Focused",
    skillFocusDesc: "I work on staying focused so I can understand lessons more effectively.",
    skillDiscuss: "Asking & Discussing",
    skillDiscussDesc: "I am willing to ask questions and discuss topics I do not understand yet.",
    projectCategoryGrowing: "UI/UX · APPLICATION",
    projectGrowingTitle: "Growing Space",
    projectGrowingDesc: "A simple app concept for building good habits and tracking daily progress.",
    projectCategoryGallery: "WEB DESIGN · LANDING PAGE",
    projectGalleryTitle: "Creative Gallery",
    projectGalleryDesc: "A web page concept for sharing creative work from the local community.",
    projectCategoryReading: "WEB · RESPONSIVE",
    projectReadingTitle: "Reading Break",
    projectReadingDesc: "A simple book website designed to feel comfortable on different devices.",
    achievementPhoto1: "Achievement photo 01",
    achievementPhoto2: "Achievement photo 02",
    achievementPhoto3: "Achievement photo 03",
    achievementPhoto4: "Achievement photo 04",
    achievementPlaceholder: "Certificate or competition photo slot",
    contactLocation: "Becirongengor Village, Wonoayu, Sidoarjo",
    mascotLabel: "Play with the mascot",
    mascotHint: "Tap me! ✨",
    instagramLabel: "Open Instagram profile @llleonardo_d_cprio",
    mascotMessages: ["Hi! Great to see you! ✨", "Keep creating! 🚀", "You are awesome! ⭐", "Tap again for a surprise! 🎉"],
    mailToast: "Opening your email app..."
  }
};


const roleWords = {
  id: [
    "Memahami Materi",
    "Belajar dengan Praktik",
    "Pengembangan Web",
    "Desain UI/UX"
  ],

  en: [
    "Understanding Lessons",
    "Learning by Practice",
    "Web Development",
    "UI/UX Design"
  ]
};


const projectDetails = {
  growing: {
    emoji: "🪴",
    bg: "linear-gradient(135deg, #fbe8de, #f5d8c8)",
    title: "Growing Space",
    tags: [
      "Figma",
      "UI/UX Design",
      "Prototyping"
    ],

    id: {
      category: "UI/UX · APLIKASI",
      desc:
        "Growing Space adalah konsep aplikasi untuk membantu pelajar membangun kebiasaan baik, mengatur target, dan memantau perkembangan harian."
    },

    en: {
      category: "UI/UX · APPLICATION",
      desc:
        "Growing Space is an app concept designed to help students build good habits, organize goals, and track daily progress."
    }
  },

  gallery: {
    emoji: "🎨",
    bg: "linear-gradient(135deg, #eee8f8, #e0d7f2)",
    title: "Creative Gallery",
    tags: [
      "HTML5",
      "CSS",
      "JavaScript",
      "UI Design"
    ],

    id: {
      category: "DESAIN WEB",
      desc:
        "Creative Gallery adalah konsep halaman web untuk menampilkan berbagai karya kreatif dengan tampilan sederhana, bersih, dan mudah digunakan."
    },

    en: {
      category: "WEB DESIGN",
      desc:
        "Creative Gallery is a web page concept for displaying creative works with a clean, simple, and user-friendly interface."
    }
  },

  reading: {
    emoji: "📚",
    bg: "linear-gradient(135deg, #e1f1e8, #cfe7da)",
    title: "Reading Break",
    tags: [
      "HTML5",
      "Responsive CSS",
      "Typography"
    ],

    id: {
      category: "WEB · RESPONSIF",
      desc:
        "Reading Break adalah konsep situs buku dengan desain sederhana yang nyaman digunakan pada komputer maupun perangkat mobile."
    },

    en: {
      category: "WEB · RESPONSIVE",
      desc:
        "Reading Break is a simple book website concept designed to provide a comfortable experience on desktop and mobile devices."
    }
  }
};


// MENU MOBILE

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");

  menuToggle.setAttribute(
    "aria-expanded",
    isOpen
  );
});


document.querySelectorAll(".nav-item").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});


// THEME

function setTheme(theme) {
  document.body.classList.toggle(
    "dark",
    theme === "dark"
  );

  localStorage.setItem(
    "portfolio-theme",
    theme
  );

  themeToggle.textContent =
    theme === "dark" ? "☀" : "☾";
}

const savedTheme =
  localStorage.getItem("portfolio-theme") ||
  "light";

setTheme(savedTheme);

themeToggle.addEventListener("click", () => {
  const newTheme =
    document.body.classList.contains("dark")
      ? "light"
      : "dark";

  setTheme(newTheme);
});


// TYPEWRITER

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeWriter() {
  const lang =
    document.documentElement.lang === "en"
      ? "en"
      : "id";

  const words = roleWords[lang];
  const word =
    words[wordIndex % words.length];

  if (deleting) {
    charIndex--;
  } else {
    charIndex++;
  }

  typewriterEl.textContent =
    word.substring(0, charIndex);

  let delay = deleting ? 45 : 90;

  if (
    !deleting &&
    charIndex === word.length
  ) {
    delay = 1600;
    deleting = true;
  }

  if (
    deleting &&
    charIndex === 0
  ) {
    deleting = false;
    wordIndex++;
    delay = 300;
  }

  setTimeout(typeWriter, delay);
}

typeWriter();


// LANGUAGE

function setLanguage(language) {
  const words =
    translations[language];

  document.documentElement.lang =
    language;

  localStorage.setItem(
    "portfolio-lang",
    language
  );

  document
    .querySelectorAll("[data-i18n]")
    .forEach(element => {

      const key =
        element.dataset.i18n;

      if (words[key]) {
        if (element.matches('meta[name="description"]')) {
          element.content = words[key];
        } else {
          element.textContent = words[key];
        }
      }
    });

  document
    .querySelectorAll("[data-i18n-aria]")
    .forEach(element => {
      const key = element.dataset.i18nAria;
      if (words[key]) element.setAttribute("aria-label", words[key]);
    });

  document
    .querySelectorAll("[data-i18n-alt]")
    .forEach(element => {

      const key =
        element.dataset.i18nAlt;

      if (words[key]) {
        element.alt =
          words[key];
      }
    });

  document
    .querySelectorAll("[data-i18n-placeholder]")
    .forEach(element => {

      const key =
        element.dataset.i18nPlaceholder;

      if (words[key]) {
        element.placeholder =
          words[key];
      }
    });

  languageToggle.textContent =
    language === "id"
      ? "EN"
      : "ID";
}

const savedLanguage =
  localStorage.getItem("portfolio-lang") ||
  "id";

setLanguage(savedLanguage);

languageToggle.addEventListener(
  "click",
  () => {

    const current =
      document.documentElement.lang;

    setLanguage(
      current === "id"
        ? "en"
        : "id"
    );
  }
);


// MASCOT PLAY
const mascot = document.getElementById("mascot");
const mascotBubble = document.getElementById("mascot-bubble");
const mascotLevel = document.getElementById("mascot-level");
const mascotBondFill = document.getElementById("mascot-bond-fill");
let mascotMessageIndex = -1;
let mascotResetTimer;
let mascotHoldTimer;
let longPressTriggered = false;
let lastMascotTap = 0;
let mascotXp = Number(localStorage.getItem("portfolio-mascot-xp")) || 0;
let mascotEvolutionLevel = 0;

function evolveMascot(level, animate = false) {
  const hue = (level * 137.508) % 360;
  const shape = (level * 7) % 6;
  const cornerSets = [
    "42% 46% 45% 40%",
    "50% 38% 48% 42%",
    "38% 50% 40% 48%",
    "46% 42% 52% 38%",
    "40% 48% 42% 50%",
    "52% 40% 38% 46%"
  ];
  const crowns = ["✦", "♛", "✧", "♔", "★", "❋", "✺", "♕"];
  const orbitSymbols = ["✦", "✧", "♥", "★", "❋", "♡", "✺", "✷"];
  const previousLevel = mascotEvolutionLevel;
  const forms = ["sprout", "comet", "crystal", "guardian", "dream", "star"];
  const form = forms[level % forms.length];

  mascotEvolutionLevel = level;
  mascot.dataset.evolution = String(level);
  mascot.dataset.form = form;
  mascot.style.setProperty("--evo-hue", `${hue.toFixed(2)}deg`);
  mascot.style.setProperty("--evo-shape", cornerSets[shape]);
  mascot.style.setProperty("--evo-orbit-speed", `${Math.max(3, 12 - (level % 10) * 0.8)}s`);
  mascot.style.setProperty("--evo-glow", `hsl(${hue.toFixed(2)} 100% 68%)`);

  const crown = mascot.querySelector(".mascot-crown");
  if (crown) crown.textContent = crowns[(level - 1) % crowns.length];

  mascot.querySelectorAll(".mascot-orbit span").forEach((symbol, index) => {
    symbol.textContent = orbitSymbols[(level + index * 3) % orbitSymbols.length];
  });

  if (animate && previousLevel && level !== previousLevel) {
    mascot.classList.remove("is-evolving");
    void mascot.offsetWidth;
    mascot.classList.add("is-evolving");
    window.setTimeout(() => mascot.classList.remove("is-evolving"), 1100);
  }
}

function updateMascotBond(points = 0) {
  const previousLevel = Math.floor(mascotXp / 40) + 1;
  mascotXp += points;
  localStorage.setItem("portfolio-mascot-xp", String(mascotXp));

  const level = Math.floor(mascotXp / 40) + 1;
  const progress = (mascotXp % 40) / 40 * 100;
  const lang = document.documentElement.lang === "en" ? "en" : "id";
  mascotLevel.textContent = `Lv. ${level}`;
  mascotBondFill.style.width = `${progress}%`;
  evolveMascot(level, points > 0);

  if (points > 0 && level > previousLevel) {
    mascot.classList.add("is-level-up", "is-super-happy");
    makeMascotSparkles(true);
    mascotBubble.textContent = lang === "en"
      ? `New form unlocked: ${mascot.dataset.form}! Level ${level}! ✨`
      : `Wujud baru terbuka: ${mascot.dataset.form}! Level ${level}! ✨`;
    window.setTimeout(() => mascot.classList.remove("is-level-up", "is-super-happy"), 1400);
  }
}

updateMascotBond();

// The mascot follows the pointer with its eyes, then looks forward when you leave.
mascot.addEventListener("pointermove", event => {
  if (event.pointerType === "touch") return;

  const bounds = mascot.getBoundingClientRect();
  const lookX = ((event.clientX - bounds.left) / bounds.width - 0.5) * 7;
  const lookY = ((event.clientY - bounds.top) / bounds.height - 0.5) * 6;
  mascot.style.setProperty("--look-x", `${lookX.toFixed(1)}px`);
  mascot.style.setProperty("--look-y", `${lookY.toFixed(1)}px`);
});

mascot.addEventListener("pointerleave", () => {
  mascot.style.setProperty("--look-x", "0px");
  mascot.style.setProperty("--look-y", "0px");
  mascot.classList.remove("is-pressed");
  window.clearTimeout(mascotHoldTimer);
});

mascot.addEventListener("pointerdown", () => {
  mascot.classList.add("is-pressed");
  longPressTriggered = false;
  window.clearTimeout(mascotHoldTimer);
  mascotHoldTimer = window.setTimeout(() => {
    longPressTriggered = true;
    updateMascotBond(12);
    mascot.classList.add("is-super-happy");
    makeMascotSparkles(true);
    mascotBubble.textContent = document.documentElement.lang === "en"
      ? "A super hug! Thanks! 💛"
      : "Pelukan super! Makasih! 💛";
    window.setTimeout(() => mascot.classList.remove("is-super-happy"), 1200);
  }, 650);
});

window.addEventListener("pointerup", () => {
  mascot.classList.remove("is-pressed");
  window.clearTimeout(mascotHoldTimer);
});

function makeMascotSparkles(extra = false) {
  const symbols = extra
    ? ["✦", "♥", "✧", "★", "✨", "♡", "✺", "💛", "✦", "⭐", "♥", "✧"]
    : ["✦", "♥", "✧", "•", "★", "✨", "♡", "✺"];

  symbols.forEach((symbol, index) => {
    const particle = document.createElement("span");
    const angle = (Math.PI * 2 * index) / symbols.length - Math.PI / 2;
    const distance = 48 + Math.random() * 40;

    particle.className = "mascot-particle";
    particle.textContent = symbol;
    particle.setAttribute("aria-hidden", "true");
    particle.style.setProperty("--particle-x", `${Math.cos(angle) * distance}px`);
    particle.style.setProperty("--particle-y", `${Math.sin(angle) * distance}px`);
    mascot.appendChild(particle);
    window.setTimeout(() => particle.remove(), 850);
  });
}

mascot.addEventListener("click", () => {
  const lang = document.documentElement.lang === "en" ? "en" : "id";
  const messages = translations[lang].mascotMessages;
  mascotMessageIndex = (mascotMessageIndex + 1) % messages.length;
  mascotBubble.textContent = messages[mascotMessageIndex];
  mascot.dataset.mood = String(mascotMessageIndex % 4);

  const now = Date.now();
  const rapidTap = now - lastMascotTap < 1200;
  lastMascotTap = now;
  updateMascotBond(rapidTap ? 12 : 6);
  mascot.classList.toggle("is-combo", rapidTap);
  mascot.classList.remove("is-excited");
  void mascot.offsetWidth;
  mascot.classList.add("is-excited");
  makeMascotSparkles(rapidTap || longPressTriggered);

  if (rapidTap) {
    mascotBubble.textContent = lang === "en" ? "Combo! You’re so quick! ⚡" : "Combo! Cepat banget! ⚡";
  }

  longPressTriggered = false;
  window.clearTimeout(mascotResetTimer);
  mascotResetTimer = window.setTimeout(() => {
    mascot.classList.remove("is-excited", "is-combo");
    mascot.removeAttribute("data-mood");
    mascotBubble.textContent = translations[document.documentElement.lang === "en" ? "en" : "id"].mascotHint;
  }, 2400);
});

// PROJECT FILTER AND SEARCH

const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");
const projectSearch = document.getElementById("project-search");
const projectEmpty = document.getElementById("project-empty");
let activeProjectFilter = "all";

function updateProjects() {
  const query = projectSearch.value.trim().toLocaleLowerCase();
  let visibleCount = 0;

  projectCards.forEach(card => {
    const matchesCategory = activeProjectFilter === "all" ||
      card.dataset.category === activeProjectFilter;
    const matchesSearch = card.textContent.toLocaleLowerCase().includes(query);
    const show = matchesCategory && matchesSearch;

    card.hidden = !show;
    if (show) visibleCount++;
  });

  projectEmpty.hidden = visibleCount > 0;
}

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    activeProjectFilter = button.dataset.filter;
    filterButtons.forEach(btn => btn.classList.toggle("is-active", btn === button));
    updateProjects();
  });
});

projectSearch.addEventListener("input", updateProjects);


// PROJECT MODAL

document
  .querySelectorAll(".project-link")
  .forEach(button => {

    button.addEventListener(
      "click",
      () => {

        const project =
          projectDetails[
            button.dataset.project
          ];

        if (!project) return;

        const lang =
          document.documentElement.lang === "en"
            ? "en"
            : "id";

        modalEmoji.textContent =
          project.emoji;

        modalBanner.style.background =
          project.bg;

        modalTitle.textContent =
          project.title;

        modalCategory.textContent =
          project[lang].category;

        modalDesc.textContent =
          project[lang].desc;

        modalTags.innerHTML = "";

        project.tags.forEach(tag => {

          const span =
            document.createElement("span");

          span.textContent = tag;

          modalTags.appendChild(span);
        });

        projectModal.classList.add(
          "is-open"
        );

        projectModal.setAttribute(
          "aria-hidden",
          "false"
        );

        document.body.style.overflow =
          "hidden";
      }
    );
  });


function closeModal() {
  projectModal.classList.remove(
    "is-open"
  );

  projectModal.setAttribute(
    "aria-hidden",
    "true"
  );

  document.body.style.overflow =
    "";
}

modalClose.addEventListener(
  "click",
  closeModal
);

projectModal.addEventListener(
  "click",
  event => {

    if (
      event.target === projectModal
    ) {
      closeModal();
    }
  }
);

document.addEventListener(
  "keydown",
  event => {

    if (
      event.key === "Escape"
    ) {
      closeModal();
    }
  }
);


// CONTACT FORM

const contactForm =
  document.getElementById(
    "contact-form"
  );

contactForm.addEventListener(
  "submit",
  event => {

    event.preventDefault();

    const name =
      document.getElementById(
        "sender-name"
      ).value.trim();

    const message =
      document.getElementById(
        "sender-message"
      ).value.trim();

    if (!name || !message) {
      return;
    }

    const subject =
      encodeURIComponent(
        `Pesan dari ${name}`
      );

    const body =
      encodeURIComponent(
        message
      );

    window.location.href =
      `mailto:ekaprastya2021@gmail.com?subject=${subject}&body=${body}`;

    const lang = document.documentElement.lang === "en" ? "en" : "id";
    showToast(translations[lang].mailToast);
  }
);


// TOAST

function showToast(message) {
  toastEl.textContent =
    message;

  toastEl.classList.add(
    "is-visible"
  );

  setTimeout(() => {
    toastEl.classList.remove(
      "is-visible"
    );
  }, 3000);
}


// SCROLL

function updateScroll() {

  const scrollTop =
    window.scrollY;

  const pageHeight =
    document.documentElement.scrollHeight -
    window.innerHeight;

  const progress =
    pageHeight > 0
      ? (scrollTop / pageHeight) * 100
      : 0;

  scrollProgress.style.width =
    `${progress}%`;

  backToTop.classList.toggle(
    "show",
    scrollTop > 500
  );
}

window.addEventListener(
  "scroll",
  updateScroll,
  { passive: true }
);

updateScroll();


// BACK TO TOP

backToTop.addEventListener(
  "click",
  () => {

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }
);


// REVEAL ANIMATION

const revealElements =
  document.querySelectorAll(
    ".reveal"
  );

const revealObserver =
  new IntersectionObserver(
    entries => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          entry.target.classList.add(
            "visible"
          );

          revealObserver.unobserve(
            entry.target
          );
        }
      });

    },
    {
      threshold: 0.12
    }
  );

revealElements.forEach(
  element => {
    revealObserver.observe(
      element
    );
  }
);


// ACTIVE NAV

const sections =
  document.querySelectorAll(
    "main section[id]"
  );

const navItems =
  document.querySelectorAll(
    ".nav-item"
  );

const sectionObserver =
  new IntersectionObserver(
    entries => {

      entries.forEach(entry => {

        if (
          entry.isIntersecting
        ) {

          navItems.forEach(item => {

            item.classList.remove(
              "active"
            );

            if (
              item.getAttribute(
                "href"
              ) ===
              `#${entry.target.id}`
            ) {
              item.classList.add(
                "active"
              );
            }
          });
        }
      });

    },
    {
      rootMargin:
        "-35% 0px -55% 0px"
    }
  );

sections.forEach(section => {
  sectionObserver.observe(section);
});


// YEAR

document.getElementById(
  "current-year"
).textContent =
  new Date().getFullYear();