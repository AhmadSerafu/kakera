"use client";

import { Search } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function SearchBar() {
  const searchParams = useSearchParams();
  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [isMounted, setIsMounted] = useState(false);

  const handleSearch = () => {
    window.location.href = `/products?search=${search}`;
  };

  useEffect(() => {
    if (!isMounted) {
      setIsMounted(true);
      return;
    }

    const timer = setTimeout(() => {
      handleSearch();
    }, 500);

    return () => clearTimeout(timer);
  }, [search]);

  return (
    <div className="relative w-full">
      <input
        type="text"
        value={search}
        placeholder="Search figures..."
        onChange={(e) => {
          setSearch(e.target.value);
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter") handleSearch();
        }}
        className="w-full pl-4 pr-12 py-2.5 border border-gray-200 rounded-full text-sm text-gray-900 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent"
      />
      <button
        onClick={() => {
          handleSearch();
        }}
        className="absolute right-1 top-1/2 -translate-y-1/2 bg-orange-500 hover:bg-orange-600 text-white p-2 rounded-full transition-colors cursor-pointer"
      >
        <Search size={16} />
      </button>
    </div>
  );
}
