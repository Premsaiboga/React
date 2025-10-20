import React from 'react';
import './NewArrivals.css';

const NewArrivals = () => {
  const brands = [
    { name: 'Amber Jar', image: '/images/brand1.jpg' },
    { name: 'Honey Best Nectar', image: '/images/brand2.jpg' },
    { name: 'Organic Bee', image: '/images/brand3.jpg' },
    // … add more
  ];

  return (
    <section className="new-arrivals">
      <h2 className="section-title">Newly Arrived Brands</h2>
      <div className="brand-cards">
        {brands.map((brand, idx) => (
          <div className="brand-card" key={idx}>
            <img src={brand.image} alt={brand.name} />
            <h3>{brand.name}</h3>
            <p>{brand.name} best nectar you wish to get</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default NewArrivals;
