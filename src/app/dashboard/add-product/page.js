"use client";

import { useState } from "react";
import ProtectedPage from "@/components/ProtectedPage";
import Swal from "sweetalert2";

export default function AddProductPage() {
  const [form, setForm] = useState({ name: "", price: "", description: "" });
  const [productsList, setProductsList] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const newProduct = { ...form, id: Date.now().toString() };
    setProductsList([...productsList, newProduct]);

    // SweetAlert2
    Swal.fire({
      icon: "success",
      title: "Product Added!",
      text: `${form.name} added successfully`,
      showConfirmButton: false,
      timer: 1500,
    });

    setForm({ name: "", price: "", description: "" });
  };

  return (
    <ProtectedPage>
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-4">Add Product (Mock)</h1>
        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            type="text"
            placeholder="Product Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="border p-2 w-full"
            required
          />
          <input
            type="number"
            placeholder="Price"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
            className="border p-2 w-full"
            required
          />
          <textarea
            placeholder="Description"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="border p-2 w-full"
          />
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            Add Product
          </button>
        </form>

        {/* Show added products temporarily */}
        <ul className="mt-6 space-y-2">
          {productsList.map((p) => (
            <li key={p.id} className="border p-2 rounded">
              {p.name} - ${p.price}
            </li>
          ))}
        </ul>
      </div>
    </ProtectedPage>
  );
}
