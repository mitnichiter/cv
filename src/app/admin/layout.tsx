'use client';

import React, { useState, useEffect } from 'react';
import PasswordModal from '@/components/password-modal';
import Link from 'next/link';

const AdminLayout = ({ children }: { children: React.ReactNode }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // Check for a session token or some other authentication method
    const session = sessionStorage.getItem('isAdminAuthenticated');
    if (session) {
      setIsAuthenticated(true);
    }
  }, []);

  const handleUnlock = () => {
    sessionStorage.setItem('isAdminAuthenticated', 'true');
    setIsAuthenticated(true);
  };

  if (!isAuthenticated) {
    return <PasswordModal onUnlock={handleUnlock} />;
  }

  return (
    <div className="flex min-h-screen">
      <aside className="w-64 bg-gray-800 text-white p-4">
        <h1 className="text-2xl font-bold">Admin Panel</h1>
        <nav className="mt-8">
          <ul>
            <li><Link href="/admin/dashboard" className="block py-2">Dashboard</Link></li>
            <li><Link href="/admin/products" className="block py-2">Products</Link></li>
            <li><Link href="/admin/messages" className="block py-2">Messages</Link></li>
          </ul>
        </nav>
      </aside>
      <main className="flex-1 p-8">
        {children}
      </main>
    </div>
  );
};

export default AdminLayout;