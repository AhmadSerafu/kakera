export default function Loading() {
  return (
    <main className="pt-4 pb-10 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4 md:px-8">
        <div className="h-4 bg-gray-200 rounded w-64 mb-6 animate-pulse" />
        <div className="bg-white rounded-lg shadow-lg p-6 max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="flex flex-col gap-3">
              <div className="w-full aspect-square bg-gray-200 rounded-xl animate-pulse" />
              <div className="grid grid-cols-4 gap-2">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div
                    key={i}
                    className="w-full aspect-square bg-gray-200 rounded-lg animate-pulse"
                  />
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-4">
              <div className="h-6 bg-gray-200 rounded w-24 animate-pulse" />
              <div className="h-8 bg-gray-200 rounded w-full animate-pulse" />
              <div className="flex gap-2">
                {Array.from({ length: 3 }).map((_, i) => (
                  <div
                    key={i}
                    className="h-6 bg-gray-200 rounded-full w-20 animate-pulse"
                  />
                ))}
              </div>
              <div className="h-12 bg-gray-200 rounded w-48 animate-pulse" />
              <div className="space-y-2">
                <div className="h-4 bg-gray-200 rounded w-full animate-pulse" />
                <div className="h-4 bg-gray-200 rounded w-3/4 animate-pulse" />
              </div>
              <div className="h-12 bg-gray-200 rounded-lg w-full animate-pulse mt-auto" />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
