import { ObjectId } from "mongoose";

export interface ProductInterface {
  id?: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  category: string;
  imageUrl: string[];
}
