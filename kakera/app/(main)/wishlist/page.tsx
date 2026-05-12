"use client";

import { ProductType } from "@/types";
import ProductCard from "@/components/ProductCard";

const wishlistItems: ProductType[] = [
  {
    _id: "1",
    name: "PVC Figure Gift+ 1/8 Skirk - Carnival Gathering Ver. Genshin Impact",
    slug: "pvc-figure-gift-18-skirk-carnival-gathering-ver-genshin-impact",
    description:
      "PVC Figure Gift+ 1/8 Skirk - Carnival Gathering Ver. Genshin Impact",
    excerpt: "Releases December 2026",
    price: 950000,
    tags: [],
    thumbnail:
      "https://kyoucdn.id/thumbnail/items/pvc-figure-gift-18-skirk-carnival-gathering-ver-genshin-impact-11be47d64d04bbb319ccb7e6ae1d487f914635ad9c0d4604809fc75f269e18ec.jpg",
    images: [],
    createdAt: "2026-05-11T07:53:46.204Z",
    updatedAt: "2026-05-11T07:53:46.204Z",
  },
  {
    _id: "2",
    name: "Nendoroid Coco - Witch Hat Atelier",
    slug: "nendoroid-coco-witch-hat-atelier",
    description: "Nendoroid Coco - Witch Hat Atelier",
    excerpt: "Releases September 2026",
    price: 680000,
    tags: [],
    thumbnail:
      "https://kyoucdn.id/thumbnail/items/nendoroid-coco-witch-hat-atelier-675fb71fda848f6116cc05e98e2b9c1e182b435962c78ee2ef555ccb28fa208a.jpg",
    images: [],
    createdAt: "2026-05-11T07:53:46.204Z",
    updatedAt: "2026-05-11T07:53:46.204Z",
  },
  {
    _id: "3",
    name: "SHF S.H.Figuarts Anby Demara - Soldier 0 Ver. Zenless Zone Zero",
    slug: "shf-shfiguarts-anby-demara-soldier-0-ver-zenless-zone-zero",
    description:
      "SHF S.H.Figuarts Anby Demara - Soldier 0 Ver. Zenless Zone Zero",
    excerpt: "Releases January 2027",
    price: 1750000,
    tags: [],
    thumbnail:
      "https://kyoucdn.id/thumbnail/items/shf-shfiguarts-anby-demara-soldier-0-ver-zenless-zone-zero-e723b666ddb53f2a5a53d9901a2e56881fee859d631e77377723b69327c2d103.jpg",
    images: [],
    createdAt: "2026-05-11T07:53:46.204Z",
    updatedAt: "2026-05-11T07:53:46.204Z",
  },
];

export default function WishlistPage() {
  return (
    <main className="pt-8 pb-10 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-8">
        <div className="bg-white rounded-xl shadow-sm p-6">
          {/* Header */}
          <div className="mb-6">
            <h1 className="text-2xl font-black text-gray-800 mb-3.5">
              My Wishlist
            </h1>
            <div className="flex items-center justify-between py-3 border-b border-gray-200">
              <p className="text-gray-500 text-sm">
                <span className="font-semibold text-gray-800">
                  {wishlistItems.length}
                </span>{" "}
                items in your wishlist
              </p>
            </div>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-4">
            {wishlistItems.map((product) => (
              <ProductCard
                key={product._id}
                product={product}
                variant="flat"
                showDelete
              />
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
