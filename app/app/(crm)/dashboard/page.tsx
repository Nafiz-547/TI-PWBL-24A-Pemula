import React from 'react';
import { MOCK_DIVISIONS, MOCK_SUBMISSIONS, MOCK_USERS } from '../_data/mock-crm';

export default function CrmDashboardPage() {
  const pendingCount = MOCK_SUBMISSIONS.filter((s) => s.status === 'PENDING').length;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Ringkasan Komunitas DevCom</h2>
        <p className="text-sm text-slate-500 mt-1">
          Pantau perkembangan anggota, divisi belajar, dan status pengumpulan tugas.
        </p>
      </div>

      {/* Kartu Statistik */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-sm font-medium text-slate-500">Total Anggota Terdaftar</p>
          <p className="text-3xl font-bold text-slate-900 mt-2">{MOCK_USERS.length}</p>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-sm font-medium text-slate-500">Divisi Belajar Aktif</p>
          <p className="text-3xl font-bold text-slate-900 mt-2">{MOCK_DIVISIONS.length}</p>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-sm font-medium text-slate-500">Tugas Menunggu Review</p>
          <p className="text-3xl font-bold text-amber-600 mt-2">{pendingCount}</p>
        </div>
      </div>

      {/* Tabel Pengumpulan Tugas Terbaru */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200">
          <h3 className="font-semibold text-slate-900">Pengumpulan Tugas Terbaru</h3>
        </div>
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-slate-600">
              <th className="py-3 px-6 font-medium">Nama Peserta</th>
              <th className="py-3 px-6 font-medium">Divisi</th>
              <th className="py-3 px-6 font-medium">Materi</th>
              <th className="py-3 px-6 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {MOCK_SUBMISSIONS.map((item) => (
              <tr key={item.id} className="hover:bg-slate-50">
                <td className="py-3.5 px-6 font-medium">{item.studentName}</td>
                <td className="py-3.5 px-6 text-slate-600">{item.division}</td>
                <td className="py-3.5 px-6 text-slate-600">{item.materialTitle}</td>
                <td className="py-3.5 px-6">
                  <span
                    className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                      item.status === 'VALID'
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'bg-amber-100 text-amber-700'
                    }`}
                  >
                    {item.status === 'VALID' ? 'Valid' : 'Menunggu Review'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}