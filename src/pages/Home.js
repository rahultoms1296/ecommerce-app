import React from "react";
import CarouselBanner from "../components/CarouselBanner";
import Offers from "../components/Offers";

function Home() {
  return (
    <div>
      <CarouselBanner />
      <h3 className="mb-3">Latest Offers</h3>
      <Offers />
    </div>
  );
}

export default Home;
