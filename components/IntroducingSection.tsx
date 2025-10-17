// *********************
// Role of the component: IntroducingSection with the text "Introducing Singitronic"
// Name of the component: IntroducingSection.tsx
// Developer: Aleksandar Kuzmanovic
// Version: 1.0
// Component call: <IntroducingSection />
// Input parameters: no input parameters
// Output: Section with the text "Introducing Singitronic" and button
// *********************

import Link from "next/link";
import React from "react";

const IntroducingSection = () => {
  return (
    <div className="py-8 bg-primary">
      <div className="text-center flex flex-col gap-y-3 items-center max-md:py-4">
        <h2 className="text-white text-4xl font-bold text-center max-md:text-2xl">
          MEGA BRAND SALE UP TO 50% OFF
        </h2>
        <Link href="/shop" className="btn btn-secondary text-primary bg-white font-bold px-8 py-2 text-lg hover:bg-accent max-md:text-base">
          SHOP NOW
        </Link>
      </div>
    </div>
  );
};

export default IntroducingSection;
