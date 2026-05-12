"use client";

export default function LoginPage() {
  return (
    <div className="w-full max-w-md px-4">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-black tracking-tight text-orange-500">
          欠片 <span className="text-gray-800">Kakera!</span>
        </h1>
        <p className="text-gray-500 mt-2 text-sm">
          Explore your Hobby with Kakera!
        </p>
      </div>
      <div className="bg-white rounded-xl shadow-lg p-10 flex flex-col gap-5">
        <div className="flex flex-col gap-1.5">
          <label className="text-base font-medium text-gray-700">Email</label>
          <input
            type="email"
            placeholder="john@example.com"
            className="border border-gray-300 rounded-lg px-4 py-3 text-base text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-base font-medium text-gray-700">
            Password
          </label>
          <input
            type="password"
            placeholder="Min. 5 characters"
            className="border border-gray-300 rounded-lg px-4 py-3 text-base text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent"
          />
        </div>
        <button className="bg-orange-500 hover:bg-orange-600 transition-colors text-white font-semibold py-3 text-base rounded-lg mt-1">
          Sign In
        </button>
        <p className="text-center text-sm text-gray-500">
          Don't have an account?{" "}
          <a
            href="/register"
            className="text-orange-500 hover:underline font-medium"
          >
            Register here!
          </a>
        </p>
      </div>
    </div>
  );
}
