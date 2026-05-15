export type ProductType = {
  _id: string;
  name: string;
  slug: string;
  description: string;
  excerpt: string;
  price: number;
  tags: string[];
  thumbnail: string;
  images: string[];
  createdAt: string;
  updatedAt: string;
  isWishlisted?: boolean;
};

export type UserType = {
  _id: string;
  name: string;
  username: string;
  email: string;
};

export type WishlistItemType = {
  _id: string;
  userId: string;
  productId: string;
  product: ProductType;
  createdAt: string;
  updatedAt: string;
};
