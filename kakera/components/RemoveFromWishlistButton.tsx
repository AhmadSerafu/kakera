"use client";

import { Heart, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "react-toastify";

export default function RemoveFromWishlistButton({
  size = "sm",
  productId,
  onRemove,
}: {
  size?: "sm" | "lg";
  productId: string;
  onRemove?: () => void;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleRemoveFromWishlist = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/wishlists", {
        method: "DELETE",
        body: JSON.stringify({ productId }),
        headers: {
          "Content-Type": "application/json",
        },
      });

      const response = await res.json();

      if (!res.ok) {
        throw response;
      }
      if (onRemove) {
        onRemove();
      } else {
        router.refresh();
      }

      toast.success(response.message || "Product removed from wishlist!");
    } catch (error) {
      toast.error((error as Error).message || "Failed to remove from wishlist");
    } finally {
      setLoading(false);
    }
  };

  return size === "lg" ? (
    <button
      onClick={handleRemoveFromWishlist}
      disabled={loading}
      className="flex items-center justify-center gap-2 bg-red-500 hover:bg-red-600 transition-colors text-white font-bold py-3 rounded-lg w-full cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
    >
      {loading ? (
        <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none">
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8v8z"
          />
        </svg>
      ) : (
        <>
          <Trash2 size={20} />
          Remove from Wishlist
        </>
      )}
    </button>
  ) : (
    <button
      onClick={handleRemoveFromWishlist}
      className="text-orange-500 hover:text-red-500 transition-colors cursor-pointer"
    >
      <Heart size={16} fill="currentColor" />
    </button>
  );
}
