"use server";
import { revalidatePath } from "next/cache";
import dbConnect from "../dbConnect";
import Product from "../models/productSchema";

//TWORZENIE PRODUKTU
export async function createProduct(formData: FormData) {
  await dbConnect();

  const rawFormData = {
    name: formData.get("name"),
    description: formData.get("description"),
    price: Number(formData.get("price")),
    category: formData.get("category"),
    imageUrl: formData.get("imageUrl"),
  };

  try {
    const newProduct = await Product.create(rawFormData);

    return { success: true, id: newProduct._id.toString() };
  } catch (error) {
    return { success: false, error: "Błąd podczas dodawania produktu" };
  }
}
