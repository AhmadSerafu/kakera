import ProductCard from "@/components/ProductCard";
import SearchBar from "@/components/SearchBar";
import { ProductType } from "@/types";

const products: ProductType[] = [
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
    name: "T-Most Figure Hatsune Miku - Vocaloid (30cm)",
    slug: "tmost-figure-hatsune-miku-vocaloid-30cm",
    description: "T-Most Figure Hatsune Miku - Vocaloid (30cm)",
    excerpt: "Releases July 2026",
    price: 380000,
    tags: [],
    thumbnail:
      "https://kyoucdn.id/thumbnail/items/t-most-figure-hatsune-miku-vocaloid-30cm-ef1549c4daea68771cf337b5904ebf7b20667ac0f39a8053ef68796e3e961ede.jpg",
    images: [],
    createdAt: "2026-05-11T07:53:46.204Z",
    updatedAt: "2026-05-11T07:53:46.204Z",
  },
  {
    _id: "3",
    name: "Nendoroid Agnes Tachyon - Uma Musume: Pretty Derby",
    slug: "nendoroid-agnes-tachyon-uma-musume-pretty-derby-rerelease",
    description:
      "Nendoroid Agnes Tachyon - Uma Musume: Pretty Derby (Re-Release)",
    excerpt: "Releases September 2026",
    price: 700000,
    tags: [],
    thumbnail:
      "https://kyoucdn.id/thumbnail/items/nendoroid-agnes-tachyon-uma-musume-pretty-derby-d3eb9d6032e248949d504df7132a575dd7d6cbd80bf88161ee7066cdf3a40f1e.jpg",
    images: [],
    createdAt: "2026-05-11T07:53:46.204Z",
    updatedAt: "2026-05-11T07:53:46.204Z",
  },
  {
    _id: "4",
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
    _id: "5",
    name: "Pop Up Parade Figure L Size Hatsune Miku - Rabbit Hole Ver.",
    slug: "pop-up-parade-figure-l-size-hatsune-miku-rabbit-hole-ver-vocaloid-24cm",
    description:
      "Pop Up Parade Figure L Size Hatsune Miku - Rabbit Hole Ver. Vocaloid (24cm)",
    excerpt: "Releases September 2026",
    price: 940000,
    tags: [],
    thumbnail:
      "https://kyoucdn.id/thumbnail/items/pop-up-parade-figure-l-size-hatsune-miku-rabbit-hole-ver-vocaloid-0546bb830ab407fc9dcf861cac866a76b34f60a3c5548db96b1f617b727edfb8.jpg",
    images: [],
    createdAt: "2026-05-11T07:53:46.204Z",
    updatedAt: "2026-05-11T07:53:46.204Z",
  },
  {
    _id: "6",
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
  {
    _id: "7",
    name: "Limbus Company Plushie Faust (17cm)",
    slug: "limbus-company-plushie-faust-17cm",
    description: "Limbus Company Plushie Faust (17cm)",
    excerpt: "Releases October 2026",
    price: 620000,
    tags: [],
    thumbnail:
      "https://kyoucdn.id/thumbnail/items/limbus-company-plushie-faust-17cm-23bb20e332feb689509d40a8f39de2f6e8019852d1333065e7bd7bbfc741505b.jpg",
    images: [],
    createdAt: "2026-05-11T07:53:46.204Z",
    updatedAt: "2026-05-11T07:53:46.204Z",
  },
  {
    _id: "8",
    name: "PVC Figure Gift+ 1/8 Columbina - Carnival Gathering Ver. Genshin Impact",
    slug: "pvc-figure-gift-18-columbina-hyposelenia-carnival-gathering-ver-genshin-fes-shanghai-2026",
    description: "PVC Figure Gift+ 1/8 Columbina - Carnival Gathering Ver.",
    excerpt: "Releases September 2026",
    price: 1050000,
    tags: [],
    thumbnail:
      "https://kyoucdn.id/thumbnail/items/516997-pvc-figure-gift-18-columbina-carnival-gathering-ver-genshin-impact-1302154545.jpg",
    images: [],
    createdAt: "2026-05-11T07:53:46.204Z",
    updatedAt: "2026-05-11T07:53:46.204Z",
  },
];

export default function ProductsPage() {
  return (
    <main className="pt-8 pb-10 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-8">
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="mb-6">
            <h1 className="text-2xl font-black text-gray-800 mb-1">
              All Products
            </h1>
            <div className="flex items-end justify-between pb-3 border-b border-gray-200">
              <p className="text-gray-500 text-sm">
                Showing{" "}
                <span className="font-semibold text-gray-800">
                  {products.length}
                </span>{" "}
                products
              </p>
              <SearchBar />
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-4">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
