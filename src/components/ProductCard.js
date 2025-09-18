import React from "react";
import { Link, useNavigate } from "react-router-dom"; // 👈 add useNavigate
import { useCart } from "../context/CartContext";

function ProductCard({ product }) {
  const { addToCart } = useCart();
  const navigate = useNavigate(); // 👈 create navigate function

  const handleAddToCart = () => {
    addToCart(product);   // add to cart first
    navigate("/cart");    // then redirect to cart page
  };

  return (
    <div className="card h-100">
      <img
        src={product.image}
        className="card-img-top"
        alt={product.title}
        style={{ height: "200px", objectFit: "contain" }}
      />
      <div className="card-body">
        <h6 className="card-title">{product.title}</h6>
        <p className="fw-bold">${product.price}</p>
        <Link to={`/products/${product.id}`} className="btn btn-sm btn-outline-primary me-2">
          View
        </Link>
        <button
          className="btn btn-sm btn-success"
          onClick={handleAddToCart} // 👈 updated handler
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default ProductCard;

