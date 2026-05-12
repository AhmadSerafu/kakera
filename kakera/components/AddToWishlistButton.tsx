"use client";

import { Heart } from "lucide-react";

export default function AddToWishlistButton({
  size = "sm",
}: {
  size?: "sm" | "lg";
}) {
  return size === "lg" ? (
    <button className="flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 transition-colors text-white font-bold py-3 rounded-lg w-full cursor-pointer">
      <Heart size={20} />
      Add to Wishlist
    </button>
  ) : (
    <button className="text-gray-400 hover:text-orange-500 transition-colors cursor-pointer">
      <Heart size={16} />
    </button>
  );
}
