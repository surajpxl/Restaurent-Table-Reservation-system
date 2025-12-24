import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext"; // ✅ Added auth
import axios from "axios";
// import { Plus, Edit, Trash2, RefreshCw, User } from "lucide-react";

// import { useState, useEffect } from 'react';
// import { useAuth } from '../context/AuthContext';
// import axios from 'axios';
import {
  Plus,
  Edit,
  Trash2,
  RefreshCw,
  User,
  X,
  Image as ImageIcon,
} from "lucide-react";

export default function AdminDashboard() {
  const { user } = useAuth(); // ✅ Get user for extra safety
  const [menuItems, setMenuItems] = useState([]);
  const [tables, setTables] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("menu");

  const [editingItem, setEditingItem] = useState(null);
const [showEditModal, setShowEditModal] = useState(false);


  const [showAddModal, setShowAddModal] = useState(false);
  const [newItem, setNewItem] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    available: true,
    image: null,
  });
  const [imagePreview, setImagePreview] = useState(null);
  const [uploading, setUploading] = useState(false);

  const handleAddItem = async (e) => {
    e.preventDefault();
    if (!newItem.name || !newItem.price || !newItem.description) {
      alert("Please fill all required fields");
      return;
    }

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("name", newItem.name);
      formData.append("description", newItem.description);
      formData.append("price", newItem.price);
      formData.append("category", newItem.category || "General");
      formData.append("available", newItem.available);

      if (newItem.image) {
        formData.append("image", newItem.image);
      }

      const response = await axios.post(
        "http://localhost:5000/api/menu",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      setMenuItems([response.data, ...menuItems]);
      setShowAddModal(false);
      setNewItem({
        name: "",
        description: "",
        price: "",
        category: "",
        available: true,
        image: null,
      });
      setImagePreview(null);
    } catch (err) {
      console.error(err);
      alert(
        "Failed to add item: " +
          (err.response?.data?.message || "Unknown error")
      );
    } finally {
      setUploading(false);
    }
  };

  const getImageUrl = (image) => {
  if (!image) return '/placeholder.jpg';

  // If image already absolute (http / https / data:), use as is
  if (image.startsWith('http') || image.startsWith('data:')) {
    return image;
  }

  // Otherwise treat as local upload path
  return `http://localhost:5000${image}`;
};

