import React from 'react';


const Footer = () => {
  const footerStyleInline = {
    padding: '40px 20px',
    backgroundColor: '#333',
    color: '#fff',
    textAlign: 'center'
  };

  return (
    <footer style={footerStyleInline}>
      <p>© 2023 FoodMart. All rights reserved.</p>
    </footer>
  );
};

export default Footer;
