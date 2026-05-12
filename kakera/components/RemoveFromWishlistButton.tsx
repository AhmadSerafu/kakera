"use client";

import { Trash2 } from "lucide-react";

export default function RemoveFromWishlistButton({
  size = "sm",
}: {
  size?: "sm" | "lg";
}) {
  return size === "lg" ? (
    <button className="flex items-center justify-center gap-2 bg-red-500 hover:bg-red-600 transition-colors text-white font-bold py-3 rounded-lg w-full cursor-pointer">
      <Trash2 size={20} />
      Remove from Wishlist
    </button>
  ) : (
    <button className="text-gray-400 hover:text-red-500 transition-colors cursor-pointer">
      <Trash2 size={16} />
    </button>
  );
}
