import React from 'react';

const OrderSuccess = () => {
  return (
    <div style={{
      maxWidth: "600px",
      margin: "50px auto",
      textAlign: "center",
      padding: "40px",
      borderRadius: "10px",
      background: "#fff9e0ff",
      boxShadow: "0 0 10px rgba(0,0,0,0.1)"
    }}>
      <h1>🎉 Thank You for Your Order!</h1>
      <p>Your order has been placed successfully.</p>
      <p>We will deliver it soon to your address.</p>
      <a href="/" style={{ 
        display: "inline-block", 
        marginTop: "20px", 
        padding: "10px 20px", 
        backgroundColor: "#a7a128ca", 
        color: "#fff", 
        borderRadius: "8px", 
        textDecoration: "none"
      }}>
        Back to Home
      </a>
    </div>
  );
};

export default OrderSuccess;
