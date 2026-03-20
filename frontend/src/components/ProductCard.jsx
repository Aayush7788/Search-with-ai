import React from 'react';

export default function ProductCard({ product, index }) {
  // Use animation delay for staggering effect
  const cardStyle = {
    animationDelay: `${index * 0.05}s`
  };

  return (
    <div className="product-card" style={cardStyle}>
      <div className={`category-tag tag-${product.category}`}>
        {product.category}
      </div>
      <h3 className="product-name">{product.name}</h3>
      <div className="product-footer">
        <div className="product-price">
          ${product.price.toFixed(2)}
        </div>
        <div className="product-rating">
          <span className="star-icon">★</span>
          {Number(product.rating).toFixed(1)}
        </div>
      </div>
    </div>
  );
}
