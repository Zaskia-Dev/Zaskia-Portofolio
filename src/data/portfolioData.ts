export type ProjectCategory =
  | "all"
  | "iot"
  | "cybersecurity"
  | "sdn-network"
  | "cloud-telecom"
  | "ai-datascience";

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, "all">;
  categoryLabel: string;
  featured?: boolean;
  year: string;
  courseOrContext: string;
  image: string;
  secondaryImage?: string;
  liveDemoUrl?: string;
  summary: string;
  problem: string;
  solution: string;
  highlights: string[];
  metrics: { label: string; value: string }[];
  techStack: string[];
  codeSnippet?: {
    title: string;
    language: string;
    code: string;
  };
}

export interface DummyPortrait {
  id: string;
  label: string;
  roleTag: string;
  caption: string;
  svgAvatarType:
    | "editorial-crimson"
    | "magazine-taupe"
    | "cyber-hacker"
    | "academic-researcher";
  badgeText: string;
}

export interface PublicationItem {
  id: string;
  number: string;
  title: string;
  type: "LINKEDIN PUBLICATION" | "SCIENTIFIC JOURNAL / PAPER";
  publisherOrVenue: string;
  year: string;
  summary: string;
  tags: string[];
  projectRefId?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  tag: string;
  source: "LinkedIn Profile" | "Google Cloud Skills Boost";
  badgeImage?: string;
  credentialDetail: string;
}

export const DUMMY_PORTRAITS: DummyPortrait[] = [
  {
    id: "pose-1",
    label: "Pose 01 · Monochrome Blazer & Pink Rim (Dummy)",
    roleTag: "TELECOMMUNICATION & CYBERSECURITY",
    caption: "Slot Foto Utama Hero (Ganti di /public/photos/kia-hero-1.jpg)",
    svgAvatarType: "editorial-crimson",
    badgeText: "DUMMY PHOTO 01 · B&W + PINK",
  },
  {
    id: "pose-2",
    label: "Pose 02 · Editorial Studio Cutout (Dummy)",
    roleTag: "CLOUD, NETWORK & VISUAL DESIGN",
    caption: "Slot Foto Magazine Cutout (Ganti di /public/photos/kia-hero-2.jpg)",
    svgAvatarType: "magazine-taupe",
    badgeText: "DUMMY PHOTO 02 · EDITORIAL",
  },
  {
    id: "pose-3",
    label: "Pose 03 · Cyber & SDN Lab Mode (Dummy)",
    roleTag: "PENTEST & SDN RESEARCHER",
    caption: "Slot Foto Lab Praktikum (Ganti di /public/photos/kia-lab-3.jpg)",
    svgAvatarType: "cyber-hacker",
    badgeText: "DUMMY PHOTO 03 · LAB MODE",
  },
  {
    id: "pose-4",
    label: "Pose 04 · Campus & HMST Leadership (Dummy)",
    roleTag: "KEPALA BURT HMST • UPI",
    caption: "Slot Foto Organisasi HMST (Ganti di /public/photos/kia-hmst-4.jpg)",
    svgAvatarType: "academic-researcher",
    badgeText: "DUMMY PHOTO 04 · HMST UPI",
  },
];

export const PROFILE_DATA = {
  name: "Zaskia Az Zahra",
  shortName: "Zaskia",
  nim: "2404828",
  gpa: "3.72 / 4.00",
  phone: "+62 895-0572-5500",
  address: "Jl. Baladewa Gg.1 No.8A, Kec. Cicendo, Kota Bandung, Jawa Barat",
  scriptGreeting: "Hello, I'm",
  magazineScriptTitle: "Zaskia's",
  headlineRole: "TELECOMMUNICATION, CYBERSECURITY, CLOUD & IoT ENGINEER",
  subHeadline:
    "Undergraduate Telecommunication System Student at Universitas Pendidikan Indonesia (GPA 3.72/4.00)",
  location: "Bandung & Purwakarta, West Java, Indonesia",
  email: "zaskiaazzahra25@gmail.com",
  academicEmail: "zazaskiaa@upi.edu",
  linkedin: "https://www.linkedin.com/in/zaskia-az-zahra",
  linkedinHandle: "linkedin.com/in/zaskia-az-zahra",
  github: "https://github.com/zaskiaazzahra",
  cvUrl: "/CV_Zaskia_Az_Zahra.pdf",
  availability: "OPEN FOR INTERNSHIP, RESEARCH & COLLABORATION",
  bioShort:
    "Mahasiswa S1 Sistem Telekomunikasi Universitas Pendidikan Indonesia (IPK 3.72/4.00) dengan minat kuat pada Cybersecurity, Computer Networking (SDN & Fiber Optik), Cloud Computing (Google Cloud & Proxmox), Internet of Things (ESP32), serta Graphic Design.",
  linkedinSummaryEn:
    "I am an undergraduate student majoring in Telecommunication Systems at Universitas Pendidikan Indonesia, with a strong interest in Cybersecurity, Computer Networking, and Graphic Design. I am passionate about exploring network infrastructure, system security, and digital technologies, while also expressing creativity through visual design. I am eager to continuously expand my technical knowledge, strengthen my problem-solving skills, and develop creative solutions that bridge technology and visual communication. I am always open to learning new skills, exploring emerging technologies, and taking on opportunities that support my growth in the digital era.",
  quote:
    "Bridging resilient telecommunication infrastructure, cybersecurity rigor, and expressive visual communication in the digital era.",
  stats: [
    { value: "28", label: "TECHNICAL PROJECTS" },
    { value: "3.72", label: "CUMULATIVE GPA / 4.00 (UPI)" },
    { value: "7", label: "CERTIFICATIONS & CLOUD BADGES" },
    { value: "10", label: "PUBLICATIONS & RESEARCH" },
  ],
  marqueeItems: [
    "CYBERSECURITY & WPA2 PENTESTING",
    "GOOGLE CLOUD COMPUTING FOUNDATIONS",
    "SOFTWARE-DEFINED NETWORKING (OPENFLOW 1.3)",
    "FIBER OPTIC OTB & FUSION SPLICING",
    "IoT ESP32 • WOKWI • MQTT • NODE-RED",
    "PROXMOX VE TYPE-1 HYPERVISOR",
    "GRAPHIC DESIGN & VISUAL COMMUNICATION",
  ],
  linkedinTopSkills: [
    "Leading Positive Change",
    "Entrepreneurship",
    "Social Entrepreneurship",
    "Jaringan Komputer & Infrastruktur",
    "Keamanan Siber (Cybersecurity)",
    "Komputasi Awan (Cloud Computing)",
    "Machine Learning",
    "Pemrograman Python",
    "Internet of Things (IoT)",
    "Graphic Design",
  ],
  languages: [
    { lang: "Indonesian", level: "Native or Bilingual Proficiency" },
    { lang: "English", level: "PTESOL Score 550 · Upper-Intermediate (CEFR B2)" },
  ],
  honorsAwards: [
    {
      title:
        "Staf Terbaik Triwulan 2 dan Triwulan 3 Badan Legislatif (BL) HMST",
      issuer:
        "Kabinet Gema Sinergi — Himpunan Mahasiswa Sistem Telekomunikasi (HMST) UPI",
      period: "Periode 2025 – 2026",
      description:
        "Terpilih sebagai Staf Terbaik selama dua triwulan berturut-turut (Triwulan 2 & Triwulan 3) atas dedikasi, akurasi pengelolaan lebih dari 100 aset inventaris & database anggota, serta konsistensi publikasi visual agenda legislatif.",
    },
  ],
  education: [
    {
      period: "Agustus 2024 – Agustus 2028 (Sekarang)",
      degree:
        "Bachelor of Engineering (BE) — S1 Sistem Telekomunikasi (IPK 3.72/4.00)",
      institution: "Universitas Pendidikan Indonesia (UPI)",
      highlights:
        "Mempelajari jaringan telekomunikasi, serat optik (OTB & Fusion Splicing), sistem telekomunikasi radio & saluran transmisi (VSWR), pemrograman jaringan & SDN, keamanan jaringan, Internet of Things, virtualisasi & cloud (Google Cloud & Proxmox), rangkaian elektronika, serta data science & kecerdasan buatan.",
    },
    {
      period: "Juli 2021 – Mei 2024",
      degree: "Mathematics and Science (MIPA)",
      institution: "SMA Angkasa Lanud Husein Sastranegara Bandung",
      highlights:
        "Fokus akademik Matematika dan Ilmu Pengetahuan Alam serta aktif dalam kegiatan kepemimpinan dan keorganisasian siswa.",
    },
    {
      period: "Juli 2018 – Agustus 2021",
      degree: "Junior High School Education",
      institution: "SMPN 9 Bandung",
      highlights: "Pendidikan menengah pertama di Kota Bandung.",
    },
    {
      period: "Juli 2012 – Juli 2018",
      degree: "Elementary Education",
      institution: "SDN 015 Kresna Bandung",
      highlights: "Pendidikan dasar di Kota Bandung.",
    },
  ],
  experiences: [
    {
      period: "Januari 2026 – Sekarang",
      role: "Kepala Badan Urusan Rumah Tangga (BURT)",
      org: "Himpunan Mahasiswa Sistem Telekomunikasi (HMST UPI)",
      durationTag: "Full-time Organizational Leadership",
      bullets: [
        "Memimpin dan bertanggung jawab penuh atas 8 agenda kerja strategis di bidang kerumahtanggaan himpunan.",
        "Mengelola dan mengawasi pemeliharaan lebih dari 100 aset inventaris kesekretariatan himpunan agar tetap terdata, terawat, dan siap digunakan.",
        "Melakukan pembaruan (update) database pengurus dan anggota secara rutin setiap bulan untuk menjaga akurasi data organisasi.",
        "Mengelola publikasi agenda serta kegiatan Badan Legislatif (BL) HMST melalui media sosial secara berkala setiap bulan sebagai Social Media Specialist.",
        "Mengarahkan dan mengkoordinasikan pelaksanaan tugas tim terkait inventaris, pendataan bulanan, dan publikasi kegiatan.",
      ],
    },
    {
      period: "November 2024 – Desember 2025 (1 Tahun 2 Bulan)",
      role: "Staff Badan Urusan Rumah Tangga (BURT) & Social Media Specialist",
      org: "Himpunan Mahasiswa Sistem Telekomunikasi (HMST UPI)",
      durationTag: "1 yr 2 mos · Bandung / Purwakarta",
      bullets: [
        "Memelihara dan mencatat lebih dari 100 aset inventaris kesekretariatan himpunan secara berkelanjutan.",
        "Membantu pembaruan (update) database pengurus dan anggota himpunan setiap bulan.",
        "Mendukung publikasi agenda dan kegiatan BL HMST di media sosial setiap bulan sebagai Social Media Specialist.",
        "Berkoordinasi dengan pengurus lain dalam proses pendataan inventaris dan pemutakhiran informasi keanggotaan.",
      ],
    },
  ],
  certifications: [
    {
      id: "cert-gcp-netsec",
      title:
        "Google Cloud Computing Foundations: Networking & Security in Google Cloud",
      issuer: "Google Cloud Skills Boost / Career Launchpad APAC",
      year: "2025",
      tag: "GOOGLE CLOUD • NETWORK & SECURITY",
      source: "LinkedIn Profile",
      badgeImage: "/projects/gcp-netsec-badge.png",
      credentialDetail:
        "VPC Networks, Hybrid Cloud, Cloud Armor DDoS Protection, IAM, Terraform IaC & Cloud Monitoring.",
    },
    {
      id: "cert-gcp-infra",
      title:
        "Google Cloud Computing Foundations: Infrastructure in Google Cloud",
      issuer: "Google Cloud Skills Boost / Career Launchpad APAC",
      year: "2025",
      tag: "GOOGLE CLOUD • INFRASTRUCTURE",
      source: "LinkedIn Profile",
      badgeImage: "/projects/gcp-infra-badge.png",
      credentialDetail:
        "Cloud Storage, Cloud SQL MySQL, Spanner, Firestore, Bigtable, Pub/Sub Python, App Engine & Identity-Aware Proxy (IAP).",
    },
    {
      id: "cert-basic-cyber",
      title: "Basic Cybersecurity",
      issuer: "Cybersecurity Certification Track (LinkedIn)",
      year: "2025",
      tag: "CYBERSECURITY",
      source: "LinkedIn Profile",
      credentialDetail:
        "Network Defense, Threat Analysis, Cryptography, Wireless Security & Penetration Testing Fundamentals.",
    },
    {
      id: "cert-ml-beginner",
      title: "MACHINE LEARNING FOR BEGINNER",
      issuer: "AI & Data Science Certification Track (LinkedIn)",
      year: "2025",
      tag: "MACHINE LEARNING",
      source: "LinkedIn Profile",
      credentialDetail:
        "Supervised & Unsupervised Learning, Feature Engineering, Model Evaluation & Python Scikit-Learn Pipeline.",
    },
    {
      id: "cert-python-basic",
      title: "Dasar-Dasar Python",
      issuer: "Python Programming Certification (LinkedIn)",
      year: "2025",
      tag: "PYTHON PROGRAMMING",
      source: "LinkedIn Profile",
      credentialDetail:
        "Algoritma Pemrograman Python, Struktur Data, Automasi Jaringan & Scripting Telemetri.",
    },
    {
      id: "cert-gcp-lb-badge",
      title: "Implement Load Balancing on Compute Engine (Skill Badge)",
      issuer: "Google Cloud Skills Boost / Credly",
      year: "2025",
      tag: "GOOGLE CLOUD SKILL BADGE",
      source: "Google Cloud Skills Boost",
      badgeImage: "/projects/gcp-lb-badge.png",
      credentialDetail:
        "Layer-4 Network Load Balancer, Layer-7 Global HTTP Load Balancer & Internal Load Balancing Challenge Lab.",
    },
    {
      id: "cert-gcp-devenv-badge",
      title: "Set Up an App Dev Environment on Google Cloud (Skill Badge)",
      issuer: "Google Cloud Skills Boost / Credly",
      year: "2025",
      tag: "GOOGLE CLOUD SKILL BADGE",
      source: "Google Cloud Skills Boost",
      badgeImage: "/projects/gcp-devenv-badge.png",
      credentialDetail:
        "Cloud Run Serverless Functions, Event-Driven Pub/Sub, Cloud Storage CLI & Cloud IAM Challenge Lab.",
    },
  ] as CertificationItem[],
  publications: [
    {
      id: "pub-linkedin-1",
      number: "01",
      title:
        "SIDANG PLENO PENGESAHAN STANDAR OPERASIONAL PROSEDUR (SOP) HIMPUNAN MAHASISWA SISTEM TELEKOMUNIKASI KABINET HARMONI AKSI 2025",
      type: "LINKEDIN PUBLICATION",
      publisherOrVenue:
        "Badan Legislatif HMST UPI • Publikasi Resmi LinkedIn & Media HMST",
      year: "2025",
      summary:
        "Publikasi artikel dokumentasi dan risalah legislatif mengenai pengesahan Standar Operasional Prosedur (SOP) organisasi Himpunan Mahasiswa Sistem Telekomunikasi (HMST) UPI Kabinet Harmoni Aksi 2025.",
      tags: ["LinkedIn Publication", "Legislative Article", "SOP HMST 2025"],
    },
    {
      id: "pub-linkedin-2",
      number: "02",
      title:
        "SIDANG PLENO PENGESAHAN PERHIM PENGADERAN DAN PENGABDIAN HIMPUNAN MAHASISWA SISTEM TELEKOMUNIKASI KABINET HARMONI AKSI PERIODE 2024/2025",
      type: "LINKEDIN PUBLICATION",
      publisherOrVenue:
        "Badan Legislatif HMST UPI • Publikasi Resmi LinkedIn & Media HMST",
      year: "2025",
      summary:
        "Artikel publikasi mengenai jalannya sidang pleno pembahasan serta pengesahan Peraturan Himpunan (Perhim) bidang Pengaderan dan Pengabdian HMST UPI Kabinet Harmoni Aksi Periode 2024/2025.",
      tags: ["LinkedIn Publication", "Perhim Pengaderan", "HMST 2024/2025"],
    },
    {
      id: "pub-linkedin-3",
      number: "03",
      title:
        "SIDANG MUSYAWARAH MAHASISWA (MUMAS) HMST KABINET HARMONI AKSI PERIODE 2024/2025",
      type: "LINKEDIN PUBLICATION",
      publisherOrVenue:
        "Badan Legislatif HMST UPI • Publikasi Resmi LinkedIn & Media HMST",
      year: "2025",
      summary:
        "Artikel kilas balik pelaksanaan forum permusyawaratan tertinggi mahasiswa Sistem Telekomunikasi (MUMAS HMST) Kabinet Harmoni Aksi Periode 2024/2025.",
      tags: ["LinkedIn Publication", "MUMAS HMST", "Organizational Press"],
    },
    {
      id: "pub-linkedin-4",
      number: "04",
      title: "SIDANG PARIPURNA HMST KABINET HARMONI AKSI PERIODE 2024/2025",
      type: "LINKEDIN PUBLICATION",
      publisherOrVenue:
        "Badan Legislatif HMST UPI • Publikasi Resmi LinkedIn & Media HMST",
      year: "2025",
      summary:
        "Publikasi resmi pelaksanaan Sidang Paripurna Himpunan Mahasiswa Sistem Telekomunikasi (HMST) UPI Kabinet Harmoni Aksi Periode 2024/2025.",
      tags: ["LinkedIn Publication", "Sidang Paripurna", "HMST UPI"],
    },
    {
      id: "pub-linkedin-5",
      number: "05",
      title:
        "SIDANG PLENO PENGESAHAN AKER/PROKER, RAPBO, DAN SMP HIMPUNAN MAHASISWA SISTEM TELEKOMUNIKASI KABINET HARMONI AKSI 2025",
      type: "LINKEDIN PUBLICATION",
      publisherOrVenue:
        "Badan Legislatif HMST UPI • Publikasi Resmi LinkedIn & Media HMST",
      year: "2025",
      summary:
        "Publikasi pengesahan Agenda Kerja (Aker), Program Kerja (Proker), Rancangan Anggaran Pendapatan dan Belanja Organisasi (RAPBO), serta Standar Mutu Penilaian (SMP) HMST Kabinet Harmoni Aksi 2025.",
      tags: ["LinkedIn Publication", "RAPBO & Proker", "HMST 2025"],
    },
    {
      id: "pub-research-1",
      number: "06",
      title:
        "Integrasi Meter Table dan Dynamic ECMP untuk QoS SDN pada Topologi Mesh 16 Host",
      type: "SCIENTIFIC JOURNAL / PAPER",
      publisherOrVenue:
        "Accepted · Jurnal Sistem Komputer dan Informatika (JSON) • SINTA 3",
      year: "2026",
      summary:
        "Artikel ilmiah diterima (Accepted) pada Jurnal JSON SINTA 3 yang menguji sinergi OpenFlow 1.3 Meter Table (CIR 9/18 Mbps) dan Dynamic ECMP closed-loop 1 detik pada topologi mesh hierarkis 16 host, menghasilkan kenaikan throughput +37,0% (14 Mbps) hingga +62,4% (22 Mbps), penurunan packet loss 26,87% ke 2,96%, serta pemangkasan latensi RTT 82,7%.",
      tags: ["Accepted · SINTA 3", "OpenFlow 1.3 SDN", "Dynamic ECMP", "QoS"],
      projectRefId: "sdn-meter-dynamic-ecmp-json",
    },
    {
      id: "pub-research-2",
      number: "07",
      title:
        "Deteksi dan Klasifikasi Email Phishing Menggunakan Metode Natural Language Processing (TF-IDF, Support Vector Machine, dan Logistic Regression)",
      type: "SCIENTIFIC JOURNAL / PAPER",
      publisherOrVenue: "Paper Riset Data Science & Keamanan Siber • UPI",
      year: "2026",
      summary:
        "Penelitian komparatif algoritma klasifikasi teks berbasis TF-IDF N-gram, Linear SVM, dan Logistic Regression untuk mendeteksi serangan rekayasa sosial email phishing dengan ROC-AUC 98,4%.",
      tags: ["Data Science Paper", "NLP & TF-IDF", "Phishing Detection"],
      projectRefId: "ds-phishing-email-nlp",
    },
    {
      id: "pub-research-3",
      number: "08",
      title:
        "Pemodelan Arsitektur Jaringan 6G Smart Manufacturing & Algoritma Multi-Objective Decision Making (MCDM) untuk Task Offloading pada Multi-Access Edge Computing (MEC)",
      type: "SCIENTIFIC JOURNAL / PAPER",
      publisherOrVenue: "Riset Metodologi Penelitian & Kecerdasan Buatan • UPI",
      year: "2026",
      summary:
        "Studi pemodelan antrean komputasi tepi (MEC) pada pabrik pintar 6G untuk meminimalkan fungsi biaya gabungan latensi uRLLC (<5 ms) dan konsumsi energi baterai perangkat IIoT.",
      tags: ["6G MEC Research", "MCDM Offloading", "Smart Manufacturing"],
      projectRefId: "metopen-6g-smart-manufacturing-mec",
    },
    {
      id: "pub-research-4",
      number: "09",
      title:
        "Optimalisasi Infrastruktur Jaringan SMK Informatika Pasundan Berbasis Arsitektur Distribusi Multi-Router Zero-Cost",
      type: "SCIENTIFIC JOURNAL / PAPER",
      publisherOrVenue: "Naskah Pengabdian Masyarakat J-INDEKS (Penulis ke-3) • UPI",
      year: "2026",
      summary:
        "Optimalisasi jaringan sekolah 100 Mbps berbasis reaktivasi 5 router MikroTik hAP lite idle (CAPEX Rp 0) dengan jalur VVIP CBT/TKA 84 PC, Hardware Offloading Atheros 8227, Bridge Mode kanal 1-6-11, dan 1-Click Dual-Mode Switcher: throughput naik 18,2× (4,78 ke 87,07 Mbps), latensi turun 89,5% (114 ke 12 ms), serta beban CPU router turun lebih dari 55% (98–100% ke 35–45%).",
      tags: ["Community Service Paper", "Zero-Cost 5-Router", "J-INDEKS", "MikroTik"],
      projectRefId: "network-enterprise-smk-purwakarta",
    },
    {
      id: "pub-research-ongoing",
      number: "10",
      title:
        "Pengembangan Intelligent Surveillance System untuk Deteksi Objek Tertinggal di Lingkungan Pendidikan",
      type: "SCIENTIFIC JOURNAL / PAPER",
      publisherOrVenue:
        "Ongoing Research (2026) · Computer Vision & Smart Campus Security · UPI",
      year: "2026 (Ongoing)",
      summary:
        "Riset aktif yang sedang dijalani untuk merancang sistem pengawasan CCTV berbasis Computer Vision guna mendeteksi objek tertinggal (abandoned/unattended object) secara real-time di koridor, ruang kelas, dan area fasilitas pendidikan.",
      tags: ["Ongoing Research", "Computer Vision", "Abandoned Object Detection", "Surveillance"],
      projectRefId: "ai-intelligent-surveillance-abandoned-object",
    },
  ] as PublicationItem[],
  skillGroups: [
    {
      category: "Cybersecurity & Pentesting",
      skills: [
        "Aircrack-ng Suite (WPA2 Cracking)",
        "Wireshark (802.11 Monitor & Decryption)",
        "John the Ripper & Medusa Brute-Force",
        "RainbowCrack & Crunch Wordlist",
        "GPG & OpenSSL Cryptography",
        "Kali Linux & SSHv2 Hardening",
      ],
    },
    {
      category: "Cloud, SDN & Fiber Telecom",
      skills: [
        "Google Cloud Platform (VPC, IAM, IAP, Cloud Run, Cloud SQL, Armor)",
        "Proxmox VE Type-1 Bare-Metal Hypervisor",
        "Mininet, Open vSwitch & OpenFlow 1.3 SDN",
        "OS-Ken / Ryu Controller (Python)",
        "Fiber Optic OTB Termination & Fusion Splicing",
        "Cisco Packet Tracer & RF Transmission Line (VSWR)",
      ],
    },
    {
      category: "IoT & Hardware Electronics",
      skills: [
        "ESP32 DevKit V1 (C/C++ Arduino)",
        "Node-RED Dashboard & Flow Automation",
        "MQTT Protocol (HiveMQ & Cloud Pub/Sub)",
        "Wokwi Hardware Simulation",
        "Sensors: DHT22, HC-SR04, YF-S201 Flow",
        "Analog Electronics (RC Transient, Ohm's Law, Multimeter)",
      ],
    },
    {
      category: "AI, Data Science & Visual Design",
      skills: [
        "Python (NumPy, Pandas, Scikit-Learn)",
        "NLP Phishing Classification (TF-IDF, SVM, LR)",
        "Digital Image Processing (Pillow, Matplotlib)",
        "Next.js, TypeScript, Tailwind & Framer Motion",
        "Graphic Design, Social Media Branding & UI/UX",
        "Scientific Journal Writing & Legislative Publishing",
      ],
    },
  ],
  workProcess: [
    {
      step: "01",
      title: "DISCOVER & AUDIT",
      desc: "Menganalisis topologi jaringan, permukaan serangan siber (attack surface), parameter saluran transmisi/serat optik, atau kebutuhan sensor IoT.",
    },
    {
      step: "02",
      title: "ARCHITECT & DESIGN",
      desc: "Merancang arsitektur Google Cloud VPC/Load Balancer, skema OpenFlow 1.3 SDN, terminasi OTB serat optik, atau alur 3-lapisan IoT.",
    },
    {
      step: "03",
      title: "SIMULATE, SPLICE & PENTEST",
      desc: "Mengeksekusi emulasi di Mininet/Wokwi/GCP, penyambungan serat optik dengan Fusion Splicer, atau uji penetrasi di Kali Linux.",
    },
    {
      step: "04",
      title: "DEVELOP & AUTOMATE",
      desc: "Menulis kontroler Python OS-Ken, Cloud Run serverless functions, firmware ESP32, pipeline Machine Learning, dan dashboard real-time.",
    },
    {
      step: "05",
      title: "VALIDATE & PUBLISH",
      desc: "Memvalidasi metrik dengan uji statistik (One-Way ANOVA, ROC-AUC, Splice Loss dB) dan menerbitkan artikel/paper ilmiah.",
    },
  ],
};

