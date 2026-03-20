import React from 'react';
import ProductCard from './ProductCard';

export default function ProductGrid({ products, totalCount }) {
  if (products.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">😕</div>
        <h3>No products match your search.</h3>
        <p>Try adjusting your filters or click Reset.</p>
      </div>
    );
  }

  return (
    <>
      <div className="products-header">
        Showing {products.length} of {totalCount} products
      </div>
      <div className="product-grid">
        {products.map((p, index) => (
          <ProductCard key={p.id} product={p} index={index} />
        ))}
      </div>
    </>
  );
}
