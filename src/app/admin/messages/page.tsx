'use client';

import React, { useState, useEffect } from 'react';

interface Message {
  id: number;
  name: string;
  email: string;
  message: string;
}

const MessagesAdminPage = () => {
  const [messages, setMessages] = useState<Message[]>([]);

  const getAuthHeaders = () => {
    const token = sessionStorage.getItem('admin-token');
    return {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    };
  };

  useEffect(() => {
    const token = sessionStorage.getItem('admin-token');
    if (token) {
      fetch('/api/admin/messages', { headers: { 'Authorization': `Bearer ${token}` } })
        .then((res) => res.json())
        .then((data) => setMessages(data));
    }
  }, []);

  const handleDelete = async (id: number) => {
    await fetch(`/api/admin/messages/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders(),
    });
    setMessages(messages.filter((m) => m.id !== id));
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Contact Messages</h1>
      <table className="w-full border-collapse">
        <thead>
          <tr>
            <th className="border p-2">Name</th>
            <th className="border p-2">Email</th>
            <th className="border p-2">Message</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {messages.map((message) => (
            <tr key={message.id}>
              <td className="border p-2">{message.name}</td>
              <td className="border p-2">{message.email}</td>
              <td className="border p-2">{message.message}</td>
              <td className="border p-2">
                <button
                  className="bg-red-500 text-white px-2 py-1 rounded"
                  onClick={() => handleDelete(message.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default MessagesAdminPage;