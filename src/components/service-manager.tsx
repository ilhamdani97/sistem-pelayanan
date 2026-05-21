"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { Service, ServiceStatus, services as initialServices } from "@/data/services";

const STORAGE_KEY = "system-digital-services";
const statusOptions: ServiceStatus[] = ["Aktif", "Prioritas", "Pemeliharaan"];

const emptyForm = {
  name: "",
  category: "",
  status: "Aktif" as ServiceStatus,
  owner: "",
  description: "",
  users: "0",
  sla: "",
};

const statusStyle = {
  Aktif: "bg-emerald-50 text-emerald-700 ring-emerald-100",
  Prioritas: "bg-amber-50 text-amber-700 ring-amber-100",
  Pemeliharaan: "bg-slate-100 text-slate-600 ring-slate-200",
};

export function ServiceManager() {
  const [services, setServices] = useState<Service[]>(() => {
    if (typeof window === "undefined") {
      return initialServices;
    }

    const savedServices = window.localStorage.getItem(STORAGE_KEY);

    if (!savedServices) {
      return initialServices;
    }

    try {
      return JSON.parse(savedServices) as Service[];
    } catch {
      window.localStorage.removeItem(STORAGE_KEY);
      return initialServices;
    }
  });
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<ServiceStatus | "Semua">("Semua");

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(services));
  }, [services]);

  const filteredServices = useMemo(() => {
    return services.filter((service) => {
      const keyword = `${service.name} ${service.category} ${service.owner}`.toLowerCase();
      const matchesSearch = keyword.includes(search.toLowerCase());
      const matchesStatus = statusFilter === "Semua" || service.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [search, services, statusFilter]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const payload: Service = {
      id: editingId ?? `svc-${Date.now()}`,
      name: form.name.trim(),
      category: form.category.trim(),
      status: form.status,
      owner: form.owner.trim(),
      description: form.description.trim(),
      users: Number(form.users) || 0,
      sla: form.sla.trim(),
    };

    if (editingId) {
      setServices((current) =>
        current.map((service) => (service.id === editingId ? payload : service))
      );
    } else {
      setServices((current) => [payload, ...current]);
    }

    resetForm();
  }

  function handleEdit(service: Service) {
    setEditingId(service.id);
    setForm({
      name: service.name,
      category: service.category,
      status: service.status,
      owner: service.owner,
      description: service.description,
      users: String(service.users),
      sla: service.sla,
    });
  }

  function handleDelete(serviceId: string) {
    const selectedService = services.find((service) => service.id === serviceId);
    const confirmed = window.confirm(
      `Hapus layanan ${selectedService?.name ?? "ini"}?`
    );

    if (!confirmed) {
      return;
    }

    setServices((current) => current.filter((service) => service.id !== serviceId));

    if (editingId === serviceId) {
      resetForm();
    }
  }

  function resetForm() {
    setEditingId(null);
    setForm(emptyForm);
  }

  function resetData() {
    const confirmed = window.confirm("Kembalikan data layanan ke data awal?");

    if (!confirmed) {
      return;
    }

    setServices(initialServices);
    resetForm();
  }

  return (
    <div className="grid gap-5 xl:grid-cols-[420px_1fr]">
      <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm xl:sticky xl:top-5 xl:h-fit">
        <p className="text-xs font-bold uppercase tracking-[0.28em] text-amber-600">
          {editingId ? "Ubah layanan" : "Tambah layanan"}
        </p>
        <h3 className="mt-3 text-2xl font-black tracking-tight text-slate-950">
          {editingId ? "Edit data" : "Data baru"}
        </h3>

        <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
          <Field label="Nama layanan">
            <input
              required
              type="text"
              value={form.name}
              onChange={(event) => setForm({ ...form, name: event.target.value })}
              placeholder="Contoh: Data Warga"
              className="field-input"
            />
          </Field>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-1">
            <Field label="Kategori">
              <input
                required
                type="text"
                value={form.category}
                onChange={(event) => setForm({ ...form, category: event.target.value })}
                placeholder="Publik"
                className="field-input"
              />
            </Field>

            <Field label="Status">
              <select
                value={form.status}
                onChange={(event) =>
                  setForm({ ...form, status: event.target.value as ServiceStatus })
                }
                className="field-input"
              >
                {statusOptions.map((status) => (
                  <option key={status}>{status}</option>
                ))}
              </select>
            </Field>
          </div>

          <Field label="Penanggung jawab">
            <input
              required
              type="text"
              value={form.owner}
              onChange={(event) => setForm({ ...form, owner: event.target.value })}
              placeholder="Nama unit"
              className="field-input"
            />
          </Field>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-1">
            <Field label="Jumlah pengguna">
              <input
                min="0"
                type="number"
                value={form.users}
                onChange={(event) => setForm({ ...form, users: event.target.value })}
                className="field-input"
              />
            </Field>

            <Field label="SLA">
              <input
                required
                type="text"
                value={form.sla}
                onChange={(event) => setForm({ ...form, sla: event.target.value })}
                placeholder="2 hari kerja"
                className="field-input"
              />
            </Field>
          </div>

          <Field label="Deskripsi">
            <textarea
              required
              value={form.description}
              onChange={(event) => setForm({ ...form, description: event.target.value })}
              placeholder="Deskripsi singkat"
              rows={4}
              className="field-input resize-none"
            />
          </Field>

          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              type="submit"
              className="flex-1 rounded-2xl bg-slate-950 px-5 py-3.5 text-sm font-black text-white transition hover:bg-slate-800"
            >
              {editingId ? "Simpan perubahan" : "Tambah layanan"}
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

      <section className="space-y-4">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-4 shadow-sm">
          <div className="grid gap-3 lg:grid-cols-[1fr_180px_auto]">
            <input
              type="search"
              aria-label="Cari layanan"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Cari layanan"
              className="field-input"
            />
            <select
              aria-label="Filter status layanan"
              value={statusFilter}
              onChange={(event) =>
                setStatusFilter(event.target.value as ServiceStatus | "Semua")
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

        <div className="grid gap-4">
          {filteredServices.map((service) => (
            <article
              key={service.id}
              className="rounded-[1.75rem] border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-[0_18px_55px_rgba(15,23,42,0.1)]"
            >
              <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.24em] text-slate-400">
                    {service.category}
                  </p>
                  <h3 className="mt-3 text-xl font-black text-slate-950">{service.name}</h3>
                </div>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-black ring-1 ${statusStyle[service.status]}`}
                >
                  {service.status}
                </span>
              </div>
              <p className="mt-4 text-sm leading-7 text-slate-500 xl:max-w-3xl">{service.description}</p>
              <div className="mt-5 grid gap-3 text-sm sm:grid-cols-3">
                <InfoCard label="Unit" value={service.owner} />
                <InfoCard label="Pengguna" value={service.users.toLocaleString("id-ID")} />
                <InfoCard label="SLA" value={service.sla} />
              </div>
              <div className="mt-5 flex gap-3 sm:max-w-xs">
                <button
                  type="button"
                  onClick={() => handleEdit(service)}
                  className="flex-1 rounded-2xl bg-amber-300 px-4 py-3 text-sm font-black text-slate-950 transition hover:bg-amber-200"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(service.id)}
                  className="rounded-2xl border border-red-100 bg-red-50 px-4 py-3 text-sm font-black text-red-600 transition hover:bg-red-100"
                >
                  Hapus
                </button>
              </div>
            </article>
          ))}
        </div>

        {filteredServices.length === 0 ? (
          <div className="rounded-[2rem] border border-dashed border-slate-300 bg-white p-8 text-center">
            <p className="font-black text-slate-950">Tidak ada layanan ditemukan.</p>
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

function InfoCard({ label, value }: Readonly<{ label: string; value: string }>) {
  return (
    <div className="rounded-2xl bg-slate-50 p-3">
      <p className="text-xs text-slate-500">{label}</p>
      <p className="mt-1 truncate font-bold text-slate-950">{value}</p>
    </div>
  );
}
