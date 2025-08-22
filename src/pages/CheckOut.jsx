import React, { useState } from 'react';
import './CheckOut.css';
import { useNavigate } from 'react-router-dom';
import { useCart } from './CartContext';

const CheckOut = () => {
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [email, setEmail] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Cash on Delivery');

  const { clearCart, cartItems } = useCart(); 

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !address || !email) {
      alert('Please fill out all fields.');
      return;
    }

    if (cartItems.length === 0) {
      alert('Your cart is empty.');
      return;
    }

    clearCart();
    alert('✅ Order placed successfully!');
    navigate('/order-success');
  };

  return (
    <div className='checkout-container'>
      <h2>Checkout</h2>
      <form onSubmit={handleSubmit}>
        <label>Name:</label>
        <input
          type="text"
          placeholder="Enter Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <label>Address:</label>
        <textarea
          placeholder="Enter your Address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />

        <label>Email:</label>
        <input
          type="email"
          placeholder="Enter Your Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <label>Payment Method:</label>
        <select
          value={paymentMethod}
          onChange={(e) => setPaymentMethod(e.target.value)}
        >
          <option>Cash on Delivery</option>
          <option>UPI</option>
        </select>

        <button type="submit">Place Order</button>
      </form>
    </div>
  );
};

export default CheckOut;
