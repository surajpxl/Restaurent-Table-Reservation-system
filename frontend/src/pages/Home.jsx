import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  ShoppingCart,
  Calendar,
  Users,
  Shield,
  LogIn,
  BookOpen,
  Menu,
  Table,
  User,
} from "lucide-react";

export default function Home() {
  const { user } = useAuth();
  const isAdmin = user?.role === "admin";

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-yellow-50 to-red-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Hero Section */}
        <div className="text-center mb-16 pt-8">
          {/* <div className="w-20 h-20 bg-gradient-to-br from-orange-400 to-red-400 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl border-4 border-white/50 animate-bounce">
            <ShoppingCart size={32} className="text-white drop-shadow-lg" />
          </div> */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-gray-900 via-orange-600 to-red-600 bg-clip-text text-transparent mb-6 leading-tight">
            Restaurant Hub
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 font-medium mb-8 max-w-3xl mx-auto leading-relaxed">
            Book tables, order delicious food, manage your restaurant.
            <span className="text-orange-600 font-bold">
              {" "}
              Everything in one place!
            </span>
          </p>

          {/* Main CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-xl mx-auto">
            <Link
              to="/menu"
              className="group flex items-center space-x-3 bg-gradient-to-r from-emerald-500 to-green-600 text-white px-8 py-4 rounded-2xl text-xl font-semibold shadow-xl hover:shadow-2xl hover:from-emerald-600 hover:to-green-700 transition-all duration-300 transform hover:-translate-y-2 hover:scale-105 border-2 border-white/20"
            >
              <Menu
                size={24}
                className="group-hover:rotate-12 transition-transform duration-300"
              />
              <span>View Menu</span>
            </Link>
            <Link
              to="/book-table"
              className="group flex items-center space-x-3 bg-gradient-to-r from-orange-500 to-red-500 text-white px-8 py-4 rounded-2xl text-xl font-semibold shadow-xl hover:shadow-2xl hover:from-orange-600 hover:to-red-600 transition-all duration-300 transform hover:-translate-y-2 hover:scale-105 border-2 border-white/20"
            >
              <Table
                size={24}
                className="group-hover:rotate-12 transition-transform duration-300"
              />
              <span>Book Table</span>
            </Link>
          </div>
        </div>

        {/* Quick Actions Grid */}
   {/* Quick Actions Grid - FIXED */}
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
  {!user ? (
    <>
      {/* Guest Actions - UNCOMMENT WHEN NEEDED */}
      {/* ... guest cards ... */}
    </>
  ) : (
    <>
      {/* User Actions - CONSISTENT & ALIGNED */}
      {/* <Link
        to="/menu"
        className="group bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-gray-100 hover:border-emerald-300 hover:bg-emerald-50/50"
      >
        <div className="w-14 h-14 bg-gradient-to-br from-emerald-500 to-green-500 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-105 transition-transform shadow-lg">
          <ShoppingCart size={22} className="text-white drop-shadow-sm" />
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2 text-center group-hover:text-emerald-700">
          Order Food
        </h3>
        <p className="text-sm text-gray-600 text-center">{user.name}'s Cart</p>
      </Link> */}

      {/* <Link
        to="/book-table"
        className="group bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-gray-100 hover:border-orange-300 hover:bg-orange-50/50"
      >
        <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-105 transition-transform shadow-lg">
          <Calendar size={22} className="text-white drop-shadow-sm" />
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2 text-center group-hover:text-orange-700">
          Book Table
        </h3>
        <p className="text-sm text-gray-600 text-center">Manage reservations</p>
      </Link> */}

      {/* <Link
        to="/my-bookings"
        className="group bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-gray-100 hover:border-blue-300 hover:bg-blue-50/50"
      >
        <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-105 transition-transform shadow-lg">
          <BookOpen size={22} className="text-white drop-shadow-sm" />
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2 text-center group-hover:text-blue-700">
          My Bookings
        </h3>
        <p className="text-sm text-gray-600 text-center">Check status</p>
      </Link> */}

      {isAdmin && (
        <Link
          to="/admin"
          className="group bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-gray-100 hover:border-purple-300 hover:bg-purple-50/50 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-orange-500/10 opacity-0 group-hover:opacity-100 transition-all duration-300" />
          <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-105 transition-transform shadow-lg relative z-10">
            <Shield size={22} className="text-white drop-shadow-sm" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2 text-center group-hover:text-purple-700 relative z-10">
            Admin
          </h3>
          <p className="text-sm text-gray-600 font-medium text-center relative z-10">
            👑 Full Control
          </p>
        </Link>
      )}
    </>
  )}
</div>


        {/* Features Section */}
        <div className="text-center mb-16">
          <h2 className="text-3xl pb-3 md:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent mb-8">
            Everything You Need
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="bg-white/70 backdrop-blur-md rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-white/50">
              <div className="text-4xl mb-6">🍽️</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Delicious Menu
              </h3>
              <p className="text-lg text-gray-600 leading-relaxed">
                Fresh ingredients, chef specials, quick ordering
              </p>
            </div>
            <div className="bg-white/70 backdrop-blur-md rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-white/50">
              <div className="text-4xl mb-6">🪑</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Smart Booking
              </h3>
              <p className="text-lg text-gray-600 leading-relaxed">
                Real-time availability, easy reservations
              </p>
            </div>
            <div className="bg-white/70 backdrop-blur-md rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-white/50">
              <div className="text-4xl mb-6">👨‍💼</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Restaurant Experience
              </h3>
              <p className="text-lg text-gray-600 leading-relaxed">
               Cozy ambiance, quick service, and delightful dining for every guest.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        {!user && (
          <div className="text-center py-12 bg-white/60 backdrop-blur-md rounded-2xl shadow-lg border border-white/50">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
              Ready to start?
            </h3>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-xl mx-auto">
              <Link
                to="/login"
                className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-8 py-4 rounded-2xl text-lg font-semibold shadow-lg hover:shadow-xl transition-all"
              >
                Customer Login
              </Link>
              <Link
                to="/register"
                className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-4 rounded-2xl text-lg font-semibold shadow-lg hover:shadow-xl transition-all"
              >
                Create Account
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
