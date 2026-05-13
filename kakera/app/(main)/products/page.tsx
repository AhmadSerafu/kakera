"use client";

import ProductCard from "@/components/ProductCard";
import SkeletonCard from "@/components/SkeletonCard";
import { ProductType, WishlistItemType } from "@/types";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import InfiniteScroll from "react-infinite-scroll-component";

export default function ProductsPage() {
  const searchParams = useSearchParams();
  const search = searchParams.get("search") || "";

  const [products, setProducts] = useState<ProductType[]>([]);
  const [hasMore, setHasMore] = useState(true);
  const [page, setPage] = useState(1);
  const [wishlistedProducts, setWishlistedProducts] = useState<string[]>([]);

  const fetchProducts = async (currentPage: number) => {
    try {
      const res = await fetch(
        `http://localhost:3000/api/products?page=${currentPage}&search=${search}`,
      );
      const data = await res.json();

      setProducts((prev) => [...prev, ...data.data]);
      setPage(currentPage + 1);

      if (currentPage >= data.totalPage) {
        setHasMore(false);
      }
    } catch (error) {
      console.error(error);
    }
  };

  const fetchWishlistedProducts = async () => {
    try {
      const res = await fetch("http://localhost:3000/api/wishlists");

      if (res.status === 401) {
        setWishlistedProducts([]);
        return;
      }

      const data = await res.json();
      setWishlistedProducts(
        data.map((item: WishlistItemType) => item.productId),
      );
    } catch (error) {
      console.error(error);
    }
  };

  const loadMore = () => fetchProducts(page);

  useEffect(() => {
    fetchWishlistedProducts();
  }, []);

  return (
    <main className="pt-8 pb-10 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4 md:px-8">
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="mb-6">
            <h1 className="text-2xl font-black text-gray-800 mb-3.5">
              All Products
            </h1>
            <div className="flex items-center justify-between py-3 border-b border-gray-200">
              <p className="text-gray-500 text-sm">
                <span className="font-semibold text-gray-800">
                  {products.length}
                </span>{" "}
                products found
              </p>
            </div>
          </div>
          <InfiniteScroll
            dataLength={products.length}
            next={loadMore}
            hasMore={hasMore}
            loader={
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-4 mt-4">
                {Array.from({ length: 6 }).map((_, i) => (
                  <SkeletonCard key={i} />
                ))}
              </div>
            }
            endMessage={
              <div className="flex flex-col items-center gap-1 py-8">
                <p className="text-sm font-semibold text-gray-500">
                  You've seen it all!
                </p>
                <p className="text-xs text-gray-400">
                  Check back later for new arrivals.
                </p>
              </div>
            }
          >
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-4">
              {products.map((product) => (
                <ProductCard
                  key={product._id}
                  product={product}
                  isWishlisted={wishlistedProducts.includes(product._id)}
                  onAdd={() =>
                    setWishlistedProducts((prev) => [...prev, product._id])
                  }
                  onRemove={() =>
                    setWishlistedProducts((prev) =>
                      prev.filter((id) => id !== product._id),
                    )
                  }
                />
              ))}
            </div>
          </InfiniteScroll>
        </div>
      </div>
    </main>
  );
}
