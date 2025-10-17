import React from "react";
import ProductItem from "./ProductItem";
import Heading from "./Heading";
import UrgencyText from "./UrgencyText";
import apiClient from "@/lib/api";

const FlashSalesSection = async () => {
  let products = [];
  
  try {
    // Fetch all products, same as ProductsSection
    const data = await apiClient.get("/api/products");
    
    if (!data.ok) {
      console.error('Failed to fetch products for flash sales:', data.statusText);
      products = [];
    } else {
      const result = await data.json();
      products = Array.isArray(result) ? result.slice(0, 6) : []; // Take first 6 for flash sales
    }
  } catch (error) {
    console.error('Error fetching flash sales products:', error);
    products = [];
  }

  return (
    <div className="bg-base-100 py-10 border-t border-primary">
      <div className="max-w-screen-2xl mx-auto">
        <div className="flex items-center justify-between px-10 mb-5">
          <div className="text-primary">
            <Heading title="FLASH SALES" />
          </div>
          <div className="text-accent">
            <UrgencyText stock={50} />
          </div>
        </div>
        <div className="grid grid-cols-6 justify-items-center max-w-screen-2xl mx-auto py-10 gap-x-2 px-10 gap-y-8 max-xl:grid-cols-4 max-lg:grid-cols-3 max-md:grid-cols-2 max-sm:grid-cols-1">
          {products.length > 0 ? (
            products.map((product: any) => (
              <ProductItem key={product.id} product={product} color="black" />
            ))
          ) : (
            <div className="col-span-full text-center text-neutral py-10">
              <p>No flash sales available at the moment.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FlashSalesSection;
