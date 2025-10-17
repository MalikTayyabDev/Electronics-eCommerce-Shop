"use client";

import Image from "next/image";
import React, { useState, useEffect } from "react";
import Link from "next/link";

const banners = [
  {
    id: 1,
    image: "/slider image 1.webp",
    title: "Up to 50% Off on Electronics",
    subtitle: "Shop Now for Best Deals",
    link: "/shop"
  },
  {
    id: 2,
    image: "/slider image 2.webp",
    title: "Mega Brand Sale",
    subtitle: "Samsung, Apple & More",
    link: "/shop"
  },
  {
    id: 3,
    image: "/slider image 3.webp",
    title: "Flash Sales Live",
    subtitle: "Limited Time Offers",
    link: "/shop"
  }
];

const BannerSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % banners.length);
    }, 5000); // Auto-slide every 5 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full h-[400px] max-md:h-[250px] overflow-hidden bg-primary">
      {banners.map((banner, index) => (
        <div
          key={banner.id}
          className={`absolute top-0 left-0 w-full h-full transition-transform duration-500 ease-in-out ${
            index === currentSlide ? "translate-x-0" : "translate-x-full"
          } ${index !== currentSlide ? "-translate-x-full" : ""}`}
        >
          <Image
            src={banner.image}
            fill
            alt={banner.title}
            className="object-cover"
            priority={index === 0}
          />
          <div className="absolute inset-0 bg-black bg-opacity-40 flex flex-col justify-center items-start p-8 text-white">
            <h2 className="text-4xl font-bold max-md:text-2xl">{banner.title}</h2>
            <p className="text-xl max-md:text-lg">{banner.subtitle}</p>
            <Link href={banner.link} className="mt-4 btn btn-primary text-white bg-white hover:bg-accent">
              Shop Now
            </Link>
          </div>
        </div>
      ))}
      {/* Navigation Dots */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {banners.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-colors ${
              index === currentSlide ? "bg-white" : "bg-white bg-opacity-50"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default BannerSlider;
