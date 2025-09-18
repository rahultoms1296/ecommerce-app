import React from "react";

function CarouselBanner() {
  return (
    <div id="carouselExample" className="carousel slide mb-4">
      <div className="carousel-inner">
        <div className="carousel-item active">
          <img
            src="https://i.pinimg.com/736x/70/89/60/7089604e212198c88e015d4ad0088c28.jpg"
            className="d-block w-100 carousel-img"
            alt="Banner1"
          />
        </div>
        <div className="carousel-item">
          <img
            src="https://img.freepik.com/premium-vector/gradient-sa…scount_475148-1299.jpg?semt=ais_hybrid&w=740&q=80"
            className="d-block w-100 carousel-img"
            alt="Banner2"
          />
        </div>
      </div>
      <button
        className="carousel-control-prev"
        type="button"
        data-bs-target="#carouselExample"
        data-bs-slide="prev"
      >
        <span className="carousel-control-prev-icon"></span>
      </button>
      <button
        className="carousel-control-next"
        type="button"
        data-bs-target="#carouselExample"
        data-bs-slide="next"
      >
        <span className="carousel-control-next-icon"></span>
      </button>
    </div>
  );
}

export default CarouselBanner;
