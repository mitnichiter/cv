'use client';

import React, { useState } from 'react';
import { LockKeyhole } from 'lucide-react';

interface PasswordModalProps {
  onUnlock: () => void;
}

const PasswordModal: React.FC<PasswordModalProps> = ({ onUnlock }) => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const response = await fetch('/api/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ password }),
    });

    if (response.ok) {
      const { token } = await response.json();
      sessionStorage.setItem('admin-token', token);
      onUnlock();
    } else {
      setError('Incorrect password');
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center">
      <div className="bg-white p-8 rounded-lg w-full max-w-sm text-center">
        <div className="flex justify-center mb-4">
          <LockKeyhole size={48} />
        </div>
        <h2 className="text-2xl font-bold mb-4">Admin Access</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <input
              type="password"
              className="w-full p-2 border rounded"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          {error && <p className="text-red-500 mb-4">{error}</p>}
          <button type="submit" className="bg-primary text-white px-4 py-2 rounded w-full">
            Unlock
          </button>
        </form>
      </div>
    </div>
  );
};

export default PasswordModal;