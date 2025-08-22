import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Navbar.css';

const Navabar = ({ user, setUser }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    setUser(null);
    navigate('/login');
  };

  return (
    <nav className='navbar'>
      <ul className='nav-list'>
        <li><Link to='/'>Home</Link></li>
        <li><Link to='/Cart'>Cart</Link></li>
        <li><Link to='/CheckOut'>CheckOut</Link></li>

        {/* Only visible to admin */}
        {user?.role === 'admin' && (
          <li><Link to="/add-product">Add Product</Link></li>
        )}

        {/* Login/Logout */}
        <li>
          {user ? (
            <button onClick={handleLogout} className="logout-btn">Logout</button>
          ) : (
            <Link to="/login">Login</Link>
          )}
        </li>
      </ul>
    </nav>
  );
};

export default Navabar;
