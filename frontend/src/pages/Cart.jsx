import { useContext } from 'react';
import { CartContext } from '../context/CartContext';

function Cart() {
  const { cart } = useContext(CartContext);

  return (
    <div className="p-8">
      <h2 className="text-3xl font-bold mb-6">Aapki Cart</h2>
      {cart.length === 0 ? <p>Cart khali hai!</p> : (
        cart.map((item, index) => (
          <div key={index} className="flex justify-between p-4 border-b">
            <span>{item.name}</span>
            <span>${item.price}</span>
          </div>
        ))
      )}
    </div>
  );
}
export default Cart;