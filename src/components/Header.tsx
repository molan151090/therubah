'use client';

import React from 'react';
import { useAuth } from '@/context/AuthContext';

export default function Header() {
  const { logout, user } = useAuth();

  return (
    <header className="flex h-16 items-center justify-between border-b bg-white px-8 shadow-sm">
      <div className="flex items-center space-x-4">
        <h2 className="text-lg font-semibold text-gray-800 capitalize">
          {user?.role} Dashboard
        </h2>
      </div>
      <div className="flex items-center space-x-4">
        <span className="text-sm text-gray-600">Selamat datang, {user?.name}</span>
        <button
          onClick={logout}
          aria-label="Logout from account"
          className="rounded-md bg-gray-100 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-200 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
        >
          Logout
        </button>
      </div>
    </header>
  );
}
