export type ServiceStatus = "Aktif" | "Pemeliharaan" | "Prioritas";
export type RequestStatus = "Selesai" | "Diproses" | "Menunggu";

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

export const serviceStats = [
  { label: "Layanan", value: "2", note: "aktif" },
  { label: "Pengajuan", value: "2", note: "hari ini" },
];

export const services: Service[] = [
  {
    id: "svc-001",
    name: "Data Warga",
    category: "Publik",
    status: "Aktif",
    owner: "Dinas Dukcapil",
    description: "Urus data warga dan dokumen dasar.",
    users: 120,
    sla: "2 hari kerja",
  },
  {
    id: "svc-002",
    name: "Izin Usaha",
    category: "Ekonomi",
    status: "Aktif",
    owner: "DPMPTSP",
    description: "Pengajuan izin usaha kecil.",
    users: 85,
    sla: "3 hari kerja",
  },
];

export const requests = [
  {
    id: "REQ-2401",
    citizen: "Maya Sari",
    service: "Data Warga",
    status: "Diproses" as RequestStatus,
    date: "21 Mei 2026",
    channel: "Web",
  },
  {
    id: "REQ-2402",
    citizen: "Rizki Harahap",
    service: "Izin Usaha",
    status: "Menunggu" as RequestStatus,
    date: "21 Mei 2026",
    channel: "Mobile",
  },
];

export const activities = [
  "Data warga sedang dicek.",
  "Izin usaha menunggu berkas.",
];
