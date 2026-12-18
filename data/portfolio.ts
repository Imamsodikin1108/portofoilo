/**
 * ============================================================
 *  DATA PORTOFOLIO — edit file ini saja untuk mengganti isi web.
 * ============================================================
 *  Teks dwibahasa ditulis sebagai { id: "Bahasa Indonesia", en: "English" }.
 *  Bagian bertanda "TODO" masih PLACEHOLDER dan perlu diisi data asli.
 */
import type { L } from "@/lib/i18n";

export const profile = {
  name: "Imam Sodikin", // TODO: pastikan nama lengkap
  role: "Robotics Software & Integration Engineer",
  tagline: {
    id: "Menghubungkan robot otonom dengan lantai produksi — dari fleet map real-time, rack & storage monitoring, sampai integrasi RCS dengan sistem pabrik.",
    en: "Connecting autonomous robots with the production floor — from real-time fleet maps and rack & storage monitoring to RCS integration with plant systems.",
  } as L,
  location: "Indonesia",
  email: "imamsodikin1108@gmail.com",
  linkedin: "https://www.linkedin.com/in/", // TODO
  whatsapp: "", // TODO: contoh "6281234567890"
  github: "", // TODO (opsional)
  cvUrl: "", // TODO: taruh file di /public/cv.pdf lalu isi "/cv.pdf"
  about: [
    {
      id: "Saya engineer yang bekerja di persimpangan robotika dan software: men-deploy fleet robot Hikrobot (STU, Q1P, CTU, FMR, AMR) di pabrik otomotif, elektronik, dan baterai, lalu membangun aplikasi yang membuat robot-robot itu benar-benar menyatu dengan proses produksi.",
      en: "I'm an engineer working where robotics meets software: deploying Hikrobot fleets (STU, Q1P, CTU, FMR, AMR) in automotive, electronics and battery plants, then building the applications that make those robots truly part of the production process.",
    },
    {
      id: "Di lapangan saya menangani survey, mapping, integrasi RCS dengan sistem customer, hingga commissioning. Di sisi software, saya membangun dashboard seperti fleet map real-time dan rack monitoring yang dipakai operator setiap hari.",
      en: "On site I handle surveys, mapping, RCS integration with customer systems and commissioning. On the software side, I build dashboards such as real-time fleet maps and rack monitoring used by operators every day.",
    },
  ] as L[], // TODO: sesuaikan dengan cerita Anda
};

export const employer = {
  name: "INFINITIGROUP",
  duration: { id: "2 thn 10 bln", en: "2 yrs 10 mos" } as L,
  mode: { id: "On-site", en: "On-site" } as L,
  status: { id: "Saat ini bekerja (Full-time)", en: "Currently employed (Full-time)" } as L,
};

/** Warehouse 3D untuk monitoring data. Isi url dengan alamat aplikasi 3D Anda yang bisa diakses publik. */
export const warehouse3d = {
  url: "", // TODO: contoh "https://warehouse.contoh.com" (harus mengizinkan di-embed lewat iframe)
  poster: "/warehouse-3d.png",
};

export const experience: {
  title: string;
  type: L;
  period: L;
  duration: L;
  location: string;
  skills: string[];
  moreSkills: number;
  current?: boolean;
  points: L[];
}[] = [
  {
    title: "Software Engineering",
    type: { id: "Full-time", en: "Full-time" },
    period: { id: "Des 2024 – Sekarang", en: "Dec 2024 – Present" },
    duration: { id: "1 thn 11 bln", en: "1 yr 11 mos" },
    location: "Bekasi, Jawa Barat, Indonesia",
    skills: ["JavaScript", "React.js"],
    moreSkills: 6,
    current: true,
    points: [
      {
        id: "Deployment & commissioning fleet robot Hikrobot di 13 customer industri.",
        en: "Deployed and commissioned Hikrobot robot fleets for 13 industrial customers.",
      },
      {
        id: "Membangun dashboard Fleet Map & Rack Monitoring yang terintegrasi dengan RCS.",
        en: "Built Fleet Map & Rack Monitoring dashboards integrated with RCS.",
      },
      {
        id: "Integrasi RCS dengan WMS/MES, PLC, door/shutter, dan sistem customer.",
        en: "Integrated RCS with WMS/MES, PLCs, doors/shutters and customer systems.",
      },
    ],
  },
  {
    title: "Software Engineering",
    type: { id: "Magang", en: "Internship" },
    period: { id: "Jan 2024 – Des 2024", en: "Jan 2024 – Dec 2024" },
    duration: { id: "1 thn", en: "1 yr" },
    location: "Kabupaten Bekasi, Jawa Barat, Indonesia",
    skills: ["JavaScript", "React.js"],
    moreSkills: 3,
    points: [],
  },
];

