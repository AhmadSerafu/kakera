"use client";

import { SubmitEvent, useState } from "react";
import { toast } from "react-toastify";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/register", {
        method: "POST",
        body: JSON.stringify({ name, username, email, password }),
        headers: {
          "Content-Type": "application/json",
        },
      });

      const response = await res.json();
      if (!res.ok) {
        throw response;
      }

      toast.success("Register success!");
      setTimeout(() => {
        window.location.href = "/login";
      }, 300);
    } catch (error) {
      toast.error(
        (error as Error).message || "An error occurred while registering",
      );
    }
  };

  return (
    <div className="w-full max-w-md px-4">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-black tracking-tight text-orange-500">
          欠片 <span className="text-gray-800">Kakera!</span>
        </h1>
        <p className="text-gray-500 mt-2 text-sm">Start your Hobby Journey!</p>
      </div>
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-xl shadow-lg p-10 flex flex-col gap-5"
      >
        <div className="flex flex-col gap-1.5">
          <label className="text-base font-medium text-gray-700">
            Full Name
          </label>
          <input
            type="text"
            placeholder="Keiryu"
            onChange={(e) => {
              setName(e.target.value);
            }}
            className="border border-gray-300 rounded-lg px-4 py-3 text-base text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-base font-medium text-gray-700">
            Username
          </label>
          <input
            type="text"
            placeholder="keiryu"
            onChange={(e) => {
              setUsername(e.target.value);
            }}
            className="border border-gray-300 rounded-lg px-4 py-3 text-base text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-base font-medium text-gray-700">Email</label>
          <input
            type="email"
            placeholder="keiryu@example.com"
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
          className="bg-orange-500 cursor-pointer hover:bg-orange-600 transition-colors text-white font-semibold py-3 text-base rounded-lg mt-1"
        >
          Register
        </button>
        <p className="text-center text-sm text-gray-500">
          Already have an account?{" "}
          <a
            href="/login"
            className="text-orange-500 hover:underline font-medium"
          >
            Sign in here!
          </a>
        </p>
      </form>
    </div>
  );
}
