import Link from "next/link";
import { Trash2 } from "lucide-react";
import { ProductType } from "@/types";
import AddToWishlistButton from "./AddToWishlistButton";

interface ProductCardProps {
  product: ProductType;
  variant?: "default" | "flat";
  showDelete?: boolean;
}

export default function ProductCard({
  product,
  variant = "default",
  showDelete = false,
}: ProductCardProps) {
  return (
    <div
      className={`rounded-xl overflow-hidden transition-shadow ${
        variant === "flat"
          ? "bg-gray-50 hover:shadow-md"
          : "bg-white shadow-sm hover:shadow-md"
      }`}
    >
      <Link href={`/products/${product.slug}`} className="cursor-pointer">
        <img
          src={product.thumbnail}
          alt={product.name}
          className="w-full aspect-square object-cover"
        />
      </Link>
      <div className="p-3 flex flex-col gap-1">
        <p className="text-xs text-gray-400">{product.excerpt}</p>
        <Link href={`/products/${product.slug}`}>
          <h3 className="font-bold text-gray-800 text-sm line-clamp-2 leading-tight hover:text-orange-500 transition-colors">
            {product.name}
          </h3>
        </Link>
        <div className="flex items-center justify-between mt-1">
          <p className="text-orange-500 font-bold text-sm">
            IDR {product.price.toLocaleString("id-ID")}
          </p>
          {showDelete && (
            <button className="text-gray-400 hover:text-red-500 transition-colors cursor-pointer">
              <Trash2 size={16} />
            </button>
          )}
          {!showDelete && <AddToWishlistButton size="sm" />}
        </div>
      </div>
    </div>
  );
}