export type RobotCode = "STU" | "Q1P" | "CTU" | "FMR" | "AMR";

export type Robot = {
  code: RobotCode;
  name: string;
  brand: string;
  category: L;
  summary: L;
  specs: { k: L; v: L }[];
  howItWorks: L[];
  accent: string;
  /** Foto produk atau foto lapangan (opsional), mis. "/robots/stu.jpg" */
  photo?: string;
};

const same = (s: string): L => ({ id: s, en: s });

/**
 * Spesifikasi STU & Q1P diambil dari materi publik Hikrobot/distributor.
 * Untuk CTU, FMR, AMR isi spesifikasi sesuai MODEL yang Anda pakai (TODO).
 */
export const robots: Robot[] = [
  {
    code: "STU",
    name: "Sky Transfer Unit",
    brand: "Hikrobot",
    category: same("Tote handling · rack-mounted"),
    summary: {
      id: "Robot yang berjalan di rel sepanjang rak dan mengambil/menyimpan tote secara vertikal hingga ketinggian 12 m — memungkinkan aisle sangat sempit dan storage berdensitas tinggi.",
      en: "A robot that runs on rails along the racking and stores/retrieves totes vertically up to 12 m — enabling very narrow aisles and high-density storage.",
    },
    specs: [
      { k: { id: "Tinggi picking", en: "Picking height" }, v: { id: "s.d. 12 m", en: "Up to 12 m" } },
      { k: { id: "Kecepatan", en: "Speed" }, v: { id: "3 m/s horizontal · 2 m/s vertikal", en: "3 m/s horizontal · 2 m/s vertical" } },
      { k: same("Throughput"), v: { id: "150+ tote/jam per aisle", en: "150+ totes/hour per aisle" } },
      { k: { id: "Konfigurasi", en: "Configuration" }, v: { id: "Rak double-deep", en: "Double-deep racking" } },
      { k: { id: "Daya", en: "Power" }, v: { id: "Busbar — operasi 24/7 tanpa charging", en: "Busbar — 24/7 operation, no charging" } },
    ],
    howItWorks: [
      { id: "RCS mengirim task: ambil tote dari rak, layer & kolom tertentu.", en: "RCS sends a task: retrieve a tote from a specific rack, layer and column." },
      { id: "STU bergerak di rel menuju kolom target, carriage naik ke layer target.", en: "The STU travels along the rail to the target column; the carriage rises to the target layer." },
      { id: "Lengan teleskopik menarik tote dari rak (front/rear).", en: "Telescopic arms pull the tote out of the rack (front/rear)." },
      { id: "STU membawa tote ke titik transfer di ujung aisle untuk diserahkan ke Q1P / conveyor.", en: "The STU brings the tote to the transfer point at the aisle end and hands it to a Q1P / conveyor." },
    ],
    accent: "#22d3ee",
  },
  {
    code: "Q1P",
    name: "ToteRunner",
    brand: "Hikrobot",
    category: same("Tote transport · lifting type"),
    summary: {
      id: "Robot lifting kompak yang membawa tote secara horizontal — menghubungkan STU dengan workstation atau conveyor.",
      en: "A compact lifting robot that moves totes horizontally — linking the STU with workstations or conveyors.",
    },
    specs: [
      { k: same("Payload"), v: { id: "Tote s.d. 30 kg", en: "Totes up to 30 kg" } },
      { k: { id: "Kecepatan", en: "Speed" }, v: { id: "s.d. 2,5 m/s", en: "Up to 2.5 m/s" } },
      { k: { id: "Peran", en: "Role" }, v: { id: "Transport horizontal STU ↔ workstation", en: "Horizontal transport STU ↔ workstation" } },
      { k: { id: "Skalabilitas", en: "Scalability" }, v: { id: "Unit bisa ditambah/dikurangi sesuai volume", en: "Units can be added/removed to match volume" } },
    ],
    howItWorks: [
      { id: "Q1P menunggu di titik transfer ujung aisle.", en: "The Q1P waits at the transfer point at the end of the aisle." },
      { id: "STU menyerahkan tote ke atas Q1P.", en: "The STU hands the tote onto the Q1P." },
      { id: "Q1P mengantar tote ke picking workstation (PWS/WS).", en: "The Q1P delivers the tote to the picking workstation (PWS/WS)." },
      { id: "Setelah picking, Q1P mengembalikan tote atau mengambil task berikutnya.", en: "After picking, the Q1P returns the tote or takes the next task." },
    ],
    accent: "#f97316",
  },
  {
    code: "CTU",
    name: "Carton Transfer Unit",
    brand: "Hikrobot",
    category: same("Case / carton handling"),
    summary: {
      id: "Robot bertiang tinggi dengan rak buffer di badannya — mengambil beberapa karton/box sekaligus dari rak bertingkat dan mengantarnya ke workstation.",
      en: "A tall-mast robot with an onboard buffer — picks several cartons/boxes in one trip from multi-level racks and delivers them to workstations.",
    },
    specs: [
      { k: { id: "Muatan", en: "Load" }, v: { id: "Karton / tote / box", en: "Carton / tote / box" } },
      { k: same("Buffer"), v: { id: "Beberapa box dalam satu perjalanan", en: "Multiple boxes per trip" } },
      { k: same("Model"), v: { id: "Isi model yang dipakai", en: "Model used — TBD" } }, // TODO
    ],
    howItWorks: [
      { id: "CTU masuk ke aisle rak menuju lokasi box.", en: "The CTU enters the rack aisle towards the box location." },
      { id: "Handler naik ke layer target dan menarik box ke buffer di badan robot.", en: "The handler rises to the target layer and pulls the box into the onboard buffer." },
      { id: "Mengulang untuk beberapa box dalam satu trip.", en: "Repeats for several boxes in a single trip." },
      { id: "Mengantar semua box ke workstation / conveyor.", en: "Delivers all boxes to the workstation / conveyor." },
    ],
    accent: "#8b5cf6",
    photo: "/robots/ctu.png",
  },
  {
    code: "FMR",
    name: "Forklift Mobile Robot",
    brand: "Hikrobot",
    category: same("Pallet handling"),
    summary: {
      id: "Forklift otonom untuk handling pallet — loading/unloading, put-away ke rak, dan transfer antar area tanpa operator.",
      en: "An autonomous forklift for pallet handling — loading/unloading, put-away to racks and transfers between areas without a driver.",
    },
    specs: [
      { k: { id: "Muatan", en: "Load" }, v: same("Pallet") },
      { k: { id: "Fungsi", en: "Function" }, v: { id: "Pick & drop pallet di lantai / rak / dock", en: "Pick & drop pallets at floor / rack / dock" } },
      { k: same("Model"), v: { id: "Isi model yang dipakai", en: "Model used — TBD" } }, // TODO
    ],
    howItWorks: [
      { id: "Task pallet dibuat dari WMS/RCS atau tombol call di line.", en: "A pallet task is created from WMS/RCS or a call button on the line." },
      { id: "FMR menuju lokasi, mendeteksi pallet dan memasukkan fork.", en: "The FMR drives to the location, detects the pallet and inserts its forks." },
      { id: "Mengangkat dan membawa pallet ke tujuan (rak, dock, line).", en: "Lifts and carries the pallet to its destination (rack, dock, line)." },
      { id: "Meletakkan pallet & melaporkan task selesai ke RCS.", en: "Drops the pallet and reports task completion to RCS." },
    ],
    accent: "#facc15",
    photo: "/robots/fmr.png",
  },
  {
    code: "AMR",
    name: "Latent Mobile Robot",
    brand: "Hikrobot",
    category: same("Lifting · rack/cart transport"),
    summary: {
      id: "Robot rendah yang masuk ke bawah rak atau troli, mengangkatnya, lalu membawanya ke tujuan — tulang punggung otomasi line feeding.",
      en: "A low-profile robot that drives under a rack or cart, lifts it and carries it to its destination — the backbone of line-feeding automation.",
    },
    specs: [
      { k: { id: "Muatan", en: "Load" }, v: { id: "Rak / troli / shelf", en: "Rack / cart / shelf" } },
      { k: { id: "Fungsi", en: "Function" }, v: same("Jacking-up & transport") },
      { k: same("Model"), v: { id: "Isi model yang dipakai", en: "Model used — TBD" } }, // TODO
    ],
    howItWorks: [
      { id: "Robot menerima task dari RCS.", en: "The robot receives a task from RCS." },
      { id: "Masuk ke bawah rak/troli dan mengangkatnya (jacking).", en: "Drives under the rack/cart and lifts it (jacking)." },
      { id: "Bernavigasi ke tujuan sambil menghindari robot lain (traffic control RCS).", en: "Navigates to the destination while avoiding other robots (RCS traffic control)." },
      { id: "Menurunkan muatan dan kembali / lanjut task berikutnya.", en: "Lowers the load and returns / continues with the next task." },
    ],
    accent: "#3b82f6",
    photo: "/robots/amr.png",
  },
];

