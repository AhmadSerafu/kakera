import { Heart } from "lucide-react";
import { ProductType } from "@/types";
import AddToWishlistButton from "@/components/AddToWishlistButton";

const product: ProductType = {
  _id: "1",
  name: "PVC Figure Gift+ 1/8 Skirk - Carnival Gathering Ver. Genshin Impact",
  slug: "pvc-figure-gift-18-skirk-carnival-gathering-ver-genshin-impact",
  description:
    "This stunning 1/8 scale figure depicts Skirk in her Carnival Gathering outfit. Crafted by Gift+, this figure features incredible detail and dynamic posing. A must-have for any Genshin Impact collector.",
  excerpt: "Releases December 2026",
  price: 950000,
  tags: ["Genshin Impact", "PVC Figure", "Gift+", "Pre-Order"],
  thumbnail:
    "https://kyoucdn.id/thumbnail/items/pvc-figure-gift-18-skirk-carnival-gathering-ver-genshin-impact-11be47d64d04bbb319ccb7e6ae1d487f914635ad9c0d4604809fc75f269e18ec.jpg",
  images: [
    "https://kyoucdn.id/thumbnail/items/pvc-figure-gift-18-skirk-carnival-gathering-ver-genshin-impact-11be47d64d04bbb319ccb7e6ae1d487f914635ad9c0d4604809fc75f269e18ec.jpg",
    "https://kyoucdn.id/thumbnail/items/pvc-figure-gift-18-skirk-carnival-gathering-ver-genshin-impact-11be47d64d04bbb319ccb7e6ae1d487f914635ad9c0d4604809fc75f269e18ec.jpg",
    "https://kyoucdn.id/thumbnail/items/pvc-figure-gift-18-skirk-carnival-gathering-ver-genshin-impact-11be47d64d04bbb319ccb7e6ae1d487f914635ad9c0d4604809fc75f269e18ec.jpg",
    "https://kyoucdn.id/thumbnail/items/pvc-figure-gift-18-skirk-carnival-gathering-ver-genshin-impact-11be47d64d04bbb319ccb7e6ae1d487f914635ad9c0d4604809fc75f269e18ec.jpg",
  ],
  createdAt: "2026-05-11T07:53:46.204Z",
  updatedAt: "2026-05-11T07:53:46.204Z",
};

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  return (
    <main className="pt-4 pb-10 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-8">
        {/* Breadcrumb */}
        <p className="text-sm text-gray-400 mb-6">
          <a href="/" className="hover:text-orange-500">
            Home
          </a>
          {" / "}
          <a href="/products" className="hover:text-orange-500">
            Products
          </a>
          {" / "}
          <span className="text-gray-600 line-clamp-1">{product.name}</span>
        </p>

        <div className="bg-white rounded-lg shadow-lg p-6 max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Images */}
            <div className="flex flex-col gap-3">
              <img
                src={product.thumbnail}
                alt={product.name}
                className="w-full aspect-square object-cover rounded-xl"
              />
              <div className="grid grid-cols-4 gap-2">
                {product.images.map((img, index) => (
                  <img
                    key={index}
                    src={img}
                    alt={`${product.name} ${index + 1}`}
                    className="w-full aspect-square object-cover rounded-lg cursor-pointer hover:opacity-80 transition-opacity border-2 border-transparent hover:border-orange-400"
                  />
                ))}
              </div>
            </div>

            {/* Info */}
            <div className="flex flex-col gap-4">
              <div>
                <span className="bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                  {product.excerpt}
                </span>
                <h1 className="text-xl font-black text-gray-800 leading-tight mt-3">
                  {product.name}
                </h1>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {product.tags.map((tag) => (
                  <span
                    key={tag}
                    className="bg-orange-50 text-orange-500 text-xs font-semibold px-3 py-1 rounded-full border border-orange-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Price */}
              <div className="border-t border-b border-gray-100 py-4">
                <p className="text-3xl font-black text-orange-500">
                  IDR {product.price.toLocaleString("id-ID")}
                </p>
              </div>

              {/* Description */}
              <div>
                <h3 className="font-bold text-gray-800 mb-2">Description</h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* Add to Wishlist */}
              <div className="mt-auto">
                <AddToWishlistButton size="lg" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
