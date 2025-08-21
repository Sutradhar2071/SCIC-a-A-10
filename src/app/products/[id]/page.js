"use client";

import { products } from "@/data/products";
import * as React from "react";

export default function ProductDetails({ params }) {
  // React.use() দিয়ে params unwrap
  const unwrappedParams = React.use(params);
  const productId = parseInt(unwrappedParams.id);
  const product = products.find((p) => p.id === productId);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h2 className="text-2xl font-bold text-red-600">Product Not Found</h2>
      </div>
    );
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100 py-12 px-6">
      <div className="max-w-lg w-full border rounded-lg shadow-lg p-8 bg-white">
        <h1 className="text-3xl font-bold mb-4">{product.name}</h1>
        <p className="text-gray-700 mb-2">{product.description}</p>
        <p className="text-lg font-semibold text-blue-600 mb-6">${product.price}</p>
        <button
          onClick={() => history.back()}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Go Back
        </button>
      </div>
    </main>
  );
}
