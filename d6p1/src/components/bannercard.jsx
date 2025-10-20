import React from 'react';
import './BannerCards.css';

const BannerCards = () => {
  return (
    <section className="banner-cards">
      <div className="banner-card" style={{ backgroundImage: "url('/images/banner1.jpg')" }}>
        <div className="banner-content">
          <h3>100% natural</h3>
          <h2>Fresh Smoothie & Summer Juice</h2>
          <button className="shop-btn">Shop Now</button>
        </div>
      </div>
      <div className="banner-card" style={{ backgroundImage: "url('/images/banner2.jpg')" }}>
        <div className="banner-content">
          <h3>20% off</h3>
          <h2>Fruits & Vegetables</h2>
          <button className="shop-btn">Shop Collection</button>
        </div>
      </div>
      {/* more banner cards */}
    </section>
  );
};

export default BannerCards;
