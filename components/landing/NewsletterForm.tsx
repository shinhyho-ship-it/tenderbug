"use client";

import { useState } from "react";

interface NewsletterFormProps {
  variant?: "default" | "vertical";
  className?: string;
}

export default function NewsletterForm({
  variant = "default",
  className = "",
}: NewsletterFormProps) {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement newsletter signup
    console.log("Newsletter signup:", email);
  };

  if (variant === "vertical") {
    return (
      <form
        onSubmit={handleSubmit}
        className={`flex flex-col gap-2 ${className}`}
      >
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className="w-full px-4 py-3 border border-gray-300 rounded-lg text-base text-gray-900 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
        />
        <button
          type="submit"
          className="w-full px-6 py-3 bg-[#f48716] text-white rounded-lg font-normal text-base hover:bg-[#e07814] transition-colors"
        >
          join waitlist
        </button>
      </form>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`flex flex-col sm:flex-row gap-2 ${className}`}
    >
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="you@example.com"
        className="flex-1 min-w-[240px] px-4 py-3 border border-gray-300 rounded-lg text-base text-gray-900 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
      />
      <button
        type="submit"
        className="px-6 py-3 bg-[#f48716] text-white rounded-lg font-normal text-base hover:bg-[#e07814] transition-colors whitespace-nowrap"
      >
        join waitlist
      </button>
    </form>
  );
}


