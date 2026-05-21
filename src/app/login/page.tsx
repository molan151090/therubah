'use client';

import React from 'react';
import { useAuth, UserRole } from '@/context/AuthContext';

export default function LoginPage() {
  const { login } = useAuth();

  const handleLogin = (role: UserRole) => {
    login(role);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <div className="w-full max-w-md space-y-8 rounded-xl bg-white p-10 shadow-lg">
        <div className="text-center">
          <h2 className="mt-6 text-3xl font-extrabold text-gray-900">Sign in to Dashboard</h2>
          <p className="mt-2 text-sm text-gray-600">Pilih peran untuk masuk</p>
        </div>
        <div className="mt-8 space-y-4">
          <button
            onClick={() => handleLogin('superadmin')}
            className="flex w-full justify-center rounded-md border border-transparent bg-indigo-600 py-3 px-4 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-colors"
          >
            Masuk sebagai Superadmin
          </button>
          <button
            onClick={() => handleLogin('admin')}
            className="flex w-full justify-center rounded-md border border-transparent bg-emerald-600 py-3 px-4 text-sm font-medium text-white shadow-sm hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 transition-colors"
          >
            Masuk sebagai Admin
          </button>
          <button
            onClick={() => handleLogin('user')}
            className="flex w-full justify-center rounded-md border border-transparent bg-blue-600 py-3 px-4 text-sm font-medium text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
          >
            Masuk sebagai User
          </button>
        </div>
        <div className="mt-6 text-center text-xs text-gray-400">
          Mock Authentication - Pilih peran di atas untuk mensimulasikan login.
        </div>
      </div>
    </div>
  );
}
