import {
  Project,
  ProjectTrack,
  Skill,
  Experience,
  Certificate,
  Service,
  Testimonial,
  BlogPost,
  MediaItem,
  Navigation,
  Settings,
  SeoConfig,
  Resume,
  TechItem,
  ProjectTranslation,
} from "@/types";

const tech = (name: string, icon?: string): TechItem => ({
  id: name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
  name,
  icon: icon || name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
});

export const PROFILE_DATA = {
  id: "main_profile",
  data: {
    name: "Ndaru L Santosa",
    role: "UI/UX Designer & Software Engineer",
    location: "Tangerang, Indonesia",
    status: "Available for Hire",
    bio_short:
      "I design and build web and mobile apps from Figma to production with React, Next.js, TypeScript, Laravel, and Flutter.",
    bio_long:
      "I bridge user-centered design and software engineering from research to production. On SIALAM, usability testing and simplifying a fragmented registration flow lifted task completion by 25%; on HYROC, I built 6 enterprise procurement workflows and dynamic RBAC in React and TypeScript.",
    socials: {
      github: "https://github.com/Ndaru244",
      linkedin: "https://linkedin.com/in/ndaru-langgeng-santosa-2b926b1a6/",
      dribbble: "https://dribbble.com/ndaru244",
      email: "mailto:ndarulanggeng110@gmail.com",
      phone: "tel:+6285693784773",
    },
    resume_url: "/cv.pdf",
    avatar_url: "/assets/img/My-Avatar.webp",
    translations: {
      en: {
        role: "UI/UX Designer & Software Engineer",
        location: "Tangerang, Indonesia",
        status: "Available for Hire",
        bio_short:
          "I design and build web and mobile apps from Figma to production with React, Next.js, TypeScript, Laravel, and Flutter.",
        bio_long:
          "I bridge user-centered design and software engineering from research to production. On SIALAM, usability testing and simplifying a fragmented registration flow lifted task completion by 25%; on HYROC, I built 6 enterprise procurement workflows and dynamic RBAC in React and TypeScript.",
      },
      id: {
        role: "UI/UX Designer & Software Engineer",
        location: "Tangerang, Indonesia",
        status: "Terbuka untuk Peluang Kerja",
        bio_short:
          "Saya merancang dan membangun aplikasi web dan mobile dari Figma hingga produksi dengan React, Next.js, TypeScript, Laravel, dan Flutter.",
        bio_long:
          "Saya menjembatani desain berpusat pada pengguna dan software engineering dari riset hingga produksi. Di SIALAM, usability testing dan penyederhanaan alur daftar menaikkan task completion 25%; di HYROC, saya membangun 6 alur e-procurement enterprise beserta RBAC dinamis di React dan TypeScript.",
      },
    },
  },
};

export const SKILLS_DATA: Omit<Skill, "id">[] = [
  { name: "Prototyping", category: "ux", percentage: 98, level: "Master", order: 1 },
  { name: "Wireframing", category: "ux", percentage: 90, level: "Expert", order: 2 },
  { name: "User Research", category: "ux", percentage: 80, level: "Advanced", order: 3 },
  { name: "Usability Testing", category: "ux", percentage: 67, level: "Intermediate", order: 4 },
  { name: "Figma", category: "design", order: 1 },
  { name: "UI Design", category: "design", order: 2 },
  { name: "Design System", category: "design", order: 3 },
  { name: "Interaction Design", category: "design", order: 4 },
  { name: "React", category: "tech", order: 1 },
  { name: "Next.js", category: "tech", order: 2 },
  { name: "TypeScript", category: "tech", order: 3 },
  { name: "Redux Toolkit", category: "tech", order: 4 },
  { name: "Laravel", category: "tech", order: 5 },
  { name: "Inertia", category: "tech", order: 6 },
  { name: "Tailwind CSS", category: "tech", order: 7 },
  { name: "Firebase", category: "tech", order: 8 },
  { name: "MySQL", category: "tech", order: 9 },
  { name: "PHP", category: "tech", order: 10 },
  { name: "HTML/CSS", category: "tech", order: 11 },
  { name: "CodeIgniter", category: "tech", order: 12 },
  { name: "Flutter", category: "tech", order: 13 },
];

export const EXPERIENCE_DATA: {
  id: string;
  data: Omit<Experience, "id">;
}[] = [
  {
    id: "tarung-bersama-teknologi",
    data: {
      company: "PT Tarung Bersama Teknologi",
      role: "Frontend Developer",
      period: "Jan 2026 - 5 Des 2026",
      description:
        "As Frontend Developer at PT Tarung Bersama Teknologi (IT vendor/consultant): built core DigiProc Hydro (HYROC) e-procurement modules for Pertamina Patra Niaga (Tender Opening, Invitation, Offer, Evaluation, Improvement & Clarification, Negotiation, shared offer-domain kernel, dynamic RBAC); earlier delivered ArCore frontend modules for Arsari Tambang (Data Offshore, Production & Cost, Timesheet & Equipment).",
      type: "work",
      order: 0,
      translations: {
        id: {
          role: "Frontend Developer",
          period: "Jan 2026 - 5 Des 2026",
          description:
            "Sebagai Frontend Developer di PT Tarung Bersama Teknologi (vendor/IT consultant): membangun modul inti DigiProc Hydro (HYROC) e-procurement untuk Pertamina Patra Niaga (Tender Opening, Invitation, Offer, Evaluation, Improvement & Clarification, Negotiation, shared offer-domain kernel, RBAC dinamis); sebelumnya mengerjakan modul frontend ArCore untuk Arsari Tambang (Data Offshore, Production & Cost, Timesheet & Equipment).",
        },
        en: {
          role: "Frontend Developer",
          period: "Jan 2026 - Dec 5, 2026",
          description:
            "As Frontend Developer at PT Tarung Bersama Teknologi (IT vendor/consultant): built core DigiProc Hydro (HYROC) e-procurement modules for Pertamina Patra Niaga (Tender Opening, Invitation, Offer, Evaluation, Improvement & Clarification, Negotiation, shared offer-domain kernel, dynamic RBAC); earlier delivered ArCore frontend modules for Arsari Tambang (Data Offshore, Production & Cost, Timesheet & Equipment).",
        },
      },
    },
  },
  {
    id: "sdn-sunter-agung-12",
    data: {
      company: "SDN Sunter Agung 12 PG",
      role: "Web Developer",
      period: "Des 2025 - Feb 2026",
      description:
        "Built Sadulas and E-Absensi (attendance) for SDN Sunter Agung 12 PG. Evolved Sadulas to Laravel + Inertia + React with integrated attendance and extracurricular accountability report (SPJ) modules.",
      type: "Contract",
      order: 1,
      translations: {
        id: {
          role: "Web Developer",
          period: "Des 2025 - Feb 2026",
          description:
            "Membangun Sadulas untuk SDN Sunter Agung 12 PG dan E-Absensi. Mengembangkan Sadulas ke Laravel + Inertia + React dengan modul Absensi dan SPJ/Ekskul Report terintegrasi.",
        },
        en: {
          role: "Web Developer",
          period: "Dec 2025 - Feb 2026",
          description:
            "Built Sadulas and E-Absensi (attendance) for SDN Sunter Agung 12 PG. Evolved Sadulas to Laravel + Inertia + React with integrated attendance and extracurricular accountability report (SPJ) modules.",
        },
      },
    },
  },
  {
    id: "solvera-global-teknologi",
    data: {
      company: "PT Solvera Global Teknologi",
      role: "UI/UX Designer",
      period: "Oct 2025 - Dec 2025",
      description:
        "Executed a comprehensive revamp of the solvera.id corporate website. Modernized the visual identity, mobile responsiveness, and information architecture.",
      type: "internship",
      order: 2,
      translations: {
        id: {
          period: "Okt 2025 - Des 2025",
          description:
            "Merancang ulang website korporat Solvera.id, memodernisasi identitas visual, responsivitas mobile, dan arsitektur informasi.",
        },
        en: {
          description:
            "Redesigned Solvera.id's corporate website, modernizing its visual identity, mobile responsiveness, and information architecture.",
        },
      },
    },
  },
  {
    id: "bhinneka-alam-nusantara",
    data: {
      company: "PT Bhinneka Alam Nusantara",
      role: "UI/UX Designer",
      period: "Sep 2022 - Oct 2024",
      description:
        "Designed mobile UI patterns, created interactive prototypes, and conducted usability testing which improved task completion by 25%. Led the design system scalability.",
      type: "work",
      order: 3,
      translations: {
        id: {
          period: "Sep 2022 - Okt 2024",
          description:
            "Merancang pola UI mobile, prototype interaktif, dan usability testing yang meningkatkan penyelesaian tugas sebesar 25%, sekaligus memimpin skalabilitas design system.",
        },
        en: {
          description:
            "Designed mobile UI patterns, interactive prototypes, and usability tests that improved task completion by 25%, while leading design-system scalability.",
        },
      },
    },
  },
  {
    id: "crooked-indonesia",
    data: {
      company: "Crooked Indonesia",
      role: "Web Developer Intern",
      period: "Mar 2022 - Aug 2022",
      description:
        "Developed responsive catalog website using PHP (CodeIgniter) and Bootstrap. Zero critical downtime during the 6-month contract.",
      type: "internship",
      order: 4,
      translations: {
        id: {
          period: "Mar 2022 - Agu 2022",
          description:
            "Mengembangkan website katalog responsif dengan PHP, CodeIgniter, dan Bootstrap tanpa downtime kritis selama kontrak enam bulan.",
        },
        en: {
          period: "Mar 2022 - Aug 2022",
          description:
            "Developed a responsive catalog website with PHP, CodeIgniter, and Bootstrap, maintaining zero critical downtime throughout the six-month contract.",
        },
      },
    },
  },
];

