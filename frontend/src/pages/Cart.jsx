import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Minus, Plus, Download, Users, Settings, Receipt } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Cart() {
  const { cart, updateQuantity, removeFromCart, totalPrice, clearCart, totalItems } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const isAdmin = user?.role === 'admin';

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md mx-auto text-center">
          <div className="text-4xl mb-4 mx-auto">🛒</div>
          <h2 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-2">
            Your cart is empty
          </h2>
          <p className="text-sm text-gray-600 mb-6">
            Add delicious items from the menu.
          </p>
          <Link
            to="/menu"
            className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-xl text-sm font-semibold shadow-sm hover:shadow-md transition-all inline-block"
          >
            Browse Menu
          </Link>
        </div>
      </div>
    );
  }

  const handleCheckout = async () => {
    setLoading(true);
    const orderData = {
      id: 'ORD' + Date.now(),
      customer: user.name,
      email: user.email,
      items: cart.map((item) => ({
        name: item.name,
        quantity: item.quantity,
        price: item.price,
        total: item.price * item.quantity,
      })),
      subtotal: totalPrice,
      tax: totalPrice * 0.05,
      grandTotal: totalPrice * 1.05,
      date: new Date().toLocaleDateString('en-IN'),
      time: new Date().toLocaleTimeString('en-IN'),
    };

    clearCart();
    generateBill(orderData);
    setLoading(false);
  };

  const generateBill = (orderData) => {
    const billHTML = `
      <div style="max-width: 400px; margin: 0 auto; font-family: Arial, sans-serif; padding: 16px; border: 1px solid #e5e7eb; border-radius: 12px; background: white;">
        <div style="text-align: center; margin-bottom: 16px; padding-bottom: 12px; border-bottom: 1px solid #e5e7eb;">
          <div style="font-size: 20px; font-weight: 600; color: #f97316;">🍽️ Restaurant</div>
          <div style="font-size: 12px; color: #6b7280; margin-top: 4px;">Noida, India</div>
        </div>

        <div style="margin-bottom: 16px; font-size: 13px; color: #374151;">
          <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
            <span>Order ID:</span>
            <span style="font-weight: 600;">${orderData.id}</span>
          </div>
          <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
            <span>Customer:</span>
            <span>${orderData.customer}</span>
          </div>
          <div style="display: flex; justify-content: space-between;">
            <span>Date:</span>
            <span>${orderData.date} ${orderData.time}</span>
          </div>
        </div>

        <div style="margin-bottom: 16px;">
          <h3 style="font-size: 14px; margin-bottom: 8px; color: #111827;">Items</h3>
          ${orderData.items
            .map(
              (item) => `
            <div style="display: flex; justify-content: space-between; margin-bottom: 6px; padding: 6px 0; border-bottom: 1px dashed #e5e7eb; font-size: 13px;">
              <div>
                <div style="font-weight: 500;">${item.name}</div>
                <div style="font-size: 12px; color: #6b7280;">Qty: ${item.quantity}</div>
              </div>
              <div style="text-align: right;">
                <div>₹${item.total.toFixed(0)}</div>
                <div style="font-size: 11px; color: #6b7280;">@ ₹${item.price}</div>
              </div>
            </div>
          `
            )
            .join('')}
        </div>

        <div style="margin-bottom: 16px; font-size: 13px; color: #111827;">
          <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
            <span>Subtotal:</span>
            <span>₹${orderData.subtotal.toFixed(0)}</span>
          </div>
          <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
            <span>GST (5%):</span>
            <span>₹${orderData.tax.toFixed(0)}</span>
          </div>
          <div style="display: flex; justify-content: space-between; font-size: 15px; font-weight: 600; padding-top: 8px; border-top: 1px solid #e5e7eb;">
            <span>Grand Total:</span>
            <span>₹${orderData.grandTotal.toFixed(0)}</span>
          </div>
        </div>

        <div style="text-align: center; padding-top: 10px; border-top: 1px dashed #e5e7eb; font-size: 12px; color: #16a34a;">
          <div style="font-weight: 600; margin-bottom: 4px;">Thank you for your order!</div>
          <div>Payment Successful ✅</div>
        </div>
      </div>
    `;

    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
      <html>
        <head>
          <title>Restaurant Bill - ${orderData.id}</title>
          <style>body { margin: 0; padding: 16px; background: #f3f4f6; }</style>
        </head>
        <body>${billHTML}</body>
      </html>
    `);
    printWindow.document.close();
    printWindow.print();
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <h1 className="text-xl sm:text-2xl font-semibold text-gray-900">
            Your Order
          </h1>
          <div className="flex flex-wrap items-center gap-3">
            <div className="text-sm font-medium text-gray-800 bg-white px-4 py-2 rounded-xl shadow-sm border border-gray-200">
              {totalItems} items • ₹{totalPrice.toFixed(0)}
            </div>
            {isAdmin && (
              <div className="flex items-center space-x-2 text-xs bg-orange-50 text-orange-700 px-3 py-1.5 rounded-xl border border-orange-200">
                <Users size={14} />
                <span>Admin view</span>
              </div>
            )}
          </div>
        </div>

        {/* Cart Items */}
        <div className="bg-white rounded-2xl shadow-sm p-4 sm:p-5 border border-gray-200">
          {cart.map((item) => {
            const itemTotal = item.price * item.quantity;
            return (
              <div
                key={item._id}
                className="flex flex-col md:flex-row md:items-center gap-4 p-4 mb-4 last:mb-0 rounded-xl border border-gray-100 hover:border-orange-200 hover:bg-gray-50 transition-all"
              >
                {/* Image */}
                <div className="w-full md:w-24 md:h-24 flex-shrink-0">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-36 md:h-24 object-cover rounded-lg"
                  />
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0 space-y-2">
                  <h3 className="font-semibold text-base sm:text-lg text-gray-900">
                    {item.name}
                  </h3>
                  {item.description && (
                    <p className="text-xs sm:text-sm text-gray-600 line-clamp-2">
                      {item.description}
                    </p>
                  )}
                  <span className="inline-flex text-xs font-semibold text-orange-700 bg-orange-50 px-3 py-1 rounded-full border border-orange-100">
                    ₹{item.price}
                  </span>
                </div>

                {/* Quantity & Total */}
                <div className="flex flex-col items-end gap-3 w-full md:w-auto">
                  <div className="flex items-center bg-gray-100 px-3 py-2 rounded-xl w-full md:w-auto">
                    <button
                      onClick={() => updateQuantity(item._id, item.quantity - 1)}
                      className="p-2 hover:bg-gray-200 rounded-lg transition disabled:opacity-40"
                      disabled={item.quantity <= 1}
                    >
                      <Minus size={16} className="text-gray-600" />
                    </button>
                    <span className="mx-4 font-semibold text-lg text-gray-900 min-w-[40px] text-center">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item._id, item.quantity + 1)}
                      className="p-2 hover:bg-gray-200 rounded-lg transition"
                    >
                      <Plus size={16} className="text-gray-600" />
                    </button>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="font-semibold text-lg text-gray-900">
                      ₹{itemTotal.toFixed(0)}
                    </div>
                    <button
                      onClick={() => removeFromCart(item._id)}
                      className="p-2 text-red-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Order Summary */}
        <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-200 space-y-5">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">Items</span>
            <span className="font-medium text-gray-900">{totalItems}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">Subtotal</span>
            <span className="font-medium text-gray-900">
              ₹{totalPrice.toFixed(0)}
            </span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">Estimated GST (5%)</span>
            <span className="font-medium text-gray-900">
              ₹{(totalPrice * 0.05).toFixed(0)}
            </span>
          </div>
          <div className="border-t border-gray-200 pt-4 flex items-center justify-between">
            <span className="text-sm font-semibold text-gray-900">
              Grand Total
            </span>
            <span className="text-xl font-bold text-gray-900">
              ₹{(totalPrice * 1.05).toFixed(0)}
            </span>
          </div>

          <div className="flex flex-col md:flex-row gap-3 pt-2">
            <button
              onClick={() => {
                if (window.confirm(`Clear ${totalItems} items from cart?`)) {
                  clearCart();
                }
              }}
              className="w-full md:w-1/2 px-4 py-3 bg-gray-100 text-gray-800 rounded-xl text-sm font-semibold hover:bg-gray-200 transition flex items-center justify-center gap-2"
            >
              <Trash2 size={16} />
              <span>Clear Cart</span>
            </button>

            <button
              onClick={handleCheckout}
              disabled={loading}
              className="w-full md:w-1/2 px-4 py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-xl text-sm font-semibold transition flex items-center justify-center gap-2 disabled:opacity-60"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Processing...</span>
                </>
              ) : (
                <>
                  <Download size={16} />
                  <span>Proceed to Pay</span>
                </>
              )}
            </button>
          </div>

          {isAdmin && (
            <div className="mt-4 pt-4 border-t border-gray-200 flex flex-wrap gap-2">
              <Link
                to="/admin"
                className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium bg-gray-50 hover:bg-gray-100 text-gray-700 transition"
              >
                <Settings size={14} />
                <span>Manage Orders</span>
              </Link>
              <button
                onClick={() => navigate('/my-bookings')}
                className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium bg-gray-50 hover:bg-gray-100 text-gray-700 transition"
              >
                <Receipt size={14} />
                <span>My Bookings</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
