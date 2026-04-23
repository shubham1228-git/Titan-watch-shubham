import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import {
  FaSearch,
  FaUser,
  FaHeart,
  FaShoppingBag,
  FaTruck,
  FaHome
} from "react-icons/fa";

function Navbar() {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    if (e.key === "Enter" && search.trim() !== "") {
      navigate(`/search?q=${search}`);
      setSearch("");
    }
  };

  return (
    <>
      <div className="top-header">
        <div className="logo">
          <h2>TITAN</h2>
        </div>

        <div className="search-bar">
          <FaSearch className="search-icon" />

          <input
            type="text"
            placeholder="Search Watches..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            onKeyDown={handleSearch}
          />
        </div>

        <div className="icons">
          <Link to="/" className="icon-item">
            <FaHome />
            <span>Home</span>
          </Link>

          <Link
            to="/account"
            className="icon-item"
          >
            <FaUser />
            <span>Account</span>
          </Link>

          <Link
            to="/wishlist"
            className="icon-item"
          >
            <FaHeart />
            <span>Wishlist</span>
          </Link>

          <Link
            to="/order"
            className="icon-item"
          >
            <FaShoppingBag />
            <span>Cart</span>
          </Link>

          <Link
            to="/track"
            className="icon-item"
          >
            <FaTruck />
            <span>Track Order</span>
          </Link>
        </div>
      </div>

      <div className="category-bar">
        <ul>
          <li className="menu-item">
            MEN
            <div className="dropdown">
              <ul>
                <li>Analog Watches</li>
                <li>Digital Watches</li>
                <li>Chronograph</li>
                <li>Automatic</li>
                <li>Luxury Watches</li>
              </ul>
            </div>
          </li>

          <li className="menu-item">
            WOMEN
            <div className="dropdown">
              <ul>
                <li>Analog Watches</li>
                <li>Smart Watches</li>
                <li>Luxury Watches</li>
                <li>Leather Strap</li>
                <li>Gift Sets</li>
              </ul>
            </div>
          </li>

          <li className="menu-item">
            SMART WATCHES
            <div className="dropdown">
              <ul>
                <li>Bluetooth Calling</li>
                <li>AMOLED Display</li>
                <li>Fitness Tracker</li>
                <li>GPS Enabled</li>
                <li>Best Sellers</li>
              </ul>
            </div>
          </li>

          <li className="menu-item">
            PREMIUM WATCHES
            <div className="dropdown">
              <ul>
                <li>Swiss Automatic</li>
                <li>Gold Collection</li>
                <li>Sapphire Crystal</li>
                <li>Luxury Strap</li>
                <li>Exclusive Editions</li>
              </ul>
            </div>
          </li>

          <li className="menu-item">
            INTERNATIONAL BRANDS
            <div className="dropdown">
              <ul>
                <li>Fossil</li>
                <li>Tommy Hilfiger</li>
                <li>Police</li>
                <li>Armani</li>
                <li>Guess</li>
              </ul>
            </div>
          </li>

          <li className="menu-item">
            GIFTING
            <div className="dropdown">
              <ul>
                <li>For Men</li>
                <li>For Women</li>
                <li>Couple Watches</li>
                <li>Birthday Gifts</li>
                <li>Anniversary</li>
              </ul>
            </div>
          </li>

          <li className="menu-item">
            SALE
            <div className="dropdown">
              <ul>
                <li>Flat 20% Off</li>
                <li>Up to 50% Off</li>
                <li>Clearance Sale</li>
                <li>Smart Watch Deals</li>
                <li>Last Chance</li>
              </ul>
            </div>
          </li>

          <li>SERVICE</li>
          <li>MORE</li>
        </ul>
      </div>

      <div className="location-strip">
        📍 Check availability by location →
      </div>
    </>
  );
}

export default Navbar;