import { addProduct } from "../productActions";
import ImageUpload from "../components/imageUpload";
import Link from "next/link";
import { Categories } from "@/types/type";

export default function Add() {
  return (
    <div className="p-4 bg-white w-[800px] mx-auto mt-4 rounded shadow">
      <form action={addProduct} className="p-4">
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2">
            Nazwa
          </label>
          <input
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            name="name"
            required
            type="text"
            placeholder="Nazwa produktu"
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2">
            Kategoria
          </label>
          <select
            id="categories"
            name="category"
            required
            className="mt-2 shadow appearance-none border text-black rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
          >
            {Categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
        <ImageUpload />

        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2">
            Opis
          </label>
          <textarea
            className="shadow appearance-none border rounded w-full h-100 py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            name="description"
            placeholder="Opis produktu"
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2">
            Cena
          </label>
          <input
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            name="price"
            required
            type="number"
            step="0.01"
            placeholder="Cena produktu"
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2">
            Stan magazynowy
          </label>
          <input
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            name="stock"
            type="number"
            placeholder="Stan magazynowy"
          />
        </div>
        <div className="flex items-center justify-between">
          <Link
            href="/admin_dashboard/products"
            className="text-white bg-red-500 hover:bg-red-600 px-4 py-2 rounded"
          >
            Anuluj
          </Link>
          <button
            type="submit"
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Dodaj Produkt
          </button>
        </div>
      </form>
    </div>
  );
}
