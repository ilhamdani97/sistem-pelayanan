export type ServiceStatus = "Aktif" | "Pemeliharaan" | "Prioritas";
export type RequestStatus = "Selesai" | "Diproses" | "Menunggu";
export type RequestChannel = "Web" | "Mobile" | "Loket";

export type Service = {
  id: string;
  name: string;
  category: string;
  status: ServiceStatus;
  owner: string;
  description: string;
  users: number;
  sla: string;
};

export type Request = {
  id: string;
  citizen: string;
  service: string;
  status: RequestStatus;
  date: string;
  channel: RequestChannel;
};

export const serviceStats = [
  { label: "Portal", value: "9", note: "tersedia" },
  { label: "Pengajuan", value: "4", note: "hari ini" },
];

export const services: Service[] = [
  {
    id: "svc-001",
    name: "Administrasi Kependudukan",
    category: "Publik",
    status: "Prioritas",
    owner: "Dinas Dukcapil",
    description: "Urus KTP, KK, pindah domisili, dan surat keterangan warga.",
    users: 320,
    sla: "2 hari kerja",
  },
  {
    id: "svc-002",
    name: "Izin Usaha",
    category: "Ekonomi",
    status: "Aktif",
    owner: "DPMPTSP",
    description: "Ajukan izin usaha mikro, rekomendasi lokasi, dan dokumen UMKM.",
    users: 180,
    sla: "3 hari kerja",
  },
  {
    id: "svc-003",
    name: "Bantuan Sosial",
    category: "Sosial",
    status: "Aktif",
    owner: "Dinas Sosial",
    description: "Cek kelayakan, ajukan bantuan, dan pantau status penerima manfaat.",
    users: 260,
    sla: "4 hari kerja",
  },
  {
    id: "svc-004",
    name: "Kesehatan Warga",
    category: "Kesehatan",
    status: "Aktif",
    owner: "Dinas Kesehatan",
    description: "Daftar layanan puskesmas, surat sehat, dan rujukan dasar.",
    users: 210,
    sla: "1 hari kerja",
  },
  {
    id: "svc-005",
    name: "Pendidikan",
    category: "Pendidikan",
    status: "Aktif",
    owner: "Dinas Pendidikan",
    description: "Informasi beasiswa, rekomendasi sekolah, dan bantuan pendidikan.",
    users: 145,
    sla: "3 hari kerja",
  },
  {
    id: "svc-006",
    name: "Pajak Daerah",
    category: "Keuangan",
    status: "Aktif",
    owner: "Bapenda",
    description: "Cek tagihan, ajukan keringanan, dan unduh bukti pajak daerah.",
    users: 190,
    sla: "2 hari kerja",
  },
  {
    id: "svc-007",
    name: "Pengaduan Infrastruktur",
    category: "Kota",
    status: "Prioritas",
    owner: "Dinas PUPR",
    description: "Laporkan jalan rusak, drainase, lampu jalan, dan fasilitas umum.",
    users: 280,
    sla: "1 hari kerja",
  },
  {
    id: "svc-008",
    name: "Lingkungan Hidup",
    category: "Lingkungan",
    status: "Aktif",
    owner: "DLH",
    description: "Ajukan pengangkutan sampah, izin lingkungan, dan laporan kebersihan.",
    users: 115,
    sla: "2 hari kerja",
  },
  {
    id: "svc-009",
    name: "Ketenagakerjaan",
    category: "Karier",
    status: "Aktif",
    owner: "Disnaker",
    description: "Akses kartu pencari kerja, pelatihan, dan konsultasi hubungan kerja.",
    users: 98,
    sla: "3 hari kerja",
  },
];

export const requests: Request[] = [
  {
    id: "REQ-2401",
    citizen: "Maya Sari",
    service: "Administrasi Kependudukan",
    status: "Diproses",
    date: "21 Mei 2026",
    channel: "Web",
  },
  {
    id: "REQ-2402",
    citizen: "Rizki Harahap",
    service: "Izin Usaha",
    status: "Menunggu",
    date: "21 Mei 2026",
    channel: "Mobile",
  },
  {
    id: "REQ-2403",
    citizen: "Nadia Putri",
    service: "Kesehatan Warga",
    status: "Selesai",
    date: "21 Mei 2026",
    channel: "Web",
  },
  {
    id: "REQ-2404",
    citizen: "Andi Wijaya",
    service: "Pengaduan Infrastruktur",
    status: "Diproses",
    date: "21 Mei 2026",
    channel: "Mobile",
  },
];

export const activities = [
  "Pengaduan jalan rusak masuk ke antrean prioritas.",
  "Berkas izin usaha sedang diverifikasi.",
  "Rujukan kesehatan warga sudah diterbitkan.",
  "Pengajuan bantuan sosial menunggu validasi data.",
];