export const CERTIFICATES_DATA: Omit<Certificate, "id">[] = [
  {
    title: "Web Programmer BNSP",
    issuer: "Badan Nasional Sertifikasi Profesi (BNSP)",
    date: "Issued 2 Mar 2023 · Expired 2 Mar 2026",
    credentialUrl:
      "https://drive.google.com/file/d/1O-eG5DWTO45sh8V3UY7ixox7iSK8j6jN/view",
    order: 0,
    translations: {
      id: {
        title: "Web Programmer BNSP",
        issuer: "Badan Nasional Sertifikasi Profesi (BNSP)",
        date: "Terbit 2 Mar 2023 · Kedaluwarsa 2 Mar 2026",
      },
      en: {
        title: "Web Programmer BNSP",
        issuer: "Badan Nasional Sertifikasi Profesi (BNSP)",
        date: "Issued 2 Mar 2023 · Expired 2 Mar 2026",
      },
    },
  },
  {
    title: "OJT UI/UX Design",
    issuer: "PT Solvera Global Teknologi",
    date: "Issued 2025 · Credential expires 1 Oct 2025",
    credentialUrl:
      "https://drive.google.com/file/d/1ujVLwGX61WNTa-7iqxVCE42rGQyuOt60/view",
    order: 1,
    translations: {
      id: {
        title: "OJT UI/UX Design",
        issuer: "PT Solvera Global Teknologi",
        date: "Terbit 2025 · Credential berlaku hingga 1 Okt 2025",
      },
      en: {
        title: "OJT UI/UX Design",
        issuer: "PT Solvera Global Teknologi",
        date: "Issued 2025 · Credential expires 1 Oct 2025",
      },
    },
  },
  {
    title: "Learn Complete Modern Front-End Web Development Step-by-Step",
    issuer: "Udemy",
    date: "Completed 8 Nov 2025",
    credentialUrl: "https://ude.my/UC-f66d1e1d-afd0-42f4-ae69-7821a1e2bb64",
    order: 2,
    translations: {
      id: {
        title: "Learn Complete Modern Front-End Web Development Step-by-Step",
        issuer: "Udemy",
        date: "Selesai 8 Nov 2025",
      },
      en: {
        title: "Learn Complete Modern Front-End Web Development Step-by-Step",
        issuer: "Udemy",
        date: "Completed 8 Nov 2025",
      },
    },
  },
  {
    title: "The Complete Flutter and Dart Guide",
    issuer: "Udemy",
    date: "Completed 8 Nov 2025",
    credentialUrl: "https://ude.my/UC-9ec8d0f3-13b0-4a79-bae5-cf498e89c717",
    order: 3,
    translations: {
      id: {
        title: "The Complete Flutter and Dart Guide",
        issuer: "Udemy",
        date: "Selesai 8 Nov 2025",
      },
      en: {
        title: "The Complete Flutter and Dart Guide",
        issuer: "Udemy",
        date: "Completed 8 Nov 2025",
      },
    },
  },
  {
    title: "PHP MySQL & CodeIgniter Course: Complete Guide",
    issuer: "Udemy",
    date: "Completed 8 Nov 2025",
    credentialUrl: "https://ude.my/UC-b7d19a84-87b9-4de9-b65b-6efab2826515",
    order: 4,
    translations: {
      id: {
        title: "PHP MySQL & CodeIgniter Course: Complete Guide",
        issuer: "Udemy",
        date: "Selesai 8 Nov 2025",
      },
      en: {
        title: "PHP MySQL & CodeIgniter Course: Complete Guide",
        issuer: "Udemy",
        date: "Completed 8 Nov 2025",
      },
    },
  },
];

export const SERVICES_DATA: Omit<Service, "id">[] = [
  {
    title: "UI/UX Design",
    description: "Research-driven interfaces, design systems, prototypes, and handoff.",
    icon: "palette",
    order: 0,
  },
  {
    title: "Web Development",
    description: "Production Next.js and PHP apps: stack, constraints, and what shipped.",
    icon: "code",
    order: 1,
  },
];

export const TESTIMONIALS_DATA: Omit<Testimonial, "id">[] = [
  {
    name: "Product Stakeholder",
    role: "Project Lead",
    company: "PT Bhinneka Alam Nusantara",
    quote:
      "Ndaru delivered clear design systems and prototypes that made engineering handoff significantly faster.",
    order: 0,
  },
];

export const BLOGS_DATA: Omit<BlogPost, "id">[] = [
  {
    title: "Draft post",
    slug: "draft-post",
    excerpt: "",
    content: "",
    published: false,
    order: 0,
  },
];

export const MEDIA_DATA: Omit<MediaItem, "id">[] = [
  {
    name: "Portfolio OG Image",
    url: "",
    type: "image",
    alt: "Portfolio preview",
  },
  {
    name: "Avatar",
    url: "/assets/img/My-Avatar.webp",
    type: "image",
    alt: "Ndaru avatar",
  },
];

export const NAVIGATION_DATA: Navigation = {
  items: [
    {
      id: "about",
      label: "About",
      href: "#about",
      order: 0,
      translations: { id: { label: "Tentang" }, en: { label: "About" } },
    },
    {
      id: "experience",
      label: "Experience",
      href: "#experience",
      order: 1,
      translations: { id: { label: "Pengalaman" }, en: { label: "Experience" } },
    },
    {
      id: "projects",
      label: "Projects",
      href: "#projects",
      order: 2,
      translations: { id: { label: "Proyek" }, en: { label: "Projects" } },
    },
    {
      id: "skills",
      label: "Skills",
      href: "#skills",
      order: 3,
      translations: { id: { label: "Keahlian" }, en: { label: "Skills" } },
    },
    {
      id: "contact",
      label: "Contact",
      href: "#contact",
      order: 4,
      translations: { id: { label: "Kontak" }, en: { label: "Contact" } },
    },
  ],
};

export const SETTINGS_DATA: Settings = {
  siteUrl: "https://ndaru-portfolio.web.app",
  defaultTheme: "system",
  showCertificates: true,
  showTechStack: true,
  showTestimonials: false,
  contactEmail: "mailto:ndarulanggeng110@gmail.com",
};

export const SEO_DATA: SeoConfig = {
  siteName: "Ndaru Langgeng Santosa Portfolio",
  title: "Ndaru Langgeng Santosa | UI/UX Designer & Software Engineer",
  description:
    "Ndaru L Santosa, UI/UX Designer & Software Engineer in Tangerang. Designing and shipping web & mobile apps with Figma, React, Next.js, Laravel, and Flutter.",
  keywords: [
    "Ndaru Langgeng Santosa",
    "UI/UX Designer Tangerang",
    "Software Engineer Indonesia",
    "Design System",
    "Next.js Portfolio",
  ],
  ogImage: "/og-image.png",
  canonicalBase: "https://ndaru-portfolio.web.app",
  twitterHandle: "@ndaruls",
  locale: "id_ID",
};

export const RESUME_DATA: Resume = {
  options: [
    { id: "uiux", label: "UI/UX Designer", url: "/cv/cv-uiux.html?print=1" },
    {
      id: "software-engineer",
      label: "Software Engineer",
      url: "/cv/cv-dev.html?print=1",
    },
  ],
  updatedAt: "2026-12-07",
};

