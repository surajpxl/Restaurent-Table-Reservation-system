import { useState, useEffect } from "react";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { ShoppingCart, Lock } from "lucide-react";

export default function Menu() {
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();
  const { user } = useAuth();

  useEffect(() => {
    fetch("http://localhost:5000/api/menu")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch menu");
        return res.json();
      })
      .then((data) => {
        setMenuItems(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Menu fetch error:", err);
        setLoading(false);
      });
  }, []);

  const handleAddToCart = (item) => {
    if (!user) {
      alert("Please login to add items to cart");
      return;
    }

    addToCart(item, 1);

    // Visual feedback WITHOUT event.target
    const button = document.activeElement?.closest("button");
    if (button) {
      const originalText = button.innerHTML;
      button.innerHTML =
        '<span class="flex items-center space-x-2"><svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path></svg>Added!</span>';
      button.classList.add("bg-green-100");
      setTimeout(() => {
        button.innerHTML = originalText;
        button.classList.remove("bg-green-800");
      }, 1500);
    }
  };

  const getImageUrl = (image) => {
  if (!image) return '/placeholder.jpg';

  // If it's already a full URL or base64, use as-is
  if (image.startsWith('http') || image.startsWith('data:')) {
    return image;
  }

  // Otherwise it’s a local file path from your backend
  return `http://localhost:5000${image}`;
};


  if (loading) {
    return (
      <div className="flex justify-center items-center h-96">
        <div className="text-2xl">Loading menu...</div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">
        Our Menu
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {menuItems.map((item) => (
          <div
            key={item._id}
            className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 group"
          >
            <div className="h-48 overflow-hidden relative group-hover:scale-105 transition-transform duration-300">
            <img
  src={getImageUrl(item.image)}
  alt={item.name}
  className="w-full h-40 sm:h-48 object-cover rounded-xl mb-4"
/>


              <div className="absolute top-3 right-3 bg-orange-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                {item.category}
              </div>
            </div>

            <div className="p-6">
              <h3 className="text-xl font-semibold mb-2 text-gray-900">
                {item.name}
              </h3>
              <p className="text-gray-600 mb-4 line-clamp-2">
                {item.description}
              </p>

              <div className="flex justify-between items-center mb-4">
                <span className="text-2xl font-bold text-orange-500">
                  ₹{item.price}
                </span>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    item.available
                      ? "bg-green-100 text-green-800"
                      : "bg-red-100 text-red-800"
                  }`}
                >
                  {item.available ? "Available" : "Out of Stock"}
                </span>
              </div>

              <button
                onClick={() => handleAddToCart(item)}
                disabled={!user || !item.available}
                className={`w-full ${
                  !user || !item.available
                    ? "bg-gray-400 text-gray-700 cursor-not-allowed"
                    : "bg-green-500 text-white hover:bg-green-600"
                } px-6 py-2 rounded-lg flex items-center space-x-2 transition-colors`}
              >
                <ShoppingCart size={20} />
                <span>{!user ? "Login Required" : "Add to Order"}</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {menuItems.length === 0 && !loading && (
        <div className="col-span-full text-center py-20">
          <div className="text-6xl mb-4">🍽️</div>
          <h2 className="text-3xl font-bold text-gray-500 mb-2">
            No Menu Items
          </h2>
          <p className="text-gray-400 mb-6">Menu is empty</p>
        </div>
      )}
    </div>
  );
}
