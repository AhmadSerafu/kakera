"use client";

import { Heart } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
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
  const [loading, setLoading] = useState(false);

  const handleAddToWishlist = async () => {
    try {
      setLoading(true);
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
    } finally {
      setLoading(false);
    }
  };

  return size === "lg" ? (
    <button
      onClick={handleAddToWishlist}
      disabled={loading}
      className="flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 transition-colors text-white font-bold py-3 rounded-lg w-full cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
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
          <Heart size={20} />
          Add to Wishlist
        </>
      )}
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
