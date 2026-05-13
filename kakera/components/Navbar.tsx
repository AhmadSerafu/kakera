import Link from "next/link";
import SearchBar from "@/components/SearchBar";
import { Heart, ShoppingBag } from "lucide-react";
import { cookies } from "next/headers";
import { decode } from "jsonwebtoken";
import UserMenu from "./UserMenu";

export default async function Navbar() {
  const cookieStore = await cookies();
  const token = cookieStore.get("Authorization")?.value;

  let username = null;
  if (token) {
    const tokenValue = token.split(" ")[1];
    const payload = decode(tokenValue) as { username: string };
    username = payload?.username;
  }

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between gap-4">
        <a href="/" className="text-2xl font-black tracking-tight shrink-0">
          <span className="text-orange-500">欠片</span>{" "}
          <span className="text-gray-800">Kakera</span>
        </a>

        {/* SearchBar — hidden di mobile */}
        <div className="hidden md:flex flex-1 max-w-2xl">
          <SearchBar />
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <Link
            href="/products"
            className="text-gray-500 hover:text-orange-500 transition-colors"
          >
            <ShoppingBag size={22} />
          </Link>
          <Link
            href="/wishlists"
            className="text-gray-500 hover:text-orange-500 transition-colors"
          >
            <Heart size={22} />
          </Link>
          {username ? (
            <UserMenu username={username} />
          ) : (
            <Link
              href="/login"
              className="bg-orange-500 hover:bg-orange-600 transition-colors text-white text-sm font-semibold px-4 py-2 rounded-lg"
            >
              Sign In
            </Link>
          )}
        </div>
      </div>

      {/* SearchBar mobile — tampil di bawah navbar */}
      <div className="md:hidden px-4 pb-3">
        <SearchBar />
      </div>
    </nav>
  );
}