export type Industry = "auto" | "autoParts" | "electronics" | "battery" | "chemical" | "manufacturing";

export const industryLabel: Record<Industry, L> = {
  auto: { id: "Otomotif", en: "Automotive" },
  autoParts: { id: "Komponen Otomotif", en: "Auto Components" },
  electronics: { id: "Elektronik", en: "Electronics" },
  battery: { id: "Baterai", en: "Battery" },
  chemical: { id: "Kimia", en: "Chemicals" },
  manufacturing: { id: "Manufaktur", en: "Manufacturing" },
};

export type Project = {
  slug: string;
  customer: string;
  fullName?: string;
  industry: Industry;
  location?: string;
  robots: RobotCode[];
  units?: number;
  year?: string;
  featured?: boolean;
  summary: L;
  problem?: L;
  solution?: L;
  results?: L[];
  role: L[];
  modules?: L[];
  stack?: string[];
  images?: { src: string; caption: L }[];
  /** Rincian armada robot per model (foto produk dari Hikrobot). */
  fleet?: { code: RobotCode; model: string; units: number; image: string }[];
};

const R = {
  integration: { id: "Integrasi sistem", en: "System integration" },
  commissioning: same("Commissioning"),
};
const generic: L = {
  id: "Deployment robot untuk otomasi intralogistik.",
  en: "Robot deployment for intralogistics automation.",
};

