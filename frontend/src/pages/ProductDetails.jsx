import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

function ProductDetails() {
  const { id } = useParams(); // URL se ID uthane ke liye
  const [product, setProduct] = useState(null);

  useEffect(() => {
    // API se specific product fetch karein
    axios.get(`http://localhost:5000/api/products/${id}`)
      .then(res => setProduct(res.data))
      .catch(err => console.log(err));
  }, [id]);

  if (!product) return <div className="p-10">Loading product details...</div>;

  return (
    <div className="p-10 max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold text-blue-900">{product.name}</h1>
      <img src={product.imageUrl} alt={product.name} className="w-full h-96 object-cover my-6 rounded-xl" />
      <p className="text-gray-700 text-lg">{product.description}</p>
      <p className="text-2xl font-bold mt-4">${product.price}</p>
      <button className="bg-blue-900 text-white px-8 py-3 rounded-lg mt-6">Add to Cart</button>
    </div>
  );
}

export default ProductDetails;