export const PROJECTS_DATA: { id: string; data: Project }[] = [
  {
    id: "digiproc-hydro",
    data: {
      id: "digiproc-hydro",
      title: "HYROC",
      industry: "Energy / Procurement",
      platform: "Web",
      discipline: "Frontend",
      client: "Pertamina Patra Niaga",
      role: "Frontend Developer",
      status: "Completed",
      summary:
        "Frontend Developer: Menyatukan 6 alur pengadaan multi-bidder yang kompleks ke dalam shared domain kernel dan RBAC dinamis 3 lapis.",
      order: 0,
      featured: true,
      overview: {
        title: "Ringkasan Proyek",
        description:
          "HYROC (DigiProc Hydro) adalah platform e-procurement hidrokarbon enterprise untuk PT Pertamina Patra Niaga (Gasoline, Avtur, HSD, LPG). Dikerjakan melalui PT Tarung Bersama Teknologi. Kontribusi utama: modul inti Tender Opening, Invitation, Offer, Tender Evaluation, Improvement & Clarification, Negotiation, shared offer-domain kernel, serta RBAC dinamis berbasis menu.",
      },
      problem:
        "Alur pengadaan non-crude melibatkan panitia internal (OIDC IDAMAN) dan mitra eksternal (login + MFA) dengan aturan pricing multi-varian, klarifikasi dua arah, dan negosiasi timer yang harus konsisten lintas modul tanpa circular dependency.",
      research:
        "Pemetaan siklus end-to-end: portal publik & onboarding mitra, tender preparation, opening/HPS/freight/invitation/offer, evaluasi & clarification/improvement, negosiasi buyer–supplier, hingga awarding dan master data/admin.",
      constraints:
        "React 19 + CRA/CRACO, multi-base API runtime config, isolasi data multi-bidder, boundary ESLint antar pages, serta keamanan enterprise (OIDC, MFA).",
      solution:
        "Membangun UI alur pengadaan end-to-end, mengekstraksi shared offer-domain kernel, mengimplementasikan ruang negosiasi real-time (dual-line Gasoline, multi-ratio LPG, chat, ranking dampak finansial), serta migrasi otorisasi ke dynamic menu-based RBAC.",
      engineeringDecision:
        "Aturan penawaran ditempatkan di satu domain bersama dengan batas import yang dijaga lint. Hak akses diatur lewat permission context, logika perhitungan diuji dengan Jest, dan konfigurasi API dibaca saat container start.",
      responsibilities:
        "Frontend engineering modul inti pengadaan, shared domain + unit test, RBAC & Menu Management, polish dashboard/auth, serta ekspor laporan Excel/PDF/DOCX pada evaluasi dan negosiasi.",
      challenges:
        "Menjaga konsistensi aturan bisnis lintas 4+ modul, isolasi payload multi-bidder (camelCase/PascalCase), presisi Alpha 2 desimal dengan terbilang EN, dan dual-line batching negosiasi dengan retry error transien.",
      lessonsLearned:
        "Domain kernel + boundary lint lebih efektif mencegah duplikasi dan circular import daripada membiarkan pages saling impor di aplikasi enterprise besar.",
      impact: [
        { label: "Modul Inti", value: "6 alur pengadaan" },
        { label: "AuthZ", value: "3-layer dynamic RBAC" },
        { label: "Pengujian", value: "Jest domain + Playwright RBAC" },
      ],
      duration: "Jun 2026 - 5 Des 2026",
      team: { size: 4, role: "Frontend Developer" },
      links: {
        live: "https://hyroc.pertaminapatraniaga.com/",
        github: null,
        figma: null,
      },
      sections: [
        {
          id: "key-modules",
          title: "Modul Frontend",
          type: "list",
          layout: "grid",
          items: [
            {
              label: "Tender Opening & Invitation",
              value:
                "Pra-penawaran panitia (Proposal Validity, Request HPS, invite DMUT, freight) dan portal Accept/Decline undangan untuk Registered Supplier.",
            },
            {
              label: "Offer & Evaluation",
              value:
                "Input Alpha multi-varian (Dyed/Undyed, FOB Origin, LPG cargo ratio), counter-terms, evaluasi multi-bidder terisolasi, klarifikasi Agree & Lock, serta lock gate sebelum negotiation selection.",
            },
            {
              label: "Negotiation & Foundation",
              value:
                "Ruang harga buyer/supplier ber-timer, dual-line batching, floating chat, ranking dampak finansial, shared offer-domain kernel, dan Menu Management RBAC.",
            },
          ],
        },
        {
          id: "tech-architecture",
          title: "Arsitektur Frontend",
          type: "grid",
          layout: "grid",
          items: [
            {
              label: "Core Stack",
              value:
                "• React 19\n• CRA + CRACO\n• Redux Toolkit\n• React Router v7",
            },
            {
              label: "Domain & AuthZ",
              value:
                "• Shared offer domain\n• Permission context\n• OIDC IDAMAN + MFA",
            },
            {
              label: "Quality & Delivery",
              value:
                "• Jest + Playwright RBAC\n• Docker / Nginx / Azure",
            },
          ],
        },
      ],
      techStack: [
        tech("React", "react"),
        tech("Redux Toolkit", "redux"),
        tech("React Router", "react-router"),
        tech("Bootstrap", "bootstrap"),
        tech("Formik", "formik"),
        tech("Jest", "jest"),
      ],
      thumbnail: "/assets/img/preview/DigiProc-Landing.webp",
      gallery: [
        "/assets/img/preview/DigiProc-Landing.webp",
        "/assets/img/preview/DigiProc-Login.webp",
        "/assets/img/preview/DigiProc-Dashboard.webp",
        "/assets/img/preview/DigiProc-Announcements.webp",
      ],
    },
  },
  {
    id: "arcore",
    data: {
      id: "arcore",
      title: "ArCore",
      industry: "Mining / Offshore",
      platform: "Web",
      discipline: "Frontend",
      client: "Arsari Tambang",
      role: "Frontend Developer",
      status: "Completed",
      summary:
        "Frontend Developer: Menstandarkan antarmuka data offshore, biaya, dan alat operasional lintas modul menggunakan Next.js dan Redux Toolkit.",
      order: 1,
      featured: true,
      overview: {
        title: "Ringkasan Proyek",
        description:
          "ArCore adalah platform operasi enterprise untuk client Arsari Tambang, dikerjakan melalui PT Tarung Bersama Teknologi sebagai vendor/IT consultant. Kontribusi frontend: antarmuka modul Data Offshore, Production & Cost, serta Timesheet & Equipment dengan Next.js 16, React 19, dan TypeScript.",
      },
      problem:
        "Pengguna operasi di client membutuhkan antarmuka yang konsisten dan mudah digunakan untuk pelaporan lapangan, biaya, dan peralatan lintas banyak halaman modul.",
      research:
        "Pemetaan kebutuhan UI bersama Tim Tarung dan stakeholder client untuk alur form, tabel, filter, dan dashboard pada modul Data Offshore, Production & Cost, dan Equipment Timesheet.",
      constraints:
        "Banyak modul UI dalam satu aplikasi enterprise, state lintas halaman yang kompleks, serta kebutuhan komponen tabel/form/chart yang reusable.",
      solution:
        "Membangun frontend enterprise Next.js 16 dengan komponen UI modular, state management Redux Toolkit, serta dashboard visualisasi interaktif untuk modul operasional utama.",
      engineeringDecision:
        "Next.js App Router + Redux Toolkit untuk state UI global, Axios untuk pemanggilan data, dan ApexCharts/ECharts untuk visualisasi dashboard.",
      responsibilities:
        "Frontend engineering: page/module UI, komponen tabel & form, state management, dan dashboard visualisasi.",
      challenges:
        "Menjaga konsistensi UX dan performa UI saat banyak alur operasional digabung dalam satu aplikasi frontend.",
      lessonsLearned:
        "Struktur modul UI yang jelas lebih berdampak daripada menambah ornamen visual di aplikasi enterprise.",
      impact: [
        { label: "Modul UI", value: "Offshore, Cost, Equipment" },
        { label: "Teknologi", value: "Next.js + Redux Toolkit" },
      ],
      duration: "Jan 2026 - Apr 2026",
      team: { size: 4, role: "Frontend Developer" },
      links: {
        live: null,
        github: null,
        figma: null,
      },
      sections: [
        {
          id: "key-modules",
          title: "Modul Frontend",
          type: "list",
          layout: "grid",
          items: [
            {
              label: "Data Offshore UI",
              value:
                "Antarmuka form dan pelaporan LKH, LKS, dan LPS: input koordinat, cuaca, dan data kapal untuk tim maritime/survey.",
            },
            {
              label: "Production & Cost UI",
              value:
                "Halaman monitoring produksi dan biaya: tabel throughput, konsumsi BBM/listrik, penyesuaian kurs, serta tampilan cost code.",
            },
            {
              label: "Timesheet & Equipment UI",
              value:
                "Antarmuka timesheet operator dan status alat berat, termasuk tampilan downtime berdasarkan reason code & equipment group.",
            },
          ],
        },
        {
          id: "tech-architecture",
          title: "Arsitektur Frontend",
          type: "grid",
          layout: "grid",
          items: [
            {
              label: "Core Stack",
              value:
                "• Next.js 16 (App Router)\n• React 19\n• TypeScript",
            },
            {
              label: "UI State & Data Fetching",
              value:
                "• Redux Toolkit / Persist\n• Axios\n• TanStack Table",
            },
            {
              label: "UI & Visualization",
              value:
                "• Bootstrap 5 / Reactstrap\n• ApexCharts / ECharts\n• Remix Icons / Feather Icons",
            },
          ],
        },
      ],
      techStack: [
        tech("Next.js", "nextjs"),
        tech("React", "react"),
        tech("TypeScript", "typescript"),
        tech("Redux Toolkit", "redux"),
        tech("Bootstrap", "bootstrap"),
        tech("ApexCharts", "apexcharts"),
      ],
      thumbnail: "/assets/img/preview/Arcore-Login.webp",
      gallery: [
        "/assets/img/preview/Arcore-Login.webp",
        "/assets/img/preview/Arcore-Dashboard.webp",
      ],
    },
  },
  {
    id: "e-absensi",
    data: {
      id: "e-absensi",
      title: "E-Absensi",
      industry: "Education",
      platform: "Web",
      discipline: "Fullstack",
      client: "SDN Sunter Agung 12 PG",
      role: "Web Developer",
      status: "Completed",
      summary:
        "Web Developer: Mengganti absensi manual yang rentan jaringan buruk dengan sinkronisasi offline-first dan laporan PDF siap cetak.",
      order: 2,
      featured: true,
      overview: {
        title: "Ringkasan Proyek",
        description:
          "E-Absensi adalah ekstensi/modul tambahan Sadulas untuk digitalisasi absensi siswa di SDN Sunter Agung 12 PG (Jan–Feb 2026). Dibangun dengan pendekatan Offline-First, RBAC, dan ekspor laporan PDF resmi siap cetak.",
      },
      problem:
        "Pendataan dan rekap kehadiran siswa masih rentan terhadap jaringan tidak stabil, proses manual yang lambat, serta risiko manipulasi data setelah rekap selesai.",
      research:
        "Pemetaan alur guru, admin, dan kepala sekolah untuk input harian, penguncian rekap, hak akses per kelas, serta kebutuhan laporan PDF ber-kop surat resmi.",
      constraints:
        "Harus tetap usable offline, ringan tanpa framework berat, multi-role, dan siap production di Firebase Hosting.",
      solution:
        "Membangun aplikasi absensi web Offline-First dengan draf LocalStorage, sync queue + DLQ, RBAC bertingkat, statistik Chart.js, dan generator PDF (jsPDF) untuk laporan harian/bulanan.",
      engineeringDecision:
        "Vanilla JS modular + Tailwind CSS local build untuk footprint ringan; Firebase Auth/Firestore untuk auth dan data real-time; Service Worker + BroadcastChannel untuk keandalan offline dan multi-tab.",
      responsibilities:
        "Product/UI flows, offline sync architecture, RBAC, modul guru/admin, dan generator laporan PDF.",
      challenges:
        "Menjamin data absensi tidak hilang saat offline dan tetap konsisten setelah sync, termasuk isolasi kegagalan lewat Dead Letter Queue.",
      lessonsLearned:
        "Offline-first dan penguncian rekap lebih krusial daripada fitur visual tambahan untuk sistem absensi sekolah.",
      impact: [
        { label: "Keandalan", value: "Sinkronisasi absensi offline-first" },
        { label: "Pelaporan", value: "Ekspor PDF siap cetak" },
      ],
      duration: "Jan 2026 - Feb 2026",
      team: { size: 1, role: "Solo Fullstack" },
      links: {
        live: "https://absensi-internal.web.app/",
        github: "https://github.com/Ndaru244/sistem-absensi-firebase",
        figma: null,
      },
      sections: [
        {
          id: "key-modules",
          title: "Modul Utama",
          type: "list",
          layout: "grid",
          items: [
            {
              label: "Absensi Harian",
              value:
                "Input kehadiran per kelas (Hadir/Sakit/Izin/Alpa), auto-save draf, dan penguncian rekap untuk mencegah perubahan retrospektif.",
            },
            {
              label: "Akses RBAC",
              value:
                "Peran Super Admin, Admin/Guru Piket, Guru, dan Viewer dengan otorisasi kelas melalui kelas_ids serta verifikasi user baru.",
            },
            {
              label: "Laporan PDF",
              value:
                "Laporan harian dan rekap bulanan via jsPDF/AutoTable dengan kop surat dinamis dan kolom tanda tangan Kepala Sekolah.",
            },
          ],
        },
        {
          id: "tech-architecture",
          title: "Arsitektur",
          type: "grid",
          layout: "grid",
          items: [
            {
              label: "Frontend",
              value:
                "• HTML5 + Vanilla JS (ES6 modular)\n• Tailwind CSS (local build)\n• Lucide Icons + Chart.js",
            },
            {
              label: "Data & Auth",
              value:
                "• Firebase Auth (Google + Email/Password)\n• Cloud Firestore\n• Firebase Storage / Hosting",
            },
            {
              label: "Keandalan Offline",
              value:
                "• LocalStorage drafts\n• Sync Queue + DLQ (retry 3x)\n• Service Worker + BroadcastChannel",
            },
          ],
        },
      ],
      techStack: [
        tech("Firebase", "firebase"),
        tech("Firestore", "firestore"),
        tech("JavaScript", "javascript"),
        tech("Tailwind CSS", "tailwind"),
        tech("Chart.js", "chartjs"),
        tech("jsPDF", "jspdf"),
      ],
      thumbnail: "/assets/img/preview/E-Absensi-Login.webp",
      gallery: [
        "/assets/img/preview/E-Absensi-Login.webp",
        "/assets/img/preview/E-Absensi-Dashboard.webp",
        "/assets/img/preview/E-Absensi-Attendance.webp",
        "/assets/img/preview/E-Absensi-Monthly.webp",
        "/assets/img/preview/E-Absensi-Admin.webp",
      ],
    },
  },
  {
    id: "sadulas",
    data: {
      id: "sadulas",
      title: "Sadulas",
      industry: "Education",
      platform: "Web",
      discipline: "Fullstack",
      client: "SDN Sunter Agung 12 PG",
      role: "Web Developer",
      status: "Live",
      summary:
        "Web Developer: Mengganti arsip surat kertas dan buku klapper dengan sistem persuratan digital dan portal publik sekolah.",
      order: 3,
      featured: true,
      overview: {
        title: "Ringkasan",
        description:
          "Sadulas adalah platform sistem sekolah (Laravel + Inertia + React) dengan core CMS, surat, master siswa, situs publik, Absensi terintegrasi, dan SPJ / Ekskul Report (wizard, index absensi, DOCX).",
      },
      problem:
        "Sekolah butuh SIS terpadu yang reusable, absensi terintegrasi, dan pelaporan SPJ ekskul dalam satu codebase.",
      research:
        "Port kebutuhan SIS ke arsitektur multi-modul; mapping peran admin/TU/guru/pelatih dan alur SPJ ekskul (jurnal, absensi, dokumentasi, DOCX).",
      constraints:
        "Satu codebase Laravel dengan Absensi & SPJ built-in; deploy shared hosting / Hostinger.",
      solution:
        "Membangun ulang Sadulas di Laravel + Inertia + React: core SIS, Absensi terintegrasi, dan SPJ Ekskul Report (wizard + DOCX) dalam satu produk.",
      engineeringDecision:
        "Inertia + React untuk admin UX; Absensi & SPJ sebagai modul produk; MySQL sebagai source of truth per instalasi.",
      responsibilities:
        "Architecture platform, port fitur core, modul Absensi & SPJ, auth/RBAC, design system, dan deploy pipeline.",
      challenges:
        "Menyatukan CMS, absensi, dan SPJ ekskul dalam satu stack tanpa membebani UX staf non-teknis.",
      lessonsLearned:
        "Codebase modular lebih scalable untuk multi-sekolah daripada fork per klien.",
      impact: [
        { label: "Platform", value: "Satu SIS multi-modul" },
        { label: "Baru", value: "SPJ Ekskul Report + DOCX" },
      ],
      duration: "Des 2025 - sekarang",
      team: { size: 1, role: "Solo Fullstack" },
      links: {
        live: "https://sdnsunteragung12pg.sch.id/",
        github: "https://github.com/Ndaru244/sistem-sekolah/tree/sadulas",
        figma: null,
      },
      sections: [
        {
          id: "core-modules",
          title: "Modul Inti",
          type: "list",
          layout: "grid",
          items: [
            {
              label: "Portal & CMS",
              value:
                "Situs publik, manajemen halaman, artikel, profil, auth/roles, dan dashboard admin.",
            },
            {
              label: "Surat & Klapper",
              value:
                "Persuratan masuk/keluar dan master data siswa (Klapper) dalam satu admin shell.",
            },
            {
              label: "Absensi",
              value:
                "Input harian H/S/I/A, kunci rekap, akses per kelas, dan export PDF dalam modul terintegrasi.",
            },
            {
              label: "SPJ / Ekskul Report",
              value:
                "Wizard SPJ ekskul (metadata, jurnal, index absensi, dokumentasi), lock, trash, activity log, dan generate DOCX.",
            },
          ],
        },
        {
          id: "tech-architecture",
          title: "Arsitektur",
          type: "grid",
          layout: "grid",
          items: [
            {
              label: "Teknologi",
              value:
                "• Laravel + Inertia\n• React + Tailwind + Vite\n• MySQL",
            },
            {
              label: "Produk modular",
              value:
                "• Core SIS + Absensi + SPJ\n• Modular per instalasi sekolah\n• Deploy Hostinger / shared hosting",
            },
          ],
        },
      ],
      techStack: [
        tech("Laravel", "laravel"),
        tech("Inertia", "inertia"),
        tech("React", "react"),
        tech("Tailwind CSS", "tailwind"),
        tech("MySQL", "mysql"),
        tech("Vite", "vite"),
      ],
      thumbnail: "/assets/img/preview/Sadulas-Public.webp",
      gallery: [
        "/assets/img/preview/Sadulas-Public.webp",
        "/assets/img/preview/Sadulas-Dashboard.webp",
        "/assets/img/preview/Sadulas-Klapper.webp",
        "/assets/img/preview/Sadulas-SuratKeluar.webp",
        "/assets/img/preview/Sadulas-SuratMasuk.webp",
      ],
    },
  },
  {
    id: "solvera-revamp",
    data: {
      id: "solvera-revamp",
      title: "Solvera Corporate Revamp",
      industry: "Technology",
      platform: "Web",
      discipline: "UI/UX",
      client: "Solvera Global Teknologi",
      role: "UI/UX Designer",
      status: "Completed",
      summary:
        "UI/UX Designer: Memodernisasi situs korporat yang usang dengan navigasi layanan yang lebih jelas dan style guide Figma siap handoff.",
      order: 4,
      featured: true,
      overview: {
        title: "Ringkasan Proyek",
        description:
          "Audit heuristik UI solvera.id, revamp komponen dan grid responsif, style guide Figma, serta handoff ke developer eksternal (Okt–Des 2025).",
      },
      problem:
        "Website korporat terasa usang, inkonsisten secara visual, dan sulit menavigasi layanan utama.",
      research:
        "Heuristic evaluation, audit tipografi/navigasi, dan moodboarding arah visual profesional.",
      constraints:
        "Handoff ke developer eksternal, brand guideline yang masih longgar, dan timeline 3 bulan.",
      solution:
        "Revamp komponen UI, grid responsif, high-fidelity mockup, style guide, dan dokumentasi handoff Figma.",
      engineeringDecision:
        "Komponen-first design system ringan agar mudah diimplementasikan tanpa over-engineering.",
      responsibilities:
        "Audit UX, visual revamp, component library, handoff docs, Design QA.",
      challenges:
        "Menyeimbangkan modernitas visual dengan kepercayaan brand B2B.",
      lessonsLearned:
        "Dokumentasi handoff yang jelas mengurangi friction implementasi jauh lebih efektif daripada mockup saja.",
      impact: [
        { label: "Identitas", value: "Komponen UI korporat diperbarui" },
        { label: "Handoff", value: "Style guide Figma terdokumentasi" },
      ],
      duration: "Okt 2025 - Des 2025",
      team: { size: 2, role: "UI/UX Designer" },
      links: {
        live: "https://solvera.id",
        figma: null,
        github: null,
      },
      sections: [
        {
          id: "design-process",
          title: "Proses Desain",
          type: "timeline",
          layout: "timeline",
          items: [
            {
              label: "Evaluasi Heuristik & Audit",
              badge: "Okt 2025",
              value:
                "• Evaluasi heuristik desain lama.\n• Identifikasi inkonsistensi navigasi & tipografi.\n• Moodboard arah visual baru.",
            },
            {
              label: "Revamp Visual & Komponen",
              badge: "Nov 2025",
              value:
                "• Redesign buttons, cards, inputs.\n• Grid sistem responsif.\n• Hi-fi mockup halaman utama & layanan.",
            },
            {
              label: "Handoff & Dokumentasi",
              badge: "Des 2025",
              value:
                "• Design handoff Figma.\n• Style guide warna & tipografi.\n• Design QA implementasi.",
            },
          ],
        },
      ],
      techStack: [
        tech("Figma", "figma"),
        tech("Design System", "design-system"),
        tech("Prototyping", "prototyping"),
        tech("Heuristic Evaluation", "research"),
        tech("Responsive Design", "responsive"),
      ],
      thumbnail: "/assets/img/preview/solvera.webp",
      gallery: [
        "/assets/img/preview/solvera-preview1.webp",
        "/assets/img/preview/solvera-preview2.webp",
        "/assets/img/preview/solvera-preview3.webp",
        "/assets/img/preview/solvera-userflow.webp",
      ],
    },
  },
  {
    id: "sialam-app",
    data: {
      id: "sialam-app",
      title: "SIALAM App",
      industry: "Outdoor / Tourism",
      platform: "Mobile",
      discipline: "UI/UX",
      client: "Bhinneka Alam Nusantara",
      role: "UI/UX Designer",
      status: "Completed",
      summary:
        "UI/UX Designer: Menyederhanakan pendaftaran pendakian yang terpecah menjadi profil tim terpadu; task completion naik 25%.",
      order: 5,
      featured: true,
      overview: {
        title: "Ringkasan",
        description:
          "SIALAM merupakan aplikasi pendaftaran pendakian gunung yang mempermudah proses administrasi bagi pendaki dan pengelola. Pengguna dapat membuat dan mengelola regu pendakian, termasuk menambahkan anggota via undangan tanpa input data manual.",
      },
      problem:
        "Pendaftaran pendakian terpecah antara proses manual dan sistem lama, memberatkan admin dan pendaki.",
      research:
        "Requirement gathering dengan PO & BA; validasi konsep via high-fidelity prototype.",
      constraints:
        "Ekosistem mobile-first, design system reusable, dan handoff ke beberapa developer.",
      solution:
        "Design system + prototype alur regu/undangan, ekspansi ke landing web, dan dokumentasi handoff.",
      engineeringDecision:
        "Komponen reusable dan token visual agar desain tetap konsisten saat scale ke web.",
      responsibilities:
        "Discovery, design system, prototype, web landing, Design QA.",
      challenges:
        "Menjaga konsistensi visual selama iterasi panjang (2022–2024).",
      lessonsLearned:
        "Refactor design system lebih awal menghemat biaya iterasi di fase scale.",
      impact: [
        { label: "Usability", value: "+25% penyelesaian tugas" },
        { label: "Sistem", value: "Design system Figma reusable" },
      ],
      duration: "Sep 2022 - Okt 2024",
      team: { size: 4, role: "UI/UX Designer" },
      links: { live: null, github: null, figma: null },
      sections: [
        {
          id: "roadmap",
          title: "Tahapan Pengembangan",
          type: "timeline",
          layout: "timeline",
          items: [
            {
              label: "Fase 1: Riset & Strategi",
              badge: "Sep 2022 - Mei 2023",
              value:
                "• Requirement gathering.\n• Design system & guidelines.\n• High-fidelity prototype.",
            },
            {
              label: "Fase 2: Ekosistem Web",
              badge: "Mei 2023 - Jul 2023",
              value:
                "• Landing page design.\n• Design handoff docs.\n• Design QA.",
            },
            {
              label: "Fase 3: Iterasi & Skala",
              badge: "Sep 2023 - Jul 2024",
              value:
                "• Design system refactor.\n• UX improvements from test samples.\n• Navigation optimization.",
            },
          ],
        },
      ],
      techStack: [
        tech("Figma", "figma"),
        tech("Design System", "design-system"),
        tech("Prototyping", "prototyping"),
        tech("Mobile Apps", "mobile"),
      ],
      thumbnail: "/assets/img/preview/Sialam.webp",
      gallery: [
        "/assets/img/preview/Sialam-Preview-Flow.webp",
        "/assets/img/preview/Sialam-Preview-Product.webp",
      ],
    },
  },
  {
    id: "omhut-parkopi",
    data: {
      id: "omhut-parkopi",
      title: "Omhut Parkopi",
      industry: "Food & Beverage",
      platform: "Web",
      discipline: "Fullstack",
      client: "Omhut Parkopi",
      role: "Web Developer",
      status: "Completed",
      summary:
        "Web Developer: Mengganti pencatatan pesanan manual kafe dengan POS web, pemetaan stok bahan baku, dan struk thermal.",
      order: 6,
      featured: true,
      overview: {
        title: "Konteks Proyek",
        description:
          "Kiosk self-service berbasis web (PHP/CodeIgniter 3) untuk menu, cart AJAX, tracking pesanan, dan sinkronisasi stok.",
      },
      problem:
        "Antrian fisik dan pencatatan stok manual memperlambat layanan kedai.",
      research:
        "Observasi alur kasir & dapur; mapping kebutuhan menu, cart, dan status pesanan.",
      constraints:
        "Legacy PHP 7.4 / CodeIgniter 3, kebutuhan kiosk browser-based.",
      solution:
        "Self-service digital menu, cart async, order tracking, dan admin dashboard.",
      engineeringDecision:
        "AJAX-driven cart/order status untuk respons cepat tanpa SPA penuh.",
      responsibilities: "Fullstack implementation, admin modules, deployment.",
      challenges: "Menjaga UX kiosk sederhana di atas stack legacy.",
      lessonsLearned:
        "Optimasi alur pesan lebih berdampak daripada rewrite stack di fase awal.",
      impact: [
        { label: "Pemesanan", value: "Self-service kiosk (browser)" },
        { label: "Stok", value: "Sinkronisasi stok real-time" },
      ],
      duration: "4 bulan",
      team: { size: 1, role: "Solo Developer" },
      links: {
        github: "https://github.com/Ndaru244/omhut",
        live: null,
      },
      sections: [
        {
          id: "architecture",
          title: "Arsitektur Teknis",
          type: "grid",
          layout: "grid",
          items: [
            {
              label: "Core Stack",
              value:
                "• Language: PHP 7.4\n• Framework: CodeIgniter 3 MVC\n• Database: MySQL",
            },
            {
              label: "Frontend Engineering",
              value:
                "• Bootstrap 4\n• jQuery / AJAX\n• Custom CSS3 Variables",
            },
            {
              label: "Fitur Utama",
              value:
                "• Self-Service Digital Menu\n• Real-time Shopping Cart\n• Order Status Tracking\n• Admin Dashboard",
            },
          ],
        },
      ],
      techStack: [
        tech("PHP", "php"),
        tech("CodeIgniter", "codeigniter"),
        tech("MySQL", "mysql"),
        tech("Javascript (AJAX)", "javascript"),
      ],
      thumbnail: "/assets/img/preview/Omhut.webp",
      gallery: [
        "/assets/img/preview/Omhut.webp",
        "/assets/img/preview/Omhut-Preview-1.webp",
        "/assets/img/preview/Omhut-Preview-2.webp",
      ],
    },
  },
  {
    id: "crooked-indonesia",
    data: {
      id: "crooked-indonesia",
      title: "Crooked Indonesia",
      industry: "Fashion",
      platform: "Web",
      discipline: "Backend",
      client: "Crooked Indonesia",
      role: "Web Developer",
      status: "Archived",
      summary:
        "Web Developer: Membangun backend relasional dan logika katalog untuk menopang toko e-commerce fashion saat lonjakan trafik.",
      order: 7,
      featured: true,
      overview: {
        title: "Ringkasan Proyek",
        description:
          "Backend katalog PHP/CodeIgniter untuk inventaris dinamis, filter produk, dan API ke frontend (kontrak 6 bulan).",
      },
      problem:
        "Katalog produk tumbuh cepat tanpa fondasi backend yang efisien untuk filter dan inventaris.",
      research:
        "Sinkronisasi struktur data desain dengan kebutuhan frontend dan IA navigasi katalog.",
      constraints: "Kontrak 6 bulan, PHP/CodeIgniter, zero-downtime expectation.",
      solution:
        "Skema relasional + server logic untuk query produk cepat dan admin inventaris.",
      engineeringDecision:
        "Memprioritaskan query performance dan maintenance rutin dibanding fitur visual baru.",
      responsibilities: "Backend architecture, design sync, monitoring & patches.",
      challenges: "Menjaga uptime sambil mengiterasi inventaris dinamis.",
      lessonsLearned:
        "Spesifikasi komponen siap implementasi mempercepat kerja frontend.",
      impact: [
        { label: "Uptime", value: "Tanpa downtime kritis" },
        { label: "Durasi", value: "Kontrak 6 bulan" },
      ],
      duration: "Mar 2022 - Agu 2022",
      team: { size: 3, role: "Web Developer Intern" },
      links: {
        github: "https://github.com/Ndaru244/crooked",
        live: null,
      },
      sections: [
        {
          id: "highlights",
          title: "Sorotan Pengembangan",
          type: "list",
          layout: "single",
          items: [
            {
              label: "Arsitektur Backend",
              badge: "Kontrak 6 Bulan",
              value:
                "Merancang skema database relasional dan logic server-side untuk performa query produk.",
            },
            {
              label: "Sinkronisasi Desain Teknis",
              value:
                "• Sinkronisasi struktur data desain dengan Frontend.\n• Spesifikasi komponen & aset siap implementasi.\n• IA selaras dengan navigasi aplikasi.",
            },
            {
              label: "Pemeliharaan Sistem",
              value:
                "Monitoring server, patch keamanan, dan optimasi database selama kontrak aktif.",
            },
          ],
        },
      ],
      techStack: [
        tech("PHP", "php"),
        tech("CodeIgniter", "codeigniter"),
        tech("MySQL", "mysql"),
      ],
      thumbnail: "/assets/img/preview/crooked-1.webp",
      gallery: [
        "/assets/img/preview/crooked-1.webp",
        "/assets/img/preview/crooked-2.webp",
        "/assets/img/preview/crooked-3.webp",
        "/assets/img/preview/crooked-admin-1.webp",
      ],
    },
  },
  {
    id: "konter-print-helper",
    data: {
      id: "konter-print-helper",
      title: "Konter Print Helper",
      industry: "Retail / PPOB",
      platform: "Mobile",
      discipline: "Fullstack",
      client: "PPOB & Counter Owners",
      role: "Lead Developer & UI/UX Designer",
      status: "Live",
      summary:
        "Lead Developer & UI/UX: Memangkas ketik ulang struk konter dengan OCR ML Kit, editor cepat, dan cetak Bluetooth ESC/POS 58/80mm.",
      order: 8,
      featured: true,
      overview: {
        title: "Ringkasan Proyek",
        description:
          "Aplikasi utilitas untuk pemilik konter pulsa/PPOB yang mengekstrak data dari screenshot e-wallet via OCR dan memformat ulang ke layout thermal 58mm yang padat dan hemat kertas.",
      },
      problem:
        "Cetak struk dari screenshot e-wallet menghasilkan output blur dan boros kertas.",
      research:
        "Analisis bukti transaksi DANA/GoPay/SeaBank dan pola field yang dibutuhkan kasir.",
      constraints:
        "Flutter mobile, Bluetooth thermal printers, Android share intent integration.",
      solution:
        "OCR ML Kit + auto-parser + editable struk + ESC/POS Bluetooth printing.",
      engineeringDecision:
        "Method Channel untuk Share Intent native; Provider untuk state management ringan.",
      responsibilities: "Product design, Flutter engineering, hardware integration.",
      challenges:
        "Akurasi parser lintas format screenshot dan kompatibilitas printer Bluetooth.",
      lessonsLearned:
        "Editable correction layer sebelum print sangat krusial untuk kepercayaan user operasional.",
      impact: [
        { label: "Cetak", value: "Struk thermal lebih tajam" },
        { label: "Kertas", value: "Layout 58/80mm dioptimalkan" },
      ],
      duration: "Berjalan",
      team: { size: 1, role: "Lead Developer & Designer" },
      links: {
        github: "https://github.com/Ndaru244/konter-print-helper",
        live: null,
      },
      sections: [
        {
          id: "path",
          title: "Jalur Pengembangan",
          type: "grid",
          layout: "grid",
          items: [
            {
              label: "OCR & Parser Engine",
              badge: "Fase 1",
              value:
                "• Google ML Kit OCR.\n• Auto-parser nominal/penerima.\n• Editable struk sebelum cetak.",
            },
            {
              label: "Integrasi Native & Hardware",
              badge: "Fase 2",
              value:
                "• Android Share Intent via Method Channel.\n• Bluetooth ESC/POS.\n• Layout 58mm & 80mm.",
            },
          ],
        },
      ],
      techStack: [
        tech("Flutter", "flutter"),
        tech("Dart", "dart"),
        tech("Google ML Kit", "mlkit"),
        tech("Android Method Channel", "android"),
        tech("Bluetooth ESC/POS", "bluetooth"),
        tech("Provider", "provider"),
      ],
      thumbnail: "/assets/img/preview/konter-print.webp",
      gallery: [
        "/assets/img/preview/home.webp",
        "/assets/img/preview/scan.webp",
        "/assets/img/preview/setting.webp",
        "/assets/img/preview/preview.webp",
        "/assets/img/preview/hasil.webp",
      ],
    },
  },
];

