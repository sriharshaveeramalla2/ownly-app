import React from "react";
import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import { useSelector } from "react-redux";

import AboutUs from "./AboutUs";
import Home from "./Home";
import Soup from "./Soup";
import Starters from "./Starters";
import Nonveg from "./Nonveg";
import Veg from "./Veg";
import Desserts from "./Desserts";
import Drinks from "./Drinks";
import Cart from "./Cart";

function App() {
  const cartItems = useSelector((state) => state.cart || []);

  const navStyle = {
    width: "100%",
    minHeight: "80px",
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "15px 30px",
    backgroundColor: "white",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    boxSizing: "border-box"
  };

  const linksStyle = {
    display: "flex",
    flexDirection: "row",
    flexWrap: "nowrap",
    alignItems: "center",
    gap: "25px"
  };

  const linkStyle = {
    textDecoration: "none",
    color: "#333",
    fontSize: "16px",
    fontWeight: "600",
    whiteSpace: "nowrap"
  };

  return (
    <BrowserRouter>
      <nav style={navStyle}>
        <h1 style={{
          color: "#f56b0a",
          fontSize: "28px",
          margin: 0,
          whiteSpace: "nowrap"
        }}>
          🍽️ ownly app
        </h1>

        <div style={linksStyle}>
          <Link style={linkStyle} to="/home">🏠 Home</Link>
          <Link style={linkStyle} to="/soup">Soup</Link>
          <Link style={linkStyle} to="/starters">Starters</Link>
          <Link style={linkStyle} to="/veg">🥗 Veg</Link>
          <Link style={linkStyle} to="/nonveg">🍗 Nonveg</Link>
          <Link style={linkStyle} to="/desserts"> Desserts</Link>
          <Link style={linkStyle} to="/drinks">Drinks</Link>
          <Link style={linkStyle} to="/aboutus">AboutUs</Link>
          <Link style={linkStyle} to="/cart">🛒 Cart ({cartItems.length})</Link>
        </div>
      </nav>

      <Routes>
        <Route path="/home" element={<Home />} />
        <Route path="/soup" element={<Soup />} />
        <Route path="/starters" element={<Starters />} />
        <Route path="/veg" element={<Veg />} />
        <Route path="/nonveg" element={<Nonveg />} />
        <Route path="/aboutus" element={<AboutUs />} />
        <Route path="/desserts" element={<Desserts />} />
        <Route path="/drinks" element={<Drinks />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;