/**
 * TODO: kolom `robots`, `units`, `year`, `location` dan teks masih TEBAKAN/PLACEHOLDER
 * kecuali yang jelas dari nama project. Ganti dengan data asli.
 */
export const projects: Project[] = [
  {
    slug: "ahm-stu",
    customer: "AHM STU",
    fullName: "PT Astra Honda Motor",
    industry: "auto",
    location: "Jawa Barat",
    robots: ["STU", "Q1P"],
    units: 43,
    year: "2026",
    featured: true,
    summary: {
      id: "Sistem storage otomatis dengan 43 robot (12 STU + 31 Q1P): 63 rak × 14 layer, 5 workstation (WS) dan 5 picking workstation (PWS), lengkap dengan dashboard monitoring real-time.",
      en: "An automated storage system with 43 robots (12 STU + 31 Q1P): 63 racks × 14 layers, 5 workstations (WS) and 5 picking workstations (PWS), with a real-time monitoring dashboard.",
    },
    problem: {
      id: "Penyimpanan part di area storage dikelola manual — lokasi box sulit dilacak, utilisasi rak tidak terlihat, dan suplai ke workstation bergantung pada operator.",
      en: "Part storage was managed manually — box locations were hard to track, rack utilisation was invisible, and workstation supply depended on operators.",
    },
    solution: {
      id: "Fleet STU mengambil tote dari rak tinggi dan Q1P mengantarnya ke workstation. Di atas RCS saya membangun aplikasi web: fleet map real-time yang menampilkan posisi tiap robot di grid, serta Rack Monitoring yang memetakan status setiap cell (front/rear) dan mengikatnya ke data part, supplier dan lot.",
      en: "An STU fleet retrieves totes from high racks and Q1Ps deliver them to workstations. On top of RCS I built a web application: a real-time fleet map showing every robot on the grid, and Rack Monitoring that maps the status of every cell (front/rear) and binds it to part, supplier and lot data.",
    },
    results: [
      { id: "Posisi & status seluruh robot terlihat real-time di satu layar", en: "Position & status of every robot visible in real time on one screen" },
      { id: "Status 63 rak × 14 layer termonitor per cell (Filled, Empty Box, Process, Abnormal)", en: "63 racks × 14 layers monitored per cell (Filled, Empty Box, Process, Abnormal)" },
      { id: "Sinkronisasi binding box ↔ RCS langsung dari dashboard", en: "Box ↔ RCS binding synchronised directly from the dashboard" },
      { id: "Operasi bin-to-bin, multi-select & quick-edit untuk tim gudang", en: "Bin-to-bin, multi-select & quick-edit operations for the warehouse team" },
    ],
    role: [
      { id: "Desain & development dashboard", en: "Dashboard design & development" },
      { id: "Integrasi RCS", en: "RCS integration" },
      { id: "Data model rak & cell", en: "Rack & cell data model" },
      { id: "Commissioning & training", en: "Commissioning & training" },
    ],
    modules: [
      same("Fleet Map real-time"),
      same("Rack Monitoring"),
      same("Cell Detail & Part Binding"),
      { id: "Utilisasi & Threshold", en: "Utilisation & Threshold" },
      same("Bin-to-Bin Transfer"),
      { id: "Bilingual ID/EN", en: "Bilingual ID/EN" },
    ],
    stack: ["React / Next.js", "REST API RCS", "Database", "WebSocket"], // TODO
    fleet: [
      { code: "Q1P", model: "TP0-T50", units: 31, image: "/projects/ahm-stu/q1p-tp0-t50.png" },
      { code: "STU", model: "TP6-50SCH", units: 12, image: "/projects/ahm-stu/stu-tp6-50sch.png" },
    ],
    images: [
      {
        src: "/projects/ahm-stu/fleet-map.png",
        caption: {
          id: "Fleet Map — layout grid storage dengan posisi robot real-time, jalur, rak dan workstation WS1–WS5 / PWS1–PWS5.",
          en: "Fleet Map — storage grid layout with real-time robot positions, paths, racks and workstations WS1–WS5 / PWS1–PWS5.",
        },
      },
      {
        src: "/projects/ahm-stu/rack-monitoring.png",
        caption: {
          id: "Rack Monitoring — tampilan rak 14 layer front/rear, status per cell, binding RCS, part number, qty, supplier & lot.",
          en: "Rack Monitoring — 14-layer front/rear rack view, per-cell status, RCS binding, part number, qty, supplier & lot.",
        },
      },
    ],
  },
  {
    slug: "tmmin-pbod",
    customer: "TMMIN – PBOD",
    fullName: "PT Toyota Motor Manufacturing Indonesia",
    industry: "auto",
    robots: ["AMR"],
    summary: { id: "Otomasi transport material untuk area PBOD.", en: "Material transport automation for the PBOD area." }, // TODO
    role: [R.integration, R.commissioning],
  },
  {
    slug: "tmmin-dock-55",
    customer: "TMMIN – Dock 55",
    fullName: "PT Toyota Motor Manufacturing Indonesia",
    industry: "auto",
    robots: ["FMR"],
    summary: { id: "Otomasi handling pallet di area Dock 55.", en: "Pallet handling automation at Dock 55." }, // TODO
    role: [R.integration, R.commissioning],
  },
  {
    slug: "akebono",
    customer: "Akebono",
    industry: "autoParts",
    robots: ["AMR"],
    summary: {
      id: "Transport material otomatis untuk lini produksi komponen rem.",
      en: "Automated material transport for brake component production lines.",
    }, // TODO
    role: [R.integration, R.commissioning],
  },
  { slug: "sai", customer: "SAI", industry: "manufacturing", robots: ["AMR"], summary: generic, role: [R.integration] }, // TODO
  { slug: "mkm", customer: "MKM", industry: "manufacturing", robots: ["CTU"], summary: generic, role: [R.integration] }, // TODO
  { slug: "pci", customer: "PCI", industry: "manufacturing", robots: ["AMR"], summary: generic, role: [R.integration] }, // TODO
  {
    slug: "epson-batam",
    customer: "Epson Batam",
    industry: "electronics",
    location: "Batam",
    robots: ["CTU"],
    summary: {
      id: "Otomasi storage & transport material di pabrik elektronik.",
      en: "Storage & material transport automation in an electronics plant.",
    }, // TODO
    role: [R.integration, R.commissioning],
  },
  {
    slug: "gs-battery",
    customer: "GS Battery",
    industry: "battery",
    robots: ["FMR"],
    summary: { id: "Otomasi handling pallet di pabrik baterai.", en: "Pallet handling automation in a battery plant." }, // TODO
    role: [R.integration, R.commissioning],
  },
  {
    slug: "eco-green",
    customer: "Eco Green",
    industry: "chemical",
    location: "Batam",
    robots: ["FMR"],
    summary: {
      id: "Deployment forklift robot untuk otomasi gudang.",
      en: "Forklift robot deployment for warehouse automation.",
    }, // TODO
    role: [R.integration],
  },
  { slug: "dpm", customer: "DPM", industry: "manufacturing", robots: ["AMR"], summary: generic, role: [R.integration] }, // TODO
  {
    slug: "sugity",
    customer: "Sugity",
    industry: "auto",
    robots: ["AMR"],
    summary: {
      id: "Otomasi transport material di lini produksi otomotif.",
      en: "Material transport automation on automotive production lines.",
    }, // TODO
    role: [R.integration],
  },
  {
    slug: "jvc",
    customer: "JVC",
    industry: "electronics",
    robots: ["CTU"],
    summary: {
      id: "Otomasi storage & picking di pabrik elektronik.",
      en: "Storage & picking automation in an electronics plant.",
    }, // TODO
    role: [R.integration],
  },
];

