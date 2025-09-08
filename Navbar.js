import React from "react";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="container nav-links">
        <h2>MyPortfolio</h2>
        <div>
          <a href="#about">About</a> | <a href="#education">Education</a> | <a href="#projects">Projects</a>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
