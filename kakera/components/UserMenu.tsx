"use client";

import { useState } from "react";
import { ChevronDown, Heart, LogOut } from "lucide-react";
import { handleLogout } from "@/action";

export default function UserMenu({ username }: { username: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1.5 text-sm text-gray-700 font-medium cursor-pointer hover:text-orange-500 transition-colors"
      >
        <div className="w-7 h-7 rounded-full bg-orange-100 flex items-center justify-center text-orange-500 text-xs font-bold">
          {username[0].toUpperCase()}
        </div>
        <span>Hello, {username}</span>
        <ChevronDown size={14} />
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-44 bg-white rounded-xl shadow-lg border border-gray-100 py-1 z-50 max-w-[calc(100vw-2rem)]">
          <a
            href="/wishlists"
            className="flex items-center gap-2 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 hover:text-orange-500 transition-colors"
          >
            <Heart size={15} />
            My Wishlist
          </a>
          <hr className="my-1 border-gray-100" />
          <button
            onClick={async () => {
              await handleLogout();
            }}
            className="flex items-center gap-2 px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 w-full transition-colors cursor-pointer"
          >
            <LogOut size={15} />
            Logout
          </button>
        </div>
      )}
    </div>
  );
}
