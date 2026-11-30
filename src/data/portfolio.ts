export type ProjectCategory = "Back-End" | "Full-Stack";

export type ProjectLink = {
  label: "GitHub" | "Live Demo";
  href: string;
};

export type Project = {
  id: string;
  title: string;
  category: ProjectCategory;
  description: string;
  architecture: string[];
  stack: string[];
  image: string;
  imageAlt: string;
  links: ProjectLink[];
};

export type ExperienceItem = {
  badge: string;
  title: string;
  org: string;
  period: string;
  highlights: string[];
};

export type EducationItem = {
  degree: string;
  school: string;
  period: string;
  note?: string;
};

export type CertificationItem = {
  title: string;
  issuer: string;
};

export type EngineeringFocusItem = {
  code: string;
  title: string;
  description: string;
};

export type TechGroup = {
  group: string;
  icon: "code" | "layers" | "database";
  items: string[];
};

export const siteConfig = {
  monogram: "MR.",
  brand: "mustofa.dev",
  name: "Mustofa Ramdan",
  role: "Back-End & Full-Stack Web Developer",
  statusBadge: "Open for collaboration",
  subheadline:
    "Back-End & Full-Stack Web Developer. Mahasiswa Sistem dan Teknologi Informasi UNJ yang fokus membangun RESTful API, arsitektur sistem yang skalabel, dan aplikasi web modern.",
  email: "mustofaramdan749@gmail.com",
  cvUrl: "/cv-mustofa-ramdan.pdf",
  socials: {
    github: "https://github.com/MustofaRamdan",
    linkedin: "https://www.linkedin.com/in/mustofa-ramdan-769428409",
  },
  navLinks: [
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" },
  ],
};

export const engineeringFocus: EngineeringFocusItem[] = [
  {
    code: "01",
    title: "RESTful API & Auth",
    description:
      "Perancangan endpoint terstruktur, autentikasi token (Sanctum/JWT), validasi request, dan dokumentasi API yang jelas.",
  },
  {
    code: "02",
    title: "Worker & Object Storage",
    description:
      "Pemisahan layanan backend, antrean job otomatis di cloud worker, serta penyimpanan file terisolasi menggunakan MinIO.",
  },
  {
    code: "03",
    title: "Full-Stack Delivery",
    description:
      "Integrasi antarmuka Next.js & Tailwind CSS dengan backend Laravel atau Go (Gin) hingga siap deploy di Vercel & Render.",
  },
];

export const projects: Project[] = [
  {
    id: "01",
    title: "Sistem Booking Lab Komputer (PUSTIKOM UNJ)",
    category: "Back-End",
    description:
      "Layanan RESTful API terautentikasi untuk mengelola reservasi ruang laboratorium komputer di PUSTIKOM UNJ, lengkap dengan pengecekan bentrok jadwal, alur persetujuan admin, dan dokumentasi endpoint.",
    architecture: [
      "Client / Dashboard",
      "Laravel 11 REST API",
      "Sanctum Token Auth",
      "MySQL Database",
    ],
    stack: ["Laravel", "Sanctum", "MySQL", "Postman"],
    image: "/projects/lab-booking.png?v=2",
    imageAlt:
      "Tampilan dokumentasi API dan jadwal Sistem Booking Lab Komputer PUSTIKOM UNJ",
    links: [{ label: "GitHub", href: "https://github.com/aly675/Project_unj" }],
  },
  {
    id: "02",
    title: "Aplikasi Web Bimbingan Konseling (Guru BK)",
    category: "Full-Stack",
    description:
      "Aplikasi web manajemen bimbingan konseling sekolah yang mencatat sesi konseling siswa secara real-time, memisahkan layanan API Go (Gin) dengan frontend Next.js, serta menyimpan dokumen pendukung di MinIO.",
    architecture: [
      "Next.js Frontend",
      "Go (Gin) API Service",
      "Prisma + MySQL",
      "MinIO Object Storage",
    ],
    stack: ["Next.js", "Go (Gin)", "Prisma", "MySQL", "MinIO"],
    image: "/projects/bk-counseling.png?v=2",
    imageAlt:
      "Antarmuka dashboard Aplikasi Web Bimbingan Konseling untuk Guru BK",
    links: [{ label: "GitHub", href: "https://github.com/MustofaRamdan/be_bk" }],
  },
  {
    id: "03",
    title: "Platform Otomatisasi Menfess UNJ",
    category: "Full-Stack",
    description:
      "Platform pengiriman pesan anonim mahasiswa ke Instagram secara otomatis dengan antarmuka web Next.js di Vercel dan arsitektur worker antrean terpisah di Render.",
    architecture: [
      "Next.js Web (Vercel)",
      "Node.js API & Queue",
      "Background Worker (Render)",
      "Instagram Automation",
    ],
    stack: ["Next.js", "Node.js", "Vercel", "Render"],
    image: "/projects/menfess-unj.png?v=2",
    imageAlt:
      "Antarmuka Platform Otomatisasi Menfess UNJ dan status worker antrean",
    links: [
      { label: "Live Demo", href: "https://menfes-unj.vercel.app/" },
      { label: "GitHub", href: "https://github.com/MalNess-Dev/menfes" },
    ],
  },
  {
    id: "04",
    title: "E-Commerce Toko Bunga",
    category: "Full-Stack",
    description:
      "Aplikasi toko bunga online end-to-end yang mencakup katalog produk, keranjang belanja, manajemen pesanan, dan integrasi payment gateway Midtrans untuk verifikasi pembayaran otomatis.",
    architecture: [
      "Laravel Blade + Tailwind",
      "Order & Cart Controller",
      "Midtrans Snap Webhook",
      "MySQL Database",
    ],
    stack: ["Laravel", "Midtrans", "MySQL", "Tailwind"],
    image: "/projects/flower-ecommerce.png?v=2",
    imageAlt:
      "Halaman katalog dan checkout E-Commerce Toko Bunga terintegrasi Midtrans",
    links: [{ label: "GitHub", href: "https://github.com/MustofaRamdan/Floriestw" }],
  },
];

