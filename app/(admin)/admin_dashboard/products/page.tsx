import dbConnect from "@/lib/dbConnect";
import { ProductInterface } from "@/types/type";
import Product from "@/lib/models/productSchema";
import Link from "next/link";
import Sort from "./components/sortProduct";
import DeleteProduct from "./components/deleteProduct";

interface Props {
  searchParams: Promise<{ sort?: string; query?: string }>;
}

export default async function AdminProducts({ searchParams }: Props) {
  await dbConnect();

  const { sort, query } = await searchParams;
  const filter = query ? { name: { $regex: query, $options: "i" } } : {};
  let sortOption: any = { createdAt: -1 };
  if (sort === "newest") sortOption = { createdAt: -1 };
  if (sort === "price_asc") sortOption = { price: 1 };
  if (sort === "price_desc") sortOption = { price: -1 };
  if (sort === "name_asc") sortOption = { name: 1 };

  const productsRaw = await Product.find(filter).sort(sortOption);
  const products = productsRaw.map((p: any) => ({
    ...p._doc,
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
      <Sort />
      {products.map((product: ProductInterface) => (
        <div
          key={product.id ? product.id : Math.random().toString()}
          className="relative border p-4 mb-4 m-w-[1200px] mx-auto w-full "
        >
          <h2 className="text-lg font-bold">{product.name}</h2>
          <p className="text-gray-600">{product.description}</p>
          <p className="text-xl font-bold">{product.price.toFixed(2)} zł</p>
          <p className="text-sm text-gray-500">Ilość: {product.stock}</p>
          <p className="text-sm text-gray-500">Kategoria: {product.category}</p>
          <div className="flex flex-row flex-start gap-2">
            {product.imageUrl.map((element, index) => (
              <img
                key={index}
                src={element}
                alt={product.name}
                className="w-32 h-32 object-cover mt-2"
              />
            ))}
          </div>
          <div className="absolute top-4 right-4 flex flex-col align-center gap-5">
            <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
              Edytuj
            </button>
            <DeleteProduct id={product.id} />
          </div>
        </div>
      ))}
    </div>
  );
}
