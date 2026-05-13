"use client";

import { WishlistItemType } from "@/types";
import ProductCard from "@/components/ProductCard";
import { useEffect, useState } from "react";
import SkeletonCard from "@/components/SkeletonCard";

export default function WishlistPage() {
  const [wishlistItems, setWishlistItems] = useState<WishlistItemType[]>([]);
  const [loading, setLoading] = useState(false);
  const [removingIds, setRemovingIds] = useState<string[]>([]);

  const fetchWishlistItems = async () => {
    try {
      setLoading(true);
      const res = await fetch("http://localhost:3000/api/wishlists");
      const data = await res.json();
      setWishlistItems(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWishlistItems();
  }, []);

  return (
    <main className="pt-8 pb-10 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4 md:px-8">
        <div className="bg-white rounded-xl shadow-sm p-6">
          {/* Header */}
          <div className="mb-6">
            <h1 className="text-2xl font-black text-gray-800 mb-3.5">
              My Wishlist
            </h1>
            <div className="flex items-center justify-between py-3 border-b border-gray-200">
              <p className="text-gray-500 text-sm">
                <span className="font-semibold text-gray-800">
                  {wishlistItems.length}
                </span>{" "}
                items in your wishlist
              </p>
            </div>
          </div>

          {/* Grid */}
          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-4">
              {Array.from({ length: 6 }).map((_, i) => (
                <SkeletonCard key={i} />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-4">
              {wishlistItems.map((item) => (
                <ProductCard
                  key={item._id}
                  product={item.product}
                  variant="flat"
                  isWishlisted={true}
                  onRemove={() => {
                    setRemovingIds((prev) => [...prev, item._id]);
                    setTimeout(() => {
                      setWishlistItems((prev) =>
                        prev.filter((i) => i._id !== item._id),
                      );
                    }, 300);
                  }}
                  isRemoving={removingIds.includes(item._id)}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
