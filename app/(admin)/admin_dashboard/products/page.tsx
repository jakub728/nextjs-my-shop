import dbConnect from "@/lib/dbConnect";
import { ProductInterface } from "@/types/type";
import Product from "@/lib/models/productSchema";
import Link from "next/link";
import { redirect } from "next/navigation";

export default async function AdminProducts() {
  await dbConnect();

  const productsRaw = await Product.find({}).sort({ createdAt: -1 }).lean();

  const products = productsRaw.map((p: any) => ({
    ...p,
    id: p._id.toString(),
  }));

  return (
    <div className="w-full h-full mx-auto bg-white text-black">
      <div className="flex justify-between align-center gap-2 p-1 border-b ">
        <p className="text-2xl font-bold">Produkty</p>
        <Link
          href="/admin_dashboard/products/add"
          className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
        >
          Dodaj Produkt
        </Link>
      </div>

      {products.map((product: ProductInterface) => (
        <div
          key={product.id ? product.id : Math.random().toString()}
          className="border p-4 mb-4 m-w-[1200px] mx-auto w-full bg-black"
        >
          <h2 className="text-lg font-bold">{product.name}</h2>
          <p className="text-gray-600">{product.description}</p>
          <p className="text-xl font-bold">${product.price.toFixed(2)}</p>
          <p className="text-sm text-gray-500">Stock: {product.stock}</p>
          <p className="text-sm text-gray-500">Category: {product.category}</p>
          <div className="flex space-x-2 mt-2">
            <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
              Edytuj
            </button>
            <button className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600">
              Usuń
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
