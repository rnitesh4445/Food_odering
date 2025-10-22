import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-dark text-white pt-4 pb-2 mt-5">
      <div className="container">
        <div className="row text-center text-md-start">
          
          <div className="col-md-4 mb-4">
            <div className="d-flex align-items-center justify-content-center justify-content-md-start mb-2">
              <img
                src="https://img.pikbest.com/png-images/20241111/-22creative-food-logo-collection-for-culinary-brands-22_11079861.png!sw800"
                alt="logo"
                width="60"
                height="60"
                className="rounded-circle me-2"
              />
              <h5 className="fw-bold mb-0">FoodZone</h5>
            </div>
            <p className="text-secondary small">
              Discover top-rated restaurants, explore diverse cuisines, and order your favorite meals with ease.  
              Your food journey starts here 🍴
            </p>
          </div>

        
          <div className="col-md-4 mb-4">
            <h6 className="fw-bold mb-3 text-uppercase">Quick Links</h6>
            <ul className="list-unstyled">
              <li className="mb-2">
                <Link to="/" className="text-white text-decoration-none">
                  Home
                </Link>
              </li>
              <li className="mb-2">
                <Link to="/about" className="text-white text-decoration-none">
                  About Us
                </Link>
              </li>
              <li className="mb-2">
                <Link to="/contact" className="text-white text-decoration-none">
                  Contact
                </Link>
              </li>
              <li>
                <a
                  href="#top"
                  className="text-white text-decoration-none"
                >
                  Back to Top ↑
                </a>
              </li>
            </ul>
          </div>

        
          <div className="col-md-4 mb-4">
            <h6 className="fw-bold mb-3 text-uppercase">Follow Us</h6>
            <div className="d-flex justify-content-center justify-content-md-start gap-3">
              <a href="#" className="text-white fs-5">
                <i className="bi bi-facebook"></i>
              </a>
              <a href="#" className="text-white fs-5">
                <i className="bi bi-instagram"></i>
              </a>
              <a href="#" className="text-white fs-5">
                <i className="bi bi-twitter-x"></i>
              </a>
              <a href="#" className="text-white fs-5">
                <i className="bi bi-linkedin"></i>
              </a>
            </div>
          </div>
        </div>

        <hr className="border-secondary" />

        <div className="text-center small text-secondary">
          © {new Date().getFullYear()} <span className="text-white fw-semibold">FoodZone</span>. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}

export default Footer;
