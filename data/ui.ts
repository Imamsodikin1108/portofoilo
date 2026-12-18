/** Teks antarmuka (tombol, judul section, label) dalam dua bahasa. */
import type { L } from "@/lib/i18n";

const s = (id: string, en: string): L => ({ id, en });

export const ui = {
  nav: {
    about: s("Tentang", "About"),
    experience: s("Pengalaman", "Experience"),
    robots: s("Robot", "Robots"),
    projects: s("Project", "Projects"),
    demo: s("Demo", "Demo"),
    workflow: s("Workflow", "Workflow"),
    contact: s("Kontak", "Contact"),
  },
  hero: {
    status: s("Fleet online", "Fleet online"),
    ctaProjects: s("Lihat Project", "View Projects"),
    ctaContact: s("Hubungi Saya", "Contact Me"),
    cv: s("↓ Download CV", "↓ Download CV"),
    statCustomers: s("Customer", "Customers"),
    statRobots: s("Platform Hikrobot", "Hikrobot platforms"),
    statIndustries: s("Industri", "Industries"),
  },
  trustedBy: s("Dipercaya oleh", "Trusted by"),
  about: {
    kicker: s("01 · Tentang Saya", "01 · About Me"),
    title: s("Robot di lapangan, software di belakangnya", "Robots on the floor, software behind them"),
  },
  experience: {
    kicker: s("02 · Pengalaman", "02 · Experience"),
    title: s("Pengalaman & status pekerjaan", "Experience & current status"),
    current: s("Saat ini", "Current"),
    skills: s("skill", "skills"),
  },
  robots: {
    kicker: s("03 · Robot Platforms", "03 · Robot Platforms"),
    title: s("Platform robot Hikrobot yang saya tangani", "Hikrobot platforms I work with"),
    intro: s(
      "Pilih robot untuk melihat cara kerja, spesifikasi utama, dan project tempat robot tersebut saya deploy.",
      "Pick a robot to see how it works, its key specs, and the projects where I deployed it.",
    ),
    howItWorks: s("Cara kerja", "How it works"),
    usedIn: s("Dipakai di {n} project", "Used in {n} project(s)"),
    illustration: s("Ilustrasi", "Illustration"),
    photo: s("Foto produk", "Product photo"),
    choose: s("Pilih robot", "Choose robot"),
  },
  featured: {
    kicker: s("04 · Featured Case Study", "04 · Featured Case Study"),
    read: s("Baca case study →", "Read case study →"),
  },
  warehouse3d: {
    kicker: s("06 · 3D Monitoring", "06 · 3D Monitoring"),
    title: s("Warehouse 3D untuk monitoring data", "3D warehouse for data monitoring"),
    intro: s(
      "Aplikasi 3D yang saya bangun untuk memantau gudang otomatis: layout rak tinggi, workstation WS1–WS5, titik PWS, serta posisi STU dan Q1P dalam satu tampilan.",
      "A 3D application I built to monitor an automated warehouse: tall racks, workstations WS1–WS5, PWS points and the position of STU and Q1P robots in a single view.",
    ),
    run: s("▶ Jalankan demo live", "▶ Run live demo"),
    open: s("Buka di tab baru ↗", "Open in new tab ↗"),
    screenshot: s("Screenshot", "Screenshot"),
    live: s("Live", "Live"),
    dummy: s("Data pada tampilan ini adalah data dummy / demo.", "The data shown here is dummy / demo data."),
    points: [
      s("Layout gudang 3D: rak tinggi, workstation, dan area PWS", "3D warehouse layout: tall racks, workstations and PWS areas"),
      s("Label posisi dan status STU, Q1P, WS, serta PWS", "Position and status labels for STU, Q1P, WS and PWS"),
      s("Dibuat untuk memudahkan operator membaca kondisi gudang sekilas", "Built so operators can read the warehouse state at a glance"),
    ] as [L, L, L],
  },
  fullscreen: {
    open: s("⛶ Layar penuh", "⛶ Full screen"),
    close: s("✕ Tutup (Esc)", "✕ Close (Esc)"),
  },
  caseDemo: {
    title: s("Demo per robot", "Demo per robot"),
    choose: s("Pilih robot untuk melihat demo case-nya", "Choose a robot to see its case demo"),
  },
  demo: {
    kicker: s("05 · Interactive Demo", "05 · Interactive Demo"),
    title: s("Lihat sistemnya bekerja", "See the system in action"),
    intro: s(
      "Demo animasi untuk setiap robot dengan case-nya masing-masing, alur goods-to-person STU + Q1P, dan versi mini dashboard Rack Monitoring. Semua data adalah dummy.",
      "Animated demos for each robot with its own case, the STU + Q1P goods-to-person flow, and a mini version of the Rack Monitoring dashboard. All data is dummy.",
    ),
  },
  projects: {
    kicker: s("07 · Projects", "07 · Projects"),
    title: s("Semua project", "All projects"),
    robot: s("Robot", "Robot"),
    industry: s("Industri", "Industry"),
    all: s("Semua", "All"),
    count: s("{n} / {total} project", "{n} / {total} projects"),
    detail: s("Detail →", "Details →"),
    empty: s("Tidak ada project dengan kombinasi filter ini.", "No projects match this filter combination."),
  },
  workflow: {
    kicker: s("08 · Workflow", "08 · Workflow"),
    title: s("Dari survey sampai robot jalan", "From site survey to robots running"),
  },
  skills: {
    kicker: s("09 · Skills", "09 · Skills"),
    title: s("Keahlian & tools", "Skills & tools"),
    intro: s(
      "Skill dan tool yang saya pakai sehari-hari, dari mengelola armada robot sampai integrasi sistem.",
      "The skills and tools I use day to day, from running a robot fleet to system integration.",
    ),
  },
  contact: {
    kicker: s("10 · Kontak", "10 · Contact"),
    title: s("Terbuka untuk peluang baru", "Open to new opportunities"),
    text: s(
      "Saya sedang terbuka untuk posisi di bidang robotics integration, warehouse automation, maupun software untuk sistem robot. Silakan hubungi saya — CV lengkap tersedia di bawah.",
      "I'm open to roles in robotics integration, warehouse automation and software for robotic systems. Feel free to reach out — my full CV is available below.",
    ),
  },
  caseStudy: {
    fleet: s("Armada robot", "Robot fleet"),
    fleetTotal: s("Total robot", "Total robots"),
    unitsLabel: s("unit", "units"),
    productPhoto: s("Foto produk © Hikrobot", "Product photo © Hikrobot"),
    back: s("← Semua project", "← All projects"),
    label: s("Case Study", "Case Study"),
    robot: s("Robot", "Robot"),
    units: s("Unit", "Units"),
    location: s("Lokasi", "Location"),
    year: s("Tahun", "Year"),
    challenge: s("Tantangan", "Challenge"),
    solution: s("Solusi", "Solution"),
    software: s("Software yang dibangun", "Software I built"),
    architecture: s("Arsitektur sistem", "System architecture"),
    results: s("Hasil", "Results"),
    role: s("Peran saya", "My role"),
    modules: s("Modul / fitur", "Modules / features"),
    stack: s("Tech stack", "Tech stack"),
    robotsUsed: s("Robot yang digunakan", "Robots used"),
    next: s("Project berikutnya", "Next project"),
    arch: {
      operator: [s("Operator / WS", "Operator / WS"), s("Browser · tablet", "Browser · tablet")],
      dashboard: [s("Dashboard Web", "Web Dashboard"), s("Fleet Map · Rack Monitoring", "Fleet Map · Rack Monitoring")],
      backend: [s("Backend / API", "Backend / API"), s("Logika bisnis · sync", "Business logic · sync")],
      rcs: [s("RCS", "RCS"), s("Robot Control System", "Robot Control System")],
      fleet: [s("Fleet Robot", "Robot Fleet"), s("STU · Q1P", "STU · Q1P")],
      db: [
        s("Database Rak & Part", "Rack & Part Database"),
        s("Status cell · part number · supplier · lot · binding RCS", "Cell status · part number · supplier · lot · RCS binding"),
      ],
    },
  },
  sim: {
    title: s("Simulasi STU + Q1P · Goods-to-Person", "STU + Q1P Simulation · Goods-to-Person"),
    play: s("▶ Play", "▶ Play"),
    pause: s("❚❚ Pause", "❚❚ Pause"),
    delivered: s("Tote terkirim", "Totes delivered"),
    rackFill: s("Isi rak", "Rack fill"),
    steps: s("Tahapan · klik untuk lompat", "Steps · click to jump"),
    stepList: [
      [s("Order masuk", "Order received"), s("WMS mengirim permintaan part; RCS membuat task untuk STU.", "WMS sends a part request; RCS creates a task for the STU.")],
      [s("STU menuju lokasi", "STU to location"), s("STU bergerak di rel ke kolom target, carriage naik ke layer target.", "The STU moves along the rail to the target column; the carriage rises to the target layer.")],
      [s("Ambil tote", "Retrieve tote"), s("Lengan STU menarik tote dari cell rak.", "The STU arms pull the tote out of the rack cell.")],
      [s("Ke titik transfer", "To transfer point"), s("STU membawa tote turun ke titik transfer di ujung aisle.", "The STU brings the tote down to the transfer point at the aisle end.")],
      [s("Taruh di buffer", "Place on buffer"), s("STU menaruh tote di rak buffer (area handshake) di titik transfer.", "The STU places the tote on the buffer rack (handshake area) at the transfer point.")],
      [s("Q1P ambil dari buffer", "Q1P takes from buffer"), s("Tote dipindahkan dari buffer ke atas Q1P ToteRunner.", "The tote is moved from the buffer onto the Q1P ToteRunner.")],
      [s("Antar ke PWS", "Deliver to PWS"), s("Q1P mengantar tote ke picking workstation.", "The Q1P delivers the tote to the picking workstation.")],
      [s("Picking", "Picking"), s("Operator mengambil part; status cell ter-update di dashboard.", "The operator picks the part; the cell status updates on the dashboard.")],
      [s("Q1P kembali", "Q1P returns"), s("Q1P kembali ke titik transfer, siap untuk task berikutnya.", "The Q1P returns to the transfer point, ready for the next task.")],
    ] as [L, L][],
  },
  rack: {
    title: s("Rack Monitoring", "Rack Monitoring"),
    liveOn: s("● Live sim ON", "● Live sim ON"),
    liveOff: s("○ Live sim OFF", "○ Live sim OFF"),
    utilization: s("Utilisasi", "Utilization"),
    cellDetail: s("Cell Detail", "Cell Detail"),
    status: s("Status", "Status"),
    part: s("Part", "Part"),
    layer: s("Layer", "Layer"),
    col: s("Kolom", "Col"),
    depth: s("Depth", "Depth"),
    front: s("Depan", "Front"),
    rear: s("Belakang", "Rear"),
    clickHint: s("Klik salah satu cell rak.", "Click any rack cell."),
    statuses: {
      filled: s("Terisi", "Filled"),
      emptyBox: s("Box Kosong", "Empty Box"),
      empty: s("Area Kosong", "Empty Area"),
      process: s("Proses", "Process"),
      abnormal: s("Abnormal", "Abnormal"),
    },
  },
  footer: s("Dibangun dengan Next.js", "Built with Next.js"),
};

/** Ganti {n}, {total}, dst. */
export function fmt(text: string, vars: Record<string, string | number>) {
  return text.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? ""));
}
