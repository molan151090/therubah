'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';

export default function Sidebar() {
  const pathname = usePathname();
  const { user } = useAuth();

  const menuItems = [
    { name: 'Ringkasan', href: '/', roles: ['superadmin', 'admin', 'user'] },
    { name: 'Manajemen Pengguna', href: '/users', roles: ['superadmin'] },
    { name: 'Laporan Admin', href: '/reports', roles: ['superadmin', 'admin'] },
    { name: 'Pengaturan', href: '/settings', roles: ['superadmin', 'admin', 'user'] },
  ];

  const filteredMenu = menuItems.filter(item =>
    user && item.roles.includes(user.role as string)
  );

  return (
    <div className="flex h-full w-64 flex-col bg-gray-900 text-white">
      <div className="flex h-16 items-center justify-center border-b border-gray-800">
        <Link
          href="/"
          className="flex items-center rounded-md px-2 py-1 transition-colors focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
          aria-label="Therubah Home"
        >
          <span className="text-xl font-bold tracking-wider">THERUBAH</span>
        </Link>
      </div>
      <nav className="flex-1 space-y-1 px-2 py-4" aria-label="Main Navigation">
        {filteredMenu.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              aria-current={isActive ? 'page' : undefined}
              className={`group flex items-center rounded-md px-3 py-2 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none ${
                isActive
                  ? 'bg-gray-800 text-white'
                  : 'text-gray-400 hover:bg-gray-800 hover:text-white'
              }`}
            >
              {item.name}
            </Link>
          );
        })}
      </nav>
      <div className="border-t border-gray-800 p-4">
        <div className="flex items-center">
          <div className="ml-3">
            <p className="text-sm font-medium text-white">{user?.name}</p>
            <p className="text-xs font-medium text-gray-400 capitalize">{user?.role}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
