import React from 'react';
import { useParams } from 'react-router-dom';
import products from '../data/products';
import { useCart } from './CartContext';
import "./Brand.css";

const Brand = () => {
  const { brandName } = useParams();
  const { addToCart } = useCart();

  const filteredProducts = products.filter(
    (product) => product.brand.toLowerCase() === brandName.toLowerCase()
  );

  return (
    <div className="brand-container">
      <h2 className="brand-title">Showing products for: {brandName}</h2>
      <div className="product-grid">
        {filteredProducts.map((product) => (
          <div key={product.id} className="product-card">
            <img src={product.image} alt={product.name} />
            <h4>{product.name}</h4>
            <p>${product.price}</p>
            <button onClick={()=> addToCart(product)}>Add to cart</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Brand;
