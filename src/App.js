import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import Watch from "./components/Watch";
import Order from "./components/Order";
import About from "./components/About";
import Navbar from "./components/Navbar";
import Account from "./components/Account";
import ForHim from "./components/ForHim";
import ForHer from "./components/ForHer";
import { CartProvider } from "./components/CartContext"; // ✅ add this
import Wishlist from "./components/Wishlist";
import TrackOrder from "./components/TrackOrder";
import "./App.css";
function App() {
  return (
    <BrowserRouter>
      <CartProvider> {/* ✅ yaha wrap karo */}

        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/watch" element={<Watch />} />
          <Route path="/order" element={<Order />} />
          <Route path="/about" element={<About />} />
          <Route path="/account" element={<Account />} />
          <Route path="/for-him" element={<ForHim />} />
          <Route path="/for-her" element={<ForHer />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/track" element={<TrackOrder />} />
          
        </Routes>
         
      </CartProvider>
    </BrowserRouter>
  );
}

export default App;