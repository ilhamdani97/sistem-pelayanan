"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import {
  Request,
  RequestChannel,
  RequestStatus,
  requests as initialRequests,
  services,
} from "@/data/services";

const STORAGE_KEY = "system-digital-requests";
const statusOptions: RequestStatus[] = ["Menunggu", "Diproses", "Selesai"];
const channelOptions: RequestChannel[] = ["Web", "Mobile", "Loket"];

const emptyForm = {
  citizen: "",
  service: services[0]?.name ?? "",
  status: "Menunggu" as RequestStatus,
  date: "21 Mei 2026",
  channel: "Web" as RequestChannel,
};

const statusStyle: Record<RequestStatus, string> = {
  Selesai: "bg-emerald-50 text-emerald-700 ring-emerald-100",
  Diproses: "bg-blue-50 text-blue-700 ring-blue-100",
  Menunggu: "bg-amber-50 text-amber-700 ring-amber-100",
};

export function RequestManager() {
  const [requests, setRequests] = useState<Request[]>(() => {
    if (typeof window === "undefined") {
      return initialRequests;
    }

    const savedRequests = window.localStorage.getItem(STORAGE_KEY);

    if (!savedRequests) {
      return initialRequests;
    }

    try {
      return JSON.parse(savedRequests) as Request[];
    } catch {
      window.localStorage.removeItem(STORAGE_KEY);
      return initialRequests;
    }
  });
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<RequestStatus | "Semua">("Semua");

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(requests));
  }, [requests]);

  const filteredRequests = useMemo(() => {
    return requests.filter((request) => {
      const keyword = `${request.id} ${request.citizen} ${request.service} ${request.channel}`.toLowerCase();
      const matchesSearch = keyword.includes(search.toLowerCase());
      const matchesStatus = statusFilter === "Semua" || request.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [requests, search, statusFilter]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const payload: Request = {
      id: editingId ?? `REQ-${Date.now().toString().slice(-4)}`,
      citizen: form.citizen.trim(),
      service: form.service,
      status: form.status,
      date: form.date.trim(),
      channel: form.channel,
    };

    if (editingId) {
      setRequests((current) =>
        current.map((request) => (request.id === editingId ? payload : request))
      );
    } else {
      setRequests((current) => [payload, ...current]);
    }

    resetForm();
  }

  function handleEdit(request: Request) {
    setEditingId(request.id);
    setForm({
      citizen: request.citizen,
      service: request.service,
      status: request.status,
      date: request.date,
      channel: request.channel,
    });
  }

  function handleDelete(requestId: string) {
    const selectedRequest = requests.find((request) => request.id === requestId);
    const confirmed = window.confirm(
      `Hapus pengajuan ${selectedRequest?.id ?? "ini"}?`
    );

    if (!confirmed) {
      return;
    }

    setRequests((current) => current.filter((request) => request.id !== requestId));

    if (editingId === requestId) {
      resetForm();
    }
  }

  function resetForm() {
    setEditingId(null);
    setForm(emptyForm);
  }

  function resetData() {
    const confirmed = window.confirm("Kembalikan data pengajuan ke data awal?");

    if (!confirmed) {
      return;
    }

    setRequests(initialRequests);
    resetForm();
  }

  return (
    <div className="min-w-0 space-y-5">
      <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-xs font-bold uppercase tracking-[0.28em] text-amber-600">
          {editingId ? "Ubah pengajuan" : "Tambah pengajuan"}
        </p>
        <h3 className="mt-3 text-2xl font-black tracking-tight text-slate-950">
          {editingId ? "Edit data" : "Data baru"}
        </h3>

        <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
          <div className="grid gap-4 lg:grid-cols-2">
            <Field label="Nama pemohon">
              <input
                required
                type="text"
                value={form.citizen}
                onChange={(event) => setForm({ ...form, citizen: event.target.value })}
                placeholder="Contoh: Siti Aminah"
                className="field-input"
              />
            </Field>

            <Field label="Layanan">
              <select
                value={form.service}
                onChange={(event) => setForm({ ...form, service: event.target.value })}
                className="field-input"
              >
                {services.map((service) => (
                  <option key={service.id}>{service.name}</option>
                ))}
              </select>
            </Field>

            <Field label="Status">
              <select
                value={form.status}
                onChange={(event) =>
                  setForm({ ...form, status: event.target.value as RequestStatus })
                }
                className="field-input"
              >
                {statusOptions.map((status) => (
                  <option key={status}>{status}</option>
                ))}
              </select>
            </Field>

            <Field label="Kanal">
              <select
                value={form.channel}
                onChange={(event) =>
                  setForm({ ...form, channel: event.target.value as RequestChannel })
                }
                className="field-input"
              >
                {channelOptions.map((channel) => (
                  <option key={channel}>{channel}</option>
                ))}
              </select>
            </Field>

            <Field label="Tanggal">
              <input
                required
                type="text"
                value={form.date}
                onChange={(event) => setForm({ ...form, date: event.target.value })}
                placeholder="21 Mei 2026"
                className="field-input"
              />
            </Field>
          </div>

          <div className="flex flex-col gap-3 sm:max-w-md sm:flex-row">
            <button
              type="submit"
              className="flex-1 rounded-2xl bg-slate-950 px-5 py-3.5 text-sm font-black text-white transition hover:bg-slate-800"
            >
              {editingId ? "Simpan perubahan" : "Tambah pengajuan"}
            </button>
            {editingId ? (
              <button
                type="button"
                onClick={resetForm}
                className="rounded-2xl border border-slate-200 px-5 py-3.5 text-sm font-black text-slate-600 transition hover:bg-slate-50"
              >
                Batal
              </button>
            ) : null}
          </div>
        </form>
      </section>

      <section className="min-w-0 space-y-4">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-4 shadow-sm">
          <div className="grid min-w-0 gap-3 lg:grid-cols-[minmax(0,1fr)_180px_auto]">
            <input
              type="search"
              aria-label="Cari pengajuan"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Cari ID, pemohon, layanan"
              className="field-input"
            />
            <select
              aria-label="Filter status pengajuan"
              value={statusFilter}
              onChange={(event) =>
                setStatusFilter(event.target.value as RequestStatus | "Semua")
              }
              className="field-input"
            >
              <option>Semua</option>
              {statusOptions.map((status) => (
                <option key={status}>{status}</option>
              ))}
            </select>
            <button
              type="button"
              onClick={resetData}
              className="rounded-2xl border border-slate-200 px-5 py-3 text-sm font-black text-slate-600 transition hover:bg-slate-50"
            >
              Reset data
            </button>
          </div>
        </div>

        <section className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[860px] table-fixed text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-[0.18em] text-slate-400">
                <tr>
                  <th className="w-[110px] px-5 py-4">ID</th>
                  <th className="w-[160px] px-5 py-4">Pemohon</th>
                  <th className="px-5 py-4">Layanan</th>
                  <th className="w-[110px] px-5 py-4">Kanal</th>
                  <th className="w-[140px] px-5 py-4">Tanggal</th>
                  <th className="w-[150px] px-5 py-4">Status</th>
                  <th className="w-[150px] px-5 py-4">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredRequests.map((request) => (
                  <tr key={request.id} className="transition hover:bg-amber-50/50">
                    <td className="break-words px-5 py-4 font-black text-slate-950">{request.id}</td>
                    <td className="px-5 py-4 text-slate-700">{request.citizen}</td>
                    <td className="px-5 py-4 text-slate-700">{request.service}</td>
                    <td className="px-5 py-4 text-slate-500">{request.channel}</td>
                    <td className="px-5 py-4 text-slate-500">{request.date}</td>
                    <td className="px-5 py-4">
                      <span className={`rounded-full px-3 py-1 text-xs font-black ring-1 ${statusStyle[request.status]}`}>
                        {request.status}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => handleEdit(request)}
                          className="rounded-xl bg-amber-300 px-3 py-2 text-xs font-black text-slate-950 transition hover:bg-amber-200"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(request.id)}
                          className="rounded-xl border border-red-100 bg-red-50 px-3 py-2 text-xs font-black text-red-600 transition hover:bg-red-100"
                        >
                          Hapus
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {filteredRequests.length === 0 ? (
          <div className="rounded-[2rem] border border-dashed border-slate-300 bg-white p-8 text-center">
            <p className="font-black text-slate-950">Tidak ada pengajuan ditemukan.</p>
            <p className="mt-2 text-sm text-slate-500">
              Coba ubah kata kunci pencarian atau filter status.
            </p>
          </div>
        ) : null}
      </section>
    </div>
  );
}

function Field({
  label,
  children,
}: Readonly<{
  label: string;
  children: React.ReactNode;
}>) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-bold text-slate-700">{label}</span>
      {children}
    </label>
  );
}
