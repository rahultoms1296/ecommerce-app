import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";  // 👈 add useNavigate here
import { useCart } from "../context/CartContext";

function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const { addToCart } = useCart();
  const navigate = useNavigate();  // 👈 create navigate function

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data));
  }, [id]);

  if (!product) return <p>Loading...</p>;

  // 👇 create a handler for add to cart + redirect
  const handleAddToCart = () => {
    addToCart(product);     // add to cart first
    navigate("/cart");      // then redirect to /cart
  };

  return (
    <div className="row">
      <div className="col-md-5">
        <img src={product.image} alt={product.title} className="img-fluid" />
      </div>
      <div className="col-md-7">
        <h3>{product.title}</h3>
        <p>{product.description}</p>
        <h4>${product.price}</h4>
        <button className="btn btn-success" onClick={handleAddToCart}>
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default ProductDetail;
