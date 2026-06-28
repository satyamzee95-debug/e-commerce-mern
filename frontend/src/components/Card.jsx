import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CartContext } from '../context/CartContext';
import myImage from '../assets/image.png';

function Card({ product }) {
  const cartContext = useContext(CartContext);

  // Fallback agar Context load na ho
  if (!cartContext) {
    return <div className="p-4 border border-red-200 text-red-500">Error: Cart System Offline</div>;
  }

  const { addToCart } = cartContext;

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }} 
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -5 }}
      className="bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col"
    >
      {/* Image Section */}
      <div className="h-48 overflow-hidden">
        <img 
          src={product.imageUrl || myImage} 
          alt={product.name} 
          className="w-full h-full object-cover"
          onError={(e) => { e.target.src = myImage; }}
        />
      </div>

      {/* Content Section */}
      <div className="p-5 flex flex-col flex-grow">
        <h3 className="text-lg font-bold text-gray-900 mb-1 line-clamp-1">{product.name}</h3>
        <p className="text-sm text-gray-500 mb-3 line-clamp-2">{product.description || 'No description available.'}</p>
        
        <div className="mt-auto">
          <span className="text-xl font-black text-gray-800 block mb-4">
            ${Number(product.price || 0).toFixed(2)}
          </span>
          
          <div className="flex gap-2">
            <button 
              onClick={() => addToCart(product)} 
              className="flex-1 bg-blue-900 text-white py-2 rounded-lg font-bold text-sm hover:bg-blue-800 transition"
            >
              Add to Cart
            </button>
            <Link 
              to={`/product/${product._id}`} 
              className="px-4 py-2 border border-gray-200 rounded-lg font-semibold text-sm text-gray-600 hover:bg-gray-50 transition"
            >
              View
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default Card;