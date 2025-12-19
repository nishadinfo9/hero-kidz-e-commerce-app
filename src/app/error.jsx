"use client";
import Link from "next/link";
import { FaBug, FaHome, FaRedo } from "react-icons/fa";

export default function GlobalError({ error }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-base-200 px-4">
      <div className="max-w-md w-full bg-base-100 shadow-xl rounded-2xl p-8 text-center">
        <div className="flex justify-center text-error text-5xl mb-4">
          <FaBug />
        </div>
        <p className="text-2xl font-bold text-gray-500 mb-6">
          {error?.message || "An unexpected error occurred."}
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button className="btn btn-primary">
            <FaRedo />
            Try Again
          </button>
          <Link href="/" className="btn btn-outline">
            <FaHome />
            Go Home
          </Link>
        </div>
      </div>
    </div>
  );
}
