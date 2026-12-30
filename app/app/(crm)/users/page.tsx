'use client';

import React, { useState } from 'react';
import { CrmUser, MOCK_USERS, UserRole } from '../_data/mock-crm';

export default function UsersManagementPage() {
  const [users, setUsers] = useState<CrmUser[]>(MOCK_USERS);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState<'ALL' | UserRole>('ALL');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleRoleChange = (userId: string, userName: string, newRole: UserRole) => {
    setUsers((prev) =>
      prev.map((user) => (user.id === userId ? { ...user, role: newRole } : user))
    );
    setToastMessage(`Role ${userName} berhasil diubah menjadi ${newRole}`);
    setTimeout(() => setToastMessage(null), 3000);
  };

 const handleResetFilter = () => {
    setSearch('');
    setRoleFilter('ALL');
  };

  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase());
    const matchesRole = roleFilter === 'ALL' || user.role === roleFilter;
    return matchesSearch && matchesRole;
  });

      const isFiltered = search.trim() !== '' || roleFilter !== 'ALL';

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Manajemen Anggota</h2>
        <p className="text-sm text-slate-500 mt-1">
          Kelola daftar peserta komunitas dan atur hak akses (Member, Mentor, atau Admin).
        </p>
      </div>

        {/* Notifikasi Feedback */}
      {toastMessage && (
        <div className="px-4 py-3 bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm font-medium rounded-lg">
          {toastMessage}
        </div>
      )}
          {/* Filter & Pencarian */}
      <div className="flex flex-col sm:flex-row gap-3 justify-between">
        <input
          type="text"
          placeholder="Cari nama atau email anggota..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="px-4 py-2 border border-slate-300 rounded-lg text-sm bg-white w-full sm:w-80 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
<div className="flex gap-2">
          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value as 'ALL' | UserRole)}
            className="px-4 py-2 border border-slate-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="ALL">Semua Role</option>
            <option value="MEMBER">Member</option>
            <option value="MENTOR">Mentor</option>
            <option value="ADMIN">Admin</option>
          </select>

          {isFiltered && (
            <button
              onClick={handleResetFilter}
              className="px-3 py-2 border border-slate-300 text-slate-600 hover:bg-slate-100 rounded-lg text-sm font-medium transition"
            >
              Reset
            </button>
          )}
        </div>
      </div>
         {/* Tabel Daftar Anggota */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-x-auto">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-slate-600">
              <th className="py-3.5 px-6 font-medium">Nama Lengkap</th>
              <th className="py-3.5 px-6 font-medium">Email (Google OAuth)</th>
              <th className="py-3.5 px-6 font-medium">Divisi</th>
              <th className="py-3.5 px-6 font-medium">Role Saat Ini</th>
              <th className="py-3.5 px-6 font-medium">Ubah Hak Akses</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {filteredUsers.length > 0 ? (
              filteredUsers.map((user) => (
                <tr key={user.id} className="hover:bg-slate-50">
                  <td className="py-3.5 px-6 font-medium text-slate-900">
                    {user.name}
                    <span className="block text-xs text-slate-400 font-normal">@{user.username}</span>
                  </td>
                  <td className="py-3.5 px-6 text-slate-600">{user.email}</td>
                  <td className="py-3.5 px-6 text-slate-600">{user.division}</td>
                  <td className="py-3.5 px-6">
                    <span
                      className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                        user.role === 'ADMIN'
                          ? 'bg-purple-100 text-purple-700'
                          : user.role === 'MENTOR'
                          ? 'bg-emerald-100 text-emerald-700'
                          : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {user.role}
                    </span>
                  </td>
                  <td className="py-3.5 px-6">
                    <select
                      value={user.role}
                      onChange={(e) => handleRoleChange(user.id, user.name, e.target.value as UserRole)}
                      className="px-3 py-1.5 border border-slate-300 rounded-md text-xs bg-white font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="MEMBER">MEMBER</option>
                      <option value="MENTOR">MENTOR</option>
                      <option value="ADMIN">ADMIN</option>
                    </select>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="py-10 px-6 text-center text-slate-500">
                  Tidak ada anggota yang cocok dengan pencarian atau filter.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}