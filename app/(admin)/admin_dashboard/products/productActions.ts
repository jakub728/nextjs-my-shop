"use server";
import dbConnect from "@/lib/dbConnect";
import Product from "@/lib/models/productSchema";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export async function addProduct(formData: FormData) {
  await dbConnect();

  const files = formData.getAll("images") as File[];
  const uploadedUrls: string[] = [];

  for (const file of files) {
    if (file.size > 0) {
      const arrayBuffer = await file.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);

      const result = (await new Promise((resolve, reject) => {
        cloudinary.uploader
          .upload_stream({ folder: "products" }, (error, result) => {
            if (error) reject(error);
            else resolve(result);
          })
          .end(buffer);
      })) as any;

      uploadedUrls.push(result.secure_url);
    }
  }

  const rawData = {
    name: formData.get("name") as string,
    description: formData.get("description") as string,
    price: Number(formData.get("price")),
    stock: Number(formData.get("stock")),
    category: formData.get("category") as string,
    imageUrl: uploadedUrls,
  };

  try {
    await Product.create(rawData);
    revalidatePath("/admin_dashboard/products");
  } catch (error) {
    console.error("Błąd podczas dodawania:", error);
    return;
  }
  redirect("/admin_dashboard/products");
}

export async function editProduct(id: string, formData: FormData) {
  await dbConnect();
  const updateData: any = {
    name: formData.get("name") as string,
    description: formData.get("description") as string,
    price: Number(formData.get("price")),
    stock: Number(formData.get("stock")),
    category: formData.get("category") as string,
  };

  try {
    await Product.findByIdAndUpdate(id, updateData);
    revalidatePath("/admin_dashboard/products");
  } catch (error) {
    console.error("Błąd podczas edycji:", error);
    return;
  }
  redirect("/admin_dashboard/products");
}

export async function deleteProduct(id: string) {
  await dbConnect();
  try {
    await Product.findByIdAndDelete(id);
    revalidatePath("/admin_dashboard/products");
  } catch (error) {
    console.error("Błąd podczas usuwania:", error);
    return;
  }
  redirect("/admin_dashboard/products");
}

export async function getProduct(id: string) {
  await dbConnect();
  try {
    const product = await Product.findById(id);
    return product;
  } catch (error) {
    console.error("Błąd podczas pobierania produktu:", error);
    return null;
  }
}
