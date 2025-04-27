import { useState, useEffect } from 'react';
import { FaHeart, FaShoppingCart } from 'react-icons/fa';

export default function CatalogPage() {
  const [sponsorId, setSponsorId] = useState(null);
  const [catalogItems, setCatalogItems] = useState([]);
  const [inWishlist, setInWishlist] = useState(new Set());
  const [inCart, setInCart] = useState(new Set());
  const [error, setError] = useState(null);

  // Grab sponsorId from logged-in driver session
  useEffect(() => {
    const sess = JSON.parse(localStorage.getItem('userSession') || '{}');
    if (sess.sponsor_id) setSponsorId(sess.sponsor_id);
  }, []);

  // Fetch sponsor’s catalog
  useEffect(() => {
    if (!sponsorId) return;
    fetch(`/api/sponsors/catalog?sponsorId=${sponsorId}`)
      .then((res) => {
        if (!res.ok) throw new Error(`Status ${res.status}`);
        return res.json();
      })
      .then((data) => {
        setCatalogItems(data);
      })
      .catch((err) => {
        console.error('Could not load catalog:', err);
        setError('Could not load catalog.');
      });
  }, [sponsorId]);

  function toggleWishlist(itemId) {
    setInWishlist((s) => {
      const next = new Set(s);
      next.has(itemId) ? next.delete(itemId) : next.add(itemId);
      return next;
    });
  }

  function addToCart(itemId) {
    setInCart((s) => new Set(s).add(itemId));
  }

  if (error) return <p className="p-6 text-red-600">{error}</p>;
  if (!sponsorId) return <p className="p-6 text-center">Loading…</p>;

  return (
    <div className="bg-gray-100 min-h-screen py-10 px-8">
      <h1 className="text-3xl font-bold text-center text-gray-800 mb-10">
        Available Rewards
      </h1>

      {catalogItems.length === 0 ? (
        <p className="italic text-gray-600 text-center">No products found.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {catalogItems.map((item) => (
            <div key={item.product_id} className="bg-white rounded-2xl shadow-md overflow-hidden flex flex-col p-6 hover:shadow-lg transition">
              {item.image_url && (
                <img
                  src={item.image_url}
                  alt={item.name}
                  className="h-48 w-full object-contain mb-4"
                />
              )}
              <h2 className="text-lg font-semibold text-gray-700">{item.name}</h2>
              <p className="mt-2 text-green-600 font-bold">{item.price_in_points} pts</p>
              <div className="mt-4 flex justify-center gap-6">
                <button
                  onClick={() => toggleWishlist(item.product_id)}
                  className={`text-2xl ${inWishlist.has(item.product_id) ? 'text-red-500' : 'text-gray-400'} hover:text-red-600`}
                >
                  <FaHeart />
                </button>
                <button
                  onClick={() => addToCart(item.product_id)}
                  className={`text-2xl ${inCart.has(item.product_id) ? 'text-green-600' : 'text-gray-400'} hover:text-green-700`}
                >
                  <FaShoppingCart />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

