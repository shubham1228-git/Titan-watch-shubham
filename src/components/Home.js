import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";


function Home() {

  const slides = [
    { image: "/slide1.webp", label: "Sale" },
    { image: "/slide2.webp", label: "Raga" },
    { image: "/slide3.webp", label: "Grand Master" },
    { image: "/slide4.webp", label: "Smart" },
    { image: "/slide5.webp", label: "International" },
    { image: "/slide6.webp", label: "Premium" },
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 3500);

    return () => clearInterval(interval);
   },[ ]);

  return (
    <div className="home">

      {/* ⭐ HERO SLIDER ⭐ */}
      <section className="slider-section">
        <div
          className="slider-wrapper"
          style={{ transform: `translateX(-${current * 100}%)` }}
        >
          {slides.map((slide, index) => (
            <div
              key={index}
              className="slide"
              style={{ backgroundImage: `url(${slide.image})` }}
            ></div>
          ))}
        </div>
      </section>

      {/* ⭐ CATEGORY MENU ⭐ */}
      <div className="slider-menu">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`menu-item ${index === current ? "active-menu" : ""}`}
            onClick={() => setCurrent(index)}
          >
            {slide.label}
          </div>
        ))}
      </div>

      {/* ⭐ LUXURY SECTION 1 ⭐ */}
      <section className="luxury-section">
        <div className="luxury-image">
          <img src="/Regalia.webp" alt="titan luxury watch"/>
        </div>
        <div className="luxury-details">
          <h2>Titan Regalia Premium Edition</h2>
          <h3>₹44,994</h3>
          <p>
            Crafted with sapphire crystal glass, premium stainless steel body,
            and Swiss precision movement.
          </p>
          <button className="buy-btn">Explore Collection</button>
        </div>
      </section>

      {/* ⭐ LUXURY SECTION 2 ⭐ */}
      <section className="luxury-section">
        <div className="luxury-image">
          <img src="/premuim.webp" alt="titan luxury watch"/>
        </div>
        <div className="luxury-details">
          <h2>Titan Stellar Wandering Hour Automatic</h2>
          <h3>₹179,995</h3>
          <p>
            Automatic analog watch with crystallized titanium case.
          </p>
          <button className="buy-btn">Explore Collection</button>
        </div>
      </section>

      {/* ⭐ FOR HIM / FOR HER SECTION ⭐ */}
      <section className="category-banners">

        <Link to="/for-him" className="category-card">
          <div 
             className="cat-image"
             style={{ backgroundImage: "url('/forhim.webp')" }}
        ></div>

          <div className="cat-text">
          </div>
        </Link>

        <Link to="/for-her" className="category-card">
          <div 
        className="cat-image"
            style={{ backgroundImage: "url('/forher.webp')" }}
            ></div>

          <div className="cat-text">
           
          </div>
        </Link>

      </section>

    </div>
  );
}

export default Home;
