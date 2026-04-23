// Wishlist.js

import React from "react";
import { useCart } from "./CartContext";
import "./Wishlist.css"

function Wishlist() {
  const {
    wishlist,
    removeFromWishlist,
    addToCart,
  } = useCart();

  return (
    <div className="wishlist-page">
      <h2>My Wishlist</h2>

      {wishlist.length === 0 ? (
        <p className="empty-text">
          Your wishlist is empty
        </p>
      ) : (
        <div className="wishlist-grid">
          {wishlist.map((item) => (
            <div
              key={item.id}
              className="wishlist-card"
            >
              <img
                src={item.image}
                alt={item.name}
              />

              <h4>{item.name}</h4>

              <p className="price">
                ₹{item.price}
              </p>

              <div className="wish-buttons">
                <button
                  onClick={() =>
                    addToCart(item)
                  }
                >
                  Add To Cart
                </button>

                <button
                  onClick={() =>
                    removeFromWishlist(
                      item.id
                    )
                  }
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Wishlist;