'use client';

import React, { useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';

export default function DashboardHome() {
  const { user, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !user) {
      router.push('/login');
    }
  }, [user, isLoading, router]);

  if (isLoading || !user) {
    return null;
  }

  const stats = [
    { name: 'Total Pengguna', value: '1,234', change: '+12%', changeType: 'increase' },
    { name: 'Pendapatan', value: 'Rp 12.345.000', change: '+5%', changeType: 'increase' },
    { name: 'Sesi Aktif', value: '456', change: '-2%', changeType: 'decrease' },
    { name: 'Tingkat Konversi', value: '3.2%', change: '+1.1%', changeType: 'increase' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Ringkasan Dashboard</h1>
        <span className="inline-flex items-center rounded-full bg-blue-100 px-3 py-0.5 text-sm font-medium text-blue-800">
          Peran: {user.role}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.name}
            className="overflow-hidden rounded-lg bg-white px-4 py-5 shadow sm:p-6"
          >
            <dt className="truncate text-sm font-medium text-gray-500">{stat.name}</dt>
            <dd className="mt-1 flex items-baseline justify-between md:block lg:flex">
              <div className="flex items-baseline text-2xl font-semibold text-indigo-600">
                {stat.value}
              </div>
              <div
                className={`inline-flex items-baseline rounded-full px-2.5 py-0.5 text-sm font-medium md:mt-2 lg:mt-0 ${
                  stat.changeType === 'increase' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                }`}
                aria-label={`${stat.changeType === 'increase' ? 'Peningkatan' : 'Penurunan'} sebesar ${stat.change}`}
              >
                {stat.change}
              </div>
            </dd>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div className="rounded-lg bg-white p-6 shadow">
          <h3 className="text-lg font-medium text-gray-900">Aktivitas Terbaru</h3>
          <div className="mt-4 space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center space-x-4 border-b border-gray-100 pb-4">
                <div className="h-10 w-10 rounded-full bg-gray-200" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">Pengguna Baru Terdaftar</p>
                  <p className="text-sm text-gray-500">2 menit yang lalu</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-lg bg-white p-6 shadow">
          <h3 className="text-lg font-medium text-gray-900">Status Sistem</h3>
          <div className="mt-4 grid grid-cols-2 gap-4">
            <div className="rounded-md bg-gray-50 p-4">
              <p className="text-sm text-gray-500">Server</p>
              <div className="flex items-center space-x-2 mt-1">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500"></span>
                </span>
                <p className="text-lg font-semibold text-green-600 leading-none">Online</p>
              </div>
            </div>
            <div className="rounded-md bg-gray-50 p-4">
              <p className="text-sm text-gray-500">Database</p>
              <div className="flex items-center space-x-2 mt-1">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500"></span>
                </span>
                <p className="text-lg font-semibold text-green-600 leading-none">Stabil</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {user.role === 'superadmin' && (
        <div className="rounded-lg border-2 border-dashed border-indigo-200 bg-indigo-50 p-6">
          <h3 className="text-lg font-medium text-indigo-900">Panel Khusus Superadmin</h3>
          <p className="mt-2 text-indigo-700">Anda memiliki akses penuh ke pengaturan sistem tingkat tinggi.</p>
          <button className="mt-4 rounded-md bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700 transition-colors focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 focus-visible:outline-none">
            Konfigurasi Sistem
          </button>
        </div>
      )}
    </div>
  );
}
