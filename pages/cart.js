import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';

export default function CartPage() {
  const [cartItems, setCartItems] = useState([]);
  const [currentPoints, setCurrentPoints] = useState(0);
  const [newPointsBalance, setNewPointsBalance] = useState(0);
  const [flashMessage, setFlashMessage] = useState('');
  const [error, setError] = useState(null);
  const router = useRouter();

  useEffect(() => {
    fetchCart();
    fetchPoints();
  }, []);

  async function fetchCart() {
    const sess = JSON.parse(localStorage.getItem('userSession') || '{}');
    if (!sess.user_id) return;

    try {
      const res = await fetch(`/api/cart/view?user_id=${sess.user_id}`);
      const data = await res.json();
      setCartItems(data);
      updateNewPoints(data);
    } catch (err) {
      console.error('Error fetching cart:', err);
      setError('Failed to load cart.');
    }
  }

  async function fetchPoints() {
    const sess = JSON.parse(localStorage.getItem('userSession') || '{}');
    if (!sess.user_id) return;

    try {
      const res = await fetch(`/api/get-points?user_id=${sess.user_id}`);
      const data = await res.json();
      setCurrentPoints(data.availablePoints);
      setNewPointsBalance(data.availablePoints);
    } catch (err) {
      console.error('Error fetching points:', err);
    }
  }

  function updateNewPoints(cart) {
    const total = cart.reduce((sum, item) => sum + item.price_in_points * item.quantity, 0);
    setNewPointsBalance(prev => currentPoints - total);
  }

  async function handleQuantityChange(productId, newQuantity) {
    const sess = JSON.parse(localStorage.getItem('userSession') || '{}');
    if (!sess.user_id) return;

    if (newQuantity <= 0) {
      await handleRemove(productId);
      return;
    }

    await fetch('/api/cart/updateQuantity', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ user_id: sess.user_id, product_id: productId, quantity: newQuantity }),
    });

    const updatedCart = cartItems.map(item =>
      item.product_id === productId ? { ...item, quantity: newQuantity } : item
    );
    setCartItems(updatedCart);
    updateNewPoints(updatedCart);
  }

  async function handleRemove(productId) {
    const sess = JSON.parse(localStorage.getItem('userSession') || '{}');
    if (!sess.user_id) return;

    await fetch('/api/cart/remove', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ user_id: sess.user_id, product_id: productId }),
    });

    const updatedCart = cartItems.filter(item => item.product_id !== productId);
    setCartItems(updatedCart);
    updateNewPoints(updatedCart);
  }

  async function handleCheckout() {
    const sess = JSON.parse(localStorage.getItem('userSession') || '{}');
    if (!sess.user_id) return;

    try {
      const res = await fetch('/api/cart/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ user_id: sess.user_id }),
      });

      if (!res.ok) throw new Error('Checkout failed');
      
      const data = await res.json();

      setFlashMessage('Order placed successfully!');
      setCartItems([]);
      setCurrentPoints(data.newBalance);
      setNewPointsBalance(data.newBalance);

      setTimeout(() => {
        router.push('/orders');
      }, 2000);
    } catch (err) {
      console.error('Checkout error:', err);
      setError('Checkout failed.');
    }
  }

  if (error) return <p className="p-6 text-red-600">{error}</p>;

  return (
    <div className="bg-gray-100 min-h-screen py-10 px-8">
      <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">Your Cart</h1>

      {flashMessage && (
        <div className="bg-green-100 text-green-800 p-4 rounded-md mb-8 text-center max-w-xl mx-auto">
          {flashMessage}
        </div>
      )}

      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-8">
        <div className="mb-6 text-center">
          <p className="text-lg text-gray-700">Current Points: <span className="font-bold">{currentPoints}</span></p>
        </div>

        {cartItems.length === 0 ? (
          <p className="text-center text-gray-500">Your cart is empty.</p>
        ) : (
          <>
            <div className="divide-y">
              {cartItems.map((item) => (
                <div key={item.product_id} className="py-4 flex justify-between items-center">
                  <div className="flex items-center gap-4">
                    {item.image_url && (
                      <img src={item.image_url} alt={item.name} className="h-16 w-16 object-contain" />
                    )}
                    <div>
                      <p className="font-semibold">{item.name}</p>
                      <p className="text-sm text-gray-600">{item.price_in_points} pts each</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <input
                      type="number"
                      min="1"
                      value={item.quantity}
                      onChange={(e) => handleQuantityChange(item.product_id, parseInt(e.target.value))}
                      className="border rounded w-16 text-center"
                    />
                    <button
                      onClick={() => handleRemove(item.product_id)}
                      className="text-red-500 hover:text-red-700 text-sm font-semibold"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 text-center">
              <p className="text-lg text-gray-700 mb-4">
                Points After Order: <span className="font-bold">{newPointsBalance >= 0 ? newPointsBalance : 0}</span>
              </p>
              <button
                onClick={handleCheckout}
                className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg text-lg"
              >
                Checkout
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

