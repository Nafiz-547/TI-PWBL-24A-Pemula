"use client";

import React, { useState } from "react";
import { CrmDivision, MOCK_DIVISIONS, MOCK_USERS } from "../_data/mock-crm";

export default function DivisionsManagementPage() {
  const [divisions, setDivisions] = useState<CrmDivision[]>(MOCK_DIVISIONS);
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [mentorName, setMentorName] = useState("Belum Ditentukan");
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const mentorList = MOCK_USERS.filter(
    (u) => u.role === "MENTOR" || u.role === "ADMIN",
  );

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleAddDivision = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const newDivision: CrmDivision = {
      id: `d-${Date.now()}`,
      name,
      description: description || "Deskripsi divisi belum ditambahkan.",
      mentorName,
      memberCount: 0,
    };

    setDivisions((prev) => [newDivision, ...prev]);
    showToast(`Divisi "${name}" berhasil ditambahkan.`);
    setName("");
    setDescription("");
    setMentorName("Belum Ditentukan");
    setShowForm(false);
  };

  const handleAssignMentor = (
    divisionId: string,
    divisionName: string,
    newMentor: string,
  ) => {
    setDivisions((prev) =>
      prev.map((div) =>
        div.id === divisionId ? { ...div, mentorName: newMentor } : div,
      ),
    );
    showToast(
      `Mentor untuk divisi "${divisionName}" diubah menjadi ${newMentor}.`,
    );
  };

  const handleDelete = (divisionId: string, divisionName: string) => {
    const confirmed = window.confirm(
      `Yakin ingin menghapus divisi "${divisionName}"?`,
    );
    if (!confirmed) return;

    setDivisions((prev) => prev.filter((div) => div.id !== divisionId));
    showToast(`Divisi "${divisionName}" telah dihapus.`);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Manajemen Divisi
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Atur daftar divisi belajar di DevCom dan tetapkan mentor penanggung
            jawab.
          </p>
        </div>

        <button
          onClick={() => setShowForm(!showForm)}
          className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition"
        >
          {showForm ? "Tutup Form" : "+ Tambah Divisi Baru"}
        </button>
      </div>

      {/* Notifikasi Feedback */}
      {toastMessage && (
        <div className="px-4 py-3 bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm font-medium rounded-lg">
          {toastMessage}
        </div>
      )}

      {/* Form Tambah Divisi */}
      {showForm && (
        <form
          onSubmit={handleAddDivision}
          className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4"
        >
          <h3 className="font-semibold text-slate-900">Tambah Divisi Baru</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">
                Nama Divisi
              </label>
              <input
                type="text"
                required
                placeholder="Contoh: Mobile Development"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3.5 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">
                Mentor Penanggung Jawab
              </label>
              <select
                value={mentorName}
                onChange={(e) => setMentorName(e.target.value)}
                className="w-full px-3.5 py-2 border border-slate-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="Belum Ditentukan">Belum Ditentukan</option>
                {mentorList.map((m) => (
                  <option key={m.id} value={m.name}>
                    {m.name} ({m.role})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">
              Deskripsi Singkat
            </label>
            <textarea
              rows={2}
              placeholder="Jelaskan fokus belajar pada divisi ini..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3.5 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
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
              Simpan Divisi
            </button>
          </div>
        </form>
      )}

      {/* Grid Kartu Divisi */}
      {divisions.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {divisions.map((div) => (
            <div
              key={div.id}
              className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between space-y-4"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-lg font-bold text-slate-900">
                    {div.name}
                  </h3>
                  <span className="px-2.5 py-1 bg-blue-50 text-blue-700 text-xs font-semibold rounded-full whitespace-nowrap">
                    {div.memberCount} Member
                  </span>
                </div>
                <p className="text-sm text-slate-500 mt-2">{div.description}</p>
              </div>

              <div className="pt-4 border-t border-slate-100 space-y-3">
                <div>
                  <label className="block text-xs text-slate-500 mb-1">
                    Mentor Divisi:
                  </label>
                  <select
                    value={div.mentorName}
                    onChange={(e) =>
                      handleAssignMentor(div.id, div.name, e.target.value)
                    }
                    className="w-full px-3 py-1.5 border border-slate-300 rounded-md text-xs bg-white font-medium text-slate-700"
                  >
                    <option value="Belum Ditentukan">Belum Ditentukan</option>
                    {mentorList.map((m) => (
                      <option key={m.id} value={m.name}>
                        {m.name}
                      </option>
                    ))}
                    {div.mentorName !== "Belum Ditentukan" &&
                      !mentorList.some((m) => m.name === div.mentorName) && (
                        <option value={div.mentorName}>{div.mentorName}</option>
                      )}
                  </select>
                </div>

                <button
                  onClick={() => handleDelete(div.id, div.name)}
                  className="text-xs text-red-600 hover:underline font-medium"
                >
                  Hapus Divisi
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-slate-200 p-10 text-center text-sm text-slate-500">
          Belum ada divisi yang terdaftar. Klik tombol{" "}
          <strong>+ Tambah Divisi Baru</strong> untuk menambahkan.
        </div>
      )}
    </div>
  );
}
