import { ProductType } from "@/types";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ProductCard from "./ProductCard";
import WishlistModel from "@/db/model/WishlistModel";
import { decode } from "jsonwebtoken";
import { cookies } from "next/headers";

export default async function FeaturedProducts() {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/api/products?limit=6`,
  );
  const data = await res.json();

  const cookieStore = await cookies();
  const token = cookieStore.get("Authorization")?.value;

  let userId = null;
  if (token) {
    const tokenValue = token.split(" ")[1];
    const payload = decode(tokenValue) as { userId: string };
    userId = payload?.userId;
  }

  const wishlistedIds = userId
    ? await WishlistModel.getWishlistedProductIds(userId)
    : [];

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-black text-gray-800">
              Featured Products
            </h2>
            <p className="text-gray-500 mt-1">
              Hand-picked collectibles just for you
            </p>
          </div>
          <Link
            href="/products"
            className="text-orange-500 font-semibold hover:underline flex items-center gap-1 shrink-0"
          >
            See All <ArrowRight size={16} />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
          {data.data?.map((product: ProductType) => (
            <ProductCard
              key={product._id}
              product={product}
              isWishlisted={wishlistedIds.includes(product._id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
