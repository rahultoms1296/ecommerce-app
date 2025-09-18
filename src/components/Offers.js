import React from "react";
import electroicsImg from '../assets/today-electronics-offers.jpg'
import buy1Img from '../assets/buy-one-get-free-banner-600nw-2424125935.webp'
import homeImg from '../assets/home essentials.png'

function Offers() {
  const offers = [
    { id: 1, title: "50% Off Electronics", img: electroicsImg },
    { id: 2, title: "Buy 1 Get 1 Free", img: buy1Img },
    { id: 3, title: "Home Essentials Sale", img: homeImg },
  ];

  return (
    <div className="row">
      {offers.map((offer) => (
        <div className="col-md-4 mb-3" key={offer.id}>
          <div className="card">
            <img src={offer.img} className="card-img-top" alt={offer.title} />
            <div className="card-body text-center">
              <h6>{offer.title}</h6>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Offers;