const PROJECT_EN_TRANSLATIONS: Record<string, ProjectTranslation> = {
  "digiproc-hydro": {
    industry: "Energy / Procurement",
    platform: "Web",
    discipline: "Frontend",
    client: "Pertamina Patra Niaga",
    status: "Completed",
    summary:
      "Frontend Developer: Unified 6 complex multi-bidder procurement workflows with a shared domain kernel and 3-layer dynamic RBAC.",
    overview: {
      title: "Project Overview",
      description:
        "HYROC (DigiProc Hydro) is an enterprise hydrocarbon e-procurement platform for PT Pertamina Patra Niaga (Gasoline, Avtur, HSD, LPG), delivered through PT Tarung Bersama Teknologi. Primary contribution: core Tender Opening, Invitation, Offer, Tender Evaluation, Improvement & Clarification, Negotiation modules, a shared offer-domain kernel, and menu-driven dynamic RBAC.",
    },
    problem:
      "Non-crude procurement spans internal committees (OIDC IDAMAN) and external partners (credential login + MFA) with multi-variant pricing rules, two-way clarification, and timed negotiation that must stay consistent across modules without circular dependencies.",
    research:
      "Mapped the end-to-end cycle: public portal and partner onboarding, tender preparation, opening/HPS/freight/invitation/offer, evaluation with clarification/improvement, buyer–supplier negotiation, then awarding plus master data/admin.",
    constraints:
      "React 19 + CRA/CRACO, multi-base runtime API config, multi-bidder data isolation, ESLint page boundaries, and enterprise security (OIDC, MFA).",
    solution:
      "Shipped end-to-end procurement UI, extracted a shared offer-domain kernel, built a real-time negotiation room (Gasoline dual-line, LPG multi-ratio, chat, financial-impact ranking), and migrated authorization to dynamic menu-based RBAC.",
    engineeringDecision:
      "Offer rules live in one shared domain with lint-enforced import boundaries. A permission context controls access, Jest covers the calculation logic, and API config is read at container start.",
    responsibilities:
      "Frontend engineering for core procurement modules, shared domain + unit tests, RBAC & Menu Management, dashboard/auth polish, and Excel/PDF/DOCX exports for evaluation and negotiation.",
    challenges:
      "Keeping business rules consistent across 4+ modules, isolating multi-bidder payloads (camelCase/PascalCase), 2-decimal Alpha precision with English word readouts, and dual-line negotiation batching with transient-error retries.",
    lessonsLearned:
      "A domain kernel plus lint boundaries prevents duplication and circular imports more effectively than letting pages import each other in a large enterprise app.",
    impact: [
      { label: "Core Modules", value: "6 procurement workflows" },
      { label: "AuthZ", value: "3-layer dynamic RBAC" },
      { label: "Tests", value: "Jest domain + Playwright RBAC" },
    ],
    duration: "Jun 2026 - Dec 5, 2026",
    team: { size: 4, role: "Frontend Developer" },
    sections: [
      {
        id: "key-modules",
        title: "Frontend Modules",
        type: "list",
        layout: "grid",
        items: [
          {
            label: "Tender Opening & Invitation",
            value:
              "Committee pre-offer setup (Proposal Validity, Request HPS, DMUT invites, freight) and Accept/Decline invitation portal for Registered Suppliers.",
          },
          {
            label: "Offer & Evaluation",
            value:
              "Multi-variant Alpha input (Dyed/Undyed, FOB Origin, LPG cargo ratio), counter-terms, isolated multi-bidder evaluation, Agree & Lock clarification, and lock gates before negotiation selection.",
          },
          {
            label: "Negotiation & Foundation",
            value:
              "Timed buyer/supplier price room, dual-line batching, floating chat, financial-impact ranking, shared offer-domain kernel, and Menu Management RBAC.",
          },
        ],
      },
      {
        id: "tech-architecture",
        title: "Frontend Architecture",
        type: "grid",
        layout: "grid",
        items: [
          {
            label: "Core Stack",
            value: "React 19, CRA + CRACO, Redux Toolkit, and React Router v7.",
          },
          {
            label: "Domain & AuthZ",
            value:
              "Shared offer domain, permission context, and OIDC IDAMAN + MFA.",
          },
          {
            label: "Quality & Delivery",
            value:
              "Jest + Playwright RBAC, and Docker / Nginx / Azure.",
          },
        ],
      },
    ],
  },
  arcore: {
    industry: "Mining / Offshore",
    platform: "Web",
    discipline: "Frontend",
    client: "Arsari Tambang",
    status: "Completed",
    summary:
      "Frontend Developer: Standardized offshore, cost, and equipment reporting workflows across modules with Next.js and Redux Toolkit.",
    overview: {
      title: "Project Overview",
      description:
        "ArCore is an enterprise operations platform for client Arsari Tambang, delivered through PT Tarung Bersama Teknologi as IT vendor/consultant. Frontend contribution: UI for Data Offshore, Production & Cost, and Timesheet & Equipment with Next.js 16, React 19, and TypeScript.",
    },
    problem:
      "Client operations users needed consistent, easy-to-use interfaces for field reporting, cost views, and equipment workflows across many module pages.",
    research:
      "Mapped UI requirements with the Tarung team and client stakeholders for forms, tables, filters, and dashboards across Data Offshore, Production & Cost, and Equipment Timesheet.",
    constraints:
      "Many UI modules in one enterprise app, complex cross-page state, and a need for reusable table, form, and chart components.",
    solution:
      "Built a Next.js 16 enterprise frontend with modular UI components, Redux Toolkit state management, and interactive visualization dashboards for core operational modules.",
    engineeringDecision:
      "Used Next.js App Router with Redux Toolkit for global UI state, Axios for data fetching, and ApexCharts/ECharts for dashboard visualization.",
    responsibilities:
      "Frontend engineering for module pages, table and form components, state management, and dashboard visualization.",
    challenges:
      "Keeping UX consistency and UI performance while combining many operational flows in one frontend application.",
    lessonsLearned:
      "Clear UI module structure has more impact than visual extras in enterprise frontend delivery.",
    impact: [
      { label: "UI Modules", value: "Offshore, Cost, Equipment" },
      { label: "Stack", value: "Next.js + Redux Toolkit" },
    ],
    duration: "Jan 2026 - Apr 2026",
    team: { size: 4, role: "Frontend Developer" },
    sections: [
      {
        id: "key-modules",
        title: "Frontend Modules",
        type: "list",
        layout: "grid",
        items: [
          {
            label: "Data Offshore UI",
            value:
              "Forms and reporting UI for LKH, LKS, and LPS, including coordinates, weather, and vessel fields for maritime/survey teams.",
          },
          {
            label: "Production & Cost UI",
            value:
              "Monitoring pages for production and cost: throughput tables, fuel/electricity usage, currency adjustments, and cost-code views.",
          },
          {
            label: "Timesheet & Equipment UI",
            value:
              "Operator timesheet and heavy-equipment status interfaces, including downtime views by reason code and equipment group.",
          },
        ],
      },
      {
        id: "tech-architecture",
        title: "Frontend Architecture",
        type: "grid",
        layout: "grid",
        items: [
          {
            label: "Core Stack",
            value: "Next.js 16 (App Router), React 19, and TypeScript.",
          },
          {
            label: "UI State & Data Fetching",
            value: "Redux Toolkit/Persist, Axios, and TanStack Table.",
          },
          {
            label: "UI & Visualization",
            value:
              "Bootstrap 5/Reactstrap, ApexCharts/ECharts, and Remix/Feather icons.",
          },
        ],
      },
    ],
  },
  "e-absensi": {
    industry: "Education",
    platform: "Web",
    discipline: "Full-stack",
    status: "Completed",
    summary:
      "Web Developer: Replaced fragile manual attendance on unstable networks with offline-first sync and print-ready PDF exports.",
    overview: {
      title: "Project Overview",
      description:
        "E-Absensi is an attendance module for Sadulas that digitizes student attendance for SDN Sunter Agung 12 PG (Jan–Feb 2026), with an offline-first approach, RBAC, and print-ready PDF reports.",
    },
    problem:
      "Attendance recording and monthly summaries were fragile on unstable networks, slow when done manually, and vulnerable to edits after lock.",
    research:
      "Mapped teacher, admin, and principal workflows for daily input, attendance locking, class-scoped permissions, and official letterheaded PDF reports.",
    constraints:
      "Must work offline, stay lightweight without a heavy framework, support multiple roles, and ship to Firebase Hosting.",
    solution:
      "Shipped an offline-first web attendance app with LocalStorage drafts, sync queue + DLQ, multi-tier RBAC, Chart.js stats, and jsPDF daily/monthly reports.",
    engineeringDecision:
      "Used modular Vanilla JS with a local Tailwind build for a small footprint, Firebase Auth/Firestore for realtime data, and Service Worker + BroadcastChannel for offline and multi-tab reliability.",
    responsibilities:
      "Product/UI flows, offline sync architecture, RBAC, teacher/admin modules, and PDF report generation.",
    challenges:
      "Keeping attendance data durable while offline and consistent after sync, including failure isolation through a Dead Letter Queue.",
    lessonsLearned:
      "Offline-first design and attendance locking matter more than extra visuals for school attendance systems.",
    impact: [
      { label: "Reliability", value: "Offline-first attendance sync" },
      { label: "Reporting", value: "Print-ready PDF exports" },
    ],
    duration: "Jan 2026 - Feb 2026",
    team: { size: 1, role: "Solo Full-stack Developer" },
    sections: [
      {
        id: "key-modules",
        title: "Key Modules",
        type: "list",
        layout: "grid",
        items: [
          {
            label: "Daily Attendance",
            value:
              "Per-class attendance input, realtime draft autosave, and lock controls to prevent retrospective edits.",
          },
          {
            label: "RBAC Access",
            value:
              "Super Admin, Admin/Duty Teacher, Teacher, and Viewer roles with class-scoped access per class.",
          },
          {
            label: "PDF Reports",
            value:
              "Daily and monthly PDF reports via jsPDF/AutoTable with dynamic letterhead and principal signature fields.",
          },
        ],
      },
      {
        id: "tech-architecture",
        title: "Architecture",
        type: "grid",
        layout: "grid",
        items: [
          {
            label: "Frontend",
            value: "HTML5, modular Vanilla JS, Tailwind CSS, Lucide Icons, and Chart.js.",
          },
          {
            label: "Data & Auth",
            value: "Firebase Auth, Cloud Firestore, Storage, and Hosting.",
          },
          {
            label: "Offline Reliability",
            value: "LocalStorage drafts, Sync Queue + DLQ, Service Worker, and BroadcastChannel.",
          },
        ],
      },
    ],
  },
  sadulas: {
    industry: "Education",
    platform: "Web",
    discipline: "Full-stack",
    status: "Live",
    summary:
      "Web Developer: Replaced paper letter logs and student register books (klapper) with digital correspondence tracking and a public school portal.",
    overview: {
      title: "Executive Summary",
      description:
        "Sadulas is a Laravel + Inertia + React school platform with a public site, CMS, correspondence, student master data, integrated attendance, and extracurricular accountability reports, known as SPJ (wizard, attendance index, DOCX).",
    },
    problem:
      "Schools need a reusable SIS with integrated attendance and extracurricular accountability (SPJ) reporting in one codebase.",
    research:
      "Ported SIS needs into a multi-module architecture; mapped admin/TU/teacher/coach roles and the extracurricular SPJ flow (journal, attendance index, documentation, DOCX).",
    constraints:
      "One Laravel codebase with attendance and SPJ built in; shared hosting / Hostinger deploy.",
    solution:
      "Rebuilt Sadulas on Laravel + Inertia + React: core SIS, integrated attendance, and SPJ extracurricular reports (wizard + DOCX) in one product.",
    engineeringDecision:
      "Inertia + React for modern admin UX; Attendance and SPJ as product modules; MySQL as the source of truth per install.",
    responsibilities:
      "Platform architecture, core feature port, attendance and SPJ modules, auth/RBAC, design system, and deploy pipeline.",
    challenges:
      "Unifying CMS, attendance, and extracurricular SPJ in one stack without overloading non-technical staff UX.",
    lessonsLearned:
      "A modular codebase scales better for multi-school installs than per-client forks.",
    impact: [
      { label: "Platform", value: "One multi-module SIS" },
      { label: "New", value: "SPJ reports + DOCX" },
    ],
    duration: "Dec 2025 - Ongoing",
    team: { size: 1, role: "Solo Full-stack Developer" },
    sections: [
      {
        id: "core-modules",
        title: "Core Modules",
        type: "list",
        layout: "grid",
        items: [
          {
            label: "Portal & CMS",
            value: "Public site, pages, articles, profile, auth/roles, and admin dashboard.",
          },
          {
            label: "Letters & Student Register",
            value: "Incoming/outgoing correspondence and student master data in one admin shell.",
          },
          {
            label: "Attendance",
            value:
              "Daily H/S/I/A input, lock controls, class-scoped access, and PDF export in an integrated module.",
          },
          {
            label: "Extracurricular Reports (SPJ)",
            value:
              "Report wizard (metadata, journal, attendance index, documentation), lock, trash, activity log, and DOCX export.",
          },
        ],
      },
      {
        id: "tech-architecture",
        title: "Architecture",
        type: "grid",
        layout: "grid",
        items: [
          {
            label: "Stack",
            value: "Laravel + Inertia, React + Tailwind + Vite, and MySQL.",
          },
          {
            label: "Modular product",
            value:
              "Core SIS, attendance, and SPJ; modular per school install; Hostinger / shared hosting deploy.",
          },
        ],
      },
    ],
  },
  "solvera-revamp": {
    industry: "Technology",
    platform: "Web",
    discipline: "UI/UX",
    status: "Completed",
    summary:
      "UI/UX Designer: Modernized a dated corporate site with clearer service navigation and a Figma style guide ready for handoff.",
    overview: {
      title: "Project Overview",
      description:
        "Heuristic audit of the legacy solvera.id UI, component and responsive-grid revamp, Figma style guide, and handoff to an external dev team (Oct–Dec 2025).",
    },
    problem:
      "The corporate website felt dated, visually inconsistent, and made core services difficult to navigate.",
    research:
      "Heuristic evaluation, typography and navigation audits, and moodboarding for a professional visual direction.",
    constraints:
      "Handoff to an external development team, an evolving brand guideline, and a three-month timeline.",
    solution:
      "A refreshed component system, responsive grid, high-fidelity screens, style guide, and detailed Figma handoff.",
    engineeringDecision:
      "A lightweight component-first design system that developers could implement without unnecessary complexity.",
    responsibilities:
      "UX audit, visual redesign, component library, handoff documentation, and design QA.",
    challenges:
      "Balancing a modern visual direction with the trust expected from a B2B technology brand.",
    lessonsLearned:
      "Clear handoff documentation reduces implementation friction more effectively than mockups alone.",
    impact: [
      { label: "Identity", value: "Refreshed corporate UI components" },
      { label: "Handoff", value: "Documented Figma style guide" },
    ],
    duration: "Oct 2025 - Dec 2025",
    sections: [
      {
        id: "design-process",
        title: "Design Process",
        type: "timeline",
        layout: "timeline",
        items: [
          {
            label: "Heuristic Evaluation & Audit",
            badge: "Oct 2025",
            value: "Audited navigation, typography, consistency, and visual direction.",
          },
          {
            label: "Visual Redesign & Components",
            badge: "Nov 2025",
            value: "Redesigned core components, responsive grids, and high-fidelity pages.",
          },
          {
            label: "Handoff & Documentation",
            badge: "Dec 2025",
            value: "Prepared Figma handoff, style guidelines, and implementation QA.",
          },
        ],
      },
    ],
  },
  "sialam-app": {
    industry: "Outdoor / Tourism",
    platform: "Mobile",
    discipline: "UI/UX",
    status: "Completed",
    summary:
      "UI/UX Designer: Simplified fragmented climbing registration with reusable team profiles, lifting task completion by 25%.",
    overview: {
      title: "Executive Summary",
      description:
        "SIALAM simplifies mountain-climbing registration for hikers and operators. Users can create teams and invite verified members without repeatedly entering personal data.",
    },
    problem:
      "Climbing registration was fragmented between manual processes and a legacy system, burdening both administrators and hikers.",
    research:
      "Requirements gathering with the Product Owner and Business Analyst, followed by concept validation through high-fidelity prototypes.",
    constraints:
      "A mobile-first ecosystem, a reusable design system, and handoff across multiple developers.",
    solution:
      "A reusable design system and prototypes for team creation and invitations, extended to a supporting web landing page.",
    engineeringDecision:
      "Reusable components and visual tokens maintained consistency while scaling from mobile to web.",
    responsibilities:
      "Discovery, design system, prototyping, web landing design, handoff, and design QA.",
    challenges:
      "Maintaining visual consistency throughout a long product iteration cycle.",
    lessonsLearned:
      "Refactoring the design system early reduces iteration cost during later product work.",
    impact: [
      { label: "Usability", value: "25% better task completion" },
      { label: "System", value: "Reusable Figma design system" },
    ],
    duration: "Sep 2022 - Oct 2024",
    sections: [
      {
        id: "roadmap",
        title: "Development Roadmap",
        type: "timeline",
        layout: "timeline",
        items: [
          {
            label: "Discovery & Strategy",
            badge: "Sep 2022 - May 2023",
            value: "Requirements, design-system foundations, and high-fidelity prototypes.",
          },
          {
            label: "Web Ecosystem",
            badge: "May 2023 - Jul 2023",
            value: "Landing page, design handoff, and implementation QA.",
          },
          {
            label: "Iteration & Scale",
            badge: "Sep 2023 - Jul 2024",
            value: "Design-system refactor, usability improvements, and navigation optimization.",
          },
        ],
      },
    ],
  },
  "omhut-parkopi": {
    industry: "Food & Beverage",
    platform: "Web",
    discipline: "Full-stack",
    status: "Completed",
    summary:
      "Web Developer: Replaced manual cafe order tracking with a web POS, ingredient stock mapping, and thermal receipts.",
    overview: {
      title: "Project Context",
      description:
        "A browser-based self-service kiosk (PHP/CodeIgniter 3) for menu, AJAX cart, order tracking, and stock sync.",
    },
    problem:
      "Physical queues and manual stock tracking slowed down café service.",
    research:
      "Observed cashier and kitchen workflows and mapped requirements for menus, carts, and order status.",
    constraints:
      "Legacy PHP 7.4 and CodeIgniter 3 with a browser-based kiosk requirement.",
    solution:
      "A self-service menu, asynchronous cart, order tracking, and administration dashboard.",
    engineeringDecision:
      "AJAX-based cart and order updates delivered responsive behavior without the cost of a full SPA rewrite.",
    responsibilities: "Full-stack implementation, administration modules, and deployment.",
    challenges: "Keeping the kiosk flow simple while working with a legacy stack.",
    lessonsLearned:
      "Improving the ordering flow created more immediate value than rewriting the technology stack.",
    impact: [
      { label: "Ordering", value: "Self-service kiosk (browser)" },
      { label: "Stock", value: "Real-time stock sync" },
    ],
    duration: "4 Months",
    sections: [
      {
        id: "architecture",
        title: "Technical Architecture",
        type: "grid",
        layout: "grid",
        items: [
          {
            label: "Core Stack",
            value: "PHP 7.4, CodeIgniter 3 MVC, and MySQL.",
          },
          {
            label: "Frontend",
            value: "Bootstrap 4, jQuery/AJAX, and custom CSS variables.",
          },
          {
            label: "Key Features",
            value: "Digital menu, real-time cart, order tracking, and admin dashboard.",
          },
        ],
      },
    ],
  },
  "crooked-indonesia": {
    industry: "Fashion",
    platform: "Web",
    discipline: "Backend",
    status: "Archived",
    summary:
      "Web Developer: Built relational database architecture and catalog logic to keep a fashion storefront stable under traffic spikes.",
    overview: {
      title: "Project Overview",
      description:
        "PHP/CodeIgniter catalog backend for dynamic inventory, product filters, and frontend API integration (six-month contract).",
    },
    problem:
      "The product catalog grew without an efficient backend foundation for filtering and inventory.",
    research:
      "Aligned the design data structure with frontend requirements and catalog navigation.",
    constraints: "A six-month contract, PHP/CodeIgniter, and zero-downtime expectations.",
    solution:
      "A relational schema and server-side query layer for fast product lookup and inventory administration.",
    engineeringDecision:
      "Prioritized query performance and operational maintenance over non-essential visual features.",
    responsibilities: "Backend architecture, design synchronization, monitoring, and patches.",
    challenges: "Maintaining uptime while iterating on dynamic inventory.",
    lessonsLearned:
      "Implementation-ready component specs speed up frontend delivery.",
    impact: [
      { label: "Uptime", value: "Zero critical downtime" },
      { label: "Duration", value: "6-month contract" },
    ],
    duration: "Mar 2022 - Aug 2022",
    sections: [
      {
        id: "highlights",
        title: "Development Highlights",
        type: "list",
        layout: "single",
        items: [
          {
            label: "Backend Architecture",
            badge: "6 Months",
            value: "Designed relational schemas and server logic for fast product queries.",
          },
          {
            label: "Technical Design Sync",
            value: "Aligned data, implementation-ready assets, and information architecture.",
          },
          {
            label: "System Maintenance",
            value: "Server monitoring, security patches, and database optimization.",
          },
        ],
      },
    ],
  },
  "konter-print-helper": {
    industry: "Retail / PPOB",
    platform: "Mobile",
    discipline: "Full-stack",
    status: "Live",
    summary:
      "Lead Developer & UI/UX: Eliminated manual receipt retyping using ML Kit OCR, quick editing, and 58/80mm Bluetooth ESC/POS printing.",
    overview: {
      title: "Project Overview",
      description:
        "A utility app for mobile-counter and PPOB owners that extracts e-wallet transaction data with OCR and reformats it into compact, paper-efficient 58mm thermal receipts.",
    },
    problem:
      "Printing e-wallet screenshots produced blurry receipts and wasted thermal paper.",
    research:
      "Analyzed DANA, GoPay, and SeaBank transaction receipts and the fields cashiers need.",
    constraints:
      "Flutter mobile, Bluetooth thermal printers, and Android Share Intent integration.",
    solution:
      "ML Kit OCR, automatic parsing, editable receipts, and ESC/POS Bluetooth printing.",
    engineeringDecision:
      "Used a Method Channel for native Share Intent integration and Provider for lightweight state management.",
    responsibilities: "Product design, Flutter engineering, parser logic, and hardware integration.",
    challenges:
      "Maintaining parser accuracy across screenshot formats and Bluetooth printer models.",
    lessonsLearned:
      "An editable correction step before printing is essential for operational user trust.",
    impact: [
      { label: "Print", value: "Sharper receipts" },
      { label: "Paper", value: "Optimized 58/80mm layouts" },
    ],
    duration: "Ongoing",
    sections: [
      {
        id: "path",
        title: "Development Path",
        type: "grid",
        layout: "grid",
        items: [
          {
            label: "OCR & Parser Engine",
            badge: "Phase 1",
            value: "ML Kit OCR, automatic field parsing, and editable receipts.",
          },
          {
            label: "Native & Hardware Integration",
            badge: "Phase 2",
            value: "Android Share Intent, Bluetooth ESC/POS, and 58/80mm layouts.",
          },
        ],
      },
    ],
  },
};

