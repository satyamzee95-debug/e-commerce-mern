import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';

function Navbar() {
  // cart?.length use karna safer hai agar cart state abhi tak load nahi hui hai
  const { cart } = useContext(CartContext); 

  return (
    <nav className="p-4 bg-blue-900 text-white flex justify-between items-center shadow-md">
      {/* Logo Section */}
      <Link to="/" className="text-2xl font-bold tracking-wider">
        MyStore
      </Link>

      {/* Navigation Links */}
      <div className="flex gap-6 items-center">
        <Link to="/" className="hover:text-blue-200 transition">
          Home
        </Link>
        <Link to="/add-product" className="hover:text-blue-200 transition">
          Add Product
        </Link>
        
        {/* Cart Link with Dynamic Count */}
        <Link 
          to="/cart" 
          className="flex items-center gap-1 bg-blue-800 px-4 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Cart 
          <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded-full font-bold">
            {cart?.length || 0}
          </span>
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;