import { useState } from 'react';
import Link from 'next/link';
import '../src/app/globals.css';

export default function Cart() {
  const [cartItems, setCartItems] = useState([
    { id: 1, name: 'Item A', price: 500, quantity: 1 },
    { id: 2, name: 'Item B', price: 1500, quantity: 2 },
  ]);

  const updateQuantity = (id, newQuantity) => {
    setCartItems(cartItems.map(item =>
      item.id === id ? { ...item, quantity: newQuantity } : item
    ));
  };

  const removeItem = (id) => {
    setCartItems(cartItems.filter(item => item.id !== id));
  };

  const totalPrice = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

  return (
    <div className="bg-gray-100 min-h-screen">
      {/* Navigation Bar */}
      <nav className="bg-gray-900 text-white p-4 flex justify-between items-center w-full fixed top-0 left-0">
        <div className="flex space-x-6">
          <Link href="/shop" className="hover:text-gray-400">Shop</Link>
          <Link href="/orders" className="hover:text-gray-400">Orders</Link>
          <Link href="/redeem" className="hover:text-gray-400">Redeem</Link>
          <Link href="/cart" className="hover:text-gray-400">Cart</Link>
        </div>
        <div>
          <Link href="/account" className="hover:text-gray-400">Account</Link>
        </div>
      </nav>

      {/* Main Page Content */}
      <div className="flex flex-col justify-center items-center min-h-screen pt-20">
        <h1 className="text-2xl text-gray-700 mb-6">Your Shopping Cart</h1>
        {cartItems.length === 0 ? (
          <p className="text-lg text-gray-600">Your cart is empty.</p>
        ) : (
          <div className="bg-white p-6 rounded-lg shadow-lg w-96">
            {cartItems.map(item => (
              <div key={item.id} className="flex justify-between items-center mb-4">
                <div>
                  <p className="text-lg font-semibold">{item.name}</p>
                  <p className="text-gray-600">{item.price} Points each</p>
                </div>
                <div className="flex items-center space-x-2">
                  <input
                    type="number"
                    value={item.quantity}
                    onChange={(e) => updateQuantity(item.id, parseInt(e.target.value) || 1)}
                    className="w-12 p-1 border rounded text-center"
                    min="1"
                  />
                  <button onClick={() => removeItem(item.id)} className="text-red-500 hover:text-red-700">✕</button>
                </div>
              </div>
            ))}
            <div className="mt-4 text-lg font-semibold text-gray-700">Total: {totalPrice} Points</div>
            <button className="w-full mt-4 px-4 py-2 bg-blue-500 text-white font-semibold rounded-lg hover:bg-blue-700 transition">
              Purchase
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
