import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import {
  Calendar,
  Users,
  Clock,
  XCircle,
  Settings,
  Eye,
  RefreshCw,
  Trash2,
} from "lucide-react";

export default function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancelling, setCancelling] = useState({});
  const [selected, setSelected] = useState({});
  const { user } = useAuth();
  const navigate = useNavigate();
  const isAdmin = user?.role === "admin";

  const fetchBookings = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/reservations/my", {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      const data = await res.json();
      setBookings(data);
    } catch (err) {
      console.error("Error fetching bookings:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }
    fetchBookings();
  }, [user, navigate]);

  const cancelBooking = async (bookingId) => {
    if (!window.confirm("Cancel this booking?")) return;

    setCancelling((prev) => ({ ...prev, [bookingId]: true }));

    try {
      const res = await fetch(
        `http://localhost:5000/api/reservations/${bookingId}/cancel`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
            "Content-Type": "application/json",
          },
        }
      );

      if (res.ok) {
        alert("Booking cancelled successfully!");
        fetchBookings();
      } else {
        const data = await res.json();
        alert(data.msg || "Cancellation failed");
      }
    } catch (err) {
      alert("Cancellation error");
    } finally {
      setCancelling((prev) => ({ ...prev, [bookingId]: false }));
    }
  };

  const handleClearBooking = async (id) => {
    if (!window.confirm("Remove this cancelled booking from history?")) return;

    try {
      const token = localStorage.getItem("token");

      const res = await fetch(`http://localhost:5000/api/reservations/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) {
        const data = await res.json();
        alert(data.msg || "Failed to clear booking");
        return;
      }

      setBookings((prev) => prev.filter((b) => b._id !== id));
      setSelected((prev) => {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      });
    } catch (err) {
      alert("Error clearing booking");
      console.error(err);
    }
  };

  const handleClearSelected = async () => {
    const ids = Object.keys(selected).filter((id) => selected[id]);
    if (ids.length === 0) {
      alert("No cancelled bookings selected.");
      return;
    }

    if (
      !window.confirm(`Remove ${ids.length} selected cancelled booking(s)?`)
    ) {
      return;
    }

    try {
      const token = localStorage.getItem("token");

      await Promise.all(
        ids.map((id) =>
          fetch(`http://localhost:5000/api/reservations/${id}`, {
            method: "DELETE",
            headers: { Authorization: `Bearer ${token}` },
          })
        )
      );

      setBookings((prev) => prev.filter((b) => !ids.includes(b._id)));
      setSelected({});
      alert("Selected bookings cleared.");
    } catch (err) {
      alert("Error clearing selected bookings.");
      console.error(err);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-12">
        <div className="text-center">
          <RefreshCw className="w-12 h-12 text-orange-500 animate-spin mx-auto mb-6" />
          <p className="text-xl text-gray-600">Loading your bookings...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl pb-4 font-black bg-gradient-to-r from-orange-500 to-orange-600 bg-clip-text text-transparent mb-4">
            My Bookings
          </h1>
          <p className="text-xl text-gray-600 mb-6">
            {bookings.length} reservation{bookings.length !== 1 ? "s" : ""}
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center items-center max-w-md mx-auto">
            <button
              onClick={fetchBookings}
              className="flex items-center space-x-2 bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-all text-lg"
            >
              <RefreshCw size={20} className="animate-spin" />
              <span>Refresh</span>
            </button>

            {isAdmin && (
              <Link
                to="/admin"
                className="flex items-center space-x-2 bg-gray-800 hover:bg-gray-900 text-white px-8 py-4 rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-all text-lg"
              >
                <Settings size={20} />
                <span>Admin Panel</span>
              </Link>
            )}
          </div>
        </div>

        {/* Bulk Actions */}
        {bookings.some((b) => b.status === "cancelled") && (
          <div className="flex justify-end mb-8 px-4 sm:px-0">
            <button
              onClick={handleClearSelected}
              disabled={Object.values(selected).filter(Boolean).length === 0}
              className="flex items-center space-x-2 px-6 py-3 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-2xl shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed text-sm"
            >
              <Trash2 size={18} />
              <span>
                Clear {Object.values(selected).filter(Boolean).length || 0}{" "}
                Selected
              </span>
            </button>
          </div>
        )}

        {bookings.length === 0 ? (
          <div className="text-center py-20 px-4">
            <Calendar size={80} className="mx-auto mb-8 text-gray-300" />
            <h2 className="text-3xl font-bold text-gray-700 mb-4">
              No bookings found
            </h2>
            <p className="text-lg text-gray-600 mb-8 max-w-md mx-auto">
              You haven't made any reservations yet. Book your table now!
            </p>
            <Link
              to="/book-table"
              className="bg-emerald-500 hover:bg-emerald-600 text-white px-10 py-5 rounded-2xl font-bold shadow-xl hover:shadow-2xl transition-all text-xl flex items-center justify-center space-x-3 mx-auto"
            >
              <Users size={24} />
              <span>Book a Table</span>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 px-4 sm:px-0">
            {bookings.map((booking) => (
              <div
                key={booking._id}
                className={`rounded-3xl p-8 shadow-2xl border-4 transition-all hover:shadow-3xl group ${
                  booking.status === "cancelled"
                    ? "border-gray-300 bg-gradient-to-br from-gray-50 to-gray-100 hover:border-gray-400"
                    : "border-emerald-400 bg-gradient-to-br from-emerald-50 to-green-50 hover:border-emerald-500"
                }`}
              >
                {/* Header */}
                <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start mb-8 gap-4">
                  <div className="flex-1">
                    <h3 className="text-3xl lg:text-4xl font-black text-gray-900 mb-3">
                      Table {booking.table?.number || "N/A"}
                    </h3>
                    <span
                      className={`px-6 py-3 inline-block rounded-2xl text-lg font-bold uppercase tracking-wide shadow-lg ${
                        booking.status === "cancelled"
                          ? "bg-gray-200 text-gray-800 border-2 border-gray-300"
                          : "bg-emerald-200 text-emerald-900 border-2 border-emerald-300"
                      }`}
                    >
                      {booking.status === "cancelled"
                        ? "Cancelled"
                        : "Confirmed"}
                    </span>
                  </div>

                  <div className="flex flex-col items-end space-y-2">
                    {/* Checkbox for cancelled */}
                    {booking.status === "cancelled" && (
                      <label className="flex items-center space-x-3 p-3 bg-white rounded-2xl shadow-sm border hover:border-orange-300 transition-all cursor-pointer group-hover:bg-orange-50">
                        <input
                          type="checkbox"
                          checked={!!selected[booking._id]}
                          onChange={(e) =>
                            setSelected((prev) => ({
                              ...prev,
                              [booking._id]: e.target.checked,
                            }))
                          }
                          className="w-5 h-5 text-orange-500 rounded focus:ring-orange-500"
                        />
                        <span className="font-semibold text-sm text-gray-700">
                          Select
                        </span>
                      </label>
                    )}

                    {/* Admin View All */}
                    {isAdmin && (
                      <div className="flex items-center space-x-2 text-xs bg-orange-100 text-orange-800 px-4 py-2 rounded-xl font-semibold">
                        <Eye size={14} />
                        <span>Admin: View All</span>
                      </div>
                    )}

                    {/* Guests & Date */}
                    <div className="flex items-center space-x-3 text-xl font-bold text-orange-600 p-3 bg-orange-50 rounded-2xl">
                      <Users size={24} />
                      <span>{booking.guests} guests</span>
                    </div>
                    <div className="text-lg font-semibold text-gray-700">
                      {new Date(booking.dateTime).toLocaleDateString("en-IN")}
                    </div>
                  </div>
                </div>

                {/* Details */}
                <div className="grid md:grid-cols-2 gap-6 mb-8 text-lg">
                  <div className="flex items-center space-x-4 p-4 bg-white/60 backdrop-blur-sm rounded-2xl">
                    <Clock size={28} className="text-orange-500" />
                    <span className="font-bold text-2xl">
                      {new Date(booking.dateTime).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </div>
                  <div className="flex items-center justify-end p-4 bg-white/60 backdrop-blur-sm rounded-2xl">
                    <span className="font-mono font-bold text-orange-600 text-xl">
                      ID: {booking._id.slice(-6)}
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-gray-200">
                  {booking.status !== "cancelled" ? (
                    <button
                      onClick={() => cancelBooking(booking._id)}
                      disabled={cancelling[booking._id]}
                      className="flex-1 flex items-center justify-center space-x-3 bg-red-500 hover:bg-red-600 text-white py-5 px-8 rounded-2xl font-bold shadow-xl hover:shadow-2xl transition-all text-lg disabled:opacity-50 disabled:cursor-not-allowed transform hover:-translate-y-1"
                    >
                      <XCircle size={24} />
                      <span>
                        {cancelling[booking._id]
                          ? "Cancelling..."
                          : "Cancel Booking"}
                      </span>
                    </button>
                  ) : (
                    <button
                      onClick={() => handleClearBooking(booking._id)}
                      className="flex-1 flex items-center justify-center space-x-3 bg-red-400 hover:bg-red-500 text-white py-5 px-8 rounded-2xl font-bold shadow-xl hover:shadow-2xl transition-all text-lg transform hover:-translate-y-1"
                    >
                      <Trash2 size={24} />
                      <span>Clear Booking</span>
                    </button>
                  )}

                  {isAdmin && booking.status !== "cancelled" && (
                    <Link
                      to="/admin"
                      className="flex items-center justify-center space-x-3 bg-orange-500 hover:bg-orange-600 text-white py-5 px-8 rounded-2xl font-bold shadow-xl hover:shadow-2xl transition-all text-lg transform hover:-translate-y-1"
                    >
                      <Settings size={24} />
                      <span>Manage All</span>
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
