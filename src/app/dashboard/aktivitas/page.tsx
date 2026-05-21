import { activities, requests } from "@/data/services";

export default function ActivitiesPage() {
  return (
    <div className="space-y-5">
      <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <p className="text-xs font-bold uppercase tracking-[0.32em] text-amber-600">
          Aktivitas
        </p>
        <h2 className="mt-4 text-3xl font-black tracking-tight sm:text-4xl">
          Catatan terbaru
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-500">
          Ringkasan kegiatan hari ini.
        </p>
      </section>

      <section className="grid gap-5 lg:grid-cols-[1fr_380px]">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-xl font-black">Log terbaru</h3>
          <div className="mt-5 space-y-3">
            {activities.map((activity, index) => (
              <div key={activity} className="flex gap-4 rounded-[1.25rem] border border-slate-100 p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-amber-100 text-sm font-black text-amber-800">
                  {index + 1}
                </div>
                <div>
                  <p className="font-bold text-slate-950">{activity}</p>
                  <p className="mt-1 text-sm text-slate-500">Diperbarui hari ini.</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[2rem] border border-slate-200 bg-slate-950 p-6 text-white shadow-sm">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-amber-300">
            Fokus hari ini
          </p>
          <h3 className="mt-4 text-2xl font-black">{requests.length} pengajuan perlu dipantau</h3>
          <p className="mt-3 text-sm leading-7 text-slate-300">
            Cek pengajuan yang belum selesai.
          </p>
        </div>
      </section>
    </div>
  );
}
