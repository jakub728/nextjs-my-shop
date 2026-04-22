"use client";
import { useTransition } from "react";
import { deleteProduct } from "../productActions";

export default function DeleteProduct({ id }: { id: string | undefined }) {
  const [isPending, startTransition] = useTransition();

  const handleDelete = () => {
    if (!id) return;

    if (confirm("Czy na pewno chcesz usunąć ten produkt?")) {
      startTransition(async () => {
        await deleteProduct(id);
      });
    }
  };

  return (
    <button
      onClick={handleDelete}
      className={`${
        isPending ? "bg-gray-400" : "bg-red-500 hover:bg-red-600"
      } text-white px-4 py-2 rounded transition-colors`}
    >
      {isPending ? "Usuwanie..." : "Usuń"}
    </button>
  );
}
