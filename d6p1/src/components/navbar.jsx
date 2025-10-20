import React from 'react';

const navStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '20px',
  backgroundColor: '#fff',
  boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
};

const linkStyle = {
  margin: '0 10px',
  textDecoration: 'none',
  color: '#333'
};

const Navbar = () => {
  return (
    <nav style={navStyle}>
      <div className="logo">FoodMart</div>
      <div className="nav-links">
        <a style={linkStyle} href="/">Home</a>
        <a style={linkStyle} href="/shop">Shop</a>
        <a style={linkStyle} href="/about">About</a>
        <a style={linkStyle} href="/contact">Contact</a>
      </div>
    </nav>
  );
};

export default Navbar;
