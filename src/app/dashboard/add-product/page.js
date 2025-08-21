"use client";

import ProtectedPage from "@/components/ProtectedPage";
import AddProductForm from "@/components/AddProductForm";

export default function AddProductPage() {
  return (
    <ProtectedPage>
      <AddProductForm />
    </ProtectedPage>
  );
}
