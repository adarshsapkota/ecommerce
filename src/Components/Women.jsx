import { useState, useEffect } from "react";
import "./Product.css";

function Women() {
  const [data, setData] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchwomendata = async () => {
      try {
        const response = await fetch(
          "https://fakestoreapi.com/products/category/women's%20clothing"
        );
        if (!response.ok) {
          throw new Error("Fetch unsucessfull");
        }
        const result = await response.json();
        setData(result);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchwomendata();
  }, []);
  if (loading)
    return (
      <div className="loading">
        <p>Loading...</p>
      </div>
    );

  if (error)
    return (
      <div className="error">
        <p> Error : {error}</p>
      </div>
    );

  return (
    <div className="Main-container">
      <h1>Women's Clothing</h1>
      <div className="product-grid">
        {data.map((product) => (
          <div key={product.id} className="product-container">
            <h2>{product.title}</h2>
            <img src={product.image} alt="product-image" />
            <p className="price">${product.price}</p>
            <p className="description"> {product.description}</p>
            <p className="rating">
              Rating: {product.rating.rate}★ Count: {product.rating.count}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Women;
