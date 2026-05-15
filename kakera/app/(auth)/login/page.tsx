"use client";

import { SubmitEvent, useState } from "react";
import { toast } from "react-toastify";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      setLoading(true);
      const res = await fetch("/api/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
        headers: {
          "Content-Type": "application/json",
        },
      });

      const response = await res.json();
      if (!res.ok) {
        throw response;
      }

      window.location.href = "/products";
    } catch (error) {
      toast.error(
        (error as Error).message || "An error occurred while logging in",
      );
    } finally {
      setLoading(false);
    }
  };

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
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-xl shadow-lg p-10 flex flex-col gap-5"
      >
        <div className="flex flex-col gap-1.5">
          <label className="text-base font-medium text-gray-700">Email</label>
          <input
            placeholder="john@example.com"
            onChange={(e) => {
              setEmail(e.target.value);
            }}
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
            onChange={(e) => {
              setPassword(e.target.value);
            }}
            className="border border-gray-300 rounded-lg px-4 py-3 text-base text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="bg-orange-500 cursor-pointer hover:bg-orange-600 transition-colors text-white font-semibold py-3 text-base rounded-lg mt-1 disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <svg
                className="animate-spin h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8v8z"
                />
              </svg>
              Signing in...
            </span>
          ) : (
            "Sign In"
          )}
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
      </form>
    </div>
  );
}
