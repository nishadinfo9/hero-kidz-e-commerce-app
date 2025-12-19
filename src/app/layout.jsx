import { Poppins } from "next/font/google";
import "./globals.css";
import Footer from "@/components/layouts/Footer";
import Navbar from "@/components/layouts/Navbar";

const poppins = Poppins({ weight: ["100", "200", "400", "500", "600", "800"] });

export const metadata = {
  title: "Hero Kidz | Learning Toys for Kids – Fun, Safe, and Educational",
  description:
    "Hero Kidz offers fun and educational toys for children. Explore products that boost learning, counting, creativity, and cognitive skills.",
  keywords: [
    "educational toys",
    "learning toys",
    "kids toys",
    "cognitive development",
    "Hero Kidz",
    "number and counting",
    "math toys",
    "safe toys for kids",
  ],
  authors: [{ name: "Hero Kidz", url: "https://hero-kidz-omega.vercel.app" }],
  creator: "Hero Kidz",
  publisher: "Hero Kidz",
  category: "Education",
  openGraph: {
    type: "website",
    title: "Hero Kidz | Learning Toys for Kids – Fun, Safe, and Educational",
    description:
      "Hero Kidz offers fun and educational toys for children. Explore products that boost learning, counting, creativity, and cognitive skills.",
    url: "https://hero-kidz-omega.vercel.app",
    siteName: "Hero Kidz",
    images: [
      {
        url: "https://i.ibb.co.com/Jw4nb0Ms/image.png",
        width: 800,
        height: 800,
        alt: "Hero Kidz Logo",
      },
      {
        url: "https://i.ibb.co.com/S4SjsL19/image.png",
        width: 1200,
        height: 630,
        alt: "Hero Kidz Home Page",
      },
      {
        url: "https://i.ibb.co.com/M5sjmwV5/image.png",
        width: 1200,
        height: 630,
        alt: "Hero Kidz Products",
      },
      {
        url: "https://i.ibb.co.com/jZHf0kv1/image.png", // product details
        width: 1200,
        height: 630,
        alt: "Hero Kidz Product Details",
      },
    ],
  },
  twitter: {
    title: "Hero Kidz | Learning Toys for Kids – Fun, Safe, and Educational",
    description:
      "Hero Kidz offers fun and educational toys for children. Explore products that boost learning, counting, creativity, and cognitive skills.",
    site: "@HeroKidz",
    creator: "@HeroKidz",
    images: [
      "https://i.ibb.co.com/Jw4nb0Ms/image.png",
      "https://i.ibb.co.com/S4SjsL19/image.png",
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="manifest" href="/site.webmanifest" />
      </head>

      <body className={`${poppins.className} antialiased`}>
        <header className="md:w-11/12 mx-auto px-4 sm:px-6">
          <Navbar />
        </header>
        <main className="md:w-11/12 mx-auto">{children}</main>
        <footer className="md:w-11/12 mx-auto">
          <Footer />
        </footer>
      </body>
    </html>
  );
}
