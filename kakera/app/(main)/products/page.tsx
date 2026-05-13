"use client";

import ProductCard from "@/components/ProductCard";
import SearchBar from "@/components/SearchBar";
import { ProductType } from "@/types";
import { useEffect, useState } from "react";
import InfiniteScroll from "react-infinite-scroll-component";

export default function ProductsPage() {
  const [products, setProducts] = useState<ProductType[]>([]);
  const [hasMore, setHasMore] = useState(true);
  const [page, setPage] = useState(1);

  const fetchProducts = async (currentPage: number) => {
    try {
      const res = await fetch(
        `http://localhost:3000/api/products?page=${currentPage}`,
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

  const loadMore = () => fetchProducts(page);

  return (
    <main className="pt-8 pb-10 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-8">
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="mb-6">
            <h1 className="text-2xl font-black text-gray-800 mb-1">
              All Products
            </h1>
            <div className="flex items-end justify-between pb-3 border-b border-gray-200">
              <p className="text-gray-500 text-sm">
                Showing{" "}
                <span className="font-semibold text-gray-800">
                  {products.length}
                </span>{" "}
                products
              </p>
              <SearchBar />
            </div>
          </div>
          <InfiniteScroll
            dataLength={products.length}
            next={loadMore}
            hasMore={hasMore}
            loader={
              <p className="text-center text-gray-400 py-4">Loading...</p>
            }
            endMessage={
              <p className="text-center text-gray-400 py-4">
                All products loaded.
              </p>
            }
          >
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-4">
              {products.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          </InfiniteScroll>
        </div>
      </div>
    </main>
  );
}
