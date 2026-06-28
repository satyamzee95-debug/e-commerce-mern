import { useState } from 'react';
import axios from 'axios';
import API from '../api';
function AddProduct() {
  const [product, setProduct] = useState({
    name: '',
    price: '',
    description: '',
    imageUrl: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
        const token = localStorage.getItem('token'); // Login ke baad save kiya hua token
      // Backend ke route par POST request bhej rahe hain
      await axios.post('http://localhost:5000/api/products', product);
      alert('Product Added Successfully!');
      setProduct({ name: '', price: '', description: '', imageUrl: '' });
    } catch (err) {
      console.error('Error adding product:', err);
      alert('Failed to add product');
    }
  };

  return (
    <div className="p-10 max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">Add New Product</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input 
          className="border p-2 rounded" 
          placeholder="Product Name" 
          value={product.name}
          onChange={(e) => setProduct({...product, name: e.target.value})} 
          required 
        />
        <input 
          className="border p-2 rounded" 
          placeholder="Price" 
          type="number"
          value={product.price}
          onChange={(e) => setProduct({...product, price: e.target.value})} 
          required 
        />
        <textarea 
          className="border p-2 rounded" 
          placeholder="Description" 
          value={product.description}
          onChange={(e) => setProduct({...product, description: e.target.value})} 
        />
        <input 
          className="border p-2 rounded" 
          placeholder="Image URL" 
          value={product.imageUrl}
          onChange={(e) => setProduct({...product, imageUrl: e.target.value})} 
        />
        <button type="submit" className="bg-blue-900 text-white p-2 rounded hover:bg-blue-800">
          Add Product
        </button>
      </form>
    </div>
  );
}

export default AddProduct;