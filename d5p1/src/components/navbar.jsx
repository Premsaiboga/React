import React from 'react';


function Navbar() {
  return (
    <>
      <nav className="navbar navbar-expand-lg bg-body-secondary p-4">
        <div className="container-fluid d-flex justify-content-center align-items-center flex-wrap p-3">
          <a className="navbar-brand fs-1" href="#" style ={{ color: "#FF1493", fontWeight: "Bold"}}>Freeeze</a>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="navbar-nav ms-auto d-flex align-items-end" id="navbarNav ">
            <ul className="navbar-nav fs-4">
              <li className="nav-item mx-3" ><a className="nav-link active" href="#">Home</a></li>
              <li className="nav-item mx-3"><a className="nav-link" href="#">About</a></li>
              <li className="nav-item mx-3"><a className="nav-link" href="#">Blog</a></li>
              <li className="nav-item mx-3"><a className="nav-link" href="#">Contact</a></li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
}

export default Navbar;
