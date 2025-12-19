"use client";
import Image from "next/image";
import Link from "next/link";
import { FaStar, FaShoppingCart, FaEye } from "react-icons/fa";

const ProductCard = ({ product }) => {
  if (!product) {
    throw new Error("Product not found or failed to fetch");
  }

  const { title, image, price, discount, ratings, sold } = product;

  const discountedPrice = discount
    ? Math.round(price - (price * discount) / 100)
    : price;

  return (
    <div className="card bg-base-100 shadow-xl hover:shadow-xl transition duration-300">
      {/* Image */}
      <figure className="relative h-48">
        <Image
          width={200}
          height={180}
          src={image}
          alt={title}
          className="object-contain p-4"
        />

        {discount > 0 && (
          <span className="badge badge-error text-white absolute top-2 left-2">
            -{discount}%
          </span>
        )}
      </figure>

      <div className="card-body p-4">
        <h2 className="card-title text-sm line-clamp-2">{title}</h2>

        <div className="flex items-center justify-between text-sm mt-1">
          <div className="flex items-center gap-1 text-warning">
            <FaStar />
            <span className="text-base-content">{ratings}</span>
          </div>

          <span className="text-xs text-gray-500">Sold: {sold}</span>
        </div>

        <div className="mt-2">
          <span className="text-lg font-bold text-primary">
            ৳{discountedPrice}
          </span>

          {discount > 0 && (
            <span className="text-sm line-through text-gray-400 ml-2">
              ৳{price}
            </span>
          )}
        </div>
        <div className="flex items-center justify-between">
          <button className="btn btn-primary btn-sm ">
            <FaShoppingCart />
            Add to Cart
          </button>
          <Link
            href={`/products/${product._id}`}
            className="btn btn-primary btn-outline btn-sm "
          >
            <FaEye />
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
