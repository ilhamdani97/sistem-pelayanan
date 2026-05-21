import { RequestManager } from "@/components/request-manager";

export default function RequestsPage() {
  return (
    <div className="space-y-5">
      <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <p className="text-xs font-bold uppercase tracking-[0.32em] text-amber-600">
          Pengajuan
        </p>
        <h2 className="mt-4 text-3xl font-black tracking-tight sm:text-4xl">
          Data pengajuan
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-500">
          Daftar pengajuan yang masuk, lengkap dengan tambah, edit, hapus,
          pencarian, dan filter status.
        </p>
      </section>

      <RequestManager />
    </div>
  );
}
