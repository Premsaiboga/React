import React from 'react';
import './CategorySection.css';

const CategorySection = ({ title }) => {
  return (
    <section className="category-section">
      <h2 className="section-title">{title}</h2>
      <div className="category-cards">
        <div className="category-card">
          <img src="/images/category-fruits.jpg" alt="Fruits & Veges" />
          <p>Fruits & Veges</p>
        </div>
        <div className="category-card">
          <img src="/images/category-breads.jpg" alt="Breads & Sweets" />
          <p>Breads & Sweets</p>
        </div>
        {/* add more cards as needed */}
      </div>
    </section>
  );
};

export default CategorySection;
