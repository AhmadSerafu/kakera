import Link from "next/link";
import { Heart, Mail, Phone, MapPin, Flame } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400">
      <div className="container mx-auto px-4 md:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <a href="/" className="text-2xl font-black tracking-tight">
              <span className="text-orange-500">欠片</span>{" "}
              <span className="text-white">Kakera</span>
            </a>
            <p className="text-sm leading-relaxed">
              Your trusted anime collectibles store in Indonesia. Authentic
              figures, nendoroids, and merchandise.
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-col gap-3">
            <h3 className="text-white font-bold text-sm uppercase tracking-wider">
              Explore
            </h3>
            <Link
              href="/"
              className="text-sm hover:text-orange-500 transition-colors"
            >
              Home
            </Link>
            <Link
              href="/products"
              className="text-sm hover:text-orange-500 transition-colors"
            >
              All Products
            </Link>
            <Link
              href="/wishlists"
              className="text-sm hover:text-orange-500 transition-colors"
            >
              My Wishlist
            </Link>
          </div>

          {/* Payment */}
          <div className="flex flex-col gap-3">
            <h3 className="text-white font-bold text-sm uppercase tracking-wider">
              Payment Methods
            </h3>
            <div className="flex flex-wrap gap-2">
              {["BCA", "Mandiri", "BNI", "BRI", "GoPay", "Dana", "PayPal"].map(
                (method) => (
                  <span
                    key={method}
                    className="bg-gray-800 text-gray-300 text-xs font-semibold px-3 py-1.5 rounded-lg"
                  >
                    {method}
                  </span>
                ),
              )}
            </div>
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-3">
            <h3 className="text-white font-bold text-sm uppercase tracking-wider">
              Contact
            </h3>
            <div className="flex items-center gap-2 text-sm">
              <Phone size={14} />
              <span>0817 7009 2014</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Mail size={14} />
              <span>support@kakera.id</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <MapPin size={14} />
              <span>Jakarta, Indonesia</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-800">
        <div className="container mx-auto px-4 md:px-8 py-4 flex items-center justify-between">
          <p className="text-xs">© 2026 Kakera. All rights reserved.</p>
          <p className="text-xs flex items-center gap-1">
            Made with
            <Flame size={12} className="text-orange-500" fill="currentColor" />
            by Serafu
          </p>
        </div>
      </div>
    </footer>
  );
}
