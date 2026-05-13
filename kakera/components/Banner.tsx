import Link from "next/link";

export default function Banner() {
  return (
    <div className="relative bg-orange-500 overflow-hidden">
      <div className="container mx-auto px-4 md:px-8 py-20 flex flex-col items-center text-center gap-6">
        <span className="bg-white text-orange-500 text-sm font-bold px-4 py-1 rounded-full">
          New Arrivals 2026
        </span>
        <h1 className="text-4xl md:text-5xl font-black text-white leading-tight">
          Collect Your <br />
          <span className="text-yellow-300">Favorite Characters</span>
        </h1>
        <p className="text-orange-100 text-lg max-w-md">
          Discover the latest anime figures, nendoroids, and collectibles — all
          in one place.
        </p>
        <div className="flex gap-4">
          <Link
            href="/products"
            className="bg-white text-orange-500 font-bold px-6 py-3 rounded-lg hover:bg-orange-50 transition-colors"
          >
            Shop Now
          </Link>
          <Link
            href="/wishlists"
            className="border-2 border-white text-white font-bold px-6 py-3 rounded-lg hover:bg-orange-600 transition-colors"
          >
            My Wishlist
          </Link>
        </div>
      </div>
      <div className="absolute -top-10 -right-10 w-64 h-64 bg-orange-400 rounded-full opacity-30" />
      <div className="absolute -bottom-16 -left-10 w-80 h-80 bg-orange-600 rounded-full opacity-30" />
    </div>
  );
}
