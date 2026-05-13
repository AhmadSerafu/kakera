import Link from "next/link";
import { ProductType } from "@/types";
import AddToWishlistButton from "./AddToWishlistButton";
import RemoveFromWishlistButton from "./RemoveFromWishlistButton";

interface ProductCardProps {
  product: ProductType;
  variant?: "default" | "flat";
  isWishlisted?: boolean;
  onAdd?: () => void;
  onRemove?: () => void;
  isRemoving?: boolean;
}

export default function ProductCard({
  product,
  variant = "default",
  isWishlisted = false,
  onAdd,
  onRemove,
  isRemoving = false,
}: ProductCardProps) {
  return (
    <div
      className={`rounded-xl overflow-hidden transition-all duration-300 flex flex-col ${
        isRemoving ? "opacity-0 scale-95" : "opacity-100 scale-100"
      } ${variant === "flat" ? "bg-gray-50 hover:shadow-md" : "bg-white shadow-sm hover:shadow-md"}`}
    >
      <Link href={`/products/${product.slug}`} className="cursor-pointer">
        <img
          src={product.thumbnail}
          alt={product.name}
          className="w-full aspect-square object-cover"
        />
      </Link>
      <div className="p-3 flex flex-col justify-between flex-1">
        <div className="flex flex-col gap-1 flex-1">
          <p className="text-xs text-gray-400">{product.excerpt}</p>
          <h3 className="font-bold text-gray-800 text-sm line-clamp-2 leading-tight hover:text-orange-500 transition-colors flex-1">
            {product.name}
          </h3>
        </div>
        <div className="flex items-center justify-between mt-2">
          <p className="text-orange-500 font-bold text-sm">
            IDR {product.price.toLocaleString("id-ID")}
          </p>
          {isWishlisted ? (
            <RemoveFromWishlistButton
              size="sm"
              productId={product._id}
              onRemove={onRemove}
            />
          ) : (
            <AddToWishlistButton
              size="sm"
              productId={product._id}
              onAdd={onAdd}
            />
          )}
        </div>
      </div>
    </div>
  );
}