export const workflow: { step: L; desc: L }[] = [
  {
    step: same("Site Survey"),
    desc: {
      id: "Analisa layout, flow material, takt time, kondisi lantai & jaringan Wi-Fi.",
      en: "Analysing layout, material flow, takt time, floor condition & Wi-Fi coverage.",
    },
  },
  {
    step: same("Layout & Mapping"),
    desc: {
      id: "Desain map, node, jalur, area rak dan workstation di sistem RCS.",
      en: "Designing maps, nodes, paths, rack areas and workstations in RCS.",
    },
  },
  {
    step: { id: "Integrasi", en: "Integration" },
    desc: {
      id: "Menghubungkan RCS dengan WMS/MES, PLC, door/shutter, lift dan dashboard custom.",
      en: "Connecting RCS with WMS/MES, PLCs, doors/shutters, lifts and custom dashboards.",
    },
  },
  {
    step: same("Software & Dashboard"),
    desc: {
      id: "Membangun aplikasi monitoring: fleet map, rack monitoring, task & reporting.",
      en: "Building monitoring apps: fleet map, rack monitoring, tasks & reporting.",
    },
  },
  {
    step: same("Commissioning"),
    desc: {
      id: "Uji performa, tuning trafik robot, uji skenario abnormal & recovery.",
      en: "Performance testing, robot traffic tuning, abnormal & recovery scenario tests.",
    },
  },
  {
    step: same("Training & Support"),
    desc: {
      id: "Handover ke operator & maintenance, dokumentasi, dan after-sales support.",
      en: "Handover to operators & maintenance, documentation and after-sales support.",
    },
  },
];

