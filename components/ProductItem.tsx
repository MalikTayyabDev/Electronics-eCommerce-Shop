// *********************
// Role of the component: Product item component 
// Name of the component: ProductItem.tsx
// Developer: Aleksandar Kuzmanovic
// Version: 1.0
// Component call: <ProductItem product={product} color={color} />
// Input parameters: { product: Product; color: string; }
// Output: Product item component that contains product image, title, link to the single product page, price, button...
// *********************

import Image from "next/image";
import React from "react";
import Link from "next/link";
import ProductItemRating from "./ProductItemRating";
import { sanitize } from "@/lib/sanitize";

const ProductItem = ({
  product,
  color,
}: {
  product: Product;
  color: string;
}) => {
  const imageSrc = product.mainImage
    ? `/${encodeURI(product.mainImage.replace(/^\/+/, ''))}`
    : "/product_placeholder.jpg";

  const formattedPrice = (product.price / 100).toFixed(2);

  return (
    <div className="flex flex-col items-center gap-y-4">
      <Link href={`/product/${product.slug}`}>
        <Image
          src={imageSrc}
          width="0"
          height="0"
          sizes="100vw"
          className="w-auto h-[250px] object-cover rounded-lg"
          alt={sanitize(product?.title) || "Product image"}
        />
      </Link>
      <Link
        href={`/product/${product.slug}`}
        className={
          color === "black"
            ? `text-lg text-black font-semibold mt-2 uppercase hover:underline`
            : `text-lg text-white font-semibold mt-2 uppercase hover:underline`
        }
      >
        {sanitize(product.title)}
      </Link>
      <p
        className={
          color === "black"
            ? "text-xl text-black font-bold"
            : "text-xl text-white font-bold"
        }
      >
        ${formattedPrice}
      </p>

      <ProductItemRating productRating={product?.rating} />
      <Link
        href={`/product/${product?.slug}`}
        className="block w-full text-center uppercase bg-primary text-white py-3 px-6 rounded-lg font-bold hover:bg-accent transition-colors"
      >
        View product
      </Link>
    </div>
  );
};

export default ProductItem;
