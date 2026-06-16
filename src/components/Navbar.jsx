import React from "react";

const Navbar = () => {
  return (
    <div className="main">
      <div className="logo">
        <img src="/images/brand_logo.png" alt="" />
      </div>
      <div className="nav">
        <ul>
          <li>MENU</li>
          <li>LOCATION</li>
          <li>ABOUT</li>
          <li>CONTACT</li>
        </ul>
      </div>
      <div className="login">
        <button>Login</button>
      </div>
    </div>
  );
};

export default Navbar;
