import React from "react";
import "./forhim$forher.css";

const products = [
  {
    id: 1,
    brand: "Titan",
    category: "Men's Watch",
    name: "Titan Minimal Analog",
    price: 3995,
    image: "/watch1.webp",
    rating: 4.4,
    reviews: 121,
    tag: "BEST SELLER",
    stock: ""
  },
  {
    id: 2,
    brand: "Titan",
    category: "Men's Watch",
    name: "Titan Grandmaster Brown Dial",
    price: 11815,
    image: "/watch2.webp",
    rating: 4.4,
    reviews: 235,
    tag: "",
    stock: ""
  },
  {
    id: 3,
    brand: "Titan",
    category: "Men's Watch",
    name: "Titan Timeless Style",
    price: 4245,
    image: "/watch3.jpg",
    rating: 4.4,
    reviews: 181,
    tag: "",
    stock: ""
  },
  {
    id: 4,
    brand: "Titan",
    category: "Men's Watch",
    name: "Titan Elegant Silver",
    price: 3995,
    image: "/watch4.webp",
    rating: 4.4,
    reviews: 98,
    tag: "NEW ARRIVAL",
    stock: ""
  },
  {
    id: 5,
    brand: "Titan",
    category: "Men's Watch",
    name: "Titan Edge Gleam Quartz Analog Green Dial",
    price: 20995,
    rating: 4.4,
    reviews: 481,
    stock: "Only 3 left in Stock!",
    image: "/watch5.webp",
    tag: ""
  },
  {
    id: 6,
    brand: "Titan",
    category: "Men's Watch",
    name: "Titan Men's Timeless Style Watch",
    price: 3995,
    rating: 4.4,
    reviews: 481,
    stock: "Only 2 left in Stock!",
    image: "/watch6.webp",
    tag: ""
  },
  {
    id: 7,
    brand: "Titan",
    category: "Men's Watch",
    name: "Titan Edge Quartz Analog Black Dial",
    price: 15995,
    rating: 4.5,
    reviews: 83,
    stock: "",
    image: "/watch7.webp",
    tag: ""
  },
  {
    id: 8,
    brand: "Titan",
    category: "Men's Watch",
    name: "Titan Edge Whimsey Quartz Analog",
    price: 21995,
    rating: 4.0,
    reviews: 1,
    stock: "",
    image: "/watch8.jpg",
    tag: "NEW ARRIVAL"
  },
  {
    id: 9,
    brand: "Titan",
    category: "Men's Watch",
    name: "Titan Minimalist White Analog With Date",
    price: 8395,
    rating: 4.3,
    reviews: 136,
    stock: "",
    image: "/watch9.jpg",
    tag: ""
  },
  {
    id: 10,
    brand: "Titan",
    category: "Men's Watch",
    name: "Titan Edge Quartz Analog White Dial",
    price: 12795,
    rating: 4.5,
    reviews: 179,
    stock: "",
    image: "/watch10.webp",
    tag: ""
  },
  {
    id: 11,
    brand: "Titan",
    category: "Men's Watch",
    name: "Titan Edge Quartz Analog Brown Strap",
    price: 15295,
    rating: 4.3,
    reviews: 110,
    stock: "",
    image: "/watch11.webp",
    tag: ""
  },
  {
    id: 12,
    brand: "Titan",
    category: "Men's Watch",
    name: "Titan Edge Ceramic Quartz Glossy Green",
    price: 34495,
    rating: 4.6,
    reviews: 17,
    stock: "",
    image: "/watch12.webp",
    tag: ""
  },
  {
  id: 13,
  brand: "Titan",
  category: "WoMen's Watch",
  name: "Titan AiRA Women Smartwatch 1.70” AMOLED Display Rose Gold Strap",
  price: 7499,
  rating: 3.8,
  reviews: 4,
  badge: "Best Seller",
  image: "/watch13.jpg",
  bgType: "light"
},
{
  id: 14,
  brand: "Edge",
  category: "| Men's Watch",
  name: "Titan Edge Fumage Quartz Analog Black Dial Slim Design",
  price: 52995,
  rating: 5.0,
  reviews: 1,
  badge: "Trending",
  image: "/watch14.webp",
  bgType: "light"
},
{
  id: 15,
  brand: "Titan",
  category: "| Men's Watch",
  name: "Titan Quartz Multifunction Blue Dial Brown Leather Strap",
  price: 6395,
  rating: 4.3,
  reviews: 496,
  badge: null,
  image: "/watch15.webp",
  bgType: "dark"
},
{
  id: 16,
  brand: "Titan",
  category: "| Unisex Watch",
  name: "Titan Celestor 2.0 Smartwatch with AMOLED Display & Fitness Tracking",
  price: 11499,
  rating: 4.5,
  reviews: 4,
  badge: "Best Seller",
  image: "/watch16.webp",
  bgType: "light"
},
{
  id: 17,
  brand: "Titan",
  category: "Titan | Men's Watch",
  name: "Titan Edge Slim Stainless Steel Strap Grey Dial Analog",
  price: 20795,
  rating: 4.3,
  reviews: 61,
  badge: null,
  image: "/watch17.webp",
  bgType: "light"
},
{
  id: 18,
  brand: "Titan",
  category: "Titan | Men's Watch",
  name: "Titan Edge Ceramic Quartz Blue Dial Glossy Finish",
  price: 35495,
  rating: 4.5,
  reviews: 195,
  badge: null,
  image: "/watch18.webp",
  bgType: "light"
},
{
  id: 19,
  brand: "Titan",
  category: "Titan | Men's Watch",
  name: "Titan Edge Fusion Quartz Analog Black & Gold Dial",
  price: 28995,
  rating: 4.8,
  reviews: 43,
  badge: null,
  image: "/watch19.webp",
  bgType: "light"
},
{
  id: 20,
  brand: "Titan",
  name: "Titan | Men's Watch",
  category: "Titan Edge Black Dial Analog Leather Strap",
  price: 17295,
  rating: 4.3,
  reviews: 53,
  badge: null,
  image: "/watch20.webp",
  bgType: "light"
},
{
  id: 21,
  brand: "Titan",
  category: "Titan | Men's Watch",
  name: "Titan Edge Metal Quartz Analog Silver Dial Two Toned Stainless Steel Strap",
  price: 17595,
  oldPrice: 21995,
  discount: "20% off",
  rating: 4.3,
  reviews: 100,
  stock: 2,
  badge: null,
  image: "/watch21.webp",
  bgType: "dark"
},
{
  id: 22,
  brand: "Kenneth Cole",
  category: "Kenneth Cole | Men's Watch",
  name: "Kenneth Cole Automatic Skeleton Dial Black Stainless Steel Strap",
  price: 27495,
  rating: null,
  reviews: null,
  stock: 1,
  badge: null,
  image: "/watch22.webp",
  bgType: "light"
},
{
  id: 23,
  brand: "Titan",
  category: "Titan | Men's Watch",
  name: "Titan Edge Silver Dial Analog Stainless Steel Brown Leather Strap",
  price: 12795,
  rating: 4.5,
  reviews: 212,
  stock: null,
  badge: null,
  image: "/watch23.webp",
  bgType: "light"
},
{
  id: 24,
  brand: "Titan",
  category: "Titan | Men's Watch",
  name: "Titan Edge Ceramic Quartz In Arctic White",
  price: 33995,
  rating: 4.9,
  reviews: 45,
  stock: null,
  badge: null,
  image: "/watch24.webp",
  bgType: "light"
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
