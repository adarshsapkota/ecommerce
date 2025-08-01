import { useState, useEffect } from "react";
import "./Product.css";

function Men() {
  const [data, setData] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchmendata = async () => {
      try {
        const response = await fetch(
          "https://fakestoreapi.com/products/category/men's%20clothing"
        );
        if (!response.ok) {
          throw new Error("Fetch unsucessfull");
        } else if (response.ok) {
          console.log("Fetch Sucessfull");
        }
        const result = await response.json();
        setData(result);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchmendata();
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
      <h1>Men's Clothing</h1>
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

export default Men;
