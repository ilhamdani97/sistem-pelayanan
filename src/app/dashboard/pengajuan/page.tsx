import { requests } from "@/data/services";

const statusStyle = {
  Selesai: "bg-emerald-50 text-emerald-700",
  Diproses: "bg-blue-50 text-blue-700",
  Menunggu: "bg-amber-50 text-amber-700",
};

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
          Daftar pengajuan yang masuk.
        </p>
      </section>

      <section className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-[0.18em] text-slate-400">
              <tr>
                <th className="px-5 py-4">ID</th>
                <th className="px-5 py-4">Pemohon</th>
                <th className="px-5 py-4">Layanan</th>
                <th className="px-5 py-4">Kanal</th>
                <th className="px-5 py-4">Tanggal</th>
                <th className="px-5 py-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {requests.map((request) => (
                <tr key={request.id} className="transition hover:bg-amber-50/50">
                  <td className="px-5 py-4 font-black text-slate-950">{request.id}</td>
                  <td className="px-5 py-4 text-slate-700">{request.citizen}</td>
                  <td className="px-5 py-4 text-slate-700">{request.service}</td>
                  <td className="px-5 py-4 text-slate-500">{request.channel}</td>
                  <td className="px-5 py-4 text-slate-500">{request.date}</td>
                  <td className="px-5 py-4">
                    <span className={`rounded-full px-3 py-1 text-xs font-black ${statusStyle[request.status]}`}>
                      {request.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