// TODO: sesuaikan dengan skill & stack Anda yang sebenarnya.
export type SkillGroup = { group: L; note?: L; items: L[]; featured?: boolean };

/** Fokus: skill & tool yang dipakai. Grup pertama (featured) tampil lebar. */
export const skills: SkillGroup[] = [
  {
    group: { id: "Fleet Management", en: "Fleet Management" },
    note: {
      id: "Mengelola armada robot dari satu sistem: peta, lalu lintas, task, dan monitoring.",
      en: "Running a robot fleet from one system: maps, traffic, tasks and monitoring.",
    },
    featured: true,
    items: [
      same("Hikrobot RCS"),
      { id: "Fleet Map real-time", en: "Real-time Fleet Map" },
      same("Map & Node Design"),
      { id: "Traffic Control & Tuning", en: "Traffic Control & Tuning" },
      { id: "Task Dispatch (RCS ↔ WMS/MES)", en: "Task Dispatch (RCS ↔ WMS/MES)" },
      { id: "Monitoring Robot & Rak", en: "Robot & Rack Monitoring" },
      { id: "Dashboard Armada", en: "Fleet Dashboard" },
    ],
  },
  {
    group: { id: "Platform Robot", en: "Robot Platforms" },
    items: [same("Hikrobot STU"), same("Hikrobot Q1P"), same("Hikrobot CTU"), same("Hikrobot FMR"), same("Hikrobot AMR"), { id: "Brand AMR/AGV sejenis", en: "Similar AMR/AGV brands" }],
  },
  {
    group: same("Software"),
    items: [same("TypeScript"), same("React"), same("Next.js"), same("REST API"), same("WebSocket")],
  },
  {
    group: { id: "Data & Messaging", en: "Data & Messaging" },
    items: [same("MongoDB"), same("SQL"), same("Redis"), same("MQTT")],
  },
  {
    group: { id: "Infrastruktur & Jaringan", en: "Infrastructure & Network" },
    items: [same("Linux"), same("Proxmox VE"), same("Docker"), same("LAN / VLAN"), same("Industrial Wi-Fi")],
  },
  {
    group: same("System Integrator"),
    items: [same("WMS / MES"), same("PLC (Modbus/TCP)"), { id: "Door & Shutter Interlock", en: "Door & Shutter Interlock" }, { id: "Integrasi API & Data", en: "API & Data Integration" }],
  },
];