export const PROJECTS_DATA: ProjectItem[] = [
  // ==================== SDN & NETWORK ENGINEERING ====================
  {
    id: "sdn-meter-dynamic-ecmp-json",
    number: "01",
    title: "Integrasi Meter Table & Dynamic ECMP untuk QoS SDN Mesh 16 Host",
    subtitle:
      "Accepted · Jurnal Ilmiah JSON (SINTA 3) · OpenFlow 1.3 & OS-Ken Controller",
    category: "sdn-network",
    categoryLabel: "SDN & Network Research",
    featured: true,
    year: "2026",
    courseOrContext:
      "Accepted · Jurnal Sistem Komputer dan Informatika (JSON · SINTA 3)",
    image: "/projects/sdn-mesh16-cisco.png",
    secondaryImage: "/projects/sdn-qos-charts.png",
    summary:
      "Artikel ilmiah diterima (Accepted) pada Jurnal JSON SINTA 3 yang mengintegrasikan pembatasan laju OpenFlow 1.3 Meter Table (CIR 9/18 Mbps) dengan distribusi beban multi-jalur Dynamic ECMP berbasis telemetri closed-loop 1 detik pada topologi mesh hierarkis 16 host dan 8 switch.",
    problem:
      "Jaringan SDN berskala menengah-besar rentan mengalami kemacetan parah (bottleneck) pada jalur tunggal terpendek serta ketidakadilan alokasi pita lebar akibat aliran agresif (elephant flows) ketika hanya mengandalkan shortest-path routing atau Meter Table statis.",
    solution:
      "Merancang arsitektur kontroler aplikasi di atas kerangka kerja OS-Ken (Ryu fork) yang menggabungkan penegakan poliser OFPMeterMod (9 Mbps & 18 Mbps) di tepi ingress dengan penyeimbang beban OFPGroupMod SELECT berbobot adaptif yang memantau utilisasi port setiap 1 detik.",
    highlights: [
      "Status Publikasi: Accepted pada Jurnal Sistem Komputer dan Informatika (JSON · SINTA 3) tahun 2026.",
      "Meningkatkan throughput agregat dari 9,91 ± 0,05 Mbps menjadi 13,58 ± 0,37 Mbps (+37,0%) pada beban 14 Mbps dan 16,09 ± 0,98 Mbps (+62,4%) pada saturasi 22 Mbps (One-Way ANOVA F = 629,67; p < 0,001).",
      "Menekan packet loss dari 26,87 ± 0,27% menjadi 2,96 ± 2,52%, memangkas latensi RTT 82,7%, serta menyeimbangkan distribusi cabang s5→s1 vs s5→s2–s4 menjadi 50,5% : 49,5%.",
    ],
    metrics: [
      { label: "Journal Status", value: "Accepted (SINTA 3)" },
      { label: "Throughput Gain", value: "+62.4% (16.09 Mbps)" },
      { label: "RTT Reduction", value: "-82.7% (Anti-Bufferbloat)" },
      { label: "Branch Balance", value: "50.5% : 49.5%" },
    ],
    techStack: [
      "Python 3",
      "OS-Ken (Ryu)",
      "OpenFlow 1.3",
      "Mininet",
      "Open vSwitch",
      "iPerf3",
    ],
    codeSnippet: {
      title: "Dynamic ECMP + OpenFlow 1.3 Meter Table Provisioning (OS-Ken)",
      language: "python",
      code: `def configure_meter_and_ecmp(self, datapath, meter_id, cir_kbps, weights):
    ofp = datapath.ofproto
    parser = datapath.ofproto_parser
    # 1. Install OpenFlow 1.3 Meter Table (OFPMBT_DROP)
    bands = [parser.OFPMeterBandDrop(rate=cir_kbps, burst_size=cir_kbps // 10)]
    meter_mod = parser.OFPMeterMod(
        datapath=datapath, command=ofp.OFPMC_ADD,
        flags=ofp.OFPMF_KBPS, meter_id=meter_id, bands=bands
    )
    datapath.send_msg(meter_mod)

    # 2. Install Dynamic ECMP SELECT Group with adaptive bucket weights
    buckets = [
        parser.OFPBucket(weight=weights[0], actions=[parser.OFPActionOutput(2)]),
        parser.OFPBucket(weight=weights[1], actions=[parser.OFPActionOutput(3)])
    ]
    group_mod = parser.OFPGroupMod(
        datapath=datapath, command=ofp.OFPGC_MODIFY,
        type_=ofp.OFPGT_SELECT, group_id=10, buckets=buckets
    )
    datapath.send_msg(group_mod)`,
    },
  },

  // ==================== CYBERSECURITY & PENTESTING ====================
  {
    id: "netsec-wireless-wpa2-cracking",
    number: "02",
    title:
      "Wireless Security Penetration Testing: WPA2-PSK Handshake Cracking & Traffic Decryption",
    subtitle:
      "Simulasi Bobol Wi-Fi WPA2-PSK, 4-Way Handshake Capture & Dekripsi Paket 802.11",
    category: "cybersecurity",
    categoryLabel: "Cybersecurity & Pentest",
    featured: true,
    year: "2026",
    courseOrContext: "Cybersecurity Engineering · Wireless Penetration Testing",
    image: "/projects/netsec-wpa2-crack.png",
    secondaryImage: "/projects/netsec-wireshark.png",
    summary:
      "Simulasi uji penetrasi jaringan nirkabel end-to-end menggunakan Kali Linux (`mac80211_hwsim`), mulai dari pemindaian pasif `airodump-ng`, injeksi frame deautentikasi `aireplay-ng`, penangkapan 4-Way EAPOL Handshake, pembobolan passphrase WPA2 dengan `aircrack-ng`, hingga dekripsi payload HTTP menggunakan Wireshark.",
    problem:
      "Jaringan Wi-Fi korporat maupun rumah yang menggunakan WPA2-PSK dengan passphrase lemah rentan terhadap penyadapan pasif (eavesdropping) dan serangan dictionary offline terhadap 4-Way EAPOL Handshake.",
    solution:
      "Membangun testbed nirkabel terisolasi dengan AP virtual (`hostapd`) dan klien (`wpa_supplicant`), melakukan penangkapan 4-Way Handshake saat re-autentikasi, membobol kunci PMK/PTK menggunakan `aircrack-ng`, serta mendekripsi paket data 802.11 di Wireshark/TShark untuk membuktikan tereksposnya kredensial HTTP POST.",
    highlights: [
      "Berhasil menangkap 4-Way EAPOL Handshake lengkap (M1–M4) pada kanal 6 (`BSSID 02:00:00:00:01:00`).",
      "Membobol kunci WPA2-PSK (`KEY FOUND! [ 12345678 ]`) menggunakan wordlist kustom dan `aircrack-ng`.",
      "Mendekripsi trafik 802.11 CCMP di Wireshark (`wlan.enable_decryption:TRUE`) dan mengekstrak kredensial login HTTP POST (`username=admin&password=secret123`).",
    ],
    metrics: [
      { label: "Handshake Capture", value: "4-Way EAPOL (M1-M4)" },
      { label: "Cracked Passphrase", value: "KEY FOUND [12345678]" },
      { label: "Decrypted Protocol", value: "802.11 CCMP → HTTP" },
      { label: "Mitigation Standard", value: "WPA3-SAE & HTTPS" },
    ],
    techStack: [
      "Kali Linux",
      "Aircrack-ng Suite",
      "Wireshark & TShark",
      "hostapd",
      "wpa_supplicant",
      "mac80211_hwsim",
    ],
  },

  // ==================== IoT & EMBEDDED SYSTEMS ====================
  {
    id: "iot-ocean-guardian-water-refill",
    number: "03",
    title:
      "Anti-Spill Smart Refill Station: NodeMCU ESP8266, 1x HC-SR04 & Node-RED Telemetry",
    subtitle:
      "Stasiun Pengisian Air Otomatis Anti-Tumpah Dual-Threshold Berbasis Arsitektur 1-Sensor Efisien",
    category: "iot",
    categoryLabel: "IoT & Embedded Systems",
    featured: true,
    year: "2026",
    courseOrContext: "Proyek Perakitan IoT · Final 1-Sensor Anti-Spill Architecture",
    image: "/projects/iot-refill-station.png",
    secondaryImage: "/projects/iot-dht22-nodered.png",
    summary:
      "Perancangan final stasiun pengisian ulang air minum pintar anti-meluber berbasis NodeMCU ESP8266 dengan efisiensi perangkat keras tinggi (1 sensor ultrasonik HC-SR04 untuk dua fungsi sekaligus: deteksi keberadaan botol/gelas ≤ 18 cm dan deteksi batas penuh atas ≤ 6,5 cm), aktuator relay katup selenoid, serta visualisasi Node-RED Sunlit Crystal Lagoon bertemakan audio feedback.",
    problem:
      "Dispenser otomatis berbasis dua sensor (ultrasonik + flow sensor terpisah) menambah biaya komponen, kerumitan kalibrasi pipa, dan risiko air tetap meluber ketika wadah berukuran berbeda-beda diletakkan.",
    solution:
      "Menyederhanakan arsitektur menjadi sistem 1-sensor tunggal HC-SR04 pada NodeMCU ESP8266 (`D6` Trig, `D7` Echo) dengan logika dua ambang batas presisi: menyalakan pompa relay saat jarak ≤ 18 cm dan melakukan auto-cutoff anti-tumpah secara seketika begitu permukaan air mencapai jarak ≤ 6,5 cm dari nozzle, lengkap dengan sinkronisasi Node-RED dashboard & notifikasi suara.",
    highlights: [
      "Dual-Threshold 1-Sensor Optimization: cukup 1 buah HC-SR04 (tanpa YF-S201) untuk memicu pengisian botol (≤ 18 cm) sekaligus menghentikan pompa anti-meluber (≤ 6,5 cm).",
      "Keamanan wadah multi-ukuran dengan pemutusan relay real-time dan proteksi angkat wadah sebelum penuh.",
      "Antarmuka Node-RED interaktif berkonsep Sunlit Crystal Lagoon dilengkapi progress level air (%), LED indikator status, dan audio chime.",
    ],
    metrics: [
      { label: "MCU & Sensor", value: "ESP8266 + 1x HC-SR04" },
      { label: "Bottle Lock Range", value: "≤ 18.0 cm Auto-Start" },
      { label: "Overflow Cutoff", value: "≤ 6.5 cm Anti-Spill" },
      { label: "UI Dashboard", value: "Node-RED + Audio" },
    ],
    techStack: [
      "NodeMCU ESP8266",
      "1x HC-SR04 Dual-Role",
      "Relay Solenoid Valve",
      "Wokwi Simulator",
      "Node-RED Sunlit UI",
      "MQTT / Audio Feedback",
    ],
  },

  // ==================== CYBERSECURITY: PASSWORD CRACKING ====================
  {
    id: "netsec-password-cracking-medusa-jtr",
    number: "04",
    title:
      "Password Cracking & SSH Brute-Force Audit: John the Ripper, Medusa & RainbowCrack",
    subtitle:
      "Simulasi Pembobolan Hash Linux Shadow, Wordlist Crunch & Time-Memory Trade-Off",
    category: "cybersecurity",
    categoryLabel: "Cybersecurity & Pentest",
    featured: true,
    year: "2026",
    courseOrContext: "Cybersecurity Engineering · Credential & Auth Audit",
    image: "/projects/netsec-rainbow.png",
    secondaryImage: "/projects/netsec-wireshark.png",
    summary:
      "Eksperimen komprehensif pembobolan kata sandi secara offline dan online pada lingkungan laboratorium Kali Linux & Ubuntu Server: pembuatan wordlist terarah dengan `Crunch`, ekstraksi `/etc/shadow` dengan `unshadow` dan `John the Ripper`, serangan brute-force SSH paralel dengan `Medusa`, serta komparasi kecepatan `RainbowCrack` (`rtgen`, `rtsort`, `rcrack`).",
    problem:
      "Kebijakan kata sandi yang pendek atau tanpa mekanisme pembatasan percobaan login (rate-limiting) memungkinkan penyerang membobol akun sistem melalui serangan kamus offline maupun brute-force jaringan.",
    solution:
      "Menguji empat vektor serangan autentikasi secara sistematis di laboratorium terisolasi untuk mengukur waktu pembobolan (time-to-crack) dan merumuskan kontrol mitigasi berbasis `pam_pwquality`, `Fail2Ban`, serta autentikasi kunci publik SSH.",
    highlights: [
      "Membangkitkan wordlist kombinasi pola spesifik menggunakan `crunch` dan membobol file `/etc/shadow` Linux menggunakan `unshadow` + `John the Ripper`.",
      "Melakukan serangan brute-force layanan SSH multi-thread menggunakan `medusa -h <target_ip> -u zaskia -P wordlist.txt -M ssh`.",
      "Membuktikan konsep Time-Memory Trade-Off (TMTO) dengan membangkitkan Rainbow Table MD5/NTLM menggunakan `rtgen`, mengurutkan dengan `rtsort`, dan memulihkan plaintext secara instan dengan `rcrack`.",
    ],
    metrics: [
      { label: "Offline Cracker", value: "John the Ripper & rcrack" },
      { label: "Online Brute-Force", value: "Medusa SSH Module" },
      { label: "Wordlist Generator", value: "Crunch Pattern Engine" },
      { label: "TMTO Lookup", value: "< 0.05s via RainbowTable" },
    ],
    techStack: [
      "John the Ripper",
      "Medusa",
      "RainbowCrack (rtgen/rcrack)",
      "Crunch",
      "Kali Linux",
      "Linux PAM / Shadow",
    ],
  },

  // ==================== AI & DATA SCIENCE ====================
  {
    id: "ds-phishing-email-nlp",
    number: "05",
    title:
      "Deteksi & Klasifikasi Email Phishing Menggunakan NLP (TF-IDF, SVM & Logistic Regression)",
    subtitle:
      "Riset Paper Data Science · Text Mining & Cyber Threat Intelligence",
    category: "ai-datascience",
    categoryLabel: "AI & Data Science",
    featured: true,
    year: "2026",
    courseOrContext: "Penelitian Paper Data Science · Keamanan Siber & AI",
    image: "/projects/ds-phishing-eval.png",
    secondaryImage: "/projects/ds-phishing-flow.png",
    summary:
      "Penelitian ilmiah dan implementasi pipeline Machine Learning berbasis Natural Language Processing (NLP) untuk mengklasifikasikan email phishing vs email sah (ham) menggunakan ekstraksi fitur TF-IDF dan komparasi model Support Vector Machine (SVM), Logistic Regression, serta Naive Bayes.",
    problem:
      "Serangan email phishing modern menggunakan rekayasa sosial yang semakin mirip dengan komunikasi resmi, sehingga filter berbasis daftar hitam (blacklist) statis gagal mendeteksi kampanye phishing zero-day.",
    solution:
      "Membangun pipeline prapemrosesan teks (case folding, tokenisasi, stopword removal, stemming/lemmatization), pembobotan kata TF-IDF N-gram, serta pelatihan dan validasi silang model klasifikasi biner dengan analisis kurva ROC-AUC dan Confusion Matrix.",
    highlights: [
      "Mencapai akurasi klasifikasi tinggi (>97%) dengan nilai ROC-AUC 0,984 pada pengujian korpus email phishing.",
      "Menyusun diagram alir metodologi penelitian lengkap dan visualisasi perbandingan Precision, Recall, serta F1-Score.",
      "Mengidentifikasi token leksikal berisiko tinggi (seperti urgensi verifikasi akun, tautan manipulatif, dan permintaan kredensial).",
    ],
    metrics: [
      { label: "ROC-AUC Score", value: "98.4%" },
      { label: "Feature Vectorizer", value: "TF-IDF (Unigram/Bigram)" },
      { label: "Top Classifier", value: "Linear SVM & LogReg" },
      { label: "False Positive Rate", value: "< 1.8%" },
    ],
    techStack: [
      "Python",
      "Scikit-Learn",
      "NLTK / NLP",
      "TF-IDF Vectorizer",
      "Pandas & NumPy",
      "Matplotlib / Seaborn",
    ],
  },

  // ==================== MORE IoT PROJECTS ====================
  {
    id: "iot-smart-waste-bin",
    number: "06",
    title:
      "Smart Waste Bin Monitoring System Berbasis Sensor Ultrasonik HC-SR04 & MQTT",
    subtitle:
      "Pemantauan Kapasitas Tempat Sampah Pintar Real-Time dengan Dashboard Web",
    category: "iot",
    categoryLabel: "IoT & Embedded Systems",
    year: "2026",
    courseOrContext: "Smart City IoT Project · Ultrasonic & MQTT Telemetry",
    image: "/projects/iot-smartbin-preview.svg",
    liveDemoUrl: "/demos/smart-waste-bin-dashboard.html",
    summary:
      "Sistem pemantauan tingkat kepenuhan tempat sampah pintar (Smart Waste Bin) menggunakan sensor jarak ultrasonik HC-SR04 dan mikrokontroler ESP32 untuk mengoptimalkan jadwal pengangkutan sampah dan mencegah penumpukan berlebih.",
    problem:
      "Petugas kebersihan kota sering mengangkut tempat sampah yang masih kosong atau terlambat mengosongkan tempat sampah yang sudah meluber karena tidak adanya visibilitas kapasitas secara real-time.",
    solution:
      "Memasang sensor ultrasonik HC-SR04 di penutup tempat sampah untuk mengukur jarak permukaan sampah, mengonversinya menjadi persentase kapasitas (0–100%), dan menampilkannya pada dashboard web interaktif dengan status warna (Kosong, Terisi Sebagian, Penuh).",
    highlights: [
      "Tersedia Live HTML5 Dashboard interaktif yang memvisualisasikan tinggi sampah dan status kapasitas secara langsung.",
      "Notifikasi peringatan otomatis ketika kapasitas tempat sampah melampaui ambang 85% (Status: PENUH).",
      "Dilengkapi skrip simulator telemetri Python (`smart_waste_bin_simulator.py`) untuk pengujian beban multi-unit.",
    ],
    metrics: [
      { label: "Distance Sensor", value: "HC-SR04 (2–400 cm)" },
      { label: "Full Threshold", value: "≥ 85% Capacity" },
      { label: "Update Interval", value: "Real-Time (2s)" },
      { label: "Live Dashboard", value: "Interactive HTML5" },
    ],
    techStack: [
      "ESP32",
      "HC-SR04 Ultrasonic",
      "Python Simulator",
      "HTML5 / JS Dashboard",
      "MQTT Telemetry",
    ],
  },

  {
    id: "iot-dht22-weather-nodered",
    number: "07",
    title:
      "Stasiun Cuaca IoT Real-Time: Telemetri Sensor DHT22, ESP32, HiveMQ & Node-RED",
    subtitle:
      "Integrasi Wokwi ESP32 ke Broker MQTT Publik dan Visualisasi Gauge Node-RED",
    category: "iot",
    categoryLabel: "IoT & Embedded Systems",
    year: "2026",
    courseOrContext: "Real-Time IoT Telemetry · ESP32, HiveMQ & Node-RED",
    image: "/projects/iot-dht22-nodered.png",
    secondaryImage: "/projects/iot-dht22-wokwi.png",
    liveDemoUrl: "/demos/dht-weather-dashboard.html",
    summary:
      "Implementasi sistem telemetri suhu dan kelembapan udara menggunakan sensor digital DHT22 pada ESP32 (disimulasikan di Wokwi), pengiriman payload JSON melalui protokol MQTT (`broker.hivemq.com`), serta visualisasi gauge dan grafik historis pada dashboard Node-RED.",
    problem:
      "Pemantauan suhu ruang server dan laboratorium membutuhkan pencatatan jarak jauh yang ringan dan andal tanpa harus memeriksa layar perangkat secara fisik di lokasi.",
    solution:
      "Memprogram ESP32 menggunakan pustaka `PubSubClient` dan `DHTesp` untuk mempublikasikan pembacaan suhu dan kelembapan setiap 2 detik ke topik MQTT unik dan merancang flow Node-RED dengan widget `ui_gauge` serta `ui_chart`.",
    highlights: [
      "Koneksi dua arah MQTT stabil antara simulasi perangkat keras Wokwi ESP32 dan dashboard Node-RED lokal maupun web.",
      "Menyertakan versi standalone HTML5 Weather Dashboard (`/demos/dht-weather-dashboard.html`) untuk demonstrasi instan.",
      "Format payload JSON terstruktur yang mudah diintegrasikan dengan basis data time-series.",
    ],
    metrics: [
      { label: "Sensor Accuracy", value: "DHT22 (±0.5°C)" },
      { label: "MQTT Broker", value: "broker.hivemq.com:1883" },
      { label: "Dashboard UI", value: "Node-RED & HTML5" },
      { label: "Sampling Rate", value: "0.5 Hz (Every 2s)" },
    ],
    techStack: [
      "ESP32",
      "DHT22 Sensor",
      "Wokwi",
      "Node-RED",
      "MQTT (PubSubClient)",
      "JSON Telemetry",
    ],
  },

  // ==================== MORE CYBERSECURITY PROJECTS ====================
  {
    id: "netsec-cryptography-gpg-openssl",
    number: "08",
    title:
      "Implementasi Kriptografi File, Hash Integrity & Digital Signature (GPG & OpenSSL)",
    subtitle:
      "Enkripsi Simetris AES-256, Asimetris RSA-2048 & Verifikasi Integritas SHA-256",
    category: "cybersecurity",
    categoryLabel: "Cybersecurity & Pentest",
    year: "2026",
    courseOrContext: "Applied Cryptography Project · GPG & OpenSSL Security",
    image: "/projects/netsec-crypto-preview.svg",
    summary:
      "Implementasi dan analisis penerapan kriptografi modern di Linux untuk menjamin kerahasiaan (confidentiality), keutuhan data (integrity), dan nir-penyangkalan (non-repudiation) menggunakan GnuPG (GPG), OpenSSL, dan fungsi hash SHA-256.",
    problem:
      "Pertukaran dokumen sensitif melalui jaringan terbuka berisiko mengalami penyadapan maupun modifikasi isi file (tampering) tanpa sepengetahuan pengirim dan penerima.",
    solution:
      "Menerapkan skema enkripsi hibrida: enkripsi simetris AES-256-CBC dengan OpenSSL untuk file berukuran besar, manajemen pasangan kunci publik-privat RSA-2048 di GPG untuk pertukaran lintas pengguna, serta tanda tangan digital (`gpg --detach-sign`) dan checksum `sha256sum`.",
    highlights: [
      "Membandingkan karakteristik kinerja dan keamanan antara enkripsi simetris (`openssl enc -aes-256-cbc -pbkdf2`) dan asimetris (`gpg --encrypt`).",
      "Mendemonstrasikan deteksi perubahan 1-bit pada file (avalanche effect) menggunakan verifikasi tanda tangan digital GPG dan hash SHA-256.",
      "Menyusun prosedur manajemen keyring publik/privat dan pencabutan kunci (revocation certificate).",
    ],
    metrics: [
      { label: "Symmetric Cipher", value: "AES-256-CBC (PBKDF2)" },
      { label: "Asymmetric Key", value: "RSA-2048 / GPG" },
      { label: "Integrity Hash", value: "SHA-256 Avalanche" },
      { label: "Auth Mechanism", value: "Detached Digital Sign" },
    ],
    techStack: [
      "GnuPG (GPG)",
      "OpenSSL",
      "AES-256",
      "RSA-2048",
      "SHA-256 / MD5",
      "Ubuntu / Kali Linux",
    ],
  },

  {
    id: "netsec-ssh-hardening-telnet-mitigation",
    number: "09",
    title:
      "Hardening Server & Mitigasi Serangan: Migrasi Telnet ke SSHv2 & Key-Based Auth",
    subtitle:
      "Analisis Kerentanan Cleartext Telnet di Wireshark & Pengamanan OpenSSH Server",
    category: "cybersecurity",
    categoryLabel: "Cybersecurity & Pentest",
    year: "2026",
    courseOrContext: "Infrastructure Security · Linux Server & SSH Hardening",
    image: "/projects/netsec-ssh-preview.svg",
    secondaryImage: "/projects/netsec-wireshark.png",
    summary:
      "Simulasi penyadapan sesi administrasi jarak jauh menggunakan Wireshark untuk membuktikan bahaya protokol warisan Telnet (TCP Port 23) yang mengirimkan kata sandi dalam bentuk teks terang (cleartext), diikuti dengan implementasi penuh hardening OpenSSH Server (SSHv2).",
    problem:
      "Penggunaan protokol administrasi tanpa enkripsi (seperti Telnet) atau konfigurasi SSH default yang mengizinkan login root dan brute-force password membuka celah pengambilalihan server secara penuh.",
    solution:
      "Menangkap sesi login Telnet di Wireshark (`Follow TCP Stream`) sebagai bukti audit, menonaktifkan layanan Telnet, mengonfigurasi OpenSSH dengan autentikasi pasangan kunci Ed25519/RSA, mematikan `PermitRootLogin` & `PasswordAuthentication`, serta mengganti port standar.",
    highlights: [
      "Membuktikan secara visual perbedaan payload TCP Stream antara Telnet (username & password terbaca karakter demi karakter) dengan SSHv2 (payload terenkripsi penuh).",
      "Menerapkan autentikasi tanpa kata sandi berbasis kunci kriptografi (`ssh-keygen` & `ssh-copy-id`).",
      "Mengonfigurasi `/etc/ssh/sshd_config` sesuai standar CIS Benchmark untuk mencegah serangan brute-force.",
    ],
    metrics: [
      { label: "Legacy Vulnerability", value: "Telnet Port 23 Cleartext" },
      { label: "Hardened Protocol", value: "OpenSSH v2 (Encrypted)" },
      { label: "Auth Method", value: "RSA/Ed25519 Key-Pair" },
      { label: "Root Login Policy", value: "PermitRootLogin no" },
    ],
    techStack: [
      "OpenSSH Server",
      "Wireshark TCP Stream",
      "Telnet Audit",
      "Linux Hardening",
      "SSH Keygen",
    ],
  },

  // ==================== MORE SDN & NETWORK PROJECTS ====================
  {
    id: "sdn-multiswitch-openflow-testbed",
    number: "10",
    title:
      "Implementasi & Eksplorasi Testbed SDN Multi-Switch OpenFlow 1.3 (Mininet & OS-Ken)",
    subtitle:
      "Eksperimen Learning Switch, Injeksi Flow Table Proaktif & Topologi Linear 3-Switch",
    category: "sdn-network",
    categoryLabel: "SDN & Network Research",
    year: "2026",
    courseOrContext:
      "SDN Architecture Project · OpenFlow 1.3 & Multi-Switch Control",
    image: "/projects/sdn-testbed-preview.svg",
    secondaryImage: "/projects/jartel-sdn-topo.png",
    summary:
      "Pembangunan laboratorium virtual Software-Defined Networking menggunakan Mininet, Open vSwitch (OVS), dan kontroler Python OS-Ken (Ryu) untuk menganalisis mekanisme Packet-In, Packet-Out, Flow-Mod, serta perancangan topologi kustom 2 Host dan 3 Switch berantai (`s1-s2-s3`).",
    problem:
      "Pemahaman arsitektur pemisahan control plane dan data plane membutuhkan pembuktian langsung bagaimana switch OpenFlow menangani paket pertama (table-miss) dan bagaimana aturan flow proaktif memengaruhi latensi ICMP.",
    solution:
      "Membangun topologi single-switch dan multi-switch linear (2 Host melewati 3 Switch berantai) menggunakan Python Mininet API, menginspeksi tabel aliran dengan `ovs-ofctl -O OpenFlow13 dump-flows`, serta membandingkan latensi ping sebelum dan sesudah instalasi flow entry.",
    highlights: [
      "Mengembangkan kustomisasi topologi linear 2 Host melewati 3 Switch berantai (`h1-s1-s2-s3-h2`) dengan Python Mininet API.",
      "Memverifikasi penurunan latensi RTT yang drastis dari paket pertama (melewati kontroler via `OFPT_PACKET_IN`) ke paket berikutnya (fast-path di kernel OVS).",
      "Menganalisis struktur pesan protokol OpenFlow 1.3 (`OFPT_HELLO`, `OFPT_FEATURES_REQUEST`, `OFPT_FLOW_MOD`).",
    ],
    metrics: [
      { label: "OpenFlow Version", value: "OpenFlow 1.3" },
      { label: "Custom Topology", value: "Linear 3-Switch (s1-s2-s3)" },
      { label: "Controller Engine", value: "OS-Ken (Ryu Python)" },
      { label: "Packet Loss", value: "0% (Full Reachability)" },
    ],
    techStack: [
      "Mininet Python API",
      "Open vSwitch (ovs-ofctl)",
      "OS-Ken Controller",
      "OpenFlow 1.3",
      "Ubuntu Linux VM",
    ],
  },

  {
    id: "network-enterprise-smk-purwakarta",
    number: "11",
    title:
      "Arsitektur Jaringan Zero-Cost Distribusi 5-Router — SMK Informatika Pasundan",
    subtitle:
      "Reaktivasi MikroTik hAP lite Idle (CAPEX Rp 0) & Pengamanan Jalur VVIP CBT 84 PC",
    category: "sdn-network",
    categoryLabel: "SDN & Network Research",
    featured: true,
    year: "2026",
    courseOrContext:
      "Proyek Konsultansi Jaringan · SMK Informatika Pasundan Purwakarta",
    image: "/projects/prokons-smk-topo.png",
    summary:
      "Proyek konsultansi infrastruktur yang memecah beban jaringan 100 Mbps Dedicated SMK Informatika Pasundan menggunakan 5 dari 22 unit router MikroTik hAP lite milik sekolah (CAPEX Rp 0), lengkap dengan pengamanan jalur ujian CBT/TKA 84 PC, pemulihan Wi-Fi Ruang Guru, dan inovasi Dual-Mode Switcher 1-klik.",
    problem:
      "Meskipun berlangganan 100 Mbps Dedicated, throughput klien anjlok hingga 4,78 Mbps dengan latensi 114 ms (bufferbloat parah) dan CPU router tunggal 98–100% saat jam sibuk, sementara Wi-Fi Ruang Guru sering mengalami 'Connected, No Internet' akibat Double-NAT dan 20 unit router hAP lite dibiarkan menganggur di gudang.",
    solution:
      "Merancang arsitektur distribusi 5-router independen (R1 Core, R2 Dedicated TKA Gateway dengan Hardware Offloading Atheros 8227 + PCQ + DHCP lease 3 hari, serta R3–R5 Bengkel Jurusan), mengonversi AP Ruang Guru ke Bridge Mode kanal non-overlapping (1, 6, 11), dan menyediakan skrip 1-Click Dual-Mode Switcher untuk teknisi sekolah.",
    highlights: [
      "Memulihkan throughput download klien 18,2× lipat dari 4,78 Mbps menjadi 87,07 Mbps dan upload 9,8× lipat menjadi 45,56 Mbps tanpa belanja perangkat baru (CAPEX Rp 0).",
      "Memangkas latensi beban sebesar 89,5% (114 ms → 12 ms) dan menurunkan beban CPU puncak router lebih dari 55% (98–100% → 35–45%).",
      "Mengamankan jalur ujian CBT/TKA 84 PC melalui jaminan CIR 75–90 Mbps, DHCP lease 3 hari, serta Wi-Fi Ruang Guru Bridge Mode non-overlapping (kanal 1, 6, 11).",
    ],
    metrics: [
      { label: "Throughput Recovery", value: "+18.2× (87.07 Mbps)" },
      { label: "Load Latency", value: "-89.5% (12 ms)" },
      { label: "Peak Router CPU", value: "35–45% (-55%)" },
      { label: "Hardware CAPEX", value: "Rp 0 (5 Idle Routers)" },
    ],
    techStack: [
      "MikroTik RouterOS",
      "Hardware Offloading",
      "Queue Tree & PCQ",
      "Bridge AP (Ch 1, 6, 11)",
      "GNS3 & Winbox",
    ],
  },

  // ==================== AI & COMPUTER VISION ====================
  {
    id: "ai-digital-image-processing-rgb",
    number: "12",
    title:
      "Pipeline Pengolahan Citra Digital, Dekomposisi Kanal RGB & Analisis Histogram",
    subtitle:
      "Eksplorasi Matriks Piksel, Transformasi Grayscale, Rotasi & Manipulasi Kanal Warna",
    category: "ai-datascience",
    categoryLabel: "AI & Data Science",
    year: "2026",
    courseOrContext:
      "Computer Vision Project · Image Processing & RGB Decomposition",
    image: "/projects/ai-image-proc.png",
    secondaryImage: "/projects/ai-rgb-channels.png",
    summary:
      "Implementasi fundamental Computer Vision menggunakan Python (NumPy, Pillow, Matplotlib) untuk memanipulasi struktur matriks citra digital 3 dimensi (H × W × C), memisahkan intensitas kanal warna Red, Green, dan Blue (RGB), serta melakukan transformasi spasial dan konversi ruang warna.",
    problem:
      "Model visi komputer membutuhkan prapemrosesan dan normalisasi matriks piksel yang presisi agar ekstraksi fitur warna maupun tepi objek tidak terdistorsi oleh variasi pencahayaan dan orientasi gambar.",
    solution:
      "Membangun skrip pengolahan citra berbasis operasi vektor NumPy untuk memotong (cropping), memutar (geometric rotation), mengonversi RGB ke Luminance Grayscale, serta memvisualisasikan kontribusi masing-masing kanal R, G, dan B secara terpisah.",
    highlights: [
      "Operasi slicing tensor 3D NumPy tanpa loop eksplisit untuk pemisahan kanal warna R, G, dan B secara efisien.",
      "Visualisasi multi-panel terpadu menggunakan Matplotlib yang membandingkan citra asli, hasil rotasi, cropping, dan grayscale.",
      "Fondasi prapemrosesan data untuk ekstraksi fitur jaringan saraf konvolusional (CNN).",
    ],
    metrics: [
      { label: "Tensor Structure", value: "3D Array (H × W × 3)" },
      { label: "Color Spaces", value: "RGB & Luminance Gray" },
      { label: "Vector Engine", value: "NumPy Broadcasting" },
      { label: "Visualization", value: "Matplotlib Grid" },
    ],
    techStack: [
      "Python 3",
      "NumPy",
      "Pillow (PIL)",
      "Matplotlib",
      "Computer Vision",
    ],
  },

  // ==================== ADDITIONAL IoT, CYBERSECURITY & 6G PROJECTS ====================
  {
    id: "iot-pbl-water-quality-monitoring",
    number: "13",
    title:
      "Rancang Bangun Sistem IoT Pemantauan Kualitas Air Sungai Citarum (Project-Based Learning)",
    subtitle:
      "Arsitektur Node Sensor pH, Turbidity, TDS & Dissolved Oxygen Berbasis Mikrokontroler",
    category: "iot",
    categoryLabel: "IoT & Embedded Systems",
    year: "2026",
    courseOrContext: "Project-Based Learning (PBL) · Internet of Things",
    image: "/projects/iot-pbl-preview.svg",
    summary:
      "Perancangan sistem pemantauan kualitas air permukaan secara kontinyu untuk mendukung pengendalian pencemaran Daerah Aliran Sungai (DAS) dengan menggabungkan sensor pH, kekeruhan (Turbidity), Total Dissolved Solids (TDS), dan suhu air ke dalam platform telemetri IoT.",
    problem:
      "Pengambilan sampel kualitas air sungai secara manual membutuhkan biaya laboratorium tinggi dan tidak mampu mendeteksi pembuangan limbah cair mendadak secara real-time.",
    solution:
      "Merancang arsitektur perangkat keras node sensor apung berbasis ESP32 dengan pengondisi sinyal analog (ADC), transmisi data nirkabel berkala ke cloud broker, serta sistem peringatan dini ketika indeks kualitas air keluar dari baku mutu lingkungan.",
    highlights: [
      "Integrasi 4 parameter kritis baku mutu air: Derajat Keasaman (pH), Kekeruhan (NTU), Padatan Terlarut (TDS/PPM), dan Suhu (°C).",
      "Desain arsitektur hemat daya untuk penempatan lapangan (field deployment) di sepanjang aliran sungai.",
      "Pemetaan indeks status mutu air otomatis untuk mendukung pengambilan keputusan lingkungan.",
    ],
    metrics: [
      { label: "Water Metrics", value: "pH, NTU, TDS, Temp" },
      { label: "MCU Core", value: "ESP32 12-bit ADC" },
      { label: "Target Case", value: "Watershed Monitoring" },
      { label: "Alert Mode", value: "Threshold Anomaly" },
    ],
    techStack: [
      "ESP32",
      "pH & Turbidity Sensor",
      "TDS Sensor",
      "MQTT / Cloud IoT",
      "Environmental Engineering",
    ],
  },

  {
    id: "netsec-security-fundamental-audit",
    number: "14",
    title:
      "Audit Fundamental Keamanan Jaringan: Pemindaian Port, Firewall & Analisis Paket",
    subtitle:
      "Pemetaan Permukaan Serangan dengan Nmap, Netstat, UFW/Iptables & Wireshark",
    category: "cybersecurity",
    categoryLabel: "Cybersecurity & Pentest",
    year: "2026",
    courseOrContext:
      "Network Security Project · Port Scanning & Firewall Audit",
    image: "/projects/netsec-fund-preview.svg",
    summary:
      "Eksplorasi dan audit fundamental pertahanan jaringan komputer pada sistem operasi Linux yang mencakup rekognisi layanan aktif (port scanning), analisis jabat tangan TCP 3-Way Handshake di Wireshark, serta penyusunan aturan penyaringan paket menggunakan firewall.",
    problem:
      "Port layanan jaringan yang terbuka tanpa disadari (unnecessary open ports) menjadi pintu masuk utama bagi eksploitasi otomatis dan pergerakan lateral di dalam jaringan lokal.",
    solution:
      "Melakukan inventarisasi socket aktif dengan `ss`/`netstat` dan pemindaian Nmap, menganalisis flag paket TCP (`SYN`, `SYN-ACK`, `ACK`, `RST`) di Wireshark, serta menerapkan kebijakan *default-deny* pada firewall host.",
    highlights: [
      "Identifikasi menyeluruh port TCP/UDP yang terbuka beserta versi daemon layanan yang berjalan.",
      "Analisis mendalam struktur header Layer-2 (Ethernet), Layer-3 (IPv4/ICMP), dan Layer-4 (TCP/UDP) menggunakan Wireshark.",
      "Konfigurasi aturan firewall host untuk membatasi akses hanya pada port layanan yang terotorisasi.",
    ],
    metrics: [
      { label: "Reconnaissance", value: "Nmap & Socket Audit" },
      { label: "Packet Analysis", value: "TCP 3-Way Handshake" },
      { label: "Defense Layer", value: "Host Firewall Policy" },
      { label: "CIA Triad", value: "Confidentiality/Integrity" },
    ],
    techStack: [
      "Linux Networking",
      "Wireshark",
      "Nmap / Netstat / ss",
      "UFW / Iptables",
      "TCP/IP Stack",
    ],
  },

  {
    id: "netsec-virtualbox-pentest-lab",
    number: "15",
    title:
      "Arsitektur Laboratorium Virtualisasi Keamanan Siber Multi-VM (Kali Linux & Ubuntu Server)",
    subtitle:
      "Desain Jaringan Terisolasi Host-Only & NAT untuk Simulasi Red-Team vs Blue-Team",
    category: "cybersecurity",
    categoryLabel: "Cybersecurity & Pentest",
    year: "2026",
    courseOrContext: "Infrastruktur Laboratorium Keamanan Jaringan & SDN",
    image: "/projects/netsec-vmlab-preview.svg",
    summary:
      "Perancangan dan konfigurasi lingkungan laboratorium virtualisasi multi-mesin (Oracle VirtualBox) yang menghubungkan mesin penyerang (Kali Linux) dan mesin target/kontroler (Ubuntu 24.04 LTS) melalui topologi dual-adapter (NAT + Host-Only/Internal Network) yang aman dan terisolasi.",
    problem:
      "Menjalankan pengujian penetrasi (brute-force, spoofing, packet injection) pada jaringan produksi atau Wi-Fi kampus berisiko mengganggu layanan nyata dan melanggar etika keamanan siber.",
    solution:
      "Merancang arsitektur sandbox virtual dengan pemisahan antarmuka jaringan: Adapter 1 (NAT) untuk pembaruan paket repositori dan Adapter 2 (Host-Only/Internal Subnet `192.168.56.0/24`) untuk lalu lintas serangan dan telemetri praktikum.",
    highlights: [
      "Isolasi penuh lalu lintas eksperimen eksploitasi dari jaringan host utama.",
      "Optimasi alokasi sumber daya CPU, RAM, dan penyimpanan virtual untuk menjalankan emulasi Mininet, Open vSwitch, dan layanan target secara simultan.",
      "Mendukung snapshot dan pemulihan cepat (rollback) untuk pengulangan skenario uji penetrasi.",
    ],
    metrics: [
      { label: "Hypervisor", value: "Oracle VirtualBox" },
      { label: "Attacker Node", value: "Kali Linux Offensive" },
      { label: "Target / SDN Node", value: "Ubuntu 24.04 LTS" },
      { label: "Network Isolation", value: "Dual-NIC Sandbox" },
    ],
    techStack: [
      "Oracle VirtualBox",
      "Kali Linux",
      "Ubuntu 24.04 LTS",
      "Host-Only Networking",
      "Cyber Range Design",
    ],
  },

  {
    id: "metopen-6g-smart-manufacturing-mec",
    number: "16",
    title:
      "Pemodelan Arsitektur Jaringan 6G Smart Manufacturing & Multi-Access Edge Computing (MEC)",
    subtitle:
      "Riset Metodologi Penelitian · Ultra-Reliable Low-Latency Communications (uRLLC) untuk Industri 4.0",
    category: "sdn-network",
    categoryLabel: "SDN & Network Research",
    year: "2026",
    courseOrContext: "Metodologi Penelitian · Sistem Telekomunikasi",
    image: "/projects/ai-mec-6g-preview.svg",
    summary:
      "Studi metodologi penelitian dan pemodelan matematis arsitektur jaringan generasi keenam (6G) terintegrasi Multi-Access Edge Computing (MEC) untuk mendukung otomasi pabrik pintar (Smart Manufacturing) dengan kebutuhan latensi sub-milidetik dan keandalan ultra-tinggi.",
    problem:
      "Aplikasi robotika kolaboratif dan kendali waktu-nyata pada pabrik pintar tidak dapat mentoleransi latensi round-trip cloud terpusat (>50 ms) maupun fluktuasi kapasitas kanal nirkabel padat perangkat IIoT.",
    solution:
      "Memodelkan sistem komputasi tepi multi-tier (Device – Edge Server – Cloud) dengan formulasi antrean M/M/1, model kanal transmisi nirkabel Shannon-Hartley, serta analisis anggaran latensi end-to-end dan konsumsi daya.",
    highlights: [
      "Merumuskan model matematis waktu tunda transmisi uplink, waktu eksekusi komputasi lokal vs server MEC, dan konsumsi energi perangkat IIoT.",
      "Mengkaji sinergi teknologi 6G (THz communication, AI-native air interface, dan Edge Intelligence) pada lantai produksi industri.",
      "Menyusun kerangka kerja evaluasi kuantitatif untuk skenario kepadatan tinggi sensor industri.",
    ],
    metrics: [
      { label: "Target Domain", value: "6G IIoT & MEC" },
      { label: "Latency Regime", value: "uRLLC (< 1–5 ms)" },
      { label: "Queueing Model", value: "M/M/1 Edge Server" },
      { label: "Optimization Goal", value: "Latency & Energy" },
    ],
    techStack: [
      "6G Architecture",
      "Multi-Access Edge Computing",
      "Industrial IoT (IIoT)",
      "Queueing Theory",
      "Scientific Research",
    ],
  },

  {
    id: "ai-mcdm-edge-task-offloading",
    number: "17",
    title:
      "Algoritma Multi-Objective Decision Making (MCDM) untuk Task Offloading pada Edge 6G",
    subtitle:
      "Optimasi Cerdas Trade-off Latensi Komputasi vs Konsumsi Energi Perangkat IIoT",
    category: "ai-datascience",
    categoryLabel: "AI & Data Science",
    year: "2026",
    courseOrContext:
      "Proyek Kecerdasan Buatan · Intelligent Edge Task Offloading",
    image: "/projects/ai-mec-6g-preview.svg",
    summary:
      "Perancangan dan simulasi algoritma pengambilan keputusan multi-kriteria (Multi-Objective Decision Making / MCDM) berbasis Python untuk menentukan kebijakan task offloading optimal (Eksekusi Lokal vs Offload ke Server MEC) pada jaringan 6G Smart Manufacturing.",
    problem:
      "Keputusan offloading biner yang hanya mengejar latensi terendah sering menguras baterai perangkat sensor, sedangkan eksekusi lokal penuh menyebabkan pelanggaran tenggat waktu (deadline violation) pada tugas komputasi berat.",
    solution:
      "Mengimplementasikan fungsi utilitas terbobot (weighted cost function) yang mengevaluasi ukuran tugas (Megabit), siklus CPU per bit, kapasitas kanal SNR saat ini, dan beban antrean MEC untuk memilih keputusan offloading paling efisien secara dinamis.",
    highlights: [
      "Menyeimbangkan bobot prioritas latensi ($w_T$) dan energi ($w_E$) secara adaptif sesuai profil kritis tugas industri.",
      "Simulasi Monte Carlo menunjukkan penurunan total biaya sistem (system cost) yang signifikan dibandingkan kebijakan Full-Local maupun Full-Offload statis.",
      "Menjembatani bidang Kecerdasan Buatan dengan optimasi sumber daya radio dan komputasi telekomunikasi.",
    ],
    metrics: [
      { label: "Decision Engine", value: "Multi-Objective MCDM" },
      { label: "Cost Variables", value: "Delay (ms) + Energy (J)" },
      { label: "Offload Modes", value: "Local / Partial / MEC" },
      { label: "Simulation", value: "Python Numerical Sim" },
    ],
    techStack: [
      "Python",
      "MCDM Optimization",
      "Edge AI",
      "NumPy & Matplotlib",
      "Telecom Resource Allocation",
    ],
  },

  // ==================== NEW PROJECTS FROM KUMPULAN PROJECT SISTEL (19 - 27) ====================
  {
    id: "jartel-sdn-6switch-te-failover",
    number: "18",
    title:
      "Implementasi SDN Multi-Path 6-Switch, Link Failure Recovery & Traffic Engineering",
    subtitle:
      "Analisis Routing Dual-Path (19 ms vs 49 ms), Rekonvergensi STP & Pemisahan Trafik TCP/UDP via OpenFlow",
    category: "sdn-network",
    categoryLabel: "SDN & Network Research",
    featured: true,
    year: "2026",
    courseOrContext: "SDN Traffic Engineering · Multi-Path 6-Switch & Failover",
    image: "/projects/jartel-sdn-topo.png",
    secondaryImage: "/projects/jartel-sdn-te.png",
    summary:
      "Implementasi dan pengujian jaringan Software-Defined Networking (SDN) menggunakan Mininet dengan topologi 6 switch (`s1`–`s6`) dan 3 host (`h1`–`h3`) yang mendukung dual-path routing, analisis bottleneck bandwidth & delay melalui TCLink, simulasi pemulihan kegagalan link (`link s3 s6 down`), serta rekayasa trafik (Traffic Engineering) menggunakan aturan statis OpenFlow.",
    problem:
      "Ketika seluruh trafik TCP dan UDP melewati satu jalur utama yang sama, kegagalan link fisik atau beban berlebih dapat menurunkan kualitas layanan secara drastis tanpa adanya mekanisme pemisahan jalur berdasarkan protokol.",
    solution:
      "Membangun topologi redundan 6-switch dengan Spanning Tree Protocol (STP), menghitung karakteristik jalur atas (`s1-s2-s5-s4`, delay 49 ms, bottleneck 10 Mbps) vs jalur bawah (`s1-s3-s6-s4`, delay 19 ms, bottleneck 40 Mbps), menguji failover otomatis saat link `s3-s6` diputus, dan menginjeksi flow rule `ovs-ofctl` pada `s1` untuk mengarahkan TCP ke port 2 (jalur atas) dan UDP ke port 3 (jalur bawah).",
    highlights: [
      "Mencapai throughput TCP normal sebesar 37,8–38,0 Mbps dan throughput UDP 21,0 Mbps dengan 0% packet loss pada jalur bawah berkapasitas tinggi.",
      "Membuktikan mekanisme Link Failure Recovery saat `link s3 s6 down`: konektivitas tetap terjaga (0% ping drop) dengan peralihan otomatis ke jalur cadangan 10 Mbps.",
      "Berhasil menerapkan SDN Traffic Engineering menggunakan `ovs-ofctl add-flow s1` (`priority=100,tcp,nw_dst=10.0.0.2,actions=output:2` dan `udp,actions=output:3`) sehingga TCP (9,38 Mbps) dan UDP (21,0 Mbps) berjalan simultan di jalur terpisah.",
    ],
    metrics: [
      { label: "Fast Path Delay", value: "19 ms (40 Mbps Link)" },
      { label: "Backup Path Delay", value: "49 ms (10 Mbps Link)" },
      { label: "Normal TCP Speed", value: "38.0 Mbps (0% Loss)" },
      { label: "Traffic Split", value: "TCP Upper / UDP Lower" },
    ],
    techStack: [
      "Mininet (TCLink)",
      "Open vSwitch (OVS)",
      "OpenFlow Flow Rules",
      "Spanning Tree (STP)",
      "Python 3 & iPerf",
    ],
    codeSnippet: {
      title: "OpenFlow Static Traffic Engineering (TCP vs UDP Path Splitting)",
      language: "bash",
      code: `# 1. Inspect Open vSwitch ports on ingress switch s1
mininet> sh ovs-ofctl show s1

# 2. Steer TCP traffic toward h2 (10.0.0.2) via Upper Path (Port 2 -> s2 -> s5 -> s4)
mininet> sh ovs-ofctl add-flow s1 "priority=100,tcp,nw_dst=10.0.0.2,actions=output:2"

# 3. Steer UDP traffic toward h2 (10.0.0.2) via Lower Path (Port 3 -> s3 -> s6 -> s4)
mininet> sh ovs-ofctl add-flow s1 "priority=100,udp,nw_dst=10.0.0.2,actions=output:3"`,
    },
  },

  {
    id: "vcloud-proxmox-type1-hypervisor",
    number: "19",
    title:
      "Instalasi & Konfigurasi Bare-Metal Hypervisor Type-1 Proxmox VE 9.0 untuk Cloud Server",
    subtitle:
      "Implementasi Server Virtualisasi KVM & LXC Langsung di Atas Perangkat Keras Fisik",
    category: "cloud-telecom",
    categoryLabel: "Cloud, Fiber & Telecom",
    featured: true,
    year: "2025",
    courseOrContext: "Cloud Virtualization Project · Bare-Metal Proxmox VE 9.0",
    image: "/projects/vcloud-proxmox-webui.png",
    secondaryImage: "/projects/vcloud-proxmox-install.png",
    summary:
      "Implementasi penuh instalasi dan konfigurasi Proxmox Virtual Environment (Proxmox VE 9.0) sebagai hypervisor tipe-1 (bare-metal) di atas perangkat keras fisik untuk membangun fondasi server private cloud yang mendukung Kernel-based Virtual Machine (KVM) dan Linux Containers (LXC).",
    problem:
      "Hypervisor tipe-2 yang berjalan di atas sistem operasi host memiliki overhead sumber daya yang tinggi dan isolasi temporal yang kurang optimal untuk konsolidasi server laboratorium dan data center.",
    solution:
      "Melakukan provisioning bare-metal Proxmox VE 9.0 mulai dari konfigurasi BIOS UEFI/USB boot, alokasi penyimpanan NVMe 476,94 GiB dengan sistem berkas `ext4`, pengaturan antarmuka jaringan manajemen statis (`kel4vc.com`, `192.168.1.4/24`, gateway `192.168.1.1`), hingga pengujian administrasi server melalui terminal CLI `root` dan Web GUI HTTPS port `8006`.",
    highlights: [
      "Berhasil mendedikasikan perangkat keras fisik menjadi node server virtualisasi Proxmox VE 9.0 (`Linux kel4vc 6.14.8-2-pve`).",
      "Konfigurasi manajemen jaringan bridge dan verifikasi konektivitas routing menggunakan utilitas `ip a` dan `ip route`.",
      "Pengelolaan cluster datacenter, storage `local` & `local-lvm`, serta orkestrasi VM/Container melalui antarmuka web `https://192.168.1.4:8006`.",
    ],
    metrics: [
      { label: "Hypervisor Type", value: "Type-1 Bare-Metal (PVE 9)" },
      { label: "Storage Pool", value: "476.9 GiB NVMe (ext4/LVM)" },
      { label: "Management WebUI", value: "https://192.168.1.4:8006" },
      { label: "Virtualization", value: "KVM + LXC Containers" },
    ],
    techStack: [
      "Proxmox VE 9.0",
      "KVM & LXC",
      "Debian GNU/Linux Kernel",
      "Bare-Metal Server",
      "Cloud Infrastructure",
    ],
  },

  {
    id: "gcp-infrastructure-storage-sql-pubsub-iap",
    number: "20",
    title:
      "Google Cloud Infrastructure: Cloud Storage, Cloud SQL MySQL, Pub/Sub Python & Identity-Aware Proxy",
    subtitle:
      "Arsitektur Penyimpanan Cloud, Messaging Asinkron & Keamanan Zero-Trust IAP di Google Cloud",
    category: "cloud-telecom",
    categoryLabel: "Cloud, Fiber & Telecom",
    featured: true,
    year: "2025",
    courseOrContext:
      "Google Cloud Foundations · Verified Certificate & Cloud Infrastructure",
    image: "/projects/gcp-infra-badge.png",
    secondaryImage: "/projects/gcp-pubsub-kia.png",
    summary:
      "Implementasi layanan infrastruktur inti Google Cloud Platform (GCP) yang mencakup pengelolaan objek di Cloud Storage via CLI/SDK, deployment basis data relasional terkelola Cloud SQL Enterprise (MySQL 8.0), sistem antrean pesan terdistribusi Google Cloud Pub/Sub dengan Python SDK, pengelolaan hak akses Cloud IAM, serta perlindungan aplikasi Google App Engine menggunakan Identity-Aware Proxy (IAP).",
    problem:
      "Aplikasi cloud modern membutuhkan integrasi penyimpanan data terstruktur dan tidak terstruktur yang skalabel, komunikasi antar-layanan yang tahan gangguan (decoupled), serta kontrol akses berbasis identitas tanpa kerumitan VPN tradisional.",
    solution:
      "Membangun bucket multi-region `gs://virtualisasidancloud`, mengonfigurasi instance Cloud SQL `myinstance` dengan kueri MySQL melalui Cloud Shell, mengembangkan publisher/subscriber asinkron menggunakan `google-cloud-pubsub` di lingkungan virtual Python, dan mengamankan aplikasi Python Flask di App Engine dengan verifikasi token kriptografi JWT `X-Goog-IAP-JWT-Assertion` (`ES256`).",
    highlights: [
      "Menyelesaikan 5 laboratorium hands-on Google Cloud Skills Boost dan meraih sertifikasi resmi *Google Cloud Computing Foundations: Infrastructure in Google Cloud*.",
      "Mengimplementasikan verifikasi kriptografi JWT (`ES256`) pada Identity-Aware Proxy (IAP) untuk mencegah serangan spoofing header email pengguna.",
      "Membangun pipeline komunikasi asinkron Pub/Sub dengan Python (`publisher.py` & `subscriber.py`) serta manajemen kontrol akses multi-akun di Cloud IAM.",
    ],
    metrics: [
      { label: "Database Engine", value: "Cloud SQL MySQL 8.0" },
      { label: "Messaging Bus", value: "Google Cloud Pub/Sub" },
      { label: "Zero-Trust Auth", value: "Identity-Aware Proxy (JWT)" },
      { label: "Completion", value: "5 Qwiklabs + GCCF Badge" },
    ],
    techStack: [
      "Google Cloud Platform",
      "Cloud Storage & Cloud SQL",
      "Cloud Pub/Sub (Python)",
      "App Engine & Cloud IAP",
      "Cloud IAM",
    ],
    codeSnippet: {
      title: "Cryptographic JWT Verification for Google Cloud Identity-Aware Proxy",
      language: "python",
      code: `def user():
    assertion = request.headers.get('X-Goog-IAP-JWT-Assertion')
    if assertion is None:
        return None, None
    info = jwt.decode(
        assertion,
        keys(),
        algorithms=['ES256'],
        audience=audience()
    )
    return info['email'], info['sub']`,
    },
  },

  {
    id: "gcp-networking-multi-vpc-cloud-armor-monitoring",
    number: "21",
    title:
      "Google Cloud Networking & Security: Multi-VPC, Cloud Armor DDoS Mitigation & Cloud Monitoring",
    subtitle:
      "Arsitektur Multi-NIC VM Appliance, Load Balancing IPv4/IPv6, Uji Beban Siege & Kebijakan Cloud Armor",
    category: "cloud-telecom",
    categoryLabel: "Cloud, Fiber & Telecom",
    featured: true,
    year: "2025",
    courseOrContext:
      "Google Cloud Foundations · Verified Certificate & Cloud Security",
    image: "/projects/gcp-netsec-badge.png",
    secondaryImage: "/projects/gcp-monitoring-armor.png",
    summary:
      "Perancangan dan pengamanan jaringan skala enterprise di Google Cloud Platform: pembangunan topologi Multi-VPC custom mode (`managementnet`, `privatenet`, `mynetwork`) dengan VM multi-antarmuka (`nic0`, `nic1`, `nic2`), kontrol akses firewall berbasis tag dan Service Account IAM, deployment Global HTTP Load Balancer (IPv4 & IPv6) yang dilindungi kebijakan anti-DDoS **Google Cloud Armor**, serta pemantauan infrastruktur dengan Cloud Monitoring & Logging.",
    problem:
      "Infrastruktur web publik yang tersebar di berbagai region rentan terhadap lonjakan trafik maupun serangan DDoS terarah, serta membutuhkan isolasi jaringan internal yang ketat antar divisi dan sistem deteksi insiden otomatis.",
    solution:
      "Mengonfigurasi Managed Instance Groups (MIG) lintas region (`europe-west1` & `us-central1`) dengan autoscaling CPU 80% di belakang Global Application Load Balancer, menyimulasikan serangan beban tinggi menggunakan `siege -c 150 -t120s`, memblokir IP penyerang (`siege-vm`) di tingkat edge menggunakan kebijakan `denylist-siege` (HTTP 403 Forbidden) pada Google Cloud Armor, dan memasang agen observabilitas untuk memicu *Inbound Traffic Alert* otomatis ke email.",
    highlights: [
      "Meraih sertifikasi resmi *Google Cloud Computing Foundations: Networking & Security in Google Cloud*.",
      "Menguji secara langsung pemblokiran serangan trafik dari `siege-vm` menggunakan Google Cloud Armor Security Policy dan memvalidasi log penolakan (`403 Forbidden`) di Cloud Logging Explorer.",
      "Membangun custom dashboard Cloud Monitoring (CPU Load & Received Packets) serta Uptime Check multi-region dengan notifikasi insiden real-time ke email `@upi.edu`.",
    ],
    metrics: [
      { label: "VPC Architecture", value: "3 VPCs + Multi-NIC VM" },
      { label: "DDoS Protection", value: "Cloud Armor (403 Deny)" },
      { label: "Stress Test Load", value: "Siege 150 Concurrent" },
      { label: "Observability", value: "Ops Agent + Email Alerts" },
    ],
    techStack: [
      "Google Cloud VPC",
      "Google Cloud Armor",
      "Global HTTP Load Balancer",
      "Cloud Monitoring & Logging",
      "Terraform IaC Concept",
      "NGINX & Apache2",
    ],
  },

  {
    id: "gcp-load-balancing-nlb-alb-internal-prime",
    number: "22",
    title:
      "Arsitektur Load Balancing Google Cloud: Layer-4 NLB, Layer-7 Global ALB & Internal Prime Cluster",
    subtitle:
      "Distribusi Trafik Multi-Tier Compute Engine & Aplikasi Komputasi Bilangan Prima Terdistribusi",
    category: "cloud-telecom",
    categoryLabel: "Cloud, Fiber & Telecom",
    year: "2025",
    courseOrContext:
      "Google Cloud Skill Badge · Compute Engine Load Balancing",
    image: "/projects/gcp-prime-ilb.png",
    secondaryImage: "/projects/gcp-lb-badge.png",
    summary:
      "Implementasi komprehensif tiga skema penyeimbang beban pada Google Cloud Compute Engine: Layer-4 Network Load Balancer (Target Pool & Forwarding Rule), Layer-7 Global HTTP Application Load Balancer (URL Map & Target HTTP Proxy), serta arsitektur **Internal Application Load Balancer (`prime-lb`)** yang memisahkan *Public Web Frontend* dari cluster *Internal Backend* penghitung bilangan prima.",
    problem:
      "Mengekspos server pemrosesan komputasi internal langsung ke internet publik meningkatkan risiko keamanan, sementara server tunggal tidak mampu menangani ratusan permintaan kalkulasi paralel secara simultan.",
    solution:
      "Merancang arsitektur dua lapis (Two-Tier Architecture): 3 VM backend tanpa alamat IP publik (`--no-address`) yang menjalankan layanan `serveprimes.py` di balik Internal Load Balancer (`10.138.0.10`), serta VM `frontend` publik yang menggunakan `ThreadPool(10)` di Python (`getprimes.py`) untuk memanggil backend secara paralel dan merender matriks visual 10×10 bilangan prima (hijau = prima, merah = komposit).",
    highlights: [
      "Meraih *Google Cloud Skill Badge: Implement Load Balancing on Compute Engine* (termasuk penyelesaian penuh Challenge Lab).",
      "Memanfaatkan Gemini Code Assist di Cloud Shell Editor untuk menganalisis dan memvalidasi skrip startup `backend.sh` dan `frontend.sh`.",
      "Membuktikan distribusi beban yang merata dan sehat (`2 of 2 Healthy`) pada pengujian `while true; do curl -m1 $IPADDRESS; done` antar node `www1`, `www2`, dan `www3`.",
    ],
    metrics: [
      { label: "Load Balancers", value: "L4 NLB + L7 ALB + ILB" },
      { label: "Backend Security", value: "Private IP Only (--no-address)" },
      { label: "Parallel Workers", value: "Python ThreadPool(10)" },
      { label: "Challenge Lab", value: "100% Completed Badge" },
    ],
    techStack: [
      "Google Compute Engine",
      "Cloud Load Balancing",
      "Python ThreadPool",
      "Bash Startup Scripts",
      "Gemini Code Assist",
    ],
  },

  {
    id: "gcp-serverless-cloudrun-pubsub-devenv",
    number: "23",
    title:
      "Serverless App Dev Environment di Google Cloud: Cloud Run Functions & Event-Driven Pub/Sub",
    subtitle:
      "Otomatisasi Pemrosesan Objek Cloud Storage dengan Fungsi Serverless & Challenge Lab",
    category: "cloud-telecom",
    categoryLabel: "Cloud, Fiber & Telecom",
    year: "2025",
    courseOrContext:
      "Google Cloud Skill Badge · Serverless App Dev Environment",
    image: "/projects/gcp-devenv-badge.png",
    secondaryImage: "/projects/gcp-cloudrun-func.png",
    summary:
      "Pembangunan lingkungan pengembangan aplikasi *cloud-native* dan *serverless* di Google Cloud Platform yang mengintegrasikan Cloud Storage, Cloud IAM, Cloud Monitoring, Cloud Pub/Sub, dan **Cloud Run Functions** untuk mengeksekusi logika bisnis secara otomatis berdasarkan pemicu peristiwa (event-driven triggers).",
    problem:
      "Menjalankan server VM penuh selama 24 jam hanya untuk memproses unggahan berkas atau pesan yang datang secara sporadis menyebabkan pemborosan biaya komputasi dan beban pemeliharaan sistem operasi.",
    solution:
      "Membangun dan men-deploy fungsi serverless menggunakan Cloud Run Functions (melalui Cloud Console dan `gcloud` CLI) yang terhubung ke bucket Cloud Storage dan topik Pub/Sub, sehingga setiap objek gambar yang diunggah secara otomatis memicu eksekusi fungsi pemrosesan dan publikasi notifikasi.",
    highlights: [
      "Meraih *Google Cloud Skill Badge: Set Up an App Dev Environment on Google Cloud* setelah menyelesaikan 10 rangkaian modul dan Challenge Lab.",
      "Mengintegrasikan pemicu event Cloud Storage, antrean pesan Cloud Pub/Sub, dan manajemen pencabutan akses IAM (*least-privilege engineering*).",
      "Memverifikasi eksekusi fungsi serverless dan jejak audit melalui Google Cloud Logs Explorer.",
    ],
    metrics: [
      { label: "Compute Model", value: "Serverless Cloud Run" },
      { label: "Event Trigger", value: "Cloud Storage & Pub/Sub" },
      { label: "Total Labs", value: "10 Labs + Challenge Lab" },
      { label: "Skill Badge", value: "Verified Google Skills" },
    ],
    techStack: [
      "Cloud Run Functions",
      "Google Cloud Pub/Sub",
      "Cloud Storage CLI/SDK",
      "Cloud IAM & Monitoring",
      "Serverless Architecture",
    ],
  },

  {
    id: "jaso-fiber-optic-otb-fusion-splicing",
    number: "24",
    title:
      "Terminasi Kabel Serat Optik Single-Mode, Fusion Splicing & Analisis Redaman pada OTB",
    subtitle:
      "Instalasi Optical Termination Box (OTB) 12-Core, Penyambungan Busur Listrik & Uji Laser VFL",
    category: "cloud-telecom",
    categoryLabel: "Cloud, Fiber & Telecom",
    featured: true,
    year: "2026",
    courseOrContext:
      "Fiber Optic Access Project · OTB 12-Core & Fusion Splicing",
    image: "/projects/jaso-otb-1.jpg",
    secondaryImage: "/projects/jaso-otb-2.jpg",
    summary:
      "Proyek rekayasa perangkat keras jaringan serat optik yang melaksanakan prosedur lengkap terminasi kabel fiber optik *outdoor* ke dalam **Optical Termination Box (OTB)** menggunakan *pigtail* SC/UPC: mulai dari pengupasan jaket kabel dan *coating* dengan * stripper* & *miller*, pembersihan alkohol 96%, pemotongan presisi menggunakan *High-Precision Fiber Cleaver*, penyambungan inti serat dengan mesin **Fusion Splicer**, penataan *splice tray*, hingga pengujian kontinuitas cahaya menggunakan *Visual Fault Locator* (VFL).",
    problem:
      "Kesalahan mikroskopis pada tahap pengupasan *coating*, sudut *cleaving* yang tidak rata, atau penataan radius tekukan (*bending*) di dalam kaset OTB dapat memicu redaman sambungan (*splice loss*) tinggi bahkan kegagalan total transmisi optik.",
    solution:
      "Menerapkan prosedur terminasi standar industri telekomunikasi pada Core Biru dan Core Oranye di dalam kaset OTB, melindungi titik sambungan dengan *heat-shrink protection sleeve* di pemanas splicer, menata gulungan serat di *routing guide* untuk mencegah *macrobending loss*, dan mengevaluasi estimasi redaman serta tembusnya laser VFL.",
    highlights: [
      "Menghasilkan kualitas penyambungan (*fusion splicing*) yang sangat presisi dengan nilai redaman (*splice loss*) sebesar **0,02 dB pada Core Biru** dan **0,08 dB pada Core Oranye**.",
      "Pengujian menggunakan *Visual Fault Locator* (VFL) membuktikan sinar laser merah merambat sempurna menembus adapter SC pada panel depan OTB tanpa kebocoran cahaya di titik sambungan.",
      "Menguasai manajemen warna *tube/core* serat optik, instalasi *adapter* & *patch cord*, serta mitigasi rugi-rugi *macrobending* dan *microbending*.",
    ],
    metrics: [
      { label: "Blue Core Loss", value: "0.02 dB (Ultra-Low)" },
      { label: "Orange Core Loss", value: "0.08 dB (Pass < 0.1 dB)" },
      { label: "VFL Laser Test", value: "Menyala / Tembus 100%" },
      { label: "Hardware Unit", value: "OTB 12-Core SC/UPC" },
    ],
    techStack: [
      "Fusion Splicer",
      "Optical Termination Box (OTB)",
      "High-Precision Fiber Cleaver",
      "Visual Fault Locator (VFL)",
      "Single-Mode Fiber & SC Pigtail",
    ],
  },

  {
    id: "elka-rangkaian-elektronika-rc-ohm",
    number: "25",
    title:
      "Eksperimen Rangkaian Elektronika: Karakteristik Transien Kapasitor (RC) & Hukum Ohm Resistor",
    subtitle:
      "Pengukuran Empiris Pengisian/Pengosongan Kapasitor 2200 µF & Validasi Rangkaian Seri-Paralel",
    category: "cloud-telecom",
    categoryLabel: "Cloud, Fiber & Telecom",
    year: "2025",
    courseOrContext:
      "Hardware Electronics Project · RC Transient & Circuit Validation",
    image: "/projects/elka-rc-power.jpg",
    secondaryImage: "/projects/elka-rc-measure.jpg",
    summary:
      "Rangkaian eksperimen laboratorium perangkat keras elektronika analog yang menguji karakteristik komponen pasif resistor dan kapasitor di atas *breadboard* menggunakan catu daya teregulasi (*DC Power Supply* `30V/5A`) dan *Digital Multimeter* Sanwa CD800a untuk memvalidasi Hukum Ohm ($V = I \\cdot R$), pembagi tegangan/arus seri-paralel, serta kurva eksponensial waktu pengisian (*charging*) dan pengosongan (*discharging*) kapasitor elektrolit.",
    problem:
      "Perancangan perangkat keras telekomunikasi dan sensor IoT membutuhkan pemahaman empiris mengenai toleransi nilai komponen nyata, konstanta waktu tunda $\\tau = R \\cdot C$, serta efek pembebanan alat ukur terhadap nilai teoritis.",
    solution:
      "Merakit skema pengujian resistor seri-paralel dan rangkaian RC (kapasitor `2200 µF` dengan catu daya `12,0 V` / `6,5 V`) di atas *breadboard*, mencatat perubahan tegangan kapasitor $V_C(t)$ dan arus terhadap interval waktu detik demi detik menggunakan multimeter digital dan *stopwatch* terkalibrasi, lalu membandingkan kurva empiris dengan perhitungan teoritis.",
    highlights: [
      "Pengukuran langsung nilai resistansi berdasarkan kode pita warna vs pembacaan Ohmmeter dengan analisis persentase galat toleransi yang presisi.",
      "Observasi dinamika transien tegangan kapasitor $V_C(t) = V_S(1 - e^{-t/RC})$ saat pengisian dan peluruhan eksponensial saat pengosongan.",
      "Dokumentasi lengkap perakitan fisik di laboratorium elektronika Sistem Telekomunikasi UPI.",
    ],
    metrics: [
      { label: "DC Supply Input", value: "12.0 V / 6.50 V Regulated" },
      { label: "Capacitor Tested", value: "2200 µF Electrolytic" },
      { label: "Instrument", value: "Sanwa CD800a DMM" },
      { label: "Circuit Topologies", value: "Series, Parallel & RC" },
    ],
    techStack: [
      "Analog Electronics Lab",
      "Sanwa Digital Multimeter",
      "DC Power Supply 30V/5A",
      "Breadboard Prototyping",
      "Ohm's Law & RC Transient",
    ],
  },

  {
    id: "saltran-refleksi-dan-vswr",
    number: "26",
    title:
      "Analisis Gelombang Refleksi, Impedansi Karakteristik & Voltage Standing Wave Ratio (VSWR)",
    subtitle:
      "Studi Saluran Transmisi RF: Koefisien Refleksi (Γ), Return Loss & Penyesuaian Impedansi",
    category: "cloud-telecom",
    categoryLabel: "Cloud, Fiber & Telecom",
    year: "2026",
    courseOrContext: "RF & Transmission Line Engineering · Reflection & VSWR",
    image: "/projects/saltran-thumb.jpg",
    secondaryImage: "/projects/jaso-otb-3.jpg",
    summary:
      "Kajian analitis dan rekayasa saluran transmisi RF yang membahas fenomena gelombang datang (*incident wave*) dan gelombang pantul (*reflected wave*) akibat ketidaksesuaian impedansi antara saluran transmisi ($Z_0$) dan beban antena/terminasi ($Z_L$), serta dampaknya terhadap nilai **Voltage Standing Wave Ratio (VSWR)** dan efisiensi daya pancar sistem telekomunikasi.",
    problem:
      "Ketidaksesuaian impedansi (*impedance mismatch*, $Z_L \\neq Z_0$) pada saluran koaksial maupun pandu gelombang menyebabkan sebagian daya RF dipantulkan kembali ke pemancar, membentuk gelombang berdiri (*standing wave*) yang mengurangi daya pancar efektif dan berisiko merusak penguat daya (*Power Amplifier*).",
    solution:
      "Menganalisis hubungan matematis antara impedansi beban, Koefisien Refleksi ($\\Gamma = (Z_L - Z_0)/(Z_L + Z_0)$), nilai VSWR ($\\text{VSWR} = (1 + |\\Gamma|)/(1 - |\\Gamma|)$), *Return Loss* ($-20\\log_{10}|\\Gamma|$), dan *Mismatch Loss*, serta mengevaluasi teknik penyesuaian impedansi (*impedance matching*) agar mendekati kondisi ideal $\\text{VSWR} = 1:1$.",
    highlights: [
      "Membedah kasus-kasus ekstrem saluran transmisi: beban terhubung singkat (*short circuit*, $|\\Gamma|=1, \\text{VSWR}=\\infty$), beban terbuka (*open circuit*), dan beban terpadu sempurna (*matched load*, $\\Gamma=0, \\text{VSWR}=1$).",
      "Menjelaskan dampak praktis VSWR tinggi pada instalasi antena stasiun pemancar radio dan seluler (pemanasan kabel koaksial, distorsi sinyal, dan kerusakan perangkat).",
      "Mencakup pemodelan kasus penyesuaian impedansi untuk efisiensi daya pancar sistem antena.",
    ],
    metrics: [
      { label: "Ideal Match", value: "VSWR 1 : 1 (Γ = 0)" },
      { label: "Key Parameters", value: "Γ, VSWR, Return Loss (dB)" },
      { label: "Domain", value: "RF & Microwave Lines" },
      { label: "Focus", value: "Impedance Matching" },
    ],
    techStack: [
      "RF Transmission Lines",
      "VSWR & Reflection Analysis",
      "Impedance Matching (Z0/ZL)",
      "Electromagnetic Waves",
      "Telecommunication Engineering",
    ],
  },

  {
    id: "netsec-nmap-virustotal-threat-intel",
    number: "27",
    title:
      "Network Reconnaissance (Nmap -sV/-O), UFW Hardening & VirusTotal Cobalt Strike IOC Triage",
    subtitle:
      "Pemetaan Port & Fingerprinting Kernel Linux vs Investigasi Graf Malicious C2 Infrastruktur",
    category: "cybersecurity",
    categoryLabel: "Cybersecurity & Pentest",
    featured: true,
    year: "2026",
    courseOrContext:
      "Cybersecurity Project · Network Reconnaissance & Threat Intel",
    image: "/projects/netsec-nmap-vt-preview.svg",
    secondaryImage: "/projects/netsec-wireshark.png",
    summary:
      "Proyek rekognisi jaringan dan inteligensi ancaman siber menggunakan **Kali Linux (`nmap`)**, **Ubuntu Server (`ufw`)**, **Wireshark**, dan **VirusTotal Threat Graph**: mengeksplorasi perbedaan perilaku port ketika firewall aktif/nonaktif (`ufw disable`), melakukan identifikasi versi daemon & fingerprinting OS (`-sV`, `-O`, `--osscan-guess`), serta menganalisis graf relasi C2 Cobalt Strike (`43.138.116.60`, hash `c2_cache.json`) dan anomali replikasi Passive DNS pada `8.8.8.8`.",
    problem:
      "Port sensitif seperti Telnet (`23/tcp`) dan MariaDB (`3306/tcp`) yang terbuka saat firewall nonaktif memudahkan eksfiltrasi layanan, sementara indikator kompromi (IOC) dari serangan modern bersembunyi di balik infrastruktur AS/cloud dan Passive DNS.",
    solution:
      "Melakukan pemindaian Nmap berlapis dari node penyerang `192.168.56.102` terhadap target `192.168.56.20`, mengamati transisi packet TCP SYN-ACK vs filtered di Wireshark saat UFW diaktifkan kembali, serta memverifikasi hubungan node IP C2 (`AS 45090`), konteks komunitas (9/92 vendor deteksi Cobalt Strike Team Server), dan artefak `c2_cache.json` di VirusTotal Graph.",
    highlights: [
      "Mendokumentasikan 4 layanan terbuka kritis pada target (`22/tcp` OpenSSH 10.2p1, `23/tcp` Telnet, `80/tcp` Apache 2.4.66, `3306/tcp` MariaDB) berikut hasil TCP/IP OS Fingerprinting & Traceroute 1 hop (RTT 1.42 ms).",
      "Menganalisis IOC Cobalt Strike IP `43.138.116.60` (`9/92` malicious vendors, Community Score `-11`) beserta relasi file artefak `c2_cache.json` dan Passive DNS Replication pada node `8.8.8.8`.",
      "Merumuskan prioritas mitigasi firewall host (blocking Telnet/MySQL eksternal via UFW) sebelum eksploitasi terjadi.",
    ],
    metrics: [
      { label: "Nmap Scan Target", value: "4 Ports & Linux OS" },
      { label: "VT IP Detection", value: "9/92 (Cobalt Strike)" },
      { label: "Trace Latency", value: "1.42 ms (1 Hop)" },
      { label: "Defense Control", value: "UFW + IOC Blocklist" },
    ],
    techStack: [
      "Nmap (-sV / -O)",
      "VirusTotal Threat Graph",
      "UFW Firewall Audit",
      "Wireshark Capture",
      "Kali Linux & Ubuntu",
    ],
    codeSnippet: {
      title: "Nmap Service Version & OS Fingerprinting vs UFW Hardening",
      language: "bash",
      code: `# 1. Target Firewall Verification (Ubuntu Server 192.168.56.20)
sudo ufw disable && sudo ufw status

# 2. Service Version & OS Detection from Kali Linux (192.168.56.102)
nmap -sV 192.168.56.20
nmap -O --osscan-guess 192.168.56.20

# 3. Hardening Recovery: Re-enable stateful firewall
sudo ufw enable && sudo ufw allow 22/tcp`,
    },
  },

  {
    id: "ai-intelligent-surveillance-abandoned-object",
    number: "28",
    title:
      "Pengembangan Intelligent Surveillance System untuk Deteksi Objek Tertinggal di Lingkungan Pendidikan",
    subtitle:
      "Ongoing Research 2026 · Computer Vision, Object Tracking & Stationary-Object Alerting",
    category: "ai-datascience",
    categoryLabel: "AI & Data Science",
    featured: true,
    year: "2026 (Ongoing)",
    courseOrContext: "Ongoing Research · Computer Vision & Smart Campus Security",
    image: "/projects/ai-abandoned-object-surveillance.png",
    summary:
      "Penelitian aktif yang sedang dijalankan untuk mengembangkan sistem pengawasan kamera cerdas berbasis Computer Vision guna mendeteksi objek tertinggal (abandoned/unattended object) secara otomatis pada area koridor, perpustakaan, dan ruang kelas di lingkungan pendidikan.",
    problem:
      "Pemantauan CCTV konvensional secara manual oleh petugas keamanan kampus memiliki keterbatasan fokus jangka panjang, sehingga barang bawaan yang tertinggal maupun potensi risiko keamanan di area ramai sering terlambat terdeteksi.",
    solution:
      "Merancang pipeline deteksi objek real-time yang memadukan deteksi objek dan manusia, pelacakan identitas lintas frame, verifikasi durasi kondisi statis beserta jarak pisah terhadap pemilik, serta pemicuan notifikasi dini untuk petugas keamanan kampus.",
    highlights: [
      "Status Riset: Sedang berjalan (Ongoing Research 2026) pada domain Computer Vision untuk keamanan lingkungan pendidikan.",
      "Fokus arsitektur meliputi deteksi objek tertinggal (tas/barang statis), asosiasi jarak terhadap pemilik, serta penyaringan false alarm akibat oklusi sementara.",
      "Dirancang agar dapat diintegrasikan dengan kamera pengawas kampus guna mempercepat respons petugas terhadap barang tertinggal maupun insiden keamanan.",
    ],
    metrics: [
      { label: "Research Status", value: "Ongoing (2026)" },
      { label: "Core Domain", value: "Computer Vision / CCTV" },
      { label: "Detection Focus", value: "Abandoned Objects" },
      { label: "Environment", value: "Educational Campus" },
    ],
    techStack: [
      "Python 3",
      "Computer Vision",
      "Object Detection & Tracking",
      "OpenCV",
      "Smart Surveillance",
    ],
  },
];

