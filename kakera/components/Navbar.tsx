import Link from "next/link";
import { Heart, ShoppingBag } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="text-2xl font-black tracking-tight">
          <span className="text-orange-500">欠片</span>{" "}
          <span className="text-gray-800">Kakera</span>
        </Link>
        <div className="flex items-center gap-6">
          <Link
            href="/products"
            className="text-gray-600 hover:text-orange-500 transition-colors flex items-center gap-1.5 text-base"
          >
            <ShoppingBag size={20} />
            <span>Shop</span>
          </Link>
          <Link
            href="/wishlist"
            className="text-gray-600 hover:text-orange-500 transition-colors flex items-center gap-1.5 text-base"
          >
            <Heart size={20} />
            <span>Wishlist</span>
          </Link>
          <Link
            href="/login"
            className="bg-orange-500 hover:bg-orange-600 transition-colors text-white text-sm font-semibold px-4 py-2 rounded-lg"
          >
            Sign In
          </Link>
        </div>
      </div>
    </nav>
  );
}
