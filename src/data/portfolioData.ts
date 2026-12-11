export type Language = "id" | "en";

export type ProjectCategoryId =
  | "all"
  | "techpreneur"
  | "web"
  | "ai"
  | "affiliate"
  | "trainer";

export type CertCategoryId = "all" | "ai-cloud" | "design-media" | "leadership-academic";

export type TimelineTabId = "work" | "leadership" | "education";

export interface NavItem {
  id: string;
  label: string;
}

export interface MetricItem {
  id: string;
  target: number;
  prefix?: string;
  suffix: string;
  decimals?: number;
  displayValue: string;
  label: string;
}

export interface PhilosophyPillar {
  title: string;
  description: string;
}

export interface TimelineEntry {
  id: string;
  tab: TimelineTabId;
  role: string;
  organization: string;
  period: string;
  description: string;
  highlights?: string[];
}

export interface SkillCategory {
  id: string;
  icon: "code" | "cpu" | "palette" | "trending";
  title: string;
  subtitle: string;
  skills: string[];
}

export interface ProjectLink {
  label: string;
  url: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategoryId, "all">;
  categoryLabel: string;
  summary: string;
  challenge: string;
  solution: string;
  impact: string[];
  stack: string[];
  previewVariant:
    | "azaadesigns"
    | "inventory"
    | "presengo"
    | "autocare"
    | "word-ai"
    | "shopee"
    | "gemini-pkm"
    | "founder-hub";
  imagePath?: string;
  badgeMetric: string;
  links: ProjectLink[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  category: Exclude<CertCategoryId, "all">;
  categoryLabel: string;
  verificationCode?: string;
  highlight?: boolean;
  link?: string;
}

export interface ServiceTier {
  name: string;
  price: string;
  originalPrice?: string;
  badge?: string;
  description: string;
  features: string[];
  ctaLabel: string;
  waMessage: string;
  isBestValue?: boolean;
}

export interface ServicePillar {
  id: string;
  icon: "globe" | "bot" | "graduation";
  title: string;
  subtitle: string;
  tiers: ServiceTier[];
}

export interface OfficialLink {
  id: string;
  label: string;
  value: string;
  href: string;
  category: "direct" | "platform" | "social" | "academic";
}

export interface PortfolioContent {
  nav: {
    links: NavItem[];
    ctaLabel: string;
    ctaHref: string;
    menuOpenLabel: string;
    menuCloseLabel: string;
    themeToggleLabel: string;
  };
  hero: {
    statusBadge: string;
    superhead: string;
    headline: string;
    subheadlineLead: string;
    subheadlineHighlight: string;
    subheadlineRest: string;
    primaryCta: string;
    secondaryCta: string;
    secondaryCtaHref: string;
    authorityBar: string[];
    portraitCaption: string;
    portraitSubcaption: string;
    chipTopLabel: string;
    chipTopValue: string;
    chipBottomLabel: string;
    chipBottomValue: string;
  };
  metrics: {
    eyebrow: string;
    items: MetricItem[];
  };
  about: {
    eyebrow: string;
    title: string;
    subtitle: string;
    storyTitle: string;
    storyBadge: string;
    storyParagraphs: string[];
    philosophyTitle: string;
    philosophyBadge: string;
    philosophyPillars: PhilosophyPillar[];
    visionTitle: string;
    visionText: string;
    missionTitle: string;
    missionItems: string[];
    timelineTitle: string;
    timelineTabs: Record<TimelineTabId, string>;
    timelineEntries: TimelineEntry[];
  };
  skills: {
    eyebrow: string;
    title: string;
    subtitle: string;
    categories: SkillCategory[];
  };
  projects: {
    eyebrow: string;
    title: string;
    subtitle: string;
    filters: Record<ProjectCategoryId, string>;
    viewCaseStudyLabel: string;
    modalLabels: {
      challenge: string;
      solution: string;
      impact: string;
      techStack: string;
      liveLinks: string;
      discussProject: string;
      close: string;
    };
    items: ProjectItem[];
  };
  certifications: {
    eyebrow: string;
    title: string;
    subtitle: string;
    filters: Record<CertCategoryId, string>;
    verificationLabel: string;
    items: CertificationItem[];
  };
  services: {
    eyebrow: string;
    title: string;
    subtitle: string;
    pillars: ServicePillar[];
  };
  marquee: {
    eyebrow: string;
    institutions: string[];
  };
  contact: {
    eyebrow: string;
    headline: string;
    subtext: string;
    formTitle: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    topicLabel: string;
    topics: string[];
    messageLabel: string;
    messagePlaceholder: string;
    submitWhatsappLabel: string;
    submitEmailLabel: string;
    formNote: string;
    linksTitle: string;
    linksSubtitle: string;
    officialLinks: OfficialLink[];
  };
  footer: {
    copyright: string;
    backToTop: string;
  };
}

export const WHATSAPP_NUMBER = "6281299989695";

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const portfolioData: Record<Language, PortfolioContent> = {
  id: {
    nav: {
      links: [
        { id: "about", label: "Tentang" },
        { id: "skills", label: "Keahlian" },
        { id: "projects", label: "Proyek" },
        { id: "certifications", label: "Sertifikasi" },
        { id: "services", label: "Layanan" },
        { id: "contact", label: "Kontak" },
      ],
      ctaLabel: "Kolaborasi / WA",
      ctaHref:
        "https://wa.me/6281299989695?text=Halo%20Raza%2C%20saya%20tertarik%20diskusi%20kolaborasi%20proyek%20web%2FAI.",
      menuOpenLabel: "Buka menu navigasi",
      menuCloseLabel: "Tutup menu navigasi",
      themeToggleLabel: "Ubah tema warna",
    },
    hero: {
      statusBadge:
        "Terbuka untuk Kolaborasi Web, Automasi AI & Pembicara · 2026",
      superhead:
        "FULL-STACK DIGITAL ENTREPRENEUR · WEB & AI SOLUTIONS SPECIALIST",
      headline:
        "Membangun Sistem Web Mandiri, Otomasi AI & Ekosistem Bisnis Digital Berdampak Nyata.",
      subheadlineLead: "Saya",
      subheadlineHighlight: "Raza Ikhsan Al Fitrah",
      subheadlineRest:
        "— Mahasiswa S1 Teknik Informatika STTI Sony Sugema & Founder Azaadesigns ID. Menjembatani rekayasa perangkat lunak modern dengan distribusi pasar nyata untuk memangkas biaya operasional dan mempercepat pertumbuhan bisnis tanpa ketergantungan vendor mahal.",
      primaryCta: "Eksplorasi Proyek & Bukti Nyata",
      secondaryCta: "Konsultasi via WhatsApp",
      secondaryCtaHref:
        "https://wa.me/6281299989695?text=Halo%20Raza%2C%20saya%20ingin%20konsultasi%20gratis%20terkait%20proyek%20web%20atau%20automasi%20AI.",
      authorityBar: [
        "Founder & CEO Azaadesigns ID",
        "Finalis Google Student Ambassador 2026",
        "Lead Trainer Gemini Academy (Google for Education)",
        "Microsoft Elevate Certified (Azure AI)",
        "SINTA & Garuda Indexed Author",
      ],
      portraitCaption: "Raza Ikhsan Al Fitrah",
      portraitSubcaption: "Founder Azaadesigns ID · Bekasi, ID",
      chipTopLabel: "Komisi Affiliate Terverifikasi",
      chipTopValue: "Rp31,3 Jt+",
      chipBottomLabel: "Selisih Mutasi Stok Gudang",
      chipBottomValue: "~0% Variance",
    },
    metrics: {
      eyebrow: "REKAM JEJAK TERVERIFIKASI · DATA NYATA",
      items: [
        {
          id: "shopee",
          target: 31.3,
          prefix: "Rp",
          suffix: " Jt+",
          decimals: 1,
          displayValue: "Rp31,3 Jt+",
          label:
            "Total Komisi Shopee Affiliate Dibayarkan (4+ Tahun Trafik Organik)",
        },
        {
          id: "products",
          target: 10,
          suffix: "+",
          displayValue: "10+",
          label:
            "Lini Produk & Layanan Digital Aktif di Ekosistem Azaadesigns ID",
        },
        {
          id: "ai-efficiency",
          target: 60,
          suffix: "%+",
          displayValue: "60%+",
          label:
            "Efisiensi Waktu Produksi Konten via Pipeline Multi-Agent AI (n8n + Gemini)",
        },
        {
          id: "inventory",
          target: 0,
          prefix: "~",
          suffix: "%",
          displayValue: "~0%",
          label:
            "Selisih Mutasi Stok Gudang (Web Inventory v3.5 — PT Citra Buana Delapan)",
        },
        {
          id: "students",
          target: 50,
          suffix: "+",
          displayValue: "50+",
          label:
            "Siswa SMK Terlatih & Terbit di Jurnal Ilmiah Nasional Terakreditasi (2026)",
        },
      ],
    },
    about: {
      eyebrow: "PROFIL EKSEKUTIF & FILOSOFI",
      title: "Santri Values × Engineering Rigor",
      subtitle:
        "Perjalanan membangun ekosistem teknologi dan bisnis digital secara mandiri dari lingkungan pesantren hingga dunia rekayasa perangkat lunak modern.",
      storyTitle: "Kisah Pendiri (Bootstrapped Origins)",
      storyBadge: "Est. 27 Feb 2022",
      storyParagraphs: [
        "Berawal dari kelas 1 SMA di lingkungan pondok pesantren (MA Nurul Hasby) bermodal satu ponsel terbatas, saya mempelajari affiliate marketing dan teknologi digital secara otodidak hingga mendirikan Azaadesigns ID pada 27 Februari 2022.",
        "Kini, sebagai mahasiswa S1 Teknik Informatika STTI Sony Sugema dan Ketua Divisi Kominfo Senat Mahasiswa, saya memadukan kedisiplinan santri dengan ketelitian rekayasa perangkat lunak untuk membangun sistem yang benar-benar bekerja di lapangan.",
      ],
      philosophyTitle: "Prinsip Kerja & Kepribadian",
      philosophyBadge: "Core Ethos",
      philosophyPillars: [
        {
          title: "High Grit & Execution-First",
          description:
            "Berorientasi pada sistem nyata yang bekerja di lapangan, bukan teori semata.",
        },
        {
          title: "Empathetic Tech Democratizer",
          description:
            "Membuka akses edukasi AI gratis (Gemini Academy) agar pelajar dan UMKM tidak tertinggal.",
        },
        {
          title: "Integrity & Ownership",
          description:
            "Mengutamakan kualitas, ketepatan sistem, dan amanah di setiap komitmen kerja.",
        },
      ],
      visionTitle: "Visi",
      visionText:
        "Mendemokratisasi akses automasi cerdas (AI) dan sistem web mandiri bagi UMKM serta kreator muda Indonesia agar berdaya saing global tanpa beban biaya vendor mahal.",
      missionTitle: "Misi",
      missionItems: [
        "Membangun web & sistem bisnis lean-architecture yang cepat dan dimiliki penuh oleh klien.",
        "Mengorkestrasi pipeline AI praktis untuk efisiensi operasional dan produksi konten.",
        "Mencetak ekosistem edukasi & komunitas wirausaha digital yang berdampak nyata.",
      ],
      timelineTitle: "Jejak Karier, Kepemimpinan & Pendidikan",
      timelineTabs: {
        work: "Karier",
        leadership: "Kepemimpinan",
        education: "Pendidikan",
      },
      timelineEntries: [
        {
          id: "azaadesigns",
          tab: "work",
          role: "Founder & CEO",
          organization: "Azaadesigns ID & Azaafarshop ID",
          period: "Feb 2022 – Sekarang",
          description:
            "Memimpin strategi bisnis, pengembangan arsitektur web mandiri, 10+ lini produk digital, tim inti (bersama Nasywa Azizah & Dzeki Liu), komunitas VIP, dan mentoring privat affiliate.",
        },
        {
          id: "ptcbd",
          tab: "work",
          role: "Frontend / Web Developer",
          organization: "PT Citra Buana Delapan",
          period: "Des 2025 – Sekarang",
          description:
            "Merancang, membangun, dan mendeploy Web Inventory v3.5 (ptcbd.online) berbasis PHP, MySQL, Tailwind CSS, dan JavaScript untuk pelacakan aset gudang real-time.",
        },
        {
          id: "sema",
          tab: "leadership",
          role: "Ketua Divisi Kominfo (Head of Communications & IT)",
          organization: "Senat Mahasiswa (SEMA) STTI Sony Sugema",
          period: "2026 – Sekarang",
          description:
            "Memimpin publikasi digital, standarisasi visual kampus, membangun Digital Link Hub 100% terpadu, dan menginisiasi website profil resmi SEMA periode 2026–2027.",
        },
        {
          id: "trainer",
          tab: "leadership",
          role: "Lead Trainer, Public Speaker & Community Contributor",
          organization: "Gemini Academy · Dicoding (DCN) · Blanker.co",
          period: "2024 – Sekarang",
          description:
            "Lead Trainer Gemini Academy by Azaadesigns ID (Google for Education / Paideia), Pemateri PKM SMK Tunas Unggul Cikarang Barat, Contributor Dicoding Community Network (DCN), & Ambassador @blanker.co.",
        },
        {
          id: "pesantren",
          tab: "leadership",
          role: "Santri Mentor & Vocational Coordinator",
          organization: "Ponpes PPANA & BLK Komunitas",
          period: "Jul 2019 – Jul 2025",
          description:
            "Membina kultur disiplin harian santri, peer sharing literasi digital, dan koordinasi pelatihan desain grafis SKKNI 240 JP Kemnaker RI.",
        },
        {
          id: "sttiss",
          tab: "education",
          role: "S1 Teknik Informatika",
          organization: "STTI Sony Sugema",
          period: "2025 – Sekarang",
          description:
            "Fokus pada rekayasa perangkat lunak, arsitektur web modern, kecerdasan buatan terapan, dan kontribusi publikasi ilmiah pengabdian masyarakat.",
        },
        {
          id: "manurulhasby",
          tab: "education",
          role: "Matematika & Ilmu Pengetahuan Alam (MIPA)",
          organization: "MA Nurul Hasby",
          period: "2022 – 2025",
          description:
            "Menyelesaikan pendidikan menengah atas di lingkungan pesantren sambil merintis Azaadesigns ID dan menguasai desain grafis serta pemasaran digital secara otodidak.",
        },
      ],
    },
    skills: {
      eyebrow: "MATRIKS KEAHLIAN & TECH STACK",
      title: "Rekayasa End-to-End dari Kode hingga Distribusi",
      subtitle:
        "Kombinasi keahlian teknik perangkat lunak, automasi AI, desain produk, dan monetisasi organik yang saling terintegrasi.",
      categories: [
        {
          id: "web",
          icon: "code",
          title: "Rekayasa Web & Aplikasi",
          subtitle:
            "Membangun sistem web lean, cepat, dan siap produksi untuk kebutuhan bisnis maupun startup.",
          skills: [
            "HTML5",
            "CSS3",
            "Tailwind CSS",
            "JavaScript (ES6+)",
            "React.js",
            "Next.js",
            "Node.js",
            "Express.js",
            "React Native",
            "Electron",
            "PHP",
            "MySQL",
            "Supabase",
            "Three.js (WebGL)",
            "Vercel",
            "Hostinger",
          ],
        },
        {
          id: "ai",
          icon: "cpu",
          title: "AI, Cloud & Otomasi",
          subtitle:
            "Orkestrasi workflow multi-agen dan integrasi model generatif untuk efisiensi operasional nyata.",
          skills: [
            "Google Gemini API",
            "Google AI Studio",
            "Microsoft Azure Generative AI",
            "Google Cloud Platform (Compute Engine, VPC, IAM, Storage)",
            "n8n Workflow Automation",
            "Prompt Engineering",
            "Spec-Driven Development",
          ],
        },
        {
          id: "design",
          icon: "palette",
          title: "Desain Kreatif & Produk",
          subtitle:
            "Visualisasi antarmuka modern dan aset kreatif berstandar kompetensi nasional.",
          skills: [
            "SKKNI Graphic Design (240 JP)",
            "Canva Pro",
            "CapCut Desktop (Grade A)",
            "Figma UI/UX Prototyping",
          ],
        },
        {
          id: "growth",
          icon: "trending",
          title: "Pertumbuhan Digital & Kepemimpinan",
          subtitle:
            "Strategi konversi organik, komunitas, dan komunikasi publik yang teruji di pasar nyata.",
          skills: [
            "Shopee & TikTok Affiliate (4+ Tahun)",
            "Sales Funneling",
            "Direct-Response Copywriting",
            "Lynk.id Storefront (100/100)",
            "Community Building",
            "Public Speaking",
          ],
        },
      ],
    },
    projects: {
      eyebrow: "PORTOFOLIO & STUDI KASUS",
      title: "Sistem Terbangun & Dampak Terukur",
      subtitle:
        "Setiap proyek dirancang untuk menyelesaikan hambatan operasional nyata—klik kartu untuk membuka studi kasus lengkap.",
      filters: {
        all: "Semua",
        techpreneur: "Techpreneur",
        web: "Web Development",
        ai: "AI & Automasi",
        affiliate: "Affiliate Marketing",
        trainer: "Trainer & Speaker",
      },
      viewCaseStudyLabel: "Lihat Studi Kasus",
      modalLabels: {
        challenge: "Tantangan",
        solution: "Solusi & Arsitektur",
        impact: "Dampak Terukur",
        techStack: "Teknologi Utama",
        liveLinks: "Tautan Terkait",
        discussProject: "Diskusikan Proyek Serupa",
        close: "Tutup",
      },
      items: [
        {
          id: "azaadesigns-ecosystem",
          title: "Azaadesigns ID — AI-Powered Digital Creator & Tech Ecosystem",
          subtitle: "Ekosistem Produk Digital, Jasa Web & Edukasi AI Mandiri",
          category: "techpreneur",
          categoryLabel: "Techpreneur",
          summary:
            "Ekosistem bisnis digital mandiri dengan 10+ lini produk & layanan (Web Portofolio, Bimbingan Affiliate, 8 AI Agent, Mega Bundle 1.000+ aset, Gemini Academy gratis, Kemitraan Affiliate komisi 20%). Memangkas biaya langganan platform SaaS eksternal hingga 100%.",
          challenge:
            "Kreator dan UMKM pemula sering terbebani biaya langganan SaaS bulanan yang mahal serta sistem etalase yang terpecah-pecah di banyak platform.",
          solution:
            "Merancang platform terpadu berbasis arsitektur lean (Next.js, PHP, MySQL, Supabase, n8n, dan Gemini API) yang menyatukan katalog 10+ produk digital, portal layanan web, program kemitraan 20%, dan akses edukasi Gemini Academy dalam satu ekosistem mandiri.",
          impact: [
            "10+ lini produk & layanan digital aktif dalam satu ekosistem terintegrasi",
            "Memangkas biaya langganan platform SaaS pihak ketiga hingga 100%",
            "Menghadirkan program edukasi AI gratis (Gemini Academy) & komunitas VIP aktif",
          ],
          stack: [
            "Next.js",
            "PHP",
            "MySQL",
            "Supabase",
            "n8n",
            "Gemini API",
            "Vercel",
          ],
          previewVariant: "azaadesigns",
          imagePath: "/images/azaadesigns-logo.png",
          badgeMetric: "10+ Lini Produk",
          links: [
            {
              label: "Web Ekosistem",
              url: "https://web-new-azaadesigns-id.vercel.app/",
            },
            {
              label: "Etalase Lynk.id",
              url: "https://lynk.id/azaa_designs",
            },
          ],
        },
        {
          id: "web-inventory-v35",
          title: "Web Inventory v3.5 — PT Citra Buana Delapan",
          subtitle: "Sistem Manajemen Inventaris Gudang Real-Time (ptcbd.online)",
          category: "web",
          categoryLabel: "Web Development",
          summary:
            "Sistem manajemen inventaris gudang real-time (ptcbd.online) dengan antarmuka rendah gesekan untuk staf gudang & manajemen di lingkungan shared hosting. Menekan selisih mutasi stok fisik vs sistem hingga mendekati ~0%.",
          challenge:
            "Pencatatan keluar-masuk barang gudang sebelumnya rawan selisih antara stok fisik dan laporan mingguan, sementara staf operasional membutuhkan antarmuka yang sangat mudah dipahami.",
          solution:
            "Merancang dan mendeploy Web Inventory v3.5 menggunakan PHP, MySQL, Tailwind CSS, dan JavaScript yang ringan di lingkungan shared hosting, lengkap dengan alur mutasi stok cepat, kontrol peran admin/staf, dan ringkasan laporan real-time.",
          impact: [
            "Menekan selisih mutasi stok fisik vs sistem hingga mendekati ~0%",
            "Mempercepat penyusunan laporan inventaris mingguan manajemen",
            "Berjalan stabil dan hemat biaya di infrastruktur shared hosting",
          ],
          stack: ["HTML5", "Tailwind CSS", "JavaScript", "PHP", "MySQL"],
          previewVariant: "inventory",
          imagePath: "/images/inventory-v35.png",
          badgeMetric: "~0% Selisih Stok",
          links: [
            {
              label: "Domain Produksi",
              url: "https://ptcbd.online",
            },
          ],
        },
        {
          id: "presengo",
          title: "PresenGo — Modern Employee Attendance System",
          subtitle: "Platform Absensi Karyawan & Dashboard Rekapitulasi HR",
          category: "web",
          categoryLabel: "Web Development",
          summary:
            "Aplikasi web manajemen absensi karyawan modern dengan alur autentikasi terstruktur dan dashboard rekapitulasi admin untuk efisiensi operasional HR.",
          challenge:
            "Pencatatan kehadiran manual memperlambat proses rekapitulasi bulanan dan menyulitkan pemantauan kedisiplinan tim secara transparan.",
          solution:
            "Membangun aplikasi web absensi responsif dengan pemisahan peran karyawan dan admin, log kehadiran harian otomatis, serta dashboard pemantauan status kehadiran yang bersih dan intuitif.",
          impact: [
            "Alur check-in/check-out terstruktur dengan validasi waktu real-time",
            "Dashboard rekapitulasi admin mempercepat audit kehadiran tim",
            "Antarmuka bersih siap pakai di desktop maupun perangkat mobile",
          ],
          stack: ["HTML5", "CSS3", "JavaScript", "PHP", "MySQL"],
          previewVariant: "presengo",
          imagePath: "/images/presengo.png",
          badgeMetric: "HR Automation",
          links: [],
        },
        {
          id: "autocare",
          title: "AutoCare — Workshop Operations Management System",
          subtitle: "Sistem Manajemen Operasional & Pelanggan Bengkel Full-Stack",
          category: "web",
          categoryLabel: "Web Development",
          summary:
            "Platform manajemen operasional dan pelanggan bengkel berbasis web (full-stack frontend & backend) untuk pencatatan servis yang terstruktur.",
          challenge:
            "Bengkel membutuhkan pencatatan riwayat kendaraan, antrean servis, dan data pelanggan yang rapi agar layanan lebih cepat dan akurat.",
          solution:
            "Mengembangkan sistem full-stack berbasis JavaScript, PHP, MySQL, dan REST API yang mengelola tiket servis, status pengerjaan mekanik, dan riwayat pelanggan dalam satu dashboard terpusat.",
          impact: [
            "Pencatatan riwayat servis dan data pelanggan 100% terdigitalisasi",
            "Alur antrean bengkel lebih transparan dan mudah dipantau",
            "Arsitektur REST API modular memudahkan pengembangan fitur lanjutan",
          ],
          stack: ["JavaScript", "PHP", "MySQL", "REST API"],
          previewVariant: "autocare",
          imagePath: "/images/autocare.png",
          badgeMetric: "Full-Stack Ops",
          links: [],
        },
        {
          id: "word-animations-ai",
          title: "Word Animations ID & 8 AI Agent Automation Suite",
          subtitle: "Studio Animasi Teks Faceless & Pipeline Multi-Agent AI",
          category: "ai",
          categoryLabel: "AI & Automasi",
          summary:
            "Studio kreasi teks animasi untuk konten faceless affiliate serta orkestrasi 8 asisten AI terspesialisasi + pipeline n8n & Gemini API yang memangkas waktu produksi konten dan operasional 60%+.",
          challenge:
            "Produksi konten affiliate harian, copywriting, dan manajemen operasional bisnis digital menyita banyak waktu jika dikerjakan manual satu per satu.",
          solution:
            "Membangun web app Word Animations ID untuk tipografi kinetik instan, dipadukan dengan 8 AI Agent terspesialisasi (Tech, Creative, Content, Branding, Finance, dll.) serta pipeline automasi n8n + Gemini API + Supabase.",
          impact: [
            "Memangkas waktu produksi konten & alur operasional sebesar 60%+",
            "Memudahkan kreator faceless affiliate memproduksi konten kinetik cepat",
            "Orkestrasi 8 asisten AI terstruktur yang dapat diakses lintas kebutuhan bisnis",
          ],
          stack: [
            "n8n",
            "Gemini API",
            "Supabase",
            "Prompt Engineering",
            "Web App",
          ],
          previewVariant: "word-ai",
          imagePath: "/images/word-animations.png",
          badgeMetric: "60%+ Lebih Cepat",
          links: [],
        },
        {
          id: "shopee-affiliate-engine",
          title: "Shopee & TikTok Affiliate Organic Growth Engine",
          subtitle: "Mesin Trafik Organik 4+ Tahun & Mentoring Privat 1-on-1",
          category: "affiliate",
          categoryLabel: "Affiliate Marketing",
          summary:
            "Mesin distribusi trafik organik selama 4+ tahun tanpa ketergantungan iklan berbayar, dilengkapi program Bimbingan Private 1-on-1 & grup komunitas VIP. Total komisi terverifikasi dibayarkan: Rp31.323.769.",
          challenge:
            "Banyak afiliator pemula bergantung pada iklan berbayar yang menggerus margin dan kesulitan membangun sistem konten organik yang konsisten menghasilkan konversi.",
          solution:
            "Merumuskan metodologi riset winning product, struktur hook video berkonversi tinggi, dan optimasi algoritma trafik organik selama 4+ tahun—lalu mengemasnya ke dalam Bimbingan Private 1-on-1 dan komunitas VIP Azaadesigns ID.",
          impact: [
            "Rp31.323.769 total komisi Shopee Affiliate terverifikasi dibayarkan",
            "4+ tahun konsistensi distribusi trafik organik tanpa ketergantungan ads",
            "Membina kreator pemula melalui mentoring privat 1-on-1 & grup VIP",
          ],
          stack: [
            "Shopee Affiliate",
            "TikTok Affiliate",
            "Sales Funneling",
            "Copywriting",
            "Lynk.id",
          ],
          previewVariant: "shopee",
          imagePath: "/images/shopee-proof.png",
          badgeMetric: "Rp31.323.769 Paid",
          links: [
            {
              label: "Program Mentoring",
              url: "https://lynk.id/azaa_designs",
            },
          ],
        },
        {
          id: "gemini-academy-pkm",
          title: "Gemini Academy & Published Digital Entrepreneurship Research",
          subtitle: "Edukasi AI Nasional & Publikasi Jurnal Ilmiah Terakreditasi",
          category: "trainer",
          categoryLabel: "Trainer & Speaker",
          summary:
            "Lead Trainer Gemini Academy by Azaadesigns ID (Google for Education / Paideia) & konseptor kurikulum PKM Kewirausahaan Digital di SMK Tunas Unggul Cikarang Barat (50+ siswa, 10+ prototipe bisnis). Terbit resmi di Aksi Kita: Jurnal Pengabdian kepada Masyarakat (2026, SINTA ID 6810439, Garuda ID 10673060).",
          challenge:
            "Pelajar SMK dan mahasiswa membutuhkan literasi AI serta kewirausahaan digital yang aplikatif—bukan sekadar teori di ruang kelas.",
          solution:
            "Merancang kurikulum praktik berbasis peer-to-peer untuk pelatihan kewirausahaan digital dan implementasi Gemini AI, membimbing langsung 50+ siswa menghasilkan 10+ prototipe bisnis UMKM kuliner, serta mendokumentasikan dampaknya dalam publikasi ilmiah.",
          impact: [
            "50+ siswa SMK Tunas Unggul terlatih dengan 10+ kelompok prototipe bisnis",
            "Terbit resmi di Aksi Kita: Jurnal Pengabdian kepada Masyarakat (2026)",
            "Terindeks SINTA (ID: 6810439) & Garuda (ID: 10673060)",
          ],
          stack: [
            "Google for Education",
            "Gemini Academy",
            "Curriculum Design",
            "Public Speaking",
            "SINTA / Garuda",
          ],
          previewVariant: "gemini-pkm",
          badgeMetric: "50+ Siswa · SINTA",
          links: [
            {
              label: "Profil SINTA",
              url: "https://sinta.kemdiktisaintek.go.id/authors/profile/6810439/?view=garuda",
            },
            {
              label: "Profil Garuda",
              url: "https://garuda.kemdiktisaintek.go.id/author/view/10673060",
            },
          ],
        },
        {
          id: "founder-command-center",
          title: "Founder Command Center (Note-Jadwal.Founder) & SEMA Digital Hub",
          subtitle: "Pusat Kendali Produktivitas Founder & Portal Digital Kampus",
          category: "web",
          categoryLabel: "Web Development",
          summary:
            "Aplikasi produktivitas terpadu untuk jadwal, proyek, dan arus kas founder, serta Digital Link Hub 100% terintegrasi untuk administrasi mahasiswa Senat STTI Sony Sugema.",
          challenge:
            "Mengelola jadwal kuliah, proyek klien, arus kas bisnis, dan komunikasi organisasi kampus secara paralel membutuhkan pusat kendali yang ringan dan bebas distraksi.",
          solution:
            "Membangun Note-Jadwal.Founder sebagai workspace pribadi terpadu untuk tracking jadwal, proyek, dan keuangan—sekaligus membangun SEMA Digital Link Hub untuk menyatukan seluruh formulir, agenda, dan arsip mahasiswa STTI Sony Sugema.",
          impact: [
            "100% portal administrasi & formulir mahasiswa SEMA terpusat dalam satu akses",
            "Visibilitas penuh atas jadwal, deliverable proyek, dan arus kas founder",
            "Kode sumber Note-Jadwal.Founder tersedia terbuka di GitHub",
          ],
          stack: ["JavaScript", "Web App", "UI Architecture", "GitHub"],
          previewVariant: "founder-hub",
          badgeMetric: "100% Terpadu",
          links: [
            {
              label: "Repositori GitHub",
              url: "https://github.com/Tuan-Raza/Note-Jadwal.Founder",
            },
          ],
        },
      ],
    },
    certifications: {
      eyebrow: "SERTIFIKASI, PUBLIKASI & PENGHARGAAN",
      title: "Kredensial Terverifikasi",
      subtitle:
        "Daftar sertifikasi resmi, publikasi jurnal ilmiah, dan kontribusi komunitas lengkap dengan kode verifikasi.",
      filters: {
        all: "Semua",
        "ai-cloud": "AI & Cloud",
        "design-media": "Desain & Media",
        "leadership-academic": "Kepemimpinan & Akademik",
      },
      verificationLabel: "ID Verifikasi",
      items: [
        {
          id: "gsa-2026",
          title: "Google Student Ambassador (GSA) 2026 — Finalis",
          issuer: "Google",
          year: "2026",
          category: "leadership-academic",
          categoryLabel: "Kepemimpinan & Akademik",
          highlight: true,
        },
        {
          id: "gemini-academy",
          title:
            "Lead Trainer & Speaker — Gemini Academy Batch 2 & Certified Batch 1",
          issuer: "Google for Education / Paideia",
          year: "2026",
          category: "ai-cloud",
          categoryLabel: "AI & Cloud",
          highlight: true,
        },
        {
          id: "azure-genai",
          title: "Mengembangkan Aplikasi AI Generatif di Azure",
          issuer: "Microsoft Elevate & Dicoding",
          year: "Jan 2026",
          category: "ai-cloud",
          categoryLabel: "AI & Cloud",
          verificationCode: "elevate/certificate/2026/ONLAL3V0RO",
          highlight: true,
        },
        {
          id: "gcp-fundamentals",
          title: "Belajar Dasar Google Cloud",
          issuer: "Dicoding Indonesia",
          year: "Nov 2025 – Nov 2028",
          category: "ai-cloud",
          categoryLabel: "AI & Cloud",
          verificationCode: "JMZVVL5Q3ZN9",
        },
        {
          id: "dcn-contributor",
          title: "Dicoding Community Network (DCN) — Community Contributor",
          issuer: "Dicoding Indonesia",
          year: "Jun 2026",
          category: "leadership-academic",
          categoryLabel: "Kepemimpinan & Akademik",
        },
        {
          id: "skkni-design",
          title: "Sertifikasi Kompetensi Nasional Desain Grafis (240 JP — SKKNI)",
          issuer: "Kementerian Ketenagakerjaan RI / BLK Komunitas",
          year: "Sep 2024",
          category: "design-media",
          categoryLabel: "Desain & Media",
          verificationCode: "2409079131981C",
          highlight: true,
        },
        {
          id: "sinta-garuda",
          title:
            "Penulis Terpublikasi — Jurnal Pengabdian Masyarakat Terakreditasi (Aksi Kita)",
          issuer: "SINTA & Garuda Kemdiktisaintek",
          year: "2026",
          category: "leadership-academic",
          categoryLabel: "Kepemimpinan & Akademik",
          verificationCode: "SINTA 6810439 · Garuda 10673060",
          highlight: true,
          link: "https://sinta.kemdiktisaintek.go.id/authors/profile/6810439/?view=garuda",
        },
        {
          id: "lynk-perfect",
          title: "Skor Sempurna 100/100 — Digital Product Commerce (Lynk.id)",
          issuer: "Skillpedia Indonesia",
          year: "Jan 2026",
          category: "design-media",
          categoryLabel: "Desain & Media",
          verificationCode: "44820.181578.226324",
        },
        {
          id: "capcut-grade-a",
          title: "Grade A (85/100) — CapCut Desktop Video Editing",
          issuer: "Skillpedia Indonesia",
          year: "Jan 2026",
          category: "design-media",
          categoryLabel: "Desain & Media",
          verificationCode: "44820.10935.218238",
        },
        {
          id: "simplilearn-ai",
          title: "Artificial Intelligence Beginners Guide & AI in Finance",
          issuer: "Simplilearn SkillUp",
          year: "Jan 2026",
          category: "ai-cloud",
          categoryLabel: "AI & Cloud",
          verificationCode: "9666688 & 9671135",
        },
        {
          id: "public-speaking",
          title: "Basic Public Speaking: No More Gugup",
          issuer: "Speak Up Academy Hub",
          year: "Apr 2026",
          category: "leadership-academic",
          categoryLabel: "Kepemimpinan & Akademik",
        },
        {
          id: "canva-sharing",
          title: "Canva Ambassador Sharing Session (4 JP)",
          issuer: "Glow Up with Canva",
          year: "2026",
          category: "design-media",
          categoryLabel: "Desain & Media",
          verificationCode: "WEB2442452026",
        },
        {
          id: "tech-conferences",
          title:
            "Konferensi & Webinar Teknologi: Cadence Connect (Hitachi/Dynatech), Codesphered, AIFEST 2026 & GDGOC ITB STACK 2026",
          issuer: "Lintas Komunitas & Industri Teknologi",
          year: "2026",
          category: "ai-cloud",
          categoryLabel: "AI & Cloud",
          verificationCode: "AIFEST-2026-AFSS-02",
        },
      ],
    },
    services: {
      eyebrow: "LAYANAN & RATE CARD TRANSPARAN",
      title: "Investasi Jelas, Hasil Siap Pakai",
      subtitle:
        "Tanpa harga tersembunyi. Pilih paket yang paling sesuai dengan tahap pertumbuhan personal brand, UMKM, atau bisnis Anda.",
      pillars: [
        {
          id: "web-dev",
          icon: "globe",
          title: "Custom Web Portofolio & Business Web Apps",
          subtitle:
            "Website modern berkecepatan tinggi, responsif, dan dimiliki penuh tanpa biaya langganan vendor mahal.",
          tiers: [
            {
              name: "Paket Basic — 1-Page Landing Page",
              price: "Mulai Rp99.000",
              originalPrice: "Rp199.000",
              badge: "Promo",
              description:
                "Ideal untuk personal branding cepat, tautan bio profesional, atau landing page produk tunggal.",
              features: [
                "Desain responsif mobile-first & loading cepat",
                "Integrasi langsung tombol CTA WhatsApp & sosial media",
                "Deploy siap online & panduan pengelolaan dasar",
              ],
              ctaLabel: "Pesan Paket Basic",
              waMessage:
                "Halo Raza, saya tertarik memesan Paket Basic Web (Mulai Rp99.000). Boleh diskusi detail kebutuhannya?",
            },
            {
              name: "Paket Pro Showcase",
              price: "Mulai Rp175.000",
              originalPrice: "Rp350.000",
              badge: "Best Value",
              isBestValue: true,
              description:
                "Portofolio eksekutif multi-section dengan animasi interaktif, galeri studi kasus, dan struktur konversi tinggi.",
              features: [
                "Multi-section interaktif + animasi halus & galeri proyek",
                "Struktur copywriting & CTA terarah untuk konversi klien",
                "Optimasi SEO dasar & performa lintas perangkat",
              ],
              ctaLabel: "Pilih Pro Showcase",
              waMessage:
                "Halo Raza, saya tertarik dengan Paket Pro Showcase (Mulai Rp175.000). Bisa info alur pengerjaannya?",
            },
            {
              name: "Custom Web App / Sistem Bisnis",
              price: "Custom Quote",
              badge: "Konsultasi Gratis",
              description:
                "Sistem inventaris gudang, absensi karyawan, dashboard internal, atau company profile kustom sesuai alur bisnis.",
              features: [
                "Arsitektur full-stack (Next.js / PHP / MySQL / Supabase)",
                "Hak akses berbasis peran & laporan operasional real-time",
                "Konsultasi kebutuhan & estimasi transparan gratis",
              ],
              ctaLabel: "Jadwalkan Konsultasi",
              waMessage:
                "Halo Raza, saya ingin konsultasi gratis untuk pembuatan Custom Web App / Sistem Bisnis.",
            },
          ],
        },
        {
          id: "ai-automation",
          icon: "bot",
          title: "AI Workflow & Business Automation",
          subtitle:
            "Pangkas pekerjaan repetitif hingga 60%+ menggunakan asisten AI terspesialisasi dan pipeline otomatis.",
          tiers: [
            {
              name: "Paket 8 AI Agent Siap Pakai",
              price: "Rp49.000 – Rp149.000",
              badge: "Lifetime Access",
              isBestValue: true,
              description:
                "Akses seumur hidup ke 8 asisten AI terstruktur untuk konten, copywriting, riset, branding, hingga keuangan.",
              features: [
                "8 asisten AI terspesialisasi siap langsung digunakan",
                "Sekali bayar (Lifetime Access) tanpa biaya bulanan",
                "Panduan penggunaan praktis untuk kreator & UMKM",
              ],
              ctaLabel: "Akses 8 AI Agent",
              waMessage:
                "Halo Raza, saya ingin mendapatkan Paket 8 AI Agent Siap Pakai (Lifetime Access). Bagaimana cara ordernya?",
            },
            {
              name: "Custom n8n + Gemini AI + Supabase Pipeline",
              price: "Custom Quote",
              badge: "Efisiensi 60%+",
              description:
                "Perancangan alur otomasi kustom untuk produksi konten, sinkronisasi data, dan operasional bisnis harian.",
              features: [
                "Orkestrasi workflow n8n terhubung ke Gemini API & database",
                "Pemangkasan waktu kerja repetitif tim hingga 60%+",
                "Dokumentasi alur kerja & serah terima penuh ke tim Anda",
              ],
              ctaLabel: "Diskusi Automasi AI",
              waMessage:
                "Halo Raza, saya tertarik membangun Custom n8n + Gemini AI Automation Pipeline untuk bisnis saya.",
            },
          ],
        },
        {
          id: "mentoring-speaking",
          icon: "graduation",
          title: "Private Mentoring, Digital Ecosystem & Speaking",
          subtitle:
            "Pendampingan praktik langsung dari pengalaman nyata di pasar affiliate, produk digital, dan panggung edukasi AI.",
          tiers: [
            {
              name: "Bimbingan Private Shopee Affiliate (1-on-1)",
              price: "Konsultasi Program",
              badge: "1-on-1 Intensif",
              isBestValue: true,
              description:
                "Pendampingan privat penuh materi + praktik + evaluasi akun langsung berdasarkan pengalaman komisi Rp31,3 Jt+.",
              features: [
                "Riset winning product & formula konten trafik organik",
                "Audit akun, evaluasi video, dan strategi konsistensi komisi",
                "Akses ke ekosistem grup komunitas VIP Azaadesigns ID",
              ],
              ctaLabel: "Daftar Bimbingan Private",
              waMessage:
                "Halo Raza, saya tertarik ikut Bimbingan Private Shopee Affiliate 1-on-1. Boleh info jadwal dan biayanya?",
            },
            {
              name: "Mega Bundle 1.000+ Produk Digital + Setup Lynk.id",
              price: "Mulai Rp49.000 – Rp99.000",
              badge: "Siap Jual",
              description:
                "Koleksi 1.000+ aset produk digital siap jual lengkap dengan mentoring setup etalase Lynk.id.",
              features: [
                "1.000+ aset digital berkualitas siap pakai & siap jual kembali",
                "Panduan & mentoring setup etalase Lynk.id berkonversi tinggi",
                "Cocok untuk memulai sumber pendapatan digital pertama",
              ],
              ctaLabel: "Dapatkan Mega Bundle",
              waMessage:
                "Halo Raza, saya tertarik dengan Mega Bundle 1.000+ Produk Digital + Mentoring Setup Lynk.id.",
            },
            {
              name: "Pembicara Tamu / Trainer Workshop",
              price: "By Invitation / Kolaborasi",
              badge: "Kampus & Instansi",
              description:
                "Sesi pelatihan praktis AI Productivity, Vibe Coding, dan Kewirausahaan Digital untuk sekolah, kampus, & komunitas.",
              features: [
                "Topik: Gemini AI, Vibe Coding, Web & Digital Entrepreneurship",
                "Metode interaktif berbasis praktik langsung (hands-on)",
                "Berpengalaman melatih 50+ siswa SMK & peserta Gemini Academy",
              ],
              ctaLabel: "Undang Sebagai Pembicara",
              waMessage:
                "Halo Raza, kami ingin mengundang Anda sebagai pembicara / trainer workshop untuk acara kami.",
            },
          ],
        },
      ],
    },
    marquee: {
      eyebrow: "DIPERCAYA & BERKOLABORASI DALAM EKOSISTEM",
      institutions: [
        "STTI Sony Sugema",
        "PT Citra Buana Delapan",
        "Google for Education",
        "Microsoft Elevate",
        "Dicoding Indonesia",
        "Kemnaker RI / BLK Komunitas",
        "SMK Tunas Unggul",
        "Senat Mahasiswa STTISS",
        "Azaadesigns ID",
        "Paideia",
        "Blanker.co",
      ],
    },
    contact: {
      eyebrow: "MULAI KOLABORASI",
      headline:
        "Siap Bangun Sistem Web Mandiri, Automasi AI, atau Kolaborasi Proyek Bersama?",
      subtext:
        "Terbuka untuk proyek pengembangan web, automasi bisnis, peluang kerja/magang remote, maupun kolaborasi pembicara/workshop.",
      formTitle: "Kirim Pesan Cepat",
      nameLabel: "Nama Lengkap",
      namePlaceholder: "Contoh: Budi Santoso",
      emailLabel: "Alamat Email",
      emailPlaceholder: "nama@perusahaan.com",
      topicLabel: "Topik Diskusi",
      topics: [
        "Pembuatan Web Portofolio / Company Profile",
        "Pengembangan Custom Web App / Sistem Bisnis",
        "Automasi AI (n8n, Gemini API, AI Agents)",
        "Bimbingan Private Affiliate / Produk Digital",
        "Undangan Pembicara / Trainer Workshop",
        "Peluang Kerja / Magang Remote",
      ],
      messageLabel: "Detail Singkat Kebutuhan",
      messagePlaceholder:
        "Ceritakan tujuan proyek, target waktu, atau bentuk kolaborasi yang Anda bayangkan...",
      submitWhatsappLabel: "Kirim via WhatsApp",
      submitEmailLabel: "Atau Kirim via Email",
      formNote:
        "Pesan akan langsung terformat otomatis ke WhatsApp resmi (+62 812-9998-9695) atau aplikasi email Anda tanpa perlu login.",
      linksTitle: "Kanal Resmi & Kredensial Publik",
      linksSubtitle:
        "Terhubung langsung melalui kanal terverifikasi di bawah ini.",
      officialLinks: [
        {
          id: "wa",
          label: "WhatsApp Resmi",
          value: "+62 812-9998-9695",
          href: "https://wa.me/6281299989695",
          category: "direct",
        },
        {
          id: "email-biz",
          label: "Email Bisnis",
          value: "azaadesigns.id@gmail.com",
          href: "mailto:azaadesigns.id@gmail.com",
          category: "direct",
        },
        {
          id: "email-personal",
          label: "Email Personal",
          value: "azzyycans@gmail.com",
          href: "mailto:azzyycans@gmail.com",
          category: "direct",
        },
        {
          id: "ecosystem-web",
          label: "Web Ekosistem",
          value: "azaadesignsid.site",
          href: "https://azaadesignsid.site",
          category: "platform",
        },
        {
          id: "lynk",
          label: "Digital Store (Lynk.id)",
          value: "lynk.id/azaa_designs",
          href: "https://lynk.id/azaa_designs",
          category: "platform",
        },
        {
          id: "linkedin",
          label: "LinkedIn",
          value: "in/raza-ikhsan-al-fitrah",
          href: "https://www.linkedin.com/in/raza-ikhsan-al-fitrah",
          category: "social",
        },
        {
          id: "github",
          label: "GitHub",
          value: "github.com/Tuan-Raza",
          href: "https://github.com/Tuan-Raza",
          category: "platform",
        },
        {
          id: "sinta",
          label: "SINTA Author",
          value: "ID 6810439",
          href: "https://sinta.kemdiktisaintek.go.id/authors/profile/6810439/?view=garuda",
          category: "academic",
        },
        {
          id: "garuda",
          label: "Garuda Author",
          value: "ID 10673060",
          href: "https://garuda.kemdiktisaintek.go.id/author/view/10673060",
          category: "academic",
        },
        {
          id: "ig-official",
          label: "Instagram Official",
          value: "@tuanraza.official",
          href: "https://instagram.com/tuanraza.official",
          category: "social",
        },
        {
          id: "ig-personal",
          label: "Instagram Personal",
          value: "@raaa_zaaaa",
          href: "https://instagram.com/raaa_zaaaa",
          category: "social",
        },
        {
          id: "ig-brand",
          label: "Instagram Brand",
          value: "@azaadesigns_id",
          href: "https://instagram.com/azaadesigns_id",
          category: "social",
        },
        {
          id: "youtube",
          label: "YouTube",
          value: "@chanel_cacan",
          href: "https://www.youtube.com/@chanel_cacan",
          category: "social",
        },
      ],
    },
    footer: {
      copyright:
        "© 2026 Raza Ikhsan Al Fitrah — Full-Stack Digital Entrepreneur & Founder Azaadesigns ID. Dibangun dengan Santri Values × Engineering Rigor.",
      backToTop: "Kembali ke Atas",
    },
  },
  en: {
    nav: {
      links: [
        { id: "about", label: "About" },
        { id: "skills", label: "Skills" },
        { id: "projects", label: "Projects" },
        { id: "certifications", label: "Certifications" },
        { id: "services", label: "Services" },
        { id: "contact", label: "Contact" },
      ],
      ctaLabel: "Let's Collaborate",
      ctaHref:
        "https://wa.me/6281299989695?text=Hi%20Raza%2C%20I%27d%20love%20to%20discuss%20a%20web%20development%20or%20AI%20automation%20collaboration.",
      menuOpenLabel: "Open navigation menu",
      menuCloseLabel: "Close navigation menu",
      themeToggleLabel: "Toggle color theme",
    },
    hero: {
      statusBadge:
        "Available for Web Engineering, AI Automation & Speaking · 2026",
      superhead:
        "FULL-STACK DIGITAL ENTREPRENEUR · WEB & AI SOLUTIONS SPECIALIST",
      headline:
        "Building Lean Web Systems, AI Automation Pipelines & High-Impact Digital Ecosystems.",
      subheadlineLead: "I'm",
      subheadlineHighlight: "Raza Ikhsan Al Fitrah",
      subheadlineRest:
        "— Informatics Engineering undergraduate at STTI Sony Sugema & Founder of Azaadesigns ID. Bridging modern software engineering with real-world digital distribution to cut operational overhead and build scalable, self-owned digital systems.",
      primaryCta: "Explore Case Studies & Proof",
      secondaryCta: "Book a Free Consultation",
      secondaryCtaHref:
        "https://wa.me/6281299989695?text=Hi%20Raza%2C%20I%27d%20like%20to%20book%20a%20free%20consultation%20for%20web%20engineering%20or%20AI%20automation.",
      authorityBar: [
        "Founder & CEO Azaadesigns ID",
        "Google Student Ambassador 2026 Finalist",
        "Lead Trainer Gemini Academy (Google for Education)",
        "Microsoft Elevate Certified (Azure AI)",
        "SINTA & Garuda Indexed Author",
      ],
      portraitCaption: "Raza Ikhsan Al Fitrah",
      portraitSubcaption: "Founder of Azaadesigns ID · Indonesia",
      chipTopLabel: "Verified Affiliate Payout",
      chipTopValue: "Rp31.3M+",
      chipBottomLabel: "Inventory Stock Variance",
      chipBottomValue: "~0% Variance",
    },
    metrics: {
      eyebrow: "PROVEN TRACK RECORD · VERIFIED METRICS",
      items: [
        {
          id: "shopee",
          target: 31.3,
          prefix: "Rp",
          suffix: "M+ IDR",
          decimals: 1,
          displayValue: "Rp31.3M+ IDR",
          label:
            "Verified Shopee Affiliate Commission Paid Out (4+ Years Organic Traffic)",
        },
        {
          id: "products",
          target: 10,
          suffix: "+",
          displayValue: "10+",
          label:
            "Active Digital Product Lines & Services in Azaadesigns ID Ecosystem",
        },
        {
          id: "ai-efficiency",
          target: 60,
          suffix: "%+",
          displayValue: "60%+",
          label:
            "Content & Workflow Time Reduction via Multi-Agent AI Pipeline (n8n + Gemini)",
        },
        {
          id: "inventory",
          target: 0,
          prefix: "~",
          suffix: "%",
          displayValue: "~0%",
          label:
            "Physical-to-System Stock Variance (Web Inventory v3.5 — PT Citra Buana Delapan)",
        },
        {
          id: "students",
          target: 50,
          suffix: "+",
          displayValue: "50+",
          label:
            "Vocational Students Trained & Published in Accredited National Journal (2026)",
        },
      ],
    },
    about: {
      eyebrow: "EXECUTIVE PROFILE & PHILOSOPHY",
      title: "Santri Values × Engineering Rigor",
      subtitle:
        "From bootstrapping a digital brand in a boarding school to architecting lean web applications and AI automation systems.",
      storyTitle: "Executive Story (Bootstrapped Origins)",
      storyBadge: "Est. Feb 27, 2022",
      storyParagraphs: [
        "Starting in 10th grade at an Islamic boarding school (MA Nurul Hasby) with nothing more than a budget smartphone, I taught myself affiliate marketing, digital product funnels, and software engineering—bootstrapping Azaadesigns ID on February 27, 2022.",
        "Today, as an Informatics Engineering student at STTI Sony Sugema and Head of Communications & Information at the Student Senate, I combine boarding-school discipline with modern engineering rigor.",
      ],
      philosophyTitle: "Core Philosophy & Ethos",
      philosophyBadge: "Operating Principles",
      philosophyPillars: [
        {
          title: "High Grit & Execution-First",
          description:
            "Focused on shipping production systems that solve real operational bottlenecks.",
        },
        {
          title: "Empathetic Tech Democratizer",
          description:
            "Championing free AI literacy (Gemini Academy) so students and SMEs aren't left behind.",
        },
        {
          title: "Integrity & Ownership",
          description:
            "Grounded in accountability, transparent communication, and disciplined delivery.",
        },
      ],
      visionTitle: "Vision",
      visionText:
        "To democratize practical AI automation and self-owned web infrastructure for SMEs and young digital creators—enabling global competitiveness without heavy third-party SaaS lock-in.",
      missionTitle: "Mission",
      missionItems: [
        "Architect lean, high-performance web applications owned outright by clients.",
        "Orchestrate practical AI workflows that cut repetitive manual labor.",
        "Build inclusive, practice-driven digital entrepreneurship communities.",
      ],
      timelineTitle: "Career, Leadership & Education Timeline",
      timelineTabs: {
        work: "Work",
        leadership: "Leadership",
        education: "Education",
      },
      timelineEntries: [
        {
          id: "azaadesigns",
          tab: "work",
          role: "Founder & CEO",
          organization: "Azaadesigns ID & Azaafarshop ID",
          period: "Feb 2022 – Present",
          description:
            "Leading business strategy, lean web infrastructure, 10+ digital product lines, core team operations (with Nasywa Azizah & Dzeki Liu), VIP creator community, and 1-on-1 affiliate mentoring.",
        },
        {
          id: "ptcbd",
          tab: "work",
          role: "Frontend / Web Developer",
          organization: "PT Citra Buana Delapan",
          period: "Dec 2025 – Present",
          description:
            "Designed, built, and deployed Web Inventory v3.5 (ptcbd.online) using PHP, MySQL, Tailwind CSS, and JavaScript for real-time warehouse stock tracking.",
        },
        {
          id: "sema",
          tab: "leadership",
          role: "Head of Communications & IT (Ketua Divisi Kominfo)",
          organization: "Student Senate (SEMA) STTI Sony Sugema",
          period: "2026 – Present",
          description:
            "Leading digital publications, campus visual standardization, a 100% unified Digital Link Hub, and the official Student Senate web portal for the 2026–2027 term.",
        },
        {
          id: "trainer",
          tab: "leadership",
          role: "Lead Trainer, Public Speaker & Community Contributor",
          organization: "Gemini Academy · Dicoding (DCN) · Blanker.co",
          period: "2024 – Present",
          description:
            "Lead Trainer for Gemini Academy by Azaadesigns ID (Google for Education / Paideia), Speaker for Vocational Digital Entrepreneurship PKM, Dicoding Community Network (DCN) Contributor, & @blanker.co Ambassador.",
        },
        {
          id: "pesantren",
          tab: "leadership",
          role: "Santri Mentor & Vocational Coordinator",
          organization: "Ponpes PPANA & BLK Komunitas",
          period: "Jul 2019 – Jul 2025",
          description:
            "Mentored boarding-school peers in daily discipline and digital literacy, and coordinated the Ministry of Manpower's 240-hour SKKNI Graphic Design vocational program.",
        },
        {
          id: "sttiss",
          tab: "education",
          role: "B.Sc. in Informatics Engineering (S1 Teknik Informatika)",
          organization: "STTI Sony Sugema",
          period: "2025 – Present",
          description:
            "Focusing on software engineering, modern web architecture, applied generative AI, and peer-reviewed community impact research.",
        },
        {
          id: "manurulhasby",
          tab: "education",
          role: "Mathematics & Natural Sciences (MIPA)",
          organization: "MA Nurul Hasby",
          period: "2022 – 2025",
          description:
            "Completed high school in an Islamic boarding school environment while bootstrapping Azaadesigns ID and self-teaching graphic design, web fundamentals, and digital marketing.",
        },
      ],
    },
    skills: {
      eyebrow: "SKILLS & TECH STACK MATRIX",
      title: "End-to-End Execution from Code to Market",
      subtitle:
        "A multidisciplinary toolkit uniting full-stack engineering, AI workflow automation, product design, and organic digital growth.",
      categories: [
        {
          id: "web",
          icon: "code",
          title: "Web & Software Engineering",
          subtitle:
            "Building fast, lean, production-ready web platforms tailored for real operational needs.",
          skills: [
            "HTML5",
            "CSS3",
            "Tailwind CSS",
            "JavaScript (ES6+)",
            "React.js",
            "Next.js",
            "Node.js",
            "Express.js",
            "React Native",
            "Electron",
            "PHP",
            "MySQL",
            "Supabase",
            "Three.js (WebGL)",
            "Vercel",
            "Hostinger",
          ],
        },
        {
          id: "ai",
          icon: "cpu",
          title: "AI, Cloud & Automation",
          subtitle:
            "Orchestrating multi-agent pipelines and generative AI integrations that eliminate repetitive overhead.",
          skills: [
            "Google Gemini API",
            "Google AI Studio",
            "Microsoft Azure Generative AI",
            "Google Cloud Platform (Compute Engine, VPC, IAM, Storage)",
            "n8n Workflow Automation",
            "Prompt Engineering",
            "Spec-Driven Development",
          ],
        },
        {
          id: "design",
          icon: "palette",
          title: "Creative & Product Design",
          subtitle:
            "Crafting crisp UI prototypes and high-converting visual assets backed by national certification.",
          skills: [
            "SKKNI Graphic Design (240 JP)",
            "Canva Pro",
            "CapCut Desktop (Grade A)",
            "Figma UI/UX Prototyping",
          ],
        },
        {
          id: "growth",
          icon: "trending",
          title: "Digital Growth & Leadership",
          subtitle:
            "Battle-tested organic acquisition, community operations, and technical public speaking.",
          skills: [
            "Shopee & TikTok Affiliate (4+ Years)",
            "Sales Funneling",
            "Direct-Response Copywriting",
            "Lynk.id Storefront (100/100)",
            "Community Building",
            "Public Speaking",
          ],
        },
      ],
    },
    projects: {
      eyebrow: "SELECTED PROJECTS & CASE STUDIES",
      title: "Production Systems & Verified Impact",
      subtitle:
        "Every build solves a concrete operational or market bottleneck—click any card to inspect the full case study.",
      filters: {
        all: "All",
        techpreneur: "Techpreneur",
        web: "Web Development",
        ai: "AI & Automation",
        affiliate: "Affiliate Marketing",
        trainer: "Trainer & Speaker",
      },
      viewCaseStudyLabel: "Inspect Case Study",
      modalLabels: {
        challenge: "The Challenge",
        solution: "Architecture & Solution",
        impact: "Measurable Impact",
        techStack: "Core Tech Stack",
        liveLinks: "Live & Reference Links",
        discussProject: "Discuss a Similar Build",
        close: "Close",
      },
      items: [
        {
          id: "azaadesigns-ecosystem",
          title: "Azaadesigns ID — AI-Powered Digital Creator & Tech Ecosystem",
          subtitle: "Self-Owned Digital Commerce, Web Services & AI Education Hub",
          category: "techpreneur",
          categoryLabel: "Techpreneur",
          summary:
            "Bootstrapped digital business ecosystem housing 10+ active products & services (Portfolio Web Service, Affiliate Mentoring, 8 AI Agents, 1,000+ Digital Assets Bundle, Free Gemini Academy, 20% Partner Program). Eliminated recurring third-party SaaS membership fees through lean custom architecture.",
          challenge:
            "Emerging creators and SMEs are often locked into expensive monthly SaaS subscriptions and fragmented storefronts that erode margins.",
          solution:
            "Engineered a self-owned ecosystem using Next.js, PHP, MySQL, Supabase, n8n, and Gemini API—unifying 10+ digital product lines, custom web services, a 20% affiliate partner program, and free Gemini Academy access under one roof.",
          impact: [
            "10+ active digital product lines & services running in one unified ecosystem",
            "Eliminated recurring third-party SaaS platform subscription costs",
            "Powers free Gemini Academy AI literacy & an active VIP creator community",
          ],
          stack: [
            "Next.js",
            "PHP",
            "MySQL",
            "Supabase",
            "n8n",
            "Gemini API",
            "Vercel",
          ],
          previewVariant: "azaadesigns",
          imagePath: "/images/azaadesigns-logo.png",
          badgeMetric: "10+ Product Lines",
          links: [
            {
              label: "Ecosystem Web",
              url: "https://web-new-azaadesigns-id.vercel.app/",
            },
            {
              label: "Lynk.id Storefront",
              url: "https://lynk.id/azaa_designs",
            },
          ],
        },
        {
          id: "web-inventory-v35",
          title: "Web Inventory v3.5 — PT Citra Buana Delapan",
          subtitle: "Real-Time Warehouse Inventory Management (ptcbd.online)",
          category: "web",
          categoryLabel: "Web Development",
          summary:
            "Real-time warehouse inventory management system (ptcbd.online) engineered with a low-friction UI for non-technical warehouse operators on shared hosting. Reduced physical-to-system stock variance to near ~0% and accelerated weekly executive reporting.",
          challenge:
            "Manual stock logging created discrepancies between physical warehouse shelves and weekly management reports, while operators needed a zero-friction interface.",
          solution:
            "Designed, built, and deployed Web Inventory v3.5 using PHP, MySQL, Tailwind CSS, and JavaScript optimized for shared hosting—featuring instant stock-in/out mutations, role-based access, and executive reporting views.",
          impact: [
            "Reduced physical-to-system stock variance to near ~0%",
            "Accelerated weekly executive inventory reporting workflows",
            "Runs reliably with minimal infrastructure overhead on shared hosting",
          ],
          stack: ["HTML5", "Tailwind CSS", "JavaScript", "PHP", "MySQL"],
          previewVariant: "inventory",
          imagePath: "/images/inventory-v35.png",
          badgeMetric: "~0% Variance",
          links: [
            {
              label: "Production Domain",
              url: "https://ptcbd.online",
            },
          ],
        },
        {
          id: "presengo",
          title: "PresenGo — Modern Employee Attendance System",
          subtitle: "Structured Employee Attendance & HR Recap Dashboard",
          category: "web",
          categoryLabel: "Web Development",
          summary:
            "Modern web-based employee attendance platform featuring structured authentication and a streamlined admin tracking dashboard for HR operational efficiency.",
          challenge:
            "Manual attendance sheets slowed down monthly HR reconciliation and lacked real-time visibility into daily team check-ins.",
          solution:
            "Developed a responsive attendance web app with role-separated employee and admin views, structured authentication, and an executive attendance summary dashboard.",
          impact: [
            "Structured daily check-in/out tracking with timestamp accountability",
            "Streamlined admin dashboard simplifies HR attendance audits",
            "Clean responsive UX across both desktop and mobile browsers",
          ],
          stack: ["HTML5", "CSS3", "JavaScript", "PHP", "MySQL"],
          previewVariant: "presengo",
          imagePath: "/images/presengo.png",
          badgeMetric: "HR Efficiency",
          links: [],
        },
        {
          id: "autocare",
          title: "AutoCare — Workshop Operations Management System",
          subtitle: "Full-Stack Automotive Workshop & Customer Service Platform",
          category: "web",
          categoryLabel: "Web Development",
          summary:
            "Full-stack web management platform for automotive workshops to streamline customer records and service tracking.",
          challenge:
            "Automotive workshops struggled with paper-based customer logs, fragmented repair histories, and unclear service queue visibility.",
          solution:
            "Built a full-stack web platform using JavaScript, PHP, MySQL, and REST APIs to digitize customer profiles, vehicle service logs, and workshop job queues.",
          impact: [
            "100% digitized customer records and vehicle service histories",
            "Clear service queue visibility from intake to completion",
            "Modular REST API design ready for future billing extensions",
          ],
          stack: ["JavaScript", "PHP", "MySQL", "REST API"],
          previewVariant: "autocare",
          imagePath: "/images/autocare.png",
          badgeMetric: "Full-Stack Ops",
          links: [],
        },
        {
          id: "word-animations-ai",
          title: "Word Animations ID & 8 AI Agent Automation Suite",
          subtitle: "Kinetic Typography Studio & Multi-Agent AI Workflows",
          category: "ai",
          categoryLabel: "AI & Automation",
          summary:
            "Kinetic typography web studio for faceless affiliate content paired with an 8-agent specialized AI suite and n8n + Gemini API workflow pipelines—cutting content and operations turnaround time by 60%+.",
          challenge:
            "Daily faceless affiliate content production, copywriting, and digital operations created heavy manual bottlenecks.",
          solution:
            "Created Word Animations ID for rapid kinetic text video assets alongside 8 specialized AI agents and automated n8n + Gemini API + Supabase pipelines.",
          impact: [
            "60%+ reduction in content production and operational turnaround time",
            "Enables rapid faceless affiliate video creation without heavy editing suites",
            "Reusable 8-agent AI workflow covering content, branding, tech, and finance",
          ],
          stack: [
            "n8n",
            "Gemini API",
            "Supabase",
            "Prompt Engineering",
            "Web App",
          ],
          previewVariant: "word-ai",
          imagePath: "/images/word-animations.png",
          badgeMetric: "60%+ Time Saved",
          links: [],
        },
        {
          id: "shopee-affiliate-engine",
          title: "Shopee & TikTok Affiliate Organic Growth Engine",
          subtitle: "4+ Years Organic Distribution & 1-on-1 Private Mentoring",
          category: "affiliate",
          categoryLabel: "Affiliate Marketing",
          summary:
            "Organic traffic monetization engine refined over 4+ years without paid-ad dependency, expanded into 1-on-1 Private Mentoring and a VIP creator community. Verified Shopee Affiliate commission paid out: Rp31,323,769 IDR.",
          challenge:
            "Most beginner affiliates burn cash on paid ads without mastering organic product research, retention hooks, or repeatable conversion funnels.",
          solution:
            "Refined an organic-first affiliate methodology over 4+ years covering winning-product discovery, high-retention video hooks, and algorithm optimization—now taught through 1-on-1 Private Mentoring and the Azaadesigns ID VIP community.",
          impact: [
            "Rp31,323,769 IDR verified Shopee Affiliate commissions paid out",
            "4+ years of sustained organic traffic without paid-ad dependency",
            "Structured 1-on-1 mentoring & VIP community empowering new creators",
          ],
          stack: [
            "Shopee Affiliate",
            "TikTok Affiliate",
            "Sales Funneling",
            "Copywriting",
            "Lynk.id",
          ],
          previewVariant: "shopee",
          imagePath: "/images/shopee-proof.png",
          badgeMetric: "Rp31.3M+ Paid",
          links: [
            {
              label: "Mentoring Program",
              url: "https://lynk.id/azaa_designs",
            },
          ],
        },
        {
          id: "gemini-academy-pkm",
          title: "Gemini Academy & Published Digital Entrepreneurship Research",
          subtitle: "Google for Education Trainer & Accredited Journal Author",
          category: "trainer",
          categoryLabel: "Trainer & Speaker",
          summary:
            "Lead Trainer for Gemini Academy by Azaadesigns ID (Google for Education / Paideia) and curriculum architect for the Digital Entrepreneurship workshop at SMK Tunas Unggul (50+ students, 10+ business prototypes). Officially published in the accredited journal Aksi Kita (2026, SINTA ID 6810439, Garuda ID 10673060).",
          challenge:
            "Vocational students needed hands-on AI literacy and practical digital entrepreneurship frameworks rather than passive lectures.",
          solution:
            "Architected a peer-to-peer practice curriculum for SMK Tunas Unggul Cikarang Barat and led Gemini Academy AI sessions, guiding 50+ students to ship 10+ culinary SME business prototypes and publishing the evaluated methodology.",
          impact: [
            "50+ vocational students trained, producing 10+ live business prototypes",
            "Published in accredited national journal Aksi Kita (2026)",
            "Indexed on SINTA (ID: 6810439) & Garuda (ID: 10673060)",
          ],
          stack: [
            "Google for Education",
            "Gemini Academy",
            "Curriculum Design",
            "Public Speaking",
            "SINTA / Garuda",
          ],
          previewVariant: "gemini-pkm",
          badgeMetric: "50+ Students · SINTA",
          links: [
            {
              label: "SINTA Profile",
              url: "https://sinta.kemdiktisaintek.go.id/authors/profile/6810439/?view=garuda",
            },
            {
              label: "Garuda Profile",
              url: "https://garuda.kemdiktisaintek.go.id/author/view/10673060",
            },
          ],
        },
        {
          id: "founder-command-center",
          title: "Founder Command Center (Note-Jadwal.Founder) & SEMA Digital Hub",
          subtitle: "Unified Founder Workspace & 100% Integrated Campus Hub",
          category: "web",
          categoryLabel: "Web Development",
          summary:
            "Unified founder productivity command center for tracking schedules, client builds, and cashflow—alongside a 100% centralized Digital Link Hub built for STTI Sony Sugema Student Senate operations.",
          challenge:
            "Balancing university coursework, client engineering builds, business cashflow, and student senate administration required lightweight, centralized web tools.",
          solution:
            "Built Note-Jadwal.Founder as a focused personal command center for schedules, projects, and finances, alongside a 100% unified Digital Link Hub streamlining all STTI Sony Sugema student forms and announcements.",
          impact: [
            "100% centralized student administration & form hub for SEMA STTI Sony Sugema",
            "Unified daily visibility across founder schedules, client projects, and cashflow",
            "Open-source Note-Jadwal.Founder repository available on GitHub",
          ],
          stack: ["JavaScript", "Web App", "UI Architecture", "GitHub"],
          previewVariant: "founder-hub",
          badgeMetric: "100% Unified",
          links: [
            {
              label: "GitHub Repository",
              url: "https://github.com/Tuan-Raza/Note-Jadwal.Founder",
            },
          ],
        },
      ],
    },
    certifications: {
      eyebrow: "CERTIFICATIONS, PUBLICATIONS & HONORS",
      title: "Verified Credentials",
      subtitle:
        "Official industry certifications, accredited academic publications, and community honors with verification IDs.",
      filters: {
        all: "All",
        "ai-cloud": "AI & Cloud",
        "design-media": "Design & Media",
        "leadership-academic": "Leadership & Academic",
      },
      verificationLabel: "Verification ID",
      items: [
        {
          id: "gsa-2026",
          title: "Google Student Ambassador (GSA) 2026 — Finalist",
          issuer: "Google",
          year: "2026",
          category: "leadership-academic",
          categoryLabel: "Leadership & Academic",
          highlight: true,
        },
        {
          id: "gemini-academy",
          title:
            "Lead Trainer & Speaker — Gemini Academy Batch 2 & Certified Batch 1",
          issuer: "Google for Education / Paideia",
          year: "2026",
          category: "ai-cloud",
          categoryLabel: "AI & Cloud",
          highlight: true,
        },
        {
          id: "azure-genai",
          title: "Developing Generative AI Applications on Azure",
          issuer: "Microsoft Elevate & Dicoding",
          year: "Jan 2026",
          category: "ai-cloud",
          categoryLabel: "AI & Cloud",
          verificationCode: "elevate/certificate/2026/ONLAL3V0RO",
          highlight: true,
        },
        {
          id: "gcp-fundamentals",
          title: "Google Cloud Fundamentals",
          issuer: "Dicoding Indonesia",
          year: "Nov 2025 – Nov 2028",
          category: "ai-cloud",
          categoryLabel: "AI & Cloud",
          verificationCode: "JMZVVL5Q3ZN9",
        },
        {
          id: "dcn-contributor",
          title: "Dicoding Community Network (DCN) — Community Contributor",
          issuer: "Dicoding Indonesia",
          year: "Jun 2026",
          category: "leadership-academic",
          categoryLabel: "Leadership & Academic",
        },
        {
          id: "skkni-design",
          title: "National Graphic Design Competency Certification (240 JP — SKKNI)",
          issuer: "Ministry of Manpower RI / BLK Komunitas",
          year: "Sep 2024",
          category: "design-media",
          categoryLabel: "Design & Media",
          verificationCode: "2409079131981C",
          highlight: true,
        },
        {
          id: "sinta-garuda",
          title:
            "Published Author — Accredited Community Service Journal (Aksi Kita)",
          issuer: "SINTA & Garuda Kemdiktisaintek",
          year: "2026",
          category: "leadership-academic",
          categoryLabel: "Leadership & Academic",
          verificationCode: "SINTA 6810439 · Garuda 10673060",
          highlight: true,
          link: "https://sinta.kemdiktisaintek.go.id/authors/profile/6810439/?view=garuda",
        },
        {
          id: "lynk-perfect",
          title: "Perfect Score 100/100 — Digital Product Commerce (Lynk.id)",
          issuer: "Skillpedia Indonesia",
          year: "Jan 2026",
          category: "design-media",
          categoryLabel: "Design & Media",
          verificationCode: "44820.181578.226324",
        },
        {
          id: "capcut-grade-a",
          title: "Grade A (85/100) — CapCut Desktop Video Editing",
          issuer: "Skillpedia Indonesia",
          year: "Jan 2026",
          category: "design-media",
          categoryLabel: "Design & Media",
          verificationCode: "44820.10935.218238",
        },
        {
          id: "simplilearn-ai",
          title: "Artificial Intelligence Beginners Guide & AI in Finance",
          issuer: "Simplilearn SkillUp",
          year: "Jan 2026",
          category: "ai-cloud",
          categoryLabel: "AI & Cloud",
          verificationCode: "9666688 & 9671135",
        },
        {
          id: "public-speaking",
          title: "Basic Public Speaking: No More Gugup",
          issuer: "Speak Up Academy Hub",
          year: "Apr 2026",
          category: "leadership-academic",
          categoryLabel: "Leadership & Academic",
        },
        {
          id: "canva-sharing",
          title: "Canva Ambassador Sharing Session (4 JP)",
          issuer: "Glow Up with Canva",
          year: "2026",
          category: "design-media",
          categoryLabel: "Design & Media",
          verificationCode: "WEB2442452026",
        },
        {
          id: "tech-conferences",
          title:
            "Tech Conferences & Webinars: Cadence Connect (Hitachi/Dynatech), Codesphered, AIFEST 2026 & GDGOC ITB STACK 2026",
          issuer: "Industry & Developer Communities",
          year: "2026",
          category: "ai-cloud",
          categoryLabel: "AI & Cloud",
          verificationCode: "AIFEST-2026-AFSS-02",
        },
      ],
    },
    services: {
      eyebrow: "SERVICES & TRANSPARENT RATE CARD",
      title: "Clear Scope, Production-Ready Delivery",
      subtitle:
        "Transparent pricing with zero hidden vendor lock-in. Pick the engagement tier that matches your current stage.",
      pillars: [
        {
          id: "web-dev",
          icon: "globe",
          title: "Custom Web Portofolio & Business Web Apps",
          subtitle:
            "Fast, responsive, self-owned web applications engineered to convert visitors and streamline operations.",
          tiers: [
            {
              name: "Starter Personal Landing Page",
              price: "From Rp99K IDR (~$7 USD)",
              originalPrice: "Rp199K",
              badge: "Promo",
              description:
                "Clean 1-page personal brand site, bio hub, or focused single-offer landing page.",
              features: [
                "Mobile-first responsive layout & fast load performance",
                "Direct WhatsApp & social conversion CTAs",
                "Production deployment & basic handover guide",
              ],
              ctaLabel: "Order Starter Page",
              waMessage:
                "Hi Raza, I'm interested in the Starter Personal Landing Page (From Rp99K IDR / ~$7 USD). Can we discuss details?",
            },
            {
              name: "Pro Interactive Showcase",
              price: "From Rp175K IDR (~$12 USD)",
              originalPrice: "Rp350K",
              badge: "Best Value",
              isBestValue: true,
              description:
                "Multi-section executive portfolio featuring smooth motion, case studies, and high-converting CTAs.",
              features: [
                "Multi-section interactive layout + motion & project gallery",
                "Conversion-focused copy structure & WhatsApp/email flows",
                "Baseline SEO metadata & cross-device QA",
              ],
              ctaLabel: "Choose Pro Showcase",
              waMessage:
                "Hi Raza, I'd like to book the Pro Interactive Showcase package (From Rp175K IDR / ~$12 USD). What's the timeline?",
            },
            {
              name: "Custom Full-Stack Web App / Business System",
              price: "Custom USD/IDR Quote",
              badge: "Free Discovery Call",
              description:
                "Inventory systems, internal dashboards, attendance apps, or lean SaaS MVPs built to your exact workflow.",
              features: [
                "Full-stack engineering (Next.js / PHP / MySQL / Supabase)",
                "Role-based access & real-time operational reporting",
                "Complimentary discovery call & transparent scoping",
              ],
              ctaLabel: "Book Discovery Call",
              waMessage:
                "Hi Raza, I'd like to schedule a free discovery call for a Custom Full-Stack Web App / Business System.",
            },
          ],
        },
        {
          id: "ai-automation",
          icon: "bot",
          title: "AI Workflow & Business Automation",
          subtitle:
            "Eliminate repetitive manual tasks with 60%+ efficiency gains using specialized AI agents and automated pipelines.",
          tiers: [
            {
              name: "8 Ready-to-Use AI Agents Suite",
              price: "Rp49K–149K IDR",
              badge: "Lifetime Access",
              isBestValue: true,
              description:
                "Lifetime access to 8 specialized AI assistants tailored for content, copywriting, research, branding, and finance.",
              features: [
                "8 structured AI assistants ready for immediate deployment",
                "One-time payment (Lifetime Access), zero monthly fees",
                "Practical playbook for creators and lean teams",
              ],
              ctaLabel: "Get 8 AI Agents",
              waMessage:
                "Hi Raza, I'd like to purchase the 8 Ready-to-Use AI Agents Suite (Lifetime Access). How do I get started?",
            },
            {
              name: "Custom n8n + Gemini API + Supabase Pipeline",
              price: "Custom Project Quote",
              badge: "60%+ Efficiency",
              description:
                "Bespoke automation pipelines for content ops, lead routing, data syncing, and internal workflows.",
              features: [
                "End-to-end n8n orchestration with Gemini API & Supabase",
                "Engineered for 60%+ workflow turnaround reduction",
                "Clean documentation & full system ownership handover",
              ],
              ctaLabel: "Scope AI Automation",
              waMessage:
                "Hi Raza, I want to discuss a Custom n8n + Gemini API + Supabase Automation Pipeline for my workflow.",
            },
          ],
        },
        {
          id: "mentoring-speaking",
          icon: "graduation",
          title: "Private Mentoring, Digital Ecosystem & Speaking",
          subtitle:
            "Hands-on guidance rooted in verified affiliate revenue, digital commerce systems, and national AI workshops.",
          tiers: [
            {
              name: "1-on-1 Shopee Affiliate & Organic Funnel Mentoring",
              price: "Program Consultation",
              badge: "Indonesian Market",
              isBestValue: true,
              description:
                "Intensive 1-on-1 mentoring covering full curriculum, execution, and account audits backed by Rp31.3M+ paid commissions.",
              features: [
                "Winning product research & organic short-form hook formulas",
                "Direct account audit & conversion optimization feedback",
                "Access to the Azaadesigns ID VIP creator community",
              ],
              ctaLabel: "Inquire 1-on-1 Mentoring",
              waMessage:
                "Hi Raza, I'm interested in the 1-on-1 Shopee Affiliate & Organic Funnel Mentoring program.",
            },
            {
              name: "1,000+ Digital Assets Bundle + Storefront Mentoring",
              price: "From Rp49K–99K IDR",
              badge: "Ready to Launch",
              description:
                "1,000+ ready-to-use digital products paired with Lynk.id storefront setup mentoring.",
              features: [
                "1,000+ curated digital assets ready for commercial use",
                "Step-by-step Lynk.id storefront setup guidance",
                "Fastest launchpad for your first digital product stream",
              ],
              ctaLabel: "Get Digital Bundle",
              waMessage:
                "Hi Raza, I'd like to get the 1,000+ Digital Assets Bundle + Storefront Setup Mentoring.",
            },
            {
              name: "Guest Speaker / Workshop Trainer",
              price: "By Invitation / Collaboration",
              badge: "Campus & Events",
              description:
                "Practical workshops on AI Productivity, Vibe Coding, and Tech Entrepreneurship for schools, universities, and communities.",
              features: [
                "Topics: Gemini AI, Vibe Coding, Web & Tech Entrepreneurship",
                "Interactive hands-on methodology with real prototypes",
                "Proven track record training 50+ students & Gemini Academy cohorts",
              ],
              ctaLabel: "Invite as Speaker",
              waMessage:
                "Hi Raza, we'd love to invite you as a guest speaker / workshop trainer for our upcoming event.",
            },
          ],
        },
      ],
    },
    marquee: {
      eyebrow: "TRUSTED INSTITUTIONS & ECOSYSTEM COLLABORATIONS",
      institutions: [
        "STTI Sony Sugema",
        "PT Citra Buana Delapan",
        "Google for Education",
        "Microsoft Elevate",
        "Dicoding Indonesia",
        "Kemnaker RI / BLK Komunitas",
        "SMK Tunas Unggul",
        "Senat Mahasiswa STTISS",
        "Azaadesigns ID",
        "Paideia",
        "Blanker.co",
      ],
    },
    contact: {
      eyebrow: "START A CONVERSATION",
      headline:
        "Ready to Build Lean Web Systems, Automate Workflows, or Bring an Execution-Driven Builder to Your Team?",
      subtext:
        "Open for freelance web engineering, AI automation projects, remote tech opportunities, and speaking collaborations.",
      formTitle: "Send a Direct Brief",
      nameLabel: "Full Name",
      namePlaceholder: "e.g. Alex Rivera",
      emailLabel: "Email Address",
      emailPlaceholder: "you@company.com",
      topicLabel: "Collaboration Topic",
      topics: [
        "Portfolio Website / Company Profile",
        "Custom Full-Stack Web App / Business System",
        "AI Automation (n8n, Gemini API, AI Agents)",
        "Private Affiliate Mentoring / Digital Ecosystem",
        "Guest Speaking / Workshop Invitation",
        "Remote Engineering / Internship Opportunity",
      ],
      messageLabel: "Project or Collaboration Brief",
      messagePlaceholder:
        "Share your goals, timeline, or how we can collaborate...",
      submitWhatsappLabel: "Send via WhatsApp",
      submitEmailLabel: "Or Send via Email",
      formNote:
        "Submits directly into a pre-formatted WhatsApp message (+62 812-9998-9695) or your email client—no account required.",
      linksTitle: "Verified Official Channels",
      linksSubtitle: "Connect directly through any official profile below.",
      officialLinks: [
        {
          id: "wa",
          label: "Official WhatsApp",
          value: "+62 812-9998-9695",
          href: "https://wa.me/6281299989695",
          category: "direct",
        },
        {
          id: "email-biz",
          label: "Business Email",
          value: "azaadesigns.id@gmail.com",
          href: "mailto:azaadesigns.id@gmail.com",
          category: "direct",
        },
        {
          id: "email-personal",
          label: "Personal Email",
          value: "azzyycans@gmail.com",
          href: "mailto:azzyycans@gmail.com",
          category: "direct",
        },
        {
          id: "ecosystem-web",
          label: "Ecosystem Website",
          value: "azaadesignsid.site",
          href: "https://azaadesignsid.site",
          category: "platform",
        },
        {
          id: "lynk",
          label: "Digital Store (Lynk.id)",
          value: "lynk.id/azaa_designs",
          href: "https://lynk.id/azaa_designs",
          category: "platform",
        },
        {
          id: "linkedin",
          label: "LinkedIn",
          value: "in/raza-ikhsan-al-fitrah",
          href: "https://www.linkedin.com/in/raza-ikhsan-al-fitrah",
          category: "social",
        },
        {
          id: "github",
          label: "GitHub",
          value: "github.com/Tuan-Raza",
          href: "https://github.com/Tuan-Raza",
          category: "platform",
        },
        {
          id: "sinta",
          label: "SINTA Author",
          value: "ID 6810439",
          href: "https://sinta.kemdiktisaintek.go.id/authors/profile/6810439/?view=garuda",
          category: "academic",
        },
        {
          id: "garuda",
          label: "Garuda Author",
          value: "ID 10673060",
          href: "https://garuda.kemdiktisaintek.go.id/author/view/10673060",
          category: "academic",
        },
        {
          id: "ig-official",
          label: "Instagram Official",
          value: "@tuanraza.official",
          href: "https://instagram.com/tuanraza.official",
          category: "social",
        },
        {
          id: "ig-personal",
          label: "Instagram Personal",
          value: "@raaa_zaaaa",
          href: "https://instagram.com/raaa_zaaaa",
          category: "social",
        },
        {
          id: "ig-brand",
          label: "Instagram Brand",
          value: "@azaadesigns_id",
          href: "https://instagram.com/azaadesigns_id",
          category: "social",
        },
        {
          id: "youtube",
          label: "YouTube",
          value: "@chanel_cacan",
          href: "https://www.youtube.com/@chanel_cacan",
          category: "social",
        },
      ],
    },
    footer: {
      copyright:
        "© 2026 Raza Ikhsan Al Fitrah — Full-Stack Digital Entrepreneur & Founder of Azaadesigns ID. Crafted with Santri Values × Engineering Rigor.",
      backToTop: "Back to Top",
    },
  },
};
