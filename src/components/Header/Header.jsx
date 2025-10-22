import React, { useState, useContext } from "react";
import { Link } from "react-router-dom";
import UserContext from "../context/UserContext";

function Header() {
  const [btnlog, setBtnlog] = useState("Login");
  const [searchValue, setSearchValue] = useState("");
  const { restaurantList, setFilterList, filterList } = useContext(UserContext);
  const [isMenuOpen, setIsMenuOpen] = useState(false); // for mobile menu toggle

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top px-3">
      
      <Link
        to="/"
        className="navbar-brand d-flex align-items-center"
        onClick={() => setFilterList(restaurantList)}
      >
        <img
          src="https://img.pikbest.com/png-images/20241111/-22creative-food-logo-collection-for-culinary-brands-22_11079861.png!sw800"
          alt="logo"
          width="50"
          height="50"
          className="rounded-circle me-2"
        />
        <span className="fw-bold fs-5">FoodZone</span>
      </Link>

      
      <button
        className="navbar-toggler"
        type="button"
        onClick={() => setIsMenuOpen(!isMenuOpen)}
      >
        <span className="navbar-toggler-icon"></span>
      </button>

      
      <div className={`collapse navbar-collapse ${isMenuOpen ? "show" : ""}`}>
      
        <div className="d-flex flex-column flex-lg-row align-items-center ms-lg-3 my-2 my-lg-0 w-100">
          <button
            className="btn btn-primary mb-2 mb-lg-0 me-lg-3"
            style={{ height: "40px" }}
            onClick={() => {
              const sorted = [...filterList].sort(
                (a, b) => b.info.avgRating - a.info.avgRating
              );
              setFilterList(sorted);
            }}
          >
            Top Rated
          </button>

          <div className="input-group w-50 w-lg-auto">
            <input
              type="text"
              className="form-control"
              placeholder="Search restaurants..."
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
            />
            <button
              className="btn btn-secondary"
              onClick={() => {
                const updateValue = restaurantList.filter((item) =>
                  item.info.name
                    .toLowerCase()
                    .includes(searchValue.toLowerCase())
                );
                setFilterList(updateValue);
              }}
            >
              Search
            </button>
          </div>
        </div>

      
        <ul className="navbar-nav ms-auto align-items-lg-center mt-3 mt-lg-0">
          <li className="nav-item mx-2">
            <Link
              to="/"
              className="nav-link text-white"
              onClick={() => setFilterList(restaurantList)}
            >
              Home
            </Link>
          </li>
          <li className="nav-item mx-2">
            <Link to="/about" className="nav-link text-white">
              AboutUs
            </Link>
          </li>
          <li className="nav-item mx-2">
            <Link to="/contact" className="nav-link text-white">
              Contact
            </Link>
          </li>

          <li className="nav-item mx-2">
            <button
              className="btn btn-outline-light"
              onClick={() =>
                btnlog === "Login"
                  ? setBtnlog("Logout")
                  : setBtnlog("Login")
              }
            >
              {btnlog}
            </button>
          </li>

          <li className="nav-item mx-2">
            <i className="bi bi-cart fs-4 text-white"></i>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Header;
