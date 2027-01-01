"use client";

import React, { useState } from "react";
import { CrmSubmission, MOCK_SUBMISSIONS } from "../_data/mock-crm";

export default function SubmissionsReviewPage() {
  const [submissions, setSubmissions] =
    useState<CrmSubmission[]>(MOCK_SUBMISSIONS);
  const [statusFilter, setStatusFilter] = useState<
    "ALL" | "PENDING" | "VALID" | "REVISION"
  >("ALL");
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleUpdateStatus = (
    id: string,
    studentName: string,
    newStatus: "VALID" | "REVISION",
  ) => {
    setSubmissions((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status: newStatus } : item,
      ),
    );
    const label = newStatus === "VALID" ? "Valid / Diterima" : "Perlu Revisi";
    showToast(`Status tugas ${studentName} diubah menjadi ${label}.`);
  };

  const filtered = submissions.filter(
    (s) => statusFilter === "ALL" || s.status === statusFilter,
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Review Tugas Peserta
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Periksa tautan tugas yang dikirimkan peserta dan tentukan status
            validasinya.
          </p>
        </div>

        <div className="flex gap-2">
          <select
            value={statusFilter}
            onChange={(e) =>
              setStatusFilter(
                e.target.value as "ALL" | "PENDING" | "VALID" | "REVISION",
              )
            }
            className="px-4 py-2 border border-slate-300 rounded-lg text-sm bg-white"
          >
            <option value="ALL">Semua Status</option>
            <option value="PENDING">Menunggu Review</option>
            <option value="VALID">Valid / Diterima</option>
            <option value="REVISION">Perlu Revisi</option>
          </select>

          {statusFilter !== "ALL" && (
            <button
              onClick={() => setStatusFilter("ALL")}
              className="px-3 py-2 border border-slate-300 text-slate-600 hover:bg-slate-100 rounded-lg text-sm font-medium transition"
            >
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Notifikasi Feedback */}
      {toastMessage && (
        <div className="px-4 py-3 bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm font-medium rounded-lg">
          {toastMessage}
        </div>
      )}

      {/* Tabel Pengumpulan Tugas */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-x-auto">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-slate-600">
              <th className="py-3.5 px-6 font-medium">Peserta & Divisi</th>
              <th className="py-3.5 px-6 font-medium">Materi / Tugas</th>
              <th className="py-3.5 px-6 font-medium">Tautan Tugas</th>
              <th className="py-3.5 px-6 font-medium">Status</th>
              <th className="py-3.5 px-6 font-medium">Aksi Review</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {filtered.length > 0 ? (
              filtered.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50">
                  <td className="py-3.5 px-6">
                    <div className="font-medium text-slate-900">{item.studentName}</div>
                    <div className="text-xs text-slate-500">{item.division}</div>
                  </td>
                <td className="py-3.5 px-6">
                    <div className="text-slate-900">{item.materialTitle}</div>
                    <div className="text-xs text-slate-400">Dikirim: {item.submittedAt}</div>
                  </td>
                  <td className="py-3.5 px-6">
                    <a
                      href={item.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-blue-600 hover:underline font-medium"
                    >
                   Lihat Tautan ↗
                    </a>
                  </td>
                  <td className="py-3.5 px-6">
                    <span
                      className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                        item.status === 'VALID'
                          ? 'bg-emerald-100 text-emerald-700'
                          : item.status === 'REVISION'
                          ? 'bg-red-100 text-red-700'
                          : 'bg-amber-100 text-amber-700'
                      }`}
                    >
                   {item.status === 'VALID'
                        ? 'Valid'
                        : item.status === 'REVISION'
                        ? 'Perlu Revisi'
                        : 'Menunggu Review'}
                    </span>
                  </td>
               <td className="py-3.5 px-6">
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleUpdateStatus(item.id, item.studentName, 'VALID')}
                        className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-medium rounded-md transition"
                      >
                      Terima
                      </button>
                      <button
                        onClick={() => handleUpdateStatus(item.id, item.studentName, 'REVISION')}
                        className="px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white text-xs font-medium rounded-md transition"
                      >
                      Revisi
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="py-10 px-6 text-center text-slate-500">
                  Belum ada tugas peserta pada status ini.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
