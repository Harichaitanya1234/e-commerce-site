import React, { useState } from 'react';
import './AddProduct.css'; 
import { useProductContext } from './ProductContext';

const AddProduct = () => {
  const { addProduct } = useProductContext();
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [brand, setBrand] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const newProduct = { name, price, brand };
    addProduct(newProduct);
    alert('Product added!');
    setName('');
    setPrice('');
    setBrand('');
  };

  return (
    <div  className="add-product-container">
      <h2>Add New Product</h2>
      <form onSubmit={handleSubmit}>
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" /><br/>
      <input value={price} onChange={(e) => setPrice(e.target.value)} placeholder="Price" /><br/>
      <input value={brand} onChange={(e) => setBrand(e.target.value)} placeholder="Brand" /><br/>
      <button type="submit">Add Product</button>
    </form>
    </div>
  );
};

export default AddProduct;
