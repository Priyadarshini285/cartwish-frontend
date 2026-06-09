import React from "react";
import iphone from "../../assets/images/iphone.png";
import darkscreen from "../../assets/images/darkscreen.png";
import HeroSection from "./HeroSection";
import FeaturedProducts from "./FeaturedProducts";

const HomePage = () => {
  return (
    <div>
      <HeroSection
        title="Buy iphone 17 pro"
        subtitle="Experience the power of the latest iphone 17 with our most Pro camers ever."
        link="/product/69c1ec827f8c6a64b924d1b9"
        image={iphone}
      />
      <FeaturedProducts />
      <HeroSection
        title="Build the ultimate setup"
        subtitle="you can add Studio Display and colour-matched Magic accessories to your bag after configure your Mac mini."
        link="/product/69c1ec827f8c6a64b924d1c1"
        image={darkscreen}
      />
    </div>
  );
};

export default HomePage;