const handleUpdateItem = async (e) => {
  e.preventDefault();
  try {
    const payload = {
      name: editingItem.name,
      description: editingItem.description,
      price: editingItem.price,
      category: editingItem.category,
      available: editingItem.available,
    };

    const res = await axios.put(
      `http://localhost:5000/api/menu/${editingItem._id}`,
      payload,
      { withCredentials: true } // if your auth uses cookies
    );

    // Update local state
    setMenuItems((prev) =>
      prev.map((m) => (m._id === editingItem._id ? res.data : m))
    );

    setShowEditModal(false);
    setEditingItem(null);
  } catch (err) {
    console.error(err);
    alert('Update failed');
  }
};


  // ✅ Extra safety check (ProtectedRoute already handles this)
  if (!user || user.role !== "admin") {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <div className="text-6xl mb-4">🔒</div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Admin Access Required
          </h1>
          <p className="text-gray-600 mb-6">
            You need admin privileges to access this dashboard.
          </p>
          <a
            href="/"
            className="bg-orange-500 text-white px-6 py-3 rounded-xl font-semibold hover:bg-orange-600 inline-block"
          >
            Go Home
          </a>
        </div>
      </div>
    );
  }

  const fetchData = async () => {
    setLoading(true);
    try {
      const [menuRes, tablesRes, ordersRes] = await Promise.all([
        axios.get("http://localhost:5000/api/menu"),
        axios.get("http://localhost:5000/api/tables"),
        axios.get("http://localhost:5000/api/orders"),
      ]);
      setMenuItems(menuRes.data);
      setTables(tablesRes.data);
      setOrders(ordersRes.data);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDeleteMenuItem = async (id) => {
    if (confirm("Delete this menu item?")) {
      try {
        await axios.delete(`http://localhost:5000/api/menu/${id}`);
        setMenuItems(menuItems.filter((item) => item._id !== id));
      } catch (err) {
        alert("Delete failed");
      }
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="text-center">
          <RefreshCw className="w-12 h-12 text-orange-500 animate-spin mx-auto mb-4" />
          <p className="text-lg text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-12">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-orange-500 rounded-2xl flex items-center justify-center">
              <User className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">
                Admin Dashboard
              </h1>
              <p className="text-gray-600">Welcome back, {user.name}</p>
            </div>
          </div>
          <button
            onClick={fetchData}
            className="flex items-center space-x-2 bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-xl font-semibold shadow-lg transition-all self-start sm:self-auto"
          >
            <RefreshCw size={20} /> <span>Refresh</span>
          </button>
        </div>

        {/* Tabs - Responsive */}
        <div className="bg-white rounded-2xl shadow-lg border overflow-hidden mb-8">
          <div className="flex flex-col sm:flex-row overflow-x-auto sm:overflow-visible">
            <button
              onClick={() => setActiveTab("menu")}
              className={`flex-1 px-6 py-4 font-semibold text-sm sm:text-base whitespace-nowrap transition-all ${
                activeTab === "menu"
                  ? "bg-orange-500 text-white shadow-md"
                  : "text-gray-700 hover:bg-gray-50 hover:text-orange-600"
              }`}
            >
              Menu Items ({menuItems.length})
            </button>
            <button
              onClick={() => setActiveTab("tables")}
              className={`flex-1 px-6 py-4 font-semibold text-sm sm:text-base whitespace-nowrap transition-all ${
                activeTab === "tables"
                  ? "bg-orange-500 text-white shadow-md"
                  : "text-gray-700 hover:bg-gray-50 hover:text-orange-600"
              }`}
            >
              Tables ({tables.length})
            </button>
            <button
              onClick={() => setActiveTab("orders")}
              className={`flex-1 px-6 py-4 font-semibold text-sm sm:text-base whitespace-nowrap transition-all ${
                activeTab === "orders"
                  ? "bg-orange-500 text-white shadow-md"
                  : "text-gray-700 hover:bg-gray-50 hover:text-orange-600"
              }`}
            >
              Orders ({orders.length})
            </button>
          </div>
        </div>

        {/* Menu Tab */}
        {activeTab === "menu" && (
          <div className="bg-white rounded-2xl shadow-lg p-4 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6">
              <h2 className="text-2xl font-bold text-gray-900">
                Menu Management
              </h2>
              <button
                onClick={() => setShowAddModal(true)}
                className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-xl flex items-center space-x-2 font-semibold shadow-lg transition-all w-full sm:w-auto justify-center"
              >
                <Plus size={20} /> <span>Add Item</span>
              </button>
            </div>

            {/* Menu Items Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {menuItems.map((item) => (
                <div
                  key={item._id}
                  className="border border-gray-200 rounded-2xl p-6 hover:shadow-xl hover:border-orange-200 transition-all bg-gray-50/50"
                >
         <img
  src={getImageUrl(item.image)}
  alt={item.name}
  className="w-full h-40 sm:h-48 object-cover rounded-xl mb-4"
/>


                  <h3 className="text-lg sm:text-xl font-semibold mb-2 line-clamp-2">
                    {item.name}
                  </h3>
                  <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                    {item.description}
                  </p>
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-2xl font-bold text-orange-500">
                      ₹{item.price}
                    </span>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        item.available
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-red-100 text-red-800"
                      }`}
                    >
                      {item.available ? "Available" : "Unavailable"}
                    </span>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-2">
                   <button
  className="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-3 px-4 rounded-xl flex items-center justify-center space-x-2 font-medium transition-all"
  onClick={() => {
    setEditingItem(item);      // set current item
    setShowEditModal(true);    // open modal
  }}
>
  <Edit size={16} /> <span>Edit</span>
</button>

                    <button
                      onClick={() => handleDeleteMenuItem(item._id)}
                      className="flex-1 bg-red-500 hover:bg-red-600 text-white py-3 px-4 rounded-xl flex items-center justify-center space-x-2 font-medium transition-all"
                    >
                      <Trash2 size={16} /> <span>Delete</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tables Tab */}
        {activeTab === "tables" && (
          <div className="bg-white rounded-2xl shadow-lg p-4 sm:p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Tables Overview
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
              {tables.map((table) => (
                <div
                  key={table._id}
                  className={`p-4 sm:p-6 rounded-xl text-center border-4 transition-all hover:shadow-md ${
                    table.status === "available"
                      ? "border-emerald-300 bg-emerald-50 hover:border-emerald-400"
                      : "border-red-300 bg-red-50 hover:border-red-400"
                  }`}
                >
                  <div className="text-2xl sm:text-3xl font-bold mb-2">
                    Table {table.number}
                  </div>
                  <div className="text-lg font-semibold text-gray-900 mb-3">
                    {table.capacity} seats
                  </div>
                  <div
                    className={`text-sm px-4 py-2 rounded-full mx-auto font-semibold w-fit ${
                      table.status === "available"
                        ? "bg-emerald-200 text-emerald-800"
                        : "bg-red-200 text-red-800"
                    }`}
                  >
                    {table.status}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Orders Tab */}
        {activeTab === "orders" && (
          <div className="bg-white rounded-2xl shadow-lg p-4 sm:p-8 overflow-hidden">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Recent Orders
            </h2>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 sm:px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Order ID
                    </th>
                    <th className="px-4 sm:px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider hidden sm:table-cell">
                      Table
                    </th>
                    <th className="px-4 sm:px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider hidden md:table-cell">
                      Total
                    </th>
                    <th className="px-4 sm:px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-4 sm:px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider hidden lg:table-cell">
                      Date
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {orders.slice(0, 10).map((order) => (
                    <tr
                      key={order._id}
                      className="hover:bg-gray-50 transition-colors"
                    >
                      <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {order._id.slice(-8)}
                      </td>
                      <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-900 hidden sm:table-cell">
                        Table {order.tableNumber}
                      </td>
                      <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm font-bold text-orange-500 hidden md:table-cell">
                        ₹{order.total}
                      </td>
                      <td className="px-4 sm:px-6 py-4 whitespace-nowrap">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            order.status === "pending"
                              ? "bg-yellow-100 text-yellow-800"
                              : order.status === "preparing"
                              ? "bg-blue-100 text-blue-800"
                              : order.status === "ready"
                              ? "bg-emerald-100 text-emerald-800"
                              : "bg-gray-100 text-gray-800"
                          }`}
                        >
                          {order.status}
                        </span>
                      </td>
                      <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-500 hidden lg:table-cell">
                        {new Date(order.createdAt).toLocaleDateString("en-IN")}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl p-8 max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-2xl font-bold text-gray-900">
                Add New Menu Item
              </h3>
              <button
                onClick={() => {
                  setShowAddModal(false);
                  setNewItem({
                    name: "",
                    description: "",
                    price: "",
                    category: "",
                    available: true,
                    image: null,
                  });
                  setImagePreview(null);
                }}
                className="p-2 hover:bg-gray-100 rounded-xl transition-all"
              >
                <X size={24} className="text-gray-500" />
              </button>
            </div>

            <form onSubmit={handleAddItem} className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Item Name *
                </label>
                <input
                  type="text"
                  value={newItem.name}
                  onChange={(e) =>
                    setNewItem({ ...newItem, name: e.target.value })
                  }
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                  placeholder="e.g. Chicken Biryani"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Description *
                </label>
                <textarea
                  value={newItem.description}
                  onChange={(e) =>
                    setNewItem({ ...newItem, description: e.target.value })
                  }
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all resize-vertical"
                  placeholder="Delicious chicken biryani with aromatic spices..."
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Price (₹) *
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    value={newItem.price}
                    onChange={(e) =>
                      setNewItem({ ...newItem, price: e.target.value })
                    }
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                    placeholder="250"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Category
                  </label>
                  <select
                    value={newItem.category}
                    onChange={(e) =>
                      setNewItem({ ...newItem, category: e.target.value })
                    }
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                  >
                    <option value="">Select Category</option>
                    {/* ✅ EXACT MATCH to your model enum */}
                    <option value="starter">Starter</option>
                    <option value="main">Main Course</option>
                    <option value="dessert">Dessert</option>
                    <option value="drink">Drink</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="flex items-center text-sm font-semibold text-gray-700 mb-2">
                  <input
                    type="checkbox"
                    checked={newItem.available}
                    onChange={(e) =>
                      setNewItem({ ...newItem, available: e.target.checked })
                    }
                    className="mr-2 w-4 h-4 text-orange-500 focus:ring-orange-500 border-gray-300 rounded"
                  />
                  Available for ordering
                </label>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Item Image (Optional)
                </label>
                <div className="border-2 border-dashed border-gray-200 rounded-xl p-6 text-center hover:border-orange-400 transition-all cursor-pointer group">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files[0];
                      if (file) {
                        setNewItem({ ...newItem, image: file });
                        const reader = new FileReader();
                        reader.onload = (e) => setImagePreview(e.target.result);
                        reader.readAsDataURL(file);
                      }
                    }}
                    className="hidden"
                    id="image-upload"
                  />
                  <label htmlFor="image-upload" className="cursor-pointer">
                    {imagePreview ? (
                      <img
                        src={imagePreview}
                        alt="Preview"
                        className="w-full h-32 object-cover rounded-xl mx-auto mb-2"
                      />
                    ) : (
                      <>
                        <ImageIcon
                          size={48}
                          className="mx-auto text-gray-400 mb-4 group-hover:text-orange-500"
                        />
                        <p className="text-gray-600 font-medium mb-1">
                          Click to upload image
                        </p>
                        <p className="text-sm text-gray-500">
                          PNG, JPG up to 5MB
                        </p>
                      </>
                    )}
                  </label>
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setShowAddModal(false);
                    setNewItem({
                      name: "",
                      description: "",
                      price: "",
                      category: "",
                      available: true,
                      image: null,
                    });
                    setImagePreview(null);
                  }}
                  className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 py-3 px-6 rounded-xl font-semibold transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={uploading}
                  className="flex-1 bg-orange-500 hover:bg-orange-600 disabled:opacity-50 disabled:cursor-not-allowed text-white py-3 px-6 rounded-xl font-semibold transition-all flex items-center justify-center space-x-2"
                >
                  {uploading ? (
                    <>
                      <RefreshCw className="w-5 h-5 animate-spin" />
                      <span>Adding...</span>
                    </>
                  ) : (
                    <>
                      <Plus size={20} />
                      <span>Add Item</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showEditModal && editingItem && (
  <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
    <div className="bg-white rounded-3xl p-8 max-w-md w-full max-h-[90vh] overflow-y-auto">
      <div className="flex items-center justify-between mb-8">
        <h3 className="text-2xl font-bold text-gray-900">Edit Menu Item</h3>
        <button
          onClick={() => {
            setShowEditModal(false);
            setEditingItem(null);
          }}
          className="p-2 hover:bg-gray-100 rounded-xl transition-all"
        >
          <X size={24} className="text-gray-500" />
        </button>
      </div>

      <form onSubmit={handleUpdateItem} className="space-y-6">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Item Name *
          </label>
          <input
            type="text"
            value={editingItem.name}
            onChange={(e) =>
              setEditingItem({ ...editingItem, name: e.target.value })
            }
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Description *
          </label>
          <textarea
            rows={3}
            value={editingItem.description}
            onChange={(e) =>
              setEditingItem({ ...editingItem, description: e.target.value })
            }
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all resize-vertical"
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Price (₹) *
            </label>
            <input
              type="number"
              step="0.01"
              min="0"
              value={editingItem.price}
              onChange={(e) =>
                setEditingItem({ ...editingItem, price: e.target.value })
              }
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Category
            </label>
            <select
              value={editingItem.category || ''}
              onChange={(e) =>
                setEditingItem({ ...editingItem, category: e.target.value })
              }
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
            >
              <option value="">Select Category</option>
              <option value="starter">Starter</option>
              <option value="main">Main Course</option>
              <option value="dessert">Dessert</option>
              <option value="drink">Drink</option>
            </select>
          </div>
        </div>

        <div>
          <label className="flex items-center text-sm font-semibold text-gray-700 mb-2">
            <input
              type="checkbox"
              checked={editingItem.available}
              onChange={(e) =>
                setEditingItem({ ...editingItem, available: e.target.checked })
              }
              className="mr-2 w-4 h-4 text-orange-500 focus:ring-orange-500 border-gray-300 rounded"
            />
            Available for ordering
          </label>
        </div>

        {/* Existing image preview (no re-upload here for simplicity) */}
        {editingItem.image && (
          <div>
            <p className="text-sm font-semibold text-gray-700 mb-2">
              Current Image
            </p>
            <img
              src={
                editingItem.image.startsWith('http')
                  ? editingItem.image
                  : `http://localhost:5000${editingItem.image}`
              }
              alt={editingItem.name}
              className="w-full h-32 object-cover rounded-xl mb-2"
            />
            <p className="text-xs text-gray-500">
              (Image change not implemented in this simple edit; you can extend to support re‑upload.)
            </p>
          </div>
        )}

        <div className="flex gap-3 pt-4">
          <button
            type="button"
            onClick={() => {
              setShowEditModal(false);
              setEditingItem(null);
            }}
            className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 py-3 px-6 rounded-xl font-semibold transition-all"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-3 px-6 rounded-xl font-semibold transition-all"
          >
            Save Changes
          </button>
        </div>
      </form>
    </div>
  </div>
)}

    </div>
  );
}
