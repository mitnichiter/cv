'use client';

import React, { useState, useEffect } from 'react';
import ProductModal from '@/components/product-modal';

interface Product {
  id: number;
  name: string;
}

const ProductsAdminPage = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [whatsappMessage, setWhatsappMessage] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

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
      fetch('/api/admin/products', { headers: { 'Authorization': `Bearer ${token}` } })
        .then((res) => res.json())
        .then((data) => setProducts(data));

      fetch('/api/admin/whatsapp', { headers: { 'Authorization': `Bearer ${token}` } })
        .then((res) => res.json())
        .then((data) => setWhatsappMessage(data.message));
    }
  }, []);

  const handleDelete = async (id: number) => {
    await fetch(`/api/admin/products/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders(),
    });
    setProducts(products.filter((p) => p.id !== id));
  };

  const handleSaveMessage = async () => {
    await fetch('/api/admin/whatsapp', {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify({ message: whatsappMessage }),
    });
    alert('WhatsApp message updated successfully!');
  };

  const handleSaveProduct = async (product: Product) => {
    if (selectedProduct) {
      // Update existing product
      const response = await fetch(`/api/admin/products/${product.id}`, {
        method: 'PUT',
        headers: getAuthHeaders(),
        body: JSON.stringify(product),
      });
      const updatedProduct = await response.json();
      setProducts(products.map((p) => (p.id === product.id ? updatedProduct : p)));
    } else {
      // Add new product
      const response = await fetch('/api/admin/products', {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(product),
      });
      const newProduct = await response.json();
      setProducts([...products, newProduct]);
    }
    setSelectedProduct(null);
    setIsModalOpen(false);
  };

  const handleDuplicate = async (product: Product) => {
    const newProduct = { ...product, id: Date.now(), name: `${product.name} (Copy)` };
    const response = await fetch('/api/admin/products', {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(newProduct),
    });
    const duplicatedProduct = await response.json();
    setProducts([...products, duplicatedProduct]);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Product Management</h1>
        <button
          className="bg-primary text-white px-4 py-2 rounded"
          onClick={() => {
            setSelectedProduct(null);
            setIsModalOpen(true);
          }}
        >
          Add Product
        </button>
      </div>
      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-4">WhatsApp Message</h2>
        <textarea
          className="w-full p-2 border rounded"
          rows={4}
          placeholder="Enter the WhatsApp message text..."
          value={whatsappMessage}
          onChange={(e) => setWhatsappMessage(e.target.value)}
        ></textarea>
        <button className="bg-primary text-white px-4 py-2 rounded mt-2" onClick={handleSaveMessage}>
          Save Message
        </button>
      </div>
      <table className="w-full border-collapse">
        <thead>
          <tr>
            <th className="border p-2">Product Name</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id}>
              <td className="border p-2">{product.name}</td>
              <td className="border p-2">
                <button
                  className="bg-blue-500 text-white px-2 py-1 rounded mr-2"
                  onClick={() => {
                    setSelectedProduct(product);
                    setIsModalOpen(true);
                  }}
                >
                  Edit
                </button>
                <button
                  className="bg-red-500 text-white px-2 py-1 rounded mr-2"
                  onClick={() => handleDelete(product.id)}
                >
                  Delete
                </button>
                <button
                  className="bg-gray-500 text-white px-2 py-1 rounded"
                  onClick={() => handleDuplicate(product)}
                >
                  Duplicate
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {isModalOpen && (
        <ProductModal
          product={selectedProduct}
          onClose={() => {
            setSelectedProduct(null);
            setIsModalOpen(false);
          }}
          onSave={handleSaveProduct}
        />
      )}
    </div>
  );
};

export default ProductsAdminPage;