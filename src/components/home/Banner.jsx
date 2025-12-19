import Image from "next/image";
import React from "react";

const Banner = () => {
  return (
    <div className="flex items-center justify-between">
      <div className="flex-1 space-y-5">
        <h2 className="text-6xl font-bold leading-17">
          Find Your Favorite <span className="text-primary">Toys</span>
        </h2>
        <p className="font-medium">We are help to make it better kids feture</p>
        <button className="btn btn-primary btn-outline">
          Explore Products
        </button>
      </div>
      <div className="flex-1">
        <Image
          className="bg-cover justify-self-end"
          width={500}
          height={400}
          src={"/assets/hero.png"}
          alt="hero-kisz-banner "
        />
      </div>
    </div>
  );
};

export default Banner;
