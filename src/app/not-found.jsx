"use client";

import Link from "next/link";
import { FaHome, FaSearch, FaExclamationTriangle } from "react-icons/fa";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center bg-base-100 shadow-xl rounded-2xl p-8">
        {/* Icon */}
        <div className="flex justify-center mb-4 text-warning text-5xl">
          <FaExclamationTriangle />
        </div>

        {/* Title */}
        <h1 className="text-3xl font-bold mb-2">Page Not Found</h1>

        {/* Description */}
        <p className="text-sm text-gray-500 mb-6">
          Sorry, the page you are looking for doesn’t exist or has been moved.
          Please check the URL or return to a safe page.
        </p>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/" className="btn btn-primary">
            <FaHome />
            Go Home
          </Link>

          <Link href="/products" className="btn btn-outline">
            <FaSearch />
            Browse Products
          </Link>
        </div>
      </div>
    </div>
  );
}
