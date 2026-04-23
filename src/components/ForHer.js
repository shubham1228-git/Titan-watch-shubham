import React from "react";
import "./forhim$forher.css";

const products = [
  {
    id: 1,
    badge: "Trending",
    name: "Raga | Women's Watch",
    desc: "Titan Raga Showstopper Quartz Analog with Rose Gold Dial",
    price: 6395,
    rating: 5.0,
    reviews: 9,
    stock: null,
    image: "/wowatch1.webp",
  },
  {
    id: 2,
    badge: "Most Gifted",
    name: "Raga | Women's Watch",
    desc: "Titan Raga Showstopper Quartz Analog Chain Strap",
    price: 6395,
    rating: 4.4,
    reviews: 5,
    stock: null,
    image: "/wowatch2.webp",
  },
  {
    id: 3,
    badge: null,
    name: "Raga | Women's Watch",
    desc: "Titan Raga Showstopper Quartz Analog Gold Mesh",
    price: 5845,
    rating: 5.0,
    reviews: 5,
    stock: null,
    image: "/wowatch3.webp",
  },
  {
    id: 4,
    badge: null,
    name: "Raga | Women's Watch",
    desc: "Titan Raga Showstopper Quartz Analog Crystal Bezel",
    price: 5495,
    rating: 4.5,
    reviews: 8,
    stock: 3,
    image: "/wowatch4.webp",
  },
  {
    id: 5,
    badge: null,
    name: "Raga | Women's Watch",
    desc: "Titan Raga Blue Dial Quartz Analog",
    price: 6395,
    rating: 5.0,
    reviews: 4,
    stock: 4,
    image: "/wowatch5.webp",
  },
  {
    id: 6,
    badge: null,
    name: "Raga | Women's Watch",
    desc: "Titan Raga Champagne Dial Quartz Analog",
    price: 6345,
    rating: 4.8,
    reviews: 5,
    stock: null,
    image: "/wowatch6.webp",
  },
  {
    id: 7,
    badge: null,
    name: "Titan | Women's Watch",
    desc: "Titan Purple Glam It Up Pink Dial Quartz",
    price: 6345,
    rating: 3.8,
    reviews: 17,
    stock: null,
    image: "/wowatch7.jpg",
  },
  {
    id: 8,
    badge: null,
    name: "Titan | Women's Watch",
    desc: "Titan Purple Stackables Quartz Analog Black Dial",
    price: 9145,
    rating: 4.9,
    reviews: 7,
    stock: null,
    image: "/wowatch8.webp",
  },
  {
  id: 9,
  badge: null,
  name: "Raga | Women's Watch",
  desc: "Titan Raga Showstopper Quartz Analog Gold Dial",
  price: 4895,
  rating: 4.6,
  reviews: 8,
  stock: null,
  image: "/wowatch9.webp",
},
{
  id: 10,
  badge: null,
  name: "Titan | Women's Watch",
  desc: "Titan Purple Acetate Black Dial Analog",
  price: 7995,
  rating: 5.0,
  reviews: 1,
  stock: null,
  image: "/wowatch10.webp",
},
{
  id: 11,
  badge: null,
  name: "Raga | Women's Watch",
  desc: "Titan Raga Showstopper Quartz Analog White Dial",
  price: 4845,
  rating: 5.0,
  reviews: 1,
  stock: null,
  image: "/wowatch11.webp",
},
{
  id: 12,
  badge: null,
  name: "Raga | Women's Watch",
  desc: "Titan Raga Showstopper Quartz Analog Silver Dial",
  price: 6345,
  rating: 4.6,
  reviews: 8,
  stock: null,
  image: "/wowatch12.webp",
}

];

function ForHim() {
  return (
    <div className="product-page">

      <div className="top-bar">
        <h2>Trending Watches For Him</h2>
        <select>
          <option>Sort By: Best Sellers</option>
          <option>Price Low to High</option>
          <option>Price High to Low</option>
        </select>
      </div>

      <div className="content">

        <div className="filters">
          <h3>Filter By</h3>

          <h4>Brands</h4>
          <label><input type="checkbox" /> Titan</label>
          <label><input type="checkbox" /> Tommy Hilfiger</label>
          <label><input type="checkbox" /> Police</label>

          <h4>Price</h4>
          <label><input type="checkbox" /> Under ₹5,000</label>
          <label><input type="checkbox" /> ₹5,000 - ₹10,000</label>
          <label><input type="checkbox" /> Above ₹10,000</label>
        </div>

        <div className="product-grid">
          {products.map((item) => (
            <div key={item.id} className="product-card">

              {item.tag && <span className="tag">{item.tag}</span>}

              <img src={item.image} alt={item.name} />

              <div className="details">

                <div className="rating">
                  ⭐ {item.rating}
                  {item.reviews && (
                    <span className="reviews"> ({item.reviews})</span>
                  )}
                </div>

                <p className="brand-category">
                  {item.brand} | {item.category}
                </p>

                <p className="product-name">{item.name}</p>

                <p className="price">
                  ₹{item.price.toLocaleString()}
                </p>

                {item.stock && (
                  <p className="stock">{item.stock}</p>
                )}

              </div>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default ForHim;
