import { useState, useEffect } from "react";
import "./Product.css";
function Dashboard() {
  const [data, setData] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const handleChange = (e) => {};

  useEffect(() => {
    const fetchJeweleryData = async () => {
      try {
        const response = await fetch("https://fakestoreapi.com/products");
        if (!response.ok) {
          throw new Error("Fetch Failed");
        }
        console.log("Fetch sucessfull");
        const result = await response.json();
        setData(result);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchJeweleryData();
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
      <h1></h1>
      <div className="product-grid">
        {data.map((product) => (
          <div key={product.id} className="product-container">
            <h2>{product.title}</h2>
            <img src={product.image} alt="product-image" />
            <p className="price">${product.price}</p>
            <p className="description"> {product.description}</p>
            <p className="rating">
              Rating: {product.rating.rate}★ Count: {product.rating.count}
              <button onClick={handleChange}>Buy now</button>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;
