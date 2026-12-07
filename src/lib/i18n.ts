import {
  Certificate,
  Experience,
  Locale,
  NavItem,
  Profile,
  Project,
} from "@/types";

export const messages = {
  en: {
    contact: "Contact",
    viewWork: "View work",
    resume: "View CV",
    resumeTitle: "Choose CV",
    resumeDescription: "Select the CV that best matches your opportunity.",
    uiux: "UI/UX Designer",
    softwareEngineer: "Software Engineer",
    openResume: "View & save as PDF",
    cancel: "Cancel",
    close: "Close",
    about: "About",
    aboutTitle: "Design decisions that survive code — and code that respects the user.",
    experience: "Experience",
    experienceTitle: "Where I've worked",
    featuredProjects: "Featured Projects",
    projectsTitle: "Selected case studies",
    skills: "Skills",
    capabilities: "Capabilities",
    uxProficiency: "UX Proficiency",
    design: "Design",
    engineering: "Engineering",
    techStack: "Tech Stack",
    techTitle: "Tools I ship with",
    certificates: "Certificates",
    credentials: "Credentials",
    verify: "Verify",
    contactTitle: "Tell me the role. I'll match the track.",
    contactDescription:
      "Say which track fits — Design or Engineering. I'll reply with the matching CV and cases.",
    emailMe: "Email me",
    call: "Call",
    connect: "Connect",
    footerDescription:
      "UI/UX Designer & Software Engineer. Open to full-time, contract, and freelance.",
    backToTop: "Back to top",
    emailUnavailable: "Email unavailable",
    phoneUnavailable: "Phone unavailable",
    back: "Back",
    projectNotFound: "Project not found",
    backToPortfolio: "Back to portfolio",
    client: "Client",
    role: "Role",
    duration: "Duration",
    team: "Team",
    problem: "Problem",
    research: "Research",
    constraints: "Constraints",
    solution: "Solution",
    designArchitecture: "Design & Architecture",
    development: "Development",
    challenges: "Challenges",
    impact: "Impact",
    lessonsLearned: "Lessons Learned",
    stack: "Stack",
    gallery: "Gallery",
    visuals: "Visuals",
    liveDemo: "Live Demo",
    docs: "Docs",
    video: "Video",
    home: "Home",
    skipToContent: "Skip to content",
    themeLight: "Light",
    themeDark: "Dark",
    themeSystem: "System",
    toggleTheme: "Toggle theme",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    menu: "Menu",
    previousProject: "Previous project",
    nextProject: "Next project",
    openImage: "Open image",
    closeImage: "Close image",
    previousImage: "Previous image",
    nextImage: "Next image",
    imageCount: "Image {current} of {total}",
    loadingProgress: "Loading progress",
    loadingInit: "Initializing system...",
    loadingFetch: "Fetching portfolio data...",
    loadingAssets: "Preparing assets...",
    loadingSync: "Synchronizing...",
    notFoundTitle: "Page not found",
    notFoundDescription:
      "That URL does not exist. Go home or pick a track to keep browsing the work.",
    backHome: "Back to home",
    goBack: "Go back",
    explore: "Explore",
    designHubTitle: "UI/UX Design",
    designHubIntro:
      "Research → prototype → system → handoff. Cases for hiring managers who need process, not just pretty screens.",
    engineeringHubTitle: "Software Engineering",
    engineeringHubIntro:
      "Production web and mobile — stack, ownership, and what shipped under real constraints.",
    aboutHubTitle: "About",
    aboutHubIntro:
      "One brand, two hiring paths. Design craft and engineering delivery from the same person.",
    contactHubTitle: "Contact",
    contactHubIntro:
      "Say which track fits the role. I'll reply with the matching CV and relevant cases.",
    switchToDesign: "Also designs — open Design",
    switchToEngineering: "Also ships code — open Engineering",
    dualTrackLabel: "Two tracks, one brand",
    dualTrackTitle: "Pick the door that matches the role.",
    dualTrackIntro:
      "Design work and engineering work side by side. Same person, clear evidence for each path.",
    designDoorIntro:
      "Research, systems, prototypes, and handoff engineers can ship.",
    engineeringDoorIntro:
      "Production frontends and fullstack systems — stack, constraints, delivery notes.",
    openDesignHub: "View Design work",
    openEngineeringHub: "View Engineering work",
    selectedWork: "Selected work",
    bothTracksBadge: "Design + Engineering",
    canonicalNote: "Case study lives on the",
    appearsOnBoth: "Listed on both tracks",
    process: "Process",
    outcome: "Outcome",
    contactHybridNote:
      "Open to full-time, contract, and freelance. Hybrid in Kabupaten Tangerang and Jakarta.",
  },
  id: {
    contact: "Kontak",
    viewWork: "Lihat karya",
    resume: "Lihat CV",
    resumeTitle: "Pilih CV",
    resumeDescription: "Pilih CV yang paling sesuai dengan peluang Anda.",
    uiux: "UI/UX Designer",
    softwareEngineer: "Software Engineer",
    openResume: "Lihat & simpan PDF",
    cancel: "Batal",
    close: "Tutup",
    about: "Tentang",
    aboutTitle: "Keputusan desain yang bertahan di kode — dan kode yang menghormati pengguna.",
    experience: "Pengalaman",
    experienceTitle: "Tempat saya berkarya",
    featuredProjects: "Proyek Pilihan",
    projectsTitle: "Studi kasus terpilih",
    skills: "Keahlian",
    capabilities: "Kapabilitas",
    uxProficiency: "Kemampuan UX",
    design: "Desain",
    engineering: "Engineering",
    techStack: "Teknologi",
    techTitle: "Perangkat yang saya gunakan",
    certificates: "Sertifikat",
    credentials: "Kredensial",
    verify: "Verifikasi",
    contactTitle: "Sebut peran yang dicari. Saya cocokkan track-nya.",
    contactDescription:
      "Sebut track yang cocok — Design atau Engineering. Saya balas dengan CV dan case yang relevan.",
    emailMe: "Kirim email",
    call: "Telepon",
    connect: "Terhubung",
    footerDescription:
      "UI/UX Designer & Software Engineer. Terbuka untuk full-time, kontrak, dan freelance.",
    backToTop: "Kembali ke atas",
    emailUnavailable: "Email tidak tersedia",
    phoneUnavailable: "Telepon tidak tersedia",
    back: "Kembali",
    projectNotFound: "Proyek tidak ditemukan",
    backToPortfolio: "Kembali ke portofolio",
    client: "Klien",
    role: "Peran",
    duration: "Durasi",
    team: "Tim",
    problem: "Masalah",
    research: "Riset",
    constraints: "Batasan",
    solution: "Solusi",
    designArchitecture: "Desain & Arsitektur",
    development: "Pengembangan",
    challenges: "Tantangan",
    impact: "Dampak",
    lessonsLearned: "Pelajaran yang Dipetik",
    stack: "Teknologi",
    gallery: "Galeri",
    visuals: "Visual",
    liveDemo: "Demo",
    docs: "Dokumentasi",
    video: "Video",
    home: "Beranda",
    skipToContent: "Lewati ke konten",
    themeLight: "Terang",
    themeDark: "Gelap",
    themeSystem: "Sistem",
    toggleTheme: "Ganti tema",
    openMenu: "Buka menu",
    closeMenu: "Tutup menu",
    menu: "Menu",
    previousProject: "Proyek sebelumnya",
    nextProject: "Proyek berikutnya",
    openImage: "Buka gambar",
    closeImage: "Tutup gambar",
    previousImage: "Gambar sebelumnya",
    nextImage: "Gambar berikutnya",
    imageCount: "Gambar {current} dari {total}",
    loadingProgress: "Progres memuat",
    loadingInit: "Menginisialisasi sistem...",
    loadingFetch: "Mengambil data portofolio...",
    loadingAssets: "Menyiapkan aset...",
    loadingSync: "Menyinkronkan...",
    notFoundTitle: "Halaman tidak ditemukan",
    notFoundDescription:
      "URL itu tidak ada. Kembali ke beranda atau pilih track untuk lanjut melihat karya.",
    backHome: "Kembali ke beranda",
    goBack: "Kembali",
    explore: "Jelajahi",
    designHubTitle: "UI/UX Design",
    designHubIntro:
      "Riset → prototipe → system → handoff. Case untuk hiring manager yang butuh proses, bukan hanya layar cantik.",
    engineeringHubTitle: "Software Engineering",
    engineeringHubIntro:
      "Web dan mobile production — stack, ownership, dan apa yang di-ship di bawah constraint nyata.",
    aboutHubTitle: "Tentang",
    aboutHubIntro:
      "Satu brand, dua jalur hiring. Craft desain dan delivery engineering dari orang yang sama.",
    contactHubTitle: "Kontak",
    contactHubIntro:
      "Sebut track yang cocok dengan peran. Saya balas dengan CV dan case yang relevan.",
    switchToDesign: "Juga design — buka Design",
    switchToEngineering: "Juga ship kode — buka Engineering",
    dualTrackLabel: "Dua track, satu brand",
    dualTrackTitle: "Pilih pintu yang cocok dengan peran yang dicari.",
    dualTrackIntro:
      "Karya design dan engineering berdampingan. Satu orang, bukti jelas untuk tiap jalur.",
    designDoorIntro:
      "Riset, system, prototipe, dan handoff yang siap diimplementasikan.",
    engineeringDoorIntro:
      "Frontend dan fullstack production — stack, constraint, catatan delivery.",
    openDesignHub: "Lihat karya Design",
    openEngineeringHub: "Lihat karya Engineering",
    selectedWork: "Karya pilihan",
    bothTracksBadge: "Design + Engineering",
    canonicalNote: "Studi kasus ada di",
    appearsOnBoth: "Tampil di kedua track",
    process: "Proses",
    outcome: "Hasil",
    contactHybridNote:
      "Terbuka untuk full-time, kontrak, dan freelance. Hybrid di Kabupaten Tangerang dan Jakarta.",
  },
} as const;

export type MessageKey = keyof (typeof messages)["en"];

export function localizeProfile(profile: Profile, locale: Locale): Profile {
  return { ...profile, ...profile.translations?.[locale] };
}

export function localizeProject(project: Project, locale: Locale): Project {
  const translated = project.translations?.[locale];
  if (!translated) return project;
  return {
    ...project,
    ...translated,
    // Keep canonical English status for color/status logic consumers when needed.
    status: translated.status ?? project.status,
  };
}

export function localizeExperience(
  experience: Experience,
  locale: Locale,
): Experience {
  return { ...experience, ...experience.translations?.[locale] };
}

export function localizeCertificate(
  certificate: Certificate,
  locale: Locale,
): Certificate {
  return { ...certificate, ...certificate.translations?.[locale] };
}

export function localizeNavItem(item: NavItem, locale: Locale): NavItem {
  return { ...item, ...item.translations?.[locale] };
}
