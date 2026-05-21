import Link from "next/link";
import { services } from "@/data/services";

const featuredServices = services.slice(0, 3);
const latestServices = services.slice(3);

const statusStyle = {
  Aktif: "bg-emerald-50 text-emerald-700 ring-emerald-100",
  Prioritas: "bg-amber-50 text-amber-800 ring-amber-100",
  Pemeliharaan: "bg-slate-100 text-slate-600 ring-slate-200",
};

export default function ServicesPage() {
  return (
    <div className="space-y-6">
      <section className="overflow-hidden rounded-[2rem] border border-slate-200 bg-slate-950 text-white shadow-[0_20px_70px_rgba(15,23,42,0.13)]">
        <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.32em] text-amber-300">
              Ajukan pelayanan
            </p>
            <h2 className="mt-4 max-w-3xl text-4xl font-black tracking-tight sm:text-5xl">
              Pilih portal, kirim pengajuan, pantau prosesnya.
            </h2>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
              Satu halaman untuk mengakses layanan publik paling sering dipakai.
              Kontennya dibuat singkat agar warga cepat menemukan pintu layanan.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
            <HeroMetric value={services.length.toString()} label="portal layanan" />
            <HeroMetric value="2 hari" label="rata-rata respons" />
            <HeroMetric value="24 jam" label="akses online" />
          </div>
        </div>
      </section>

      <section className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
        <article className="group overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-[0_20px_60px_rgba(15,23,42,0.1)]">
          <div className="min-h-64 bg-[linear-gradient(135deg,#f59e0b,#14b8a6_55%,#0f172a)] p-6 text-white sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-black ring-1 ring-white/25">
                Terpopuler
              </span>
              <span className="text-sm font-bold">{featuredServices[0].sla}</span>
            </div>
            <h3 className="mt-20 max-w-xl text-3xl font-black tracking-tight sm:text-4xl">
              {featuredServices[0].name}
            </h3>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-white/85">
              {featuredServices[0].description}
            </p>
          </div>
          <div className="grid gap-4 p-5 sm:grid-cols-[1fr_auto] sm:items-center">
            <div>
              <p className="text-sm font-bold text-slate-950">
                {featuredServices[0].owner}
              </p>
              <p className="mt-1 text-sm text-slate-500">
                {featuredServices[0].users.toLocaleString("id-ID")} pengakses bulan ini
              </p>
            </div>
            <Link
              href="/dashboard/pengajuan"
              className="rounded-full bg-slate-950 px-5 py-3 text-center text-sm font-black text-white transition hover:bg-slate-800"
            >
              Ajukan sekarang
            </Link>
          </div>
        </article>

        <div className="grid gap-5">
          {featuredServices.slice(1).map((service) => (
            <PortalCard key={service.id} service={service} isCompact />
          ))}
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {latestServices.map((service) => (
          <PortalCard key={service.id} service={service} />
        ))}
      </section>
    </div>
  );
}

function HeroMetric({ value, label }: Readonly<{ value: string; label: string }>) {
  return (
    <div className="rounded-[1.25rem] bg-white/10 p-4 ring-1 ring-white/10">
      <p className="text-2xl font-black tracking-tight">{value}</p>
      <p className="mt-1 text-xs font-bold uppercase tracking-[0.18em] text-slate-300">
        {label}
      </p>
    </div>
  );
}

function PortalCard({
  service,
  isCompact = false,
}: Readonly<{
  service: (typeof services)[number];
  isCompact?: boolean;
}>) {
  return (
    <article className="group flex min-h-full flex-col rounded-[1.75rem] border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-amber-200 hover:shadow-[0_18px_55px_rgba(15,23,42,0.09)]">
      <div className="flex items-start justify-between gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-slate-950 text-sm font-black text-white">
          {service.category.slice(0, 2).toUpperCase()}
        </div>
        <span className={`rounded-full px-3 py-1 text-xs font-black ring-1 ${statusStyle[service.status]}`}>
          {service.status}
        </span>
      </div>

      <p className="mt-5 text-xs font-bold uppercase tracking-[0.22em] text-amber-600">
        {service.category}
      </p>
      <h3 className={`${isCompact ? "text-2xl" : "text-xl"} mt-3 font-black tracking-tight text-slate-950`}>
        {service.name}
      </h3>
      <p className="mt-3 flex-1 text-sm leading-7 text-slate-500">
        {service.description}
      </p>

      <div className="mt-5 grid gap-3 border-t border-slate-100 pt-4 text-sm sm:grid-cols-2">
        <InfoItem label="Unit" value={service.owner} />
        <InfoItem label="SLA" value={service.sla} />
      </div>

      <Link
        href="/dashboard/pengajuan"
        className="mt-5 rounded-full border border-slate-200 px-5 py-3 text-center text-sm font-black text-slate-950 transition group-hover:border-slate-950 group-hover:bg-slate-950 group-hover:text-white"
      >
        Buka portal
      </Link>
    </article>
  );
}

function InfoItem({ label, value }: Readonly<{ label: string; value: string }>) {
  return (
    <div>
      <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-400">
        {label}
      </p>
      <p className="mt-1 truncate font-bold text-slate-950">{value}</p>
    </div>
  );
}
