import Link from "next/link";
import { activities, requests, services, serviceStats } from "@/data/services";

export default function DashboardPage() {
  const activeServices = services.filter((service) => service.status === "Aktif");
  const priorityRequests = requests.filter((request) => request.status !== "Selesai");

  return (
    <div className="space-y-5">
      <section className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_20px_70px_rgba(15,23,42,0.07)] sm:p-8">
        <div className="grid gap-8 lg:grid-cols-[1.3fr_0.7fr] lg:items-start">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.32em] text-amber-600">
              Portal layanan terpadu
            </p>
            <h2 className="mt-4 max-w-3xl text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">
              Kelola layanan digital dengan aman.
            </h2>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">
              Sistem ini membantu banyak pengguna mengakses layanan, memantau
              pengajuan.
            </p>
          </div>

          <div className="rounded-[1.5rem] bg-[#f7f4ee] p-5">
            <p className="text-sm font-bold text-slate-950">Kondisi sistem</p>
            <div className="mt-4 space-y-3">
              <div className="flex items-center justify-between rounded-2xl bg-white px-4 py-3 text-sm">
                <span className="text-slate-500">Keamanan akses</span>
                <span className="font-black text-emerald-600">Aktif</span>
              </div>
              <div className="flex items-center justify-between rounded-2xl bg-white px-4 py-3 text-sm">
                <span className="text-slate-500">Layanan tersedia</span>
                <span className="font-black text-slate-950">{activeServices.length}</span>
              </div>
              <div className="flex items-center justify-between rounded-2xl bg-white px-4 py-3 text-sm">
                <span className="text-slate-500">Perlu tindak lanjut</span>
                <span className="font-black text-amber-700">{priorityRequests.length}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {serviceStats.map((item) => (
          <div
            key={item.label}
            className="rounded-[1.5rem] border border-slate-200 bg-white p-5 shadow-sm"
          >
            <p className="text-sm font-medium text-slate-500">{item.label}</p>
            <p className="mt-3 text-3xl font-black tracking-tight text-slate-950">
              {item.value}
            </p>
            <p className="mt-2 text-xs font-semibold text-emerald-600">{item.note}</p>
          </div>
        ))}
      </section>

      <section className="grid gap-5 xl:grid-cols-[1fr_360px]">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h3 className="text-xl font-black">Layanan prioritas</h3>
              <p className="mt-1 text-sm text-slate-500">
                Layanan dengan volume akses terbesar minggu ini.
              </p>
            </div>
            <Link
              href="/dashboard/layanan"
              className="rounded-full bg-slate-950 px-4 py-2 text-sm font-bold text-white transition hover:bg-slate-800"
            >
              Lihat semua
            </Link>
          </div>

          <div className="mt-5 grid gap-3">
            {services.slice(0, 3).map((service) => (
              <Link
                key={service.id}
                href="/dashboard/layanan"
                className="rounded-[1.25rem] border border-slate-200 p-4 transition hover:border-amber-300 hover:bg-amber-50/60"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <p className="font-black text-slate-950">{service.name}</p>
                    <p className="mt-1 text-sm leading-6 text-slate-500">
                      {service.description}
                    </p>
                  </div>
                  <span className="w-fit rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">
                    {service.status}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-xl font-black">Aktivitas terbaru</h3>
          <div className="mt-5 space-y-3">
            {activities.map((activity) => (
              <div key={activity} className="rounded-2xl bg-slate-50 p-4 text-sm leading-6 text-slate-600">
                {activity}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
