"use client";

import React, { useState } from "react";
import { MOCK_DIVISIONS } from "../_data/mock-crm";

interface CrmMaterial {
  id: string;
  title: string;
  division: string;
  summary: string;
  resourceUrl: string;
  hasAssignment: boolean;
  deadline: string;
}

const INITIAL_MATERIALS: CrmMaterial[] = [
  {
    id: "m1",
    title: "Setup REST API dengan NestJS",
    division: "Web Development",
    summary: "Membuat controller, service, dan koneksi database dasar.",
    resourceUrl: "https://docs.nestjs.com",
    hasAssignment: true,
    deadline: "2026-12-30",
  },
  {
    id: "m2",
    title: "Design System Mobile App",
    division: "UI/UX Design",
    summary: "Menyusun komponen tombol, tipografi, dan palet warna di Figma.",
    resourceUrl: "https://figma.com",
    hasAssignment: true,
    deadline: "2026-12-28",
  },
];

export default function MaterialsManagementPage() {
  const [materials, setMaterials] = useState<CrmMaterial[]>(INITIAL_MATERIALS);
  const [selectedDivision, setSelectedDivision] = useState("ALL");
  const [showForm, setShowForm] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [title, setTitle] = useState("");
  const [division, setDivision] = useState(MOCK_DIVISIONS[0].name);
  const [summary, setSummary] = useState("");
  const [resourceUrl, setResourceUrl] = useState("");
  const [deadline, setDeadline] = useState("");

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleAddMaterial = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const newItem: CrmMaterial = {
      id: `m-${Date.now()}`,
      title,
      division,
      summary,
      resourceUrl: resourceUrl || "#",
      hasAssignment: Boolean(deadline),
      deadline: deadline || "-",
    };

    setMaterials((prev) => [newItem, ...prev]);
    showToast(`Materi "${title}" berhasil dipublikasikan.`);
    setTitle("");
    setSummary("");
    setResourceUrl("");
    setDeadline("");
    setShowForm(false);
  };

  const handleDelete = (id: string, itemTitle: string) => {
    const confirmed = window.confirm(
      `Yakin ingin menghapus materi "${itemTitle}"?`,
    );
    if (!confirmed) return;

    setMaterials((prev) => prev.filter((item) => item.id !== id));
    showToast(`Materi "${itemTitle}" telah dihapus.`);
  };

  const filtered = materials.filter(
    (m) => selectedDivision === "ALL" || m.division === selectedDivision,
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Materi & Tugas</h2>
          <p className="text-sm text-slate-500 mt-1">
            Unggah modul pembelajaran, tautan referensi, serta tenggat waktu
            tugas tiap divisi.
          </p>
        </div>

        <button
          onClick={() => setShowForm(!showForm)}
          className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition"
        >
          {showForm ? "Tutup Form" : "+ Tambah Materi Baru"}
        </button>
      </div>

      {/* Notifikasi Feedback */}
      {toastMessage && (
        <div className="px-4 py-3 bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm font-medium rounded-lg">
          {toastMessage}
        </div>
      )}

      {/* Form Tambah Materi */}
      {showForm && (
        <form
          onSubmit={handleAddMaterial}
          className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4"
        >
          <h3 className="font-semibold text-slate-900">
            Form Tambah Materi / Tugas
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">
                Judul Materi
              </label>
              <input
                type="text"
                required
                placeholder="Contoh: Routing di Next.js App Router"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3.5 py-2 border border-slate-300 rounded-lg text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">
                Divisi
              </label>
              <select
                value={division}
                onChange={(e) => setDivision(e.target.value)}
                className="w-full px-3.5 py-2 border border-slate-300 rounded-lg text-sm bg-white"
              >
                {MOCK_DIVISIONS.map((d) => (
                  <option key={d.id} value={d.name}>
                    {d.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">
                Link Video / Slide Materi
              </label>
              <input
                type="url"
                placeholder="https://..."
                value={resourceUrl}
                onChange={(e) => setResourceUrl(e.target.value)}
                className="w-full px-3.5 py-2 border border-slate-300 rounded-lg text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">
                Deadline Tugas (Opsional)
              </label>
              <input
                type="date"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                className="w-full px-3.5 py-2 border border-slate-300 rounded-lg text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">
              Ringkasan Materi
            </label>
            <textarea
              rows={2}
              placeholder="Tuliskan penjelasan singkat atau instruksi tugas..."
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              className="w-full px-3.5 py-2 border border-slate-300 rounded-lg text-sm"
            />
          </div>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="px-4 py-2 text-sm text-slate-600 hover:bg-slate-100 rounded-lg"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-sm bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg"
            >
              Publikasikan Materi
            </button>
          </div>
        </form>
      )}

      {/* Filter Divisi */}
      <div className="flex items-center gap-2">
        <select
          value={selectedDivision}
          onChange={(e) => setSelectedDivision(e.target.value)}
          className="px-4 py-2 border border-slate-300 rounded-lg text-sm bg-white"
        >
          <option value="ALL">Semua Divisi</option>
          {MOCK_DIVISIONS.map((d) => (
            <option key={d.id} value={d.name}>
              {d.name}
            </option>
          ))}
        </select>

        {selectedDivision !== "ALL" && (
          <button
            onClick={() => setSelectedDivision("ALL")}
            className="px-3 py-2 border border-slate-300 text-slate-600 hover:bg-slate-100 rounded-lg text-sm font-medium transition"
          >
            Reset
          </button>
        )}
      </div>

      {/* Daftar Kartu Materi */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between space-y-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="px-2.5 py-1 bg-slate-100 text-slate-700 text-xs font-semibold rounded-full">
                    {item.division}
                  </span>
                  {item.hasAssignment && (
                    <span className="text-xs font-medium text-amber-700 bg-amber-50 px-2.5 py-1 rounded-full">
                      Deadline: {item.deadline}
                    </span>
                  )}
                </div>
                <h3 className="text-lg font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-500 mt-1">{item.summary}</p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <a
                  href={item.resourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm font-medium text-blue-600 hover:underline"
                >
                  Buka Tautan Materi →
                </a>
                <button
                  onClick={() => handleDelete(item.id, item.title)}
                  className="text-xs font-medium text-red-600 hover:underline"
                >
                  Hapus
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-slate-200 p-10 text-center text-sm text-slate-500">
          Belum ada materi untuk divisi ini.
        </div>
      )}
    </div>
  );
}
