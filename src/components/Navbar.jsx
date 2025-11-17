import React from "react";

const NavbarComponent = () => {
  return (
    <nav
      className="navbar navbar-expand-lg"
      style={{ backgroundColor: "#FDF3F1", padding: "20px 0" }}
    >
      <div className="container">

        {/* Brand */}
        <a className="navbar-brand fw-bold fs-4" href="#" style={{color:"#252B42"}}>
          Brandname
        </a>

        {/* Toggle for mobile */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navbar Links */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav mx-auto gap-4">
            <li className="nav-item">
              <a className="nav-link" href="#" style={{color:'#737373'}}>
                Home
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#" style={{color:'#737373'}}>
                Product
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#" style={{color:'#737373'}}>
                Pricing
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#" style={{color:'#737373'}}>
                Contact
              </a>
            </li>
          </ul>

          {/* Right side buttons */}
          <div className="d-flex align-items-center gap-4 mt-3 mt-lg-0">
            <a
              href="#"
              className="fw-semibold"
              style={{ textDecoration: "none", color:"#7BA66C" }}
            >
              Login
            </a>

            <button
              className="btn text-white px-4"
              style={{
                backgroundColor: "#7BA66C",
                borderRadius: "6px",
                fontWeight: "600",
              }}
            >
              JOIN US →
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default NavbarComponent;
