import React from 'react';
import './TrendingProducts.css';

const TrendingProducts = () => {
  const products = [
    { name: 'Sunstar Fresh Melon Juice', image: '/images/trending1.jpg', price: '$18.00', discount: '-30%' },
    { name: 'Luxa Dark Chocolate', image: '/images/trending2.jpg', price: '$15.00', discount: '-25%' },
    // … add more
  ];

  return (
    <section className="trending-products">
      <h2 className="section-title">Trending Products</h2>
      <div className="product-cards">
        {products.map((prod, idx) => (
          <div className="product-card" key={idx}>
            <div className="discount">{prod.discount}</div>
            <img src={prod.image} alt={prod.name} />
            <h3>{prod.name}</h3>
            <p>{prod.price}</p>
            <button className="cart-btn">Add to Cart</button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TrendingProducts;
