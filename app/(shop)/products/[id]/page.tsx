import { MOCK_PRODUCTS } from "@/types/mock";
import ImageSlider from "../components/Slider";
import AddToCartButton from "../components/AddToCartButton";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function ProductPage({ params }: PageProps) {
  const { id } = await params;

  const product = MOCK_PRODUCTS.find((p) => p.id === id.trim());

  if (!product) {
    return <div>Produkt nie istnieje</div>;
  }

  return (
    <div className="max-w-4xl h-full mx-auto p-10">
      <div className="flex justify-between items-center m-2">
        <div>
          <h1 className="text-4xl font-bold ">{product.name}</h1>
          <h3>opinia</h3>
        </div>
        <div className="flex flex-col items-center">
          <h2>{product.price}</h2>
          <AddToCartButton />
        </div>
      </div>
      <ImageSlider images={product.imageUrl} alt={product.name} />
      <p className="p-2 text-justify">
        {product.description} Lorem ipsum dolor sit amet consectetur adipisicing
        elit. Error nihil rem natus iusto magni dolorum veritatis tempore culpa
        alias quis dolor tenetur deleniti consequatur molestias eos, officia
        laudantium architecto eaque. Lorem ipsum dolor sit amet consectetur
        adipisicing elit. Error nihil rem natus iusto magni dolorum veritatis
        tempore culpa alias quis dolor tenetur deleniti consequatur molestias
        eos, officia laudantium architecto eaque. Lorem ipsum dolor sit amet
        consectetur adipisicing elit. Error nihil rem natus iusto magni dolorum
        veritatis tempore culpa alias quis dolor tenetur deleniti consequatur
        molestias eos, officia laudantium architecto eaque.
      </p>
    </div>
  );
}
