"use client";

import { products } from "@/data/products";
import Link from "next/link";

export default function ProductsPage() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">All Products</h1>
      <ul className="space-y-4">
        {products.map((p) => (
          <li key={p.id} className="border p-4 rounded">
            <h2 className="font-semibold">{p.name}</h2>
            <p>{p.description}</p>
            <p>Price: ${p.price}</p>
            <Link
              href={`/products/${p.id}`}
              className="text-blue-600 hover:underline"
            >
              View Details
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
