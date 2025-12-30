import React from 'react';
import { laptops } from './data'; // Import data
import { useCart } from './CartContext';

function Products() {
  const { addToCart } = useCart();

  return (
    <div className="page-container">
      <h2>Our Laptops</h2>
      <div className="product-grid">
        {laptops.map((laptop) => (
          <div key={laptop.id} className="card">
            <a href={laptop.link} target="_blank" rel="noreferrer">
              <img src={laptop.image} alt={laptop.model} />
            </a>
            <h3>{laptop.model}</h3>
            <p className="brand">{laptop.brand}</p>
            <p>{laptop.desc}</p>
            <span className="price">{laptop.price}</span>
            <button
              className="btn-buy"
              onClick={() => {
                addToCart(laptop);
                alert(`${laptop.model} added to cart`);
              }}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
export default Products;
