'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function CrmLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [activeRole, setActiveRole] = useState<'ADMIN' | 'MENTOR'>('ADMIN');

  const menus = [
    { name: 'Ringkasan Dashboard', href: '/dashboard', roles: ['ADMIN', 'MENTOR'] },
    { name: 'Manajemen Anggota', href: '/users', roles: ['ADMIN'] },
    { name: 'Manajemen Divisi', href: '/divisions', roles: ['ADMIN'] },
    { name: 'Materi & Tugas', href: '/materials', roles: ['ADMIN', 'MENTOR'] },
    { name: 'Review Tugas Peserta', href: '/submissions', roles: ['ADMIN', 'MENTOR'] },
  ];

 const visibleMenus = menus.filter((menu) => menu.roles.includes(activeRole));

  return (
    <div
      className="crm-theme min-h-screen flex bg-[#111827] text-[#F9FAFB]"
      style={
        {
          '--font-crm-heading': '"Special Gothic Expanded One", sans-serif',
          '--font-crm-body': '"Special Gothic", sans-serif',
          '--color-background': '#111827',
          '--color-surface': '#1F2937',
          '--color-text': '#F9FAFB',
          '--color-accent': '#10B981',
          fontFamily: 'var(--font-crm-body)',
        } as React.CSSProperties
      }
    >
      {/* Load Special Gothic Expanded One & Special Gothic */}
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Special+Gothic+Expanded+One&family=Special+Gothic:wght@400;500;600;700&display=swap"
      />

      {/* Sidebar */}
      <aside className="w-64 bg-[#0B101B] border-r border-slate-800 text-[#F9FAFB] flex flex-col justify-between p-5">
        <div>
          <div className="mb-8">
            <h1
              className="text-xl font-bold tracking-tight text-[#F9FAFB]"
              style={{ fontFamily: 'var(--font-crm-heading)' }}
            >
              DevCom Portal
            </h1>
            <p className="text-xs text-slate-400 mt-1">CRM &amp; Mentor Management</p>
          </div>

          <nav className="space-y-1.5">
            {visibleMenus.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`block px-3.5 py-2.5 rounded-lg text-sm font-medium transition ${
                    isActive
                      ? 'bg-[#10B981] text-[#111827] font-semibold'
                      : 'text-slate-300 hover:bg-[#1F2937] hover:text-[#F9FAFB]'
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Simulasi Switch Role (Sementara untuk Testing UI) */}
        <div className="pt-4 border-t border-slate-800">
          <p className="text-xs text-slate-400 mb-2">Simulasi Tampilan Role:</p>
          <div className="grid grid-cols-2 gap-1.5 bg-[#1F2937] p-1 rounded-lg">
            <button
              type="button"
              onClick={() => setActiveRole('ADMIN')}
              className={`text-xs py-1.5 rounded font-semibold transition ${
                activeRole === 'ADMIN'
                  ? 'bg-[#10B981] text-[#111827]'
                  : 'text-slate-300 hover:text-[#F9FAFB]'
              }`}
            >
             Admin
            </button>
            <button
              type="button"
              onClick={() => setActiveRole('MENTOR')}
              className={`text-xs py-1.5 rounded font-semibold transition ${
                activeRole === 'MENTOR'
                  ? 'bg-[#10B981] text-[#111827]'
                  : 'text-slate-300 hover:text-[#F9FAFB]'
              }`}
            >
              Mentor
            </button>
          </div>
        </div>
      </aside>

      {/* Konten Utama */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-[#111827]/95 border-b border-slate-800 px-8 flex items-center justify-between">
          <span className="text-sm font-medium text-slate-300">
            Mode Akses:{' '}
            <strong className="text-[#10B981] font-semibold">{activeRole}</strong>
          </span>
          <div className="text-sm text-slate-400">Halo, Pengurus DevCom</div>
        </header>

        <main className="p-8 flex-1 [&_.crm-heading]:font-[family-name:var(--font-crm-heading)]">
          {children}
        </main>
      </div>
    </div>
  );
}