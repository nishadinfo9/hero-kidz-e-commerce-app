import { getSingleProduct } from "@/actions/server/product";
import Image from "next/image";
import { FaStar, FaShoppingCart, FaCheckCircle } from "react-icons/fa";

export async function generateMetadata({ params }) {
  const { id } = await params;
  const product = await getSingleProduct(id);

  if (!product) {
    return {
      title: "Product Not Found | Hero Kidz",
      description: "This product does not exist.",
    };
  }

  const shortDescription =
    product.description.replace(/\n/g, " ").slice(0, 155) + "...";

  return {
    title: `${product.title} | Hero Kidz`,
    description: shortDescription,
    keywords: [
      "educational toys",
      "learning toys",
      "kids toys",
      "Hero Kidz",
      product.title,
    ],
    openGraph: {
      type: "website",
      title: `${product.title} | Hero Kidz`,
      description: shortDescription,
      url: `https://hero-kidz-omega.vercel.app/products/${product._id}`,
      images: [
        {
          url: product.image,
          width: 1200,
          height: 630,
          alt: product.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${product.title} | Hero Kidz`,
      description: shortDescription,
      images: [product.image],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

const ProductDetailsPage = async ({ params }) => {
  const { id } = await params;
  const product = await getSingleProduct(id);

  if (!product) {
    return (
      <div className="text-center py-20 text-gray-500">Product not found</div>
    );
  }

  const {
    title,
    bangla,
    image,
    price,
    discount,
    ratings,
    sold,
    reviews,
    description,
    info,
    qna,
  } = product;

  const discountedPrice = discount
    ? Math.round(price - (price * discount) / 100)
    : price;

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Top Section */}
      <div className="grid md:grid-cols-2 gap-8">
        {/* Image */}
        <div className="bg-base-100 rounded-xl shadow p-6">
          <Image
            src={image}
            alt={title}
            width={500}
            height={500}
            className="object-contain mx-auto"
          />
        </div>

        {/* Product Info */}
        <div>
          <h1 className="text-2xl font-bold">{title}</h1>
          <p className="text-sm text-gray-500 mt-1">{bangla}</p>

          {/* Rating */}
          <div className="flex items-center gap-3 mt-3">
            <div className="flex items-center gap-1 text-warning">
              <FaStar />
              <span className="text-base-content font-medium">{ratings}</span>
            </div>
            <span className="text-sm text-gray-500">({reviews} reviews)</span>
            <span className="text-sm text-gray-500">Sold: {sold}</span>
          </div>

          {/* Price */}
          <div className="mt-4">
            <span className="text-3xl font-bold text-primary">
              ৳{discountedPrice}
            </span>

            {discount > 0 && (
              <>
                <span className="line-through text-gray-400 ml-3">
                  ৳{price}
                </span>
                <span className="badge badge-error text-white ml-3">
                  -{discount}%
                </span>
              </>
            )}
          </div>

          {/* Add to Cart */}
          <button className="btn btn-primary mt-6 w-full md:w-auto">
            <FaShoppingCart />
            Add to Cart
          </button>

          {/* Key Features */}
          <div className="mt-6">
            <h3 className="font-semibold mb-2">Key Features</h3>
            <ul className="space-y-2">
              {info.map((item, index) => (
                <li key={index} className="flex items-center gap-2 text-sm">
                  <FaCheckCircle className="text-success" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Description */}
      <div className="mt-10 bg-base-100 shadow rounded-xl p-6">
        <h2 className="text-xl font-semibold mb-3">Product Description</h2>
        <p className="text-sm leading-relaxed whitespace-pre-line">
          {description}
        </p>
      </div>

      {/* Q & A */}
      <div className="mt-8 bg-base-100 shadow rounded-xl p-6">
        <h2 className="text-xl font-semibold mb-4">
          Frequently Asked Questions
        </h2>

        <div className="space-y-4">
          {qna.map((item, index) => (
            <div key={index} className="border-b pb-3">
              <p className="font-medium text-sm">❓ {item.question}</p>
              <p className="text-sm text-gray-600 mt-1">✅ {item.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductDetailsPage;
