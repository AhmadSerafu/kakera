"use client";

import { Heart } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";

export default function AddToWishlistButton({
  size = "sm",
  productId,
  onAdd,
}: {
  size?: "sm" | "lg";
  productId: string;
  onAdd?: () => void;
}) {
  const router = useRouter();

  const handleAddToWishlist = async () => {
    try {
      const res = await fetch("/api/wishlists", {
        method: "POST",
        body: JSON.stringify({ productId }),
        headers: {
          "Content-Type": "application/json",
        },
      });

      const response = await res.json();

      if (res.status === 401) {
        window.location.href = "/login";
        return;
      }

      if (!res.ok) {
        throw response;
      }

      toast.success(response.message || "Product added to wishlist!");
      if (onAdd) {
        onAdd();
      } else {
        router.refresh();
      }
    } catch (error) {
      toast.error((error as Error).message || "Failed to add to wishlist");
    }
  };

  return size === "lg" ? (
    <button
      onClick={handleAddToWishlist}
      className="flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 transition-colors text-white font-bold py-3 rounded-lg w-full cursor-pointer"
    >
      <Heart size={20} />
      Add to Wishlist
    </button>
  ) : (
    <button
      onClick={handleAddToWishlist}
      className="text-gray-400 hover:text-orange-500 transition-colors cursor-pointer"
    >
      <Heart size={16} />
    </button>
  );
}