export const experiencesAndAchievements: ExperienceItem[] = [
  {
    badge: "Pengalaman",
    title: "Back-End Developer Intern",
    org: "PUSTIKOM Universitas Negeri Jakarta",
    period: "Apr 2025 – Sep 2025",
    highlights: [
      "Merancang dan membangun RESTful API terautentikasi menggunakan Laravel Sanctum untuk sistem booking lab komputer.",
      "Mengimplementasikan validasi jadwal otomatis agar tidak terjadi bentrok pemakaian ruang laboratorium.",
      "Menyusun dokumentasi endpoint API di Postman untuk mempermudah integrasi tim front-end.",
    ],
  },
  {
    badge: "Prestasi",
    title: "Juara 2 LKS Web Technologies",
    org: "Tingkat Kota Jakarta Utara",
    period: "2025",
    highlights: [
      "Mengembangkan aplikasi web full-stack dalam batas waktu kompetisi dengan fokus pada arsitektur bersih, keamanan, dan performa.",
    ],
  },
];

export const educations: EducationItem[] = [
  {
    degree: "S1 Sistem dan Teknologi Informasi",
    school: "Universitas Negeri Jakarta",
    period: "2026 – sekarang",
    note: "Fokus pada rekayasa perangkat lunak, arsitektur backend, dan kolaborasi komunitas developer.",
  },
  {
    degree: "Rekayasa Perangkat Lunak",
    school: "SMKN 12 Jakarta",
    period: "2023 – 2026",
    note: "Menyelesaikan proyek akhir berbasis web & mengikuti kompetisi LKS Web Technologies.",
  },
];

export const certifications: CertificationItem[] = [
  {
    title: "Web Development Competency",
    issuer: "BNSP (Badan Nasional Sertifikasi Profesi)",
  },
  {
    title: "Back-End & Web Development",
    issuer: "Dicoding Indonesia",
  },
];

export const techStack: TechGroup[] = [
  {
    group: "Languages",
    icon: "code",
    items: ["PHP", "Go", "JavaScript", "TypeScript", "C", "SQL"],
  },
  {
    group: "Frameworks & Libraries",
    icon: "layers",
    items: ["Laravel", "Gin", "Next.js", "Node.js", "Tailwind CSS", "Prisma"],
  },
  {
    group: "Database & Infrastructure",
    icon: "database",
    items: ["MySQL", "MinIO", "Vercel", "Render", "Git/GitHub", "Postman"],
  },
];