const STATUS_ID: Record<string, string> = {
  Completed: "Selesai",
  Live: "Live",
  Archived: "Diarsipkan",
  "In Progress": "Berjalan",
};

const INDUSTRY_ID: Record<string, string> = {
  "Energy / Procurement": "Energi / Pengadaan",
  "Mining / Offshore": "Pertambangan / Offshore",
  Education: "Pendidikan",
  Technology: "Teknologi",
  "Outdoor / Tourism": "Alam Bebas / Pariwisata",
  "Food & Beverage": "Makanan & Minuman",
  Fashion: "Fesyen",
  "Retail / PPOB": "Ritel / PPOB",
};

const TRACK_SEED: Record<
  string,
  { tracks: ProjectTrack[]; canonicalTrack: ProjectTrack; slug?: string }
> = {
  "solvera-revamp": { tracks: ["design"], canonicalTrack: "design" },
  "sialam-app": { tracks: ["design"], canonicalTrack: "design" },
  "digiproc-hydro": {
    tracks: ["engineering"],
    canonicalTrack: "engineering",
    slug: "hyroc",
  },
  arcore: { tracks: ["engineering"], canonicalTrack: "engineering" },
  sadulas: { tracks: ["engineering"], canonicalTrack: "engineering" },
  "e-absensi": { tracks: ["engineering"], canonicalTrack: "engineering" },
  "omhut-parkopi": { tracks: ["engineering"], canonicalTrack: "engineering" },
  "crooked-indonesia": {
    tracks: ["engineering"],
    canonicalTrack: "engineering",
  },
  "konter-print-helper": {
    tracks: ["engineering"],
    canonicalTrack: "engineering",
  },
};

for (const project of PROJECTS_DATA) {
  const mapped = TRACK_SEED[project.id];
  if (mapped) {
    project.data.tracks = mapped.tracks;
    project.data.canonicalTrack = mapped.canonicalTrack;
    project.data.slug = mapped.slug || project.id;
  }
}

for (const project of PROJECTS_DATA) {
  const data = project.data;
  data.translations = {
    id: {
      title: data.title,
      industry: INDUSTRY_ID[data.industry] || data.industry,
      platform: data.platform,
      discipline: data.discipline,
      client: data.client,
      role: data.role,
      status: STATUS_ID[data.status] || data.status,
      summary: data.summary,
      overview: data.overview,
      sections: data.sections,
      problem: data.problem,
      research: data.research,
      constraints: data.constraints,
      solution: data.solution,
      engineeringDecision: data.engineeringDecision,
      responsibilities: data.responsibilities,
      challenges: data.challenges,
      lessonsLearned: data.lessonsLearned,
      impact: data.impact,
      duration: data.duration,
      team: data.team,
    },
    en: PROJECT_EN_TRANSLATIONS[project.id],
  };
}
