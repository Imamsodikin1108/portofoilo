/** Demo animasi per robot: satu skenario (case) untuk masing-masing platform. */
import type { L } from "@/lib/i18n";
import type { RobotCode } from "@/data/portfolio";

const s = (id: string, en: string): L => ({ id, en });

export type DemoStep = { d: number; title: L; desc: L };

export type Demo = {
  code: RobotCode;
  accent: string;
  /** judul case */
  title: L;
  /** konteks case singkat */
  context: L;
  steps: DemoStep[];
  /** status robot per tahap (indeks sama dengan steps) */
  status: string[];
  metric: L;
};

export const demos: Record<RobotCode, Demo> = {
  STU: {
    code: "STU",
    accent: "#22d3ee",
    title: s("High-bay tote storage · STU + Q1P", "High-bay tote storage · STU + Q1P"),
    context: s(
      "STU mengambil tote dari rak tinggi dan menaruhnya di rak buffer (area handshake) di titik transfer. Q1P mengambil tote dari buffer itu lalu mengantarnya ke conveyor.",
      "The STU retrieves a tote from a tall rack and places it on the buffer rack (handshake area) at the transfer point. A Q1P picks the tote from that buffer and carries it to the conveyor.",
    ),
    steps: [
      { d: 1.0, title: s("Order masuk", "Order received"), desc: s("WMS mengirim permintaan; RCS membuat task untuk STU dan Q1P.", "The WMS sends a request; RCS creates tasks for the STU and a Q1P.") },
      { d: 2.2, title: s("STU menuju kolom", "STU to column"), desc: s("STU bergerak di rel ke kolom target.", "The STU runs along the rail to the target column.") },
      { d: 1.6, title: s("Naik ke layer", "Lift to layer"), desc: s("Carriage naik di mast ke layer target.", "The carriage rises on the mast to the target layer.") },
      { d: 1.2, title: s("Tarik tote", "Pull tote"), desc: s("Lengan teleskopik menarik tote keluar dari cell rak.", "The telescopic arms pull the tote out of the rack cell.") },
      { d: 2.4, title: s("Ke titik transfer", "To transfer point"), desc: s("STU turun ke titik transfer; Q1P bergerak ke sisi rak buffer.", "The STU descends to the transfer point while the Q1P moves up to the buffer rack.") },
      { d: 1.2, title: s("Taruh di buffer", "Place on buffer"), desc: s("STU menjulurkan lengan dan menaruh tote di rak buffer (area handshake).", "The STU extends its arms and places the tote on the buffer rack (handshake area).") },
      { d: 1.2, title: s("Q1P ambil dari buffer", "Q1P takes from buffer"), desc: s("Handshake selesai: tote berpindah dari buffer ke bed Q1P.", "Handshake done: the tote moves from the buffer onto the Q1P bed.") },
      { d: 2.0, title: s("Q1P ke conveyor", "Q1P to conveyor"), desc: s("Q1P membawa tote di jalur lantai menuju conveyor.", "The Q1P carries the tote along the floor lane to the conveyor.") },
      { d: 1.4, title: s("Bongkar ke conveyor", "Unload to conveyor"), desc: s("Q1P menyerahkan tote ke conveyor menuju picking; STU & Q1P siap untuk task berikutnya.", "The Q1P passes the tote to the conveyor towards picking; the STU and Q1P are ready for the next task.") },
    ],
    status: ["IDLE", "MOVING", "LIFTING", "PICKING", "MOVING", "HANDSHAKE", "IDLE", "IDLE", "IDLE"],
    metric: s("Tote terkirim", "Totes delivered"),
  },

  Q1P: {
    code: "Q1P",
    accent: "#f97316",
    title: s("Tote delivery · Banyak workstation", "Tote delivery · Multiple workstations"),
    context: s(
      "Q1P ToteRunner mengambil tote dari buffer, mengantarnya ke picking workstation (PWS) yang berbeda, lalu mengembalikannya.",
      "A Q1P ToteRunner takes a tote from the buffer, delivers it to different picking workstations (PWS) and brings it back.",
    ),
    steps: [
      { d: 1.0, title: s("Task dari RCS", "Task from RCS"), desc: s("RCS menentukan PWS tujuan dan jalur terbaik.", "RCS decides the destination PWS and the best route.") },
      { d: 1.2, title: s("Muat tote", "Load tote"), desc: s("Tote berpindah dari buffer ke atas Q1P.", "The tote moves from the buffer onto the Q1P.") },
      { d: 2.4, title: s("Jalan di lane", "Drive along lane"), desc: s("Q1P berjalan di lane utama dengan traffic control RCS.", "The Q1P drives along the main lane under RCS traffic control.") },
      { d: 1.4, title: s("Belok ke PWS", "Branch to PWS"), desc: s("Q1P masuk ke cabang menuju workstation tujuan.", "The Q1P turns into the branch to the destination workstation.") },
      { d: 2.4, title: s("Picking", "Picking"), desc: s("Operator mengambil part; progres tampil di dashboard.", "The operator picks the part; progress shows on the dashboard.") },
      { d: 2.6, title: s("Kembali", "Return"), desc: s("Q1P membawa tote kembali ke lane utama dan buffer.", "The Q1P brings the tote back along the lane to the buffer.") },
      { d: 1.0, title: s("Taruh ke buffer", "Put to buffer"), desc: s("Tote dikembalikan ke buffer; Q1P siap task berikutnya.", "The tote goes back into the buffer; the Q1P is ready for the next task.") },
    ],
    status: ["WAITING", "LOADING", "MOVING", "MOVING", "AT PWS", "MOVING", "UNLOADING"],
    metric: s("Pengantaran", "Deliveries"),
  },

  CTU: {
    code: "CTU",
    accent: "#8b5cf6",
    title: s("Carton picking · Multi-box per trip", "Carton picking · Multi-box per trip"),
    context: s(
      "CTU membawa buffer bertingkat di mast. Dalam satu perjalanan ia mengambil tiga karton dari layer berbeda, lalu mengantarnya sekaligus.",
      "The CTU carries a multi-level buffer on its mast. In one trip it picks three cartons from different levels and delivers them together.",
    ),
    steps: [
      { d: 1.0, title: s("Task multi-karton", "Multi-carton task"), desc: s("RCS menggabungkan tiga order menjadi satu trip.", "RCS batches three orders into a single trip.") },
      { d: 2.8, title: s("Ambil karton 1", "Pick carton 1"), desc: s("CTU menuju lokasi, handler menarik karton ke buffer paling bawah.", "The CTU drives to the location; the handler pulls the carton into the lowest buffer slot.") },
      { d: 2.8, title: s("Ambil karton 2", "Pick carton 2"), desc: s("Pindah ke lokasi kedua, karton disimpan di slot buffer berikutnya.", "Moves to the second location; the carton goes into the next buffer slot.") },
      { d: 2.8, title: s("Ambil karton 3", "Pick carton 3"), desc: s("Karton ketiga diambil; buffer terisi tiga box.", "The third carton is picked; the buffer now holds three boxes.") },
      { d: 2.0, title: s("Ke workstation", "To workstation"), desc: s("CTU mengantar seluruh karton ke workstation.", "The CTU delivers all cartons to the workstation.") },
      { d: 2.2, title: s("Bongkar ke conveyor", "Unload to conveyor"), desc: s("Handler menurunkan karton satu per satu ke conveyor.", "The handler unloads the cartons onto the conveyor one by one.") },
    ],
    status: ["IDLE", "PICKING", "PICKING", "PICKING", "MOVING", "UNLOADING"],
    metric: s("Karton di buffer", "Cartons in buffer"),
  },

  FMR: {
    code: "FMR",
    accent: "#facc15",
    title: s("Pallet transfer · Produksi ke rak", "Pallet transfer · Production to rack"),
    context: s(
      "FMR mengambil pallet dari line produksi, melewati door/shutter otomatis (integrasi RCS), lalu menyimpannya di rak gudang.",
      "The FMR picks a pallet from the production line, passes an automatic door/shutter (RCS integration) and stores it in a warehouse rack.",
    ),
    steps: [
      { d: 1.0, title: s("Task dari MES", "Task from MES"), desc: s("MES menandai pallet siap; RCS membuat task transfer.", "The MES flags a pallet as ready; RCS creates a transfer task.") },
      { d: 1.8, title: s("Dekati pallet", "Approach pallet"), desc: s("FMR maju dan garpu masuk ke pocket pallet.", "The FMR advances and the forks enter the pallet pockets.") },
      { d: 1.2, title: s("Angkat pallet", "Lift pallet"), desc: s("Garpu naik sedikit untuk mengangkat pallet dari lantai.", "The forks rise slightly to lift the pallet off the floor.") },
      { d: 3.0, title: s("Lewat door/shutter", "Through door/shutter"), desc: s("RCS meminta door terbuka, FMR lewat, lalu door menutup kembali.", "RCS requests the door to open, the FMR passes, then the door closes again.") },
      { d: 1.6, title: s("Naik ke level rak", "Raise to rack level"), desc: s("Mast mengangkat pallet setinggi level rak tujuan.", "The mast lifts the pallet to the destination rack level.") },
      { d: 1.6, title: s("Taruh & mundur", "Place & retreat"), desc: s("Pallet diletakkan di beam, garpu ditarik keluar.", "The pallet is set on the beam and the forks withdraw.") },
      { d: 1.8, title: s("Kembali standby", "Return to standby"), desc: s("FMR kembali ke area produksi melalui door yang sama.", "The FMR returns to the production area through the same door.") },
    ],
    status: ["IDLE", "MOVING", "LIFTING", "MOVING", "LIFTING", "PLACING", "MOVING"],
    metric: s("Pallet tersimpan", "Pallets stored"),
  },

  AMR: {
    code: "AMR",
    accent: "#3b82f6",
    title: s("Shelf-to-person · Latent AMR", "Shelf-to-person · Latent AMR"),
    context: s(
      "AMR latent masuk ke bawah rak, mengangkatnya, membawanya ke station picking, lalu mengembalikan rak ke posisi semula.",
      "A latent AMR drives under a shelf, lifts it, brings it to the picking station and then returns the shelf to its original slot.",
    ),
    steps: [
      { d: 1.0, title: s("Order masuk", "Order received"), desc: s("RCS memilih AMR terdekat dan rak yang berisi part.", "RCS assigns the nearest AMR and the shelf holding the part.") },
      { d: 2.2, title: s("Menuju rak", "Drive to shelf"), desc: s("AMR kosong boleh melintas di bawah rak lain menuju rak target.", "An empty AMR may pass under other shelves to reach the target.") },
      { d: 1.2, title: s("Angkat rak", "Lift shelf"), desc: s("Platform AMR naik dan mengangkat rak.", "The AMR platform rises and lifts the shelf.") },
      { d: 3.2, title: s("Antar ke station", "Carry to station"), desc: s("Dengan rak terangkat, AMR hanya lewat di aisle.", "While carrying a shelf the AMR only travels along the aisles.") },
      { d: 2.4, title: s("Picking", "Picking"), desc: s("Operator mengambil part dari rak di station.", "The operator picks the part from the shelf at the station.") },
      { d: 3.2, title: s("Kembalikan rak", "Return shelf"), desc: s("AMR membawa rak kembali ke slot asalnya.", "The AMR carries the shelf back to its original slot.") },
      { d: 1.0, title: s("Turunkan rak", "Lower shelf"), desc: s("Platform turun, rak diletakkan di slot.", "The platform lowers and the shelf is set in its slot.") },
      { d: 1.6, title: s("Standby", "Standby"), desc: s("AMR keluar dari bawah rak dan menunggu di area parkir.", "The AMR exits from under the shelf and waits in the parking area.") },
    ],
    status: ["IDLE", "MOVING", "LIFTING", "CARRYING", "AT STATION", "CARRYING", "LOWERING", "MOVING"],
    metric: s("Rak dipindahkan", "Shelves moved"),
  },
};