export type VisualDesignCategory =
  | "all"
  | "social-media"
  | "event-identity"
  | "poster-certificate";

export interface VisualDesignAsset {
  src: string;
  label: string;
  alt: string;
  isPanoramic?: boolean;
}

export interface VisualDesignItem {
  id: string;
  number: string;
  title: string;
  category: Exclude<VisualDesignCategory, "all">;
  categoryLabel: string;
  formatLabel: string;
  organization: string;
  year: string;
  summary: string;
  layoutHint: "dual-feed" | "id-lanyard" | "dual-strip" | "portrait-poster" | "landscape-cert";
  tools: string[];
  assets: VisualDesignAsset[];
}

export const VISUAL_DESIGNS_DATA: VisualDesignItem[] = [
  {
    id: "design-oneday-bl-hmst-2026",
    number: "01",
    title: 'Kampanye Feed "One Day As" Badan Legislatif HMST 2026',
    category: "social-media",
    categoryLabel: "Media Sosial",
    formatLabel: "Instagram Feed 4:5 · 2 Slide",
    organization: "Badan Urusan Rumah Tangga · BL HMST UPI",
    year: "2026",
    summary:
      "Seri desain publikasi media sosial Badan Legislatif HMST UPI yang mengenalkan keseharian Ketua/Wakil Ketua Himpunan (Kawahim) serta peran Komisi Pengawasan dengan pendekatan kolase cutout ekspresif, tipografi santai, dan komposisi warna kontras.",
    layoutHint: "dual-feed",
    tools: ["Canva", "Social Media Direction", "Photo Cutout", "Typography"],
    assets: [
      {
        src: "/design/hmst-oneday-kawahim-2026.png",
        label: "Slide 01 · One Day As Kawahim BL",
        alt: "Desain feed Instagram One Day As Ketua dan Wakil Ketua Himpunan Badan Legislatif HMST 2026 bertema scrapbook pink",
      },
      {
        src: "/design/hmst-oneday-komisi-2026.png",
        label: "Slide 02 · One Day Komisi BL",
        alt: "Desain feed Instagram One Day Komisi Badan Legislatif HMST 2026 bertema tekstur denim biru",
      },
    ],
  },
  {
    id: "design-oprec-bl-hmst-2027",
    number: "02",
    title: "Poster Open Recruitment Pengurus Badan Legislatif HMST 2027",
    category: "social-media",
    categoryLabel: "Media Sosial",
    formatLabel: "Campaign Poster 4:5",
    organization: "Badan Urusan Rumah Tangga · BL HMST UPI",
    year: "2026",
    summary:
      "Desain publikasi Open Recruitment pengurus Badan Legislatif HMST 2027 dengan visual kolase patung Lady Justice dan pilar klasik marmer, tekstur latar marun dramatis, tipografi blackletter merah, serta integrasi QR pendaftaran Google Form.",
    layoutHint: "portrait-poster",
    tools: ["Canva", "Editorial Collage", "Display Typography", "Campaign Visual"],
    assets: [
      {
        src: "/design/hmst-oprec-bl-2027.png",
        label: "Poster 4:5 · Open Recruitment BL HMST 2027",
        alt: "Desain poster Open Recruitment Pengurus Badan Legislatif HMST 2027 dengan ilustrasi Lady Justice dan QR pendaftaran",
      },
    ],
  },
  {
    id: "design-pamflet-bundling-pancaraya",
    number: "03",
    title: 'Pamflet Promo "Bundling Package" PANCARAYA UPI Purwakarta',
    category: "social-media",
    categoryLabel: "Media Sosial",
    formatLabel: "Promotional Flyer 4:5",
    organization: "PANCARAYA · UPI Kampus Purwakarta",
    year: "2025",
    summary:
      "Pamflet promosi paket bundling kompetisi PANCARAYA UPI Purwakarta (Futsal, Voli, Debat, Mobile Legends, Film Pendek, KTI, Fotografi, Videografi) dengan motif batik dan awan Mega Mendung bernuansa emas hangat, karakter maskot, serta tata letak tabel tarif dan sponsor.",
    layoutHint: "portrait-poster",
    tools: ["Canva", "Promotional Design", "Information Hierarchy", "Brand Assets"],
    assets: [
      {
        src: "/design/pancaraya-pamflet-bundling.png",
        label: "Pamflet 4:5 · Bundling Package PANCARAYA",
        alt: "Desain pamflet Bundling Package PANCARAYA UPI Purwakarta bertema emas batik dengan daftar HTM dan sponsor",
      },
    ],
  },
  {
    id: "design-metasisko-print-collection",
    number: "04",
    title: 'Koleksi Cetak Pengawas Metasisko (Photostrip 2026 & Lanyard 2025)',
    category: "event-identity",
    categoryLabel: "Identitas & Cetak",
    formatLabel: "Photostrip 2 Sisi + Lanyard Strip",
    organization: "Badan Legislatif · Metasisko HMST UPI",
    year: "2025 - 2026",
    summary:
      'Paket cetak Pengawas Metasisko mencakup photostrip dua sisi 2026 ("Moments of Us" & "La Memoria de Viva Legislativa.") berpalet marun gelap serta desain strip lanyard panoramik Metasisko 2025 bertema galaksi kosmik dengan maskot kucing.',
    layoutHint: "dual-strip",
    tools: ["Canva", "Print Collateral", "Lanyard Strip", "Editorial Script"],
    assets: [
      {
        src: "/design/metasisko-photostrip-front-2026.png",
        label: "Aset 01 · Photostrip Depan (Moments of Us 2026)",
        alt: "Desain sisi depan photostrip Pengawas Metasisko 2026 dengan tiga bingkai foto kelompok",
      },
      {
        src: "/design/metasisko-photostrip-back-2026.png",
        label: "Aset 02 · Photostrip Belakang (La Memoria de Viva Legislativa)",
        alt: "Desain sisi belakang photostrip bertuliskan La Memoria de Viva Legislativa dengan ilustrasi hati merah",
      },
      {
        src: "/design/metasisko-lanyard-2025.png",
        label: "Aset 03 · Strip Lanyard Pengawas Metasisko 2025",
        alt: "Desain strip lanyard cetak Pengawas Metasisko 2025 bertema planet galaksi dan maskot kucing",
        isPanoramic: true,
      },
    ],
  },
  {
    id: "design-bindes-kompak-2026",
    number: "05",
    title: "Identitas Visual Pengawas Bina Desa HMST (Edisi KOMPAK 2026)",
    category: "event-identity",
    categoryLabel: "Identitas & Cetak",
    formatLabel: "ID Card + Lanyard Strip",
    organization: "Pengawas Pubdok · Bina Desa HMST UPI",
    year: "2026",
    summary:
      "Paket desain cetak identitas pengawas kegiatan Bina Desa HMST 2026 (Edisi KOMPAK), mencakup ID Card Pengawas Pubdok bergaya bingkai media sosial serta strip tali lanyard panoramik bernuansa ilustrasi desa dan alam hangat.",
    layoutHint: "id-lanyard",
    tools: ["Canva", "Print Layout", "Event Identity", "Illustration Collage"],
    assets: [
      {
        src: "/design/bindes-idcard-pubdok-2026.png",
        label: "Aset 01 · ID Card Pengawas Pubdok (KOMPAK 2026)",
        alt: "Desain ID Card Pengawas Pubdok Bina Desa Edisi KOMPAK 2026 atas nama Zaskia Az Zahra",
      },
      {
        src: "/design/bindes-lanyard-kompak-2026.png",
        label: "Aset 02 · Strip Lanyard Bina Desa KOMPAK 2026",
        alt: "Desain strip lanyard cetak Bina Desa HMST KOMPAK 2026 dengan ilustrasi pedesaan dan logo instansi",
        isPanoramic: true,
      },
    ],
  },
  {
    id: "design-bindes-bangkit-2025",
    number: "06",
    title: "Identitas Visual Pengawas Bina Desa HMST (#EdisiBangkit2025)",
    category: "event-identity",
    categoryLabel: "Identitas & Cetak",
    formatLabel: "ID Card + Lanyard 90 × 1.5 cm",
    organization: "Pengawas Pubdok · Bina Desa HMST UPI",
    year: "2025",
    summary:
      "Paket desain identitas cetak Pengawas Pubdok untuk Bina Desa HMST #EdisiBangkit2025, memadukan ID Card bernuansa hijau botani dan hutan dengan strip tali lanyard cetak berukuran 90 × 1.5 cm beraksen dedaunan tropis.",
    layoutHint: "id-lanyard",
    tools: ["Canva", "Print Spec 90x1.5cm", "Event Identity", "Photo Compositing"],
    assets: [
      {
        src: "/design/bindes-idcard-bangkit-2025.png",
        label: "Aset 01 · ID Card Pengawas Pubdok (#EdisiBangkit2025)",
        alt: "Desain ID Card Pengawas Pubdok Bina Desa Edisi Bangkit 2025 atas nama Zaskia Az Zahra bertema hijau alam",
      },
      {
        src: "/design/bindes-lanyard-bangkit-2025.png",
        label: "Aset 02 · Strip Lanyard Bina Desa Bangkit 2025 (90 × 1.5 cm)",
        alt: "Desain strip lanyard cetak Bina Desa HMST Bangkit 2025 berukuran 90 x 1.5 cm bernuansa daun hijau",
        isPanoramic: true,
      },
    ],
  },
  {
    id: "design-poster-prokons-smk-pasundan",
    number: "07",
    title: 'Poster Infografis "We Are Network Administrators?"',
    category: "poster-certificate",
    categoryLabel: "Poster & Sertifikat",
    formatLabel: "Print Infographic Poster A3",
    organization: "Kelompok 3 Kelas 5A · SMKS Informatika Pasundan",
    year: "2026",
    summary:
      "Desain poster infografis teknis bernuansa visual playful untuk merangkum akar masalah jaringan, alokasi subnetting Lab TKJT/MP/Server, strategi distribusi 5 router independen, hasil topologi, serta daftar Access Point & Router.",
    layoutHint: "portrait-poster",
    tools: ["Canva", "Infographic Layout", "Visual Storytelling", "Print A3"],
    assets: [
      {
        src: "/design/poster-prokons-smk-pasundan.png",
        label: "Poster A3 · SMKS Informatika Pasundan",
        alt: "Desain poster infografis We Are Network Administrators untuk Proyek Konsultansi SMKS Informatika Pasundan",
      },
    ],
  },
  {
    id: "design-sertifikat-galaxis-2026",
    number: "08",
    title: "Sertifikat Resmi GALAXIS 2026 (Pelatihan Grafis AI & Eksplorasi Sistem)",
    category: "poster-certificate",
    categoryLabel: "Poster & Sertifikat",
    formatLabel: "Print Certificate A4 Landscape",
    organization: "Departemen KOMINFO · Badan Eksekutif HMST UPI",
    year: "2026",
    summary:
      "Desain sertifikat resmi kegiatan GALAXIS 2026 (Pelatihan Grafis AI & Eksplorasi Sistem, 22 Mei 2026) dengan kop institusi UPI Purwakarta/HMST, aksen ilustrasi planet galaksi bernuansa lavender-ungu, dan hierarki tipografi formal.",
    layoutHint: "landscape-cert",
    tools: ["Canva", "Certificate Layout", "Formal Typography", "Print A4"],
    assets: [
      {
        src: "/design/sertifikat-galaxis-2026.png",
        label: "Sertifikat A4 · GALAXIS 2026",
        alt: "Desain sertifikat resmi Sponsorship kegiatan GALAXIS 2026 HMST UPI Kampus Purwakarta",
      },
    ],
  },
];
