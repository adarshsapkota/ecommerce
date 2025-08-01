import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Dashboard from "./Components/Dashboard";
import Cart from "./Components/Cart";
import Women from "./Components/Women";
import Men from "./Components/Men";
import Electronics from "./Components/Electronics";
import Jewelery from "./Components/jewelery";

function App() {
  return (
    <BrowserRouter>
      <div className="main-application">
        <nav className="navigation">
          <Link to="/" className="link">
            Home
          </Link>
          <Link to="/cart" className="link">
            Cart
          </Link>
          <Link to="/men" className="link">
            Men
          </Link>
          <Link to="/women" className="link">
            Women
          </Link>
          <Link to="/electronics" className="link">
            Electronics
          </Link>
          <Link to="/Jewelery" className="link">
            Jewelery
          </Link>
        </nav>

        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/women" element={<Women />} />
          <Route path="/men" element={<Men />} />
          <Route path="/electronics" element={<Electronics />} />
          <Route path="/Jewelery" element={<Jewelery />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
