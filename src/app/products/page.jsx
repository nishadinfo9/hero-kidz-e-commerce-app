import Products from "@/components/home/Products";
import React from "react";

export const metadata = {
  title: "Hero Kidz | Browse Educational Toys for Kids’ Learning & Play",
  description:
    "Explore Hero Kidz products: fun, safe, and educational toys that help children learn counting, numbers, and develop creativity and cognitive skills.",
  keywords: [
    "educational toys",
    "learning toys",
    "kids toys",
    "Hero Kidz",
    "products",
  ],
  openGraph: {
    title: "Hero Kidz | Browse Educational Toys for Kids’ Learning & Play",
    description:
      "Explore Hero Kidz products: fun, safe, and educational toys that help children learn counting, numbers, and develop creativity and cognitive skills.",
    type: "website",
    url: "https://hero-kidz-omega.vercel.app/products",
    images: [
      {
        url: "https://i.ibb.co.com/M5sjmwV5/image.png",
        width: 1200,
        height: 630,
        alt: "Hero Kidz Products",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hero Kidz | Browse Educational Toys for Kids’ Learning & Play",
    description:
      "Explore Hero Kidz products: fun, safe, and educational toys that help children learn counting, numbers, and develop creativity and cognitive skills.",
    images: ["https://i.ibb.co.com/M5sjmwV5/image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const page = () => {
  return (
    <div>
      <Products />
    </div>
  );
};

export default page;
