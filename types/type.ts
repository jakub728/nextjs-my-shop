export interface ProductInterface {
  id?: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  category: string;
  imageUrl: string[];
  comments?: CommentInterface[];
  rating?: number;
}

export interface CommentInterface {
  id?: string;
  userId: string;
  productId: string;
  content: string;
  rating: number;
}

export interface CartInterface {
  items: {
    item: ProductInterface;
    quantity: number;
  };
  userId: string;
}

export const Categories = [
  "Elektronika",
  "Moda",
  "Dom i Ogród",
  "Sport",
  "Kultura i Rozrywka",
];
