import React, { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import { useSearch } from "../context/SearchContext";

function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { searchTerm, setSearchTerm } = useSearch();

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      });
    
    setSearchTerm(""); // 👈 reset search term when ProductList loads
  }, [setSearchTerm]);

  if (loading) return <p>Loading products...</p>;

  const filtered = products.filter((p) =>
    p.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (filtered.length === 0) {
    return <p>No products available</p>;
  }

  return (
    <div className="row">
      {filtered.map((p) => (
        <div className="col-md-3 mb-4" key={p.id}>
          <ProductCard product={p} />
        </div>
      ))}
    </div>
  );
}

export default ProductList;
