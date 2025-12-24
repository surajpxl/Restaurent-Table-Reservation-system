import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import {
  LogOut,
  User,
  Calendar,
  ShoppingCart,
  Menu as MenuIcon,
  X,
} from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const { user, logout } = useAuth();
  const { totalItems } = useCart();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/");
    setOpen(false);
  };

  const linkBase =
    "font-medium px-3 py-2 rounded-lg transition block md:inline-block";

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          {/* Brand */}
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `text-2xl font-bold transition ${
                isActive
                  ? "text-orange-600"
                  : "text-orange-500 hover:text-orange-600"
              }`
            }
            onClick={() => setOpen(false)}
          >
            🍽️ Restaurant
          </NavLink>

          {/* RIGHT: mobile cart + menu toggle */}
          <div className="flex items-center space-x-3 md:hidden">
            {/* MOBILE CART */}
            {user && (
              <NavLink
                to="/cart"
                className="relative p-2 rounded-lg hover:bg-gray-100 transition"
                onClick={() => setOpen(false)}
              >
                <ShoppingCart size={20} className="text-gray-800" />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
                    {totalItems}
                  </span>
                )}
              </NavLink>
            )}

            {/* Mobile toggle */}
            <button
              className="p-2 rounded-lg hover:bg-gray-100"
              onClick={() => setOpen((p) => !p)}
            >
              {open ? <X size={22} /> : <MenuIcon size={22} />}
            </button>
          </div>

          {/* DESKTOP NAV - FIXED WITH ALL LINKS */}
          <div className="hidden md:flex items-center space-x-4 lg:space-x-6">
            {/* Menu */}
            <NavLink
              to="/menu"
              className={({ isActive }) =>
                `${linkBase} ${
                  isActive
                    ? "bg-orange-500 text-white"
                    : "text-gray-800 hover:text-orange-500 hover:bg-orange-50"
                }`
              }
            >
              Menu
            </NavLink>

            {/* User links - CONSISTENT ORANGE THEME */}
            {user ? (
              <>
                <NavLink
                  to="/book-table"
                  className={({ isActive }) =>
                    `flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition ${
                      isActive
                        ? "bg-orange-500 text-white"
                        : "text-gray-800 hover:bg-orange-50 hover:text-orange-600"
                    }`
                  }
                >
                  <Calendar size={18} />
                  <span>Book Table</span>
                </NavLink>

                <NavLink
                  to="/my-bookings"
                  className={({ isActive }) =>
                    `flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition ${
                      isActive
                        ? "bg-orange-500 text-white"
                        : "text-gray-800 hover:bg-orange-50 hover:text-orange-600"
                    }`
                  }
                >
                  <Calendar size={18} />
                  <span>Booked</span>
                </NavLink>

                {/* DESKTOP CART */}
                <NavLink
                  to="/cart"
                  className="relative p-2 rounded-lg hover:bg-gray-100 transition"
                >
                  <ShoppingCart size={20} className="text-gray-800" />
                  {totalItems > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
                      {totalItems}
                    </span>
                  )}
                </NavLink>

                {/* User name - hide on small desktop */}
                <span className="hidden lg:inline-flex items-center space-x-1 bg-gray-100 px-3 py-1 rounded-full text-sm font-medium">
                  <User size={16} />
                  <span>{user.name}</span>
                </span>

                {/* Admin */}
                {user.role === "admin" && (
                  <NavLink
                    to="/admin"
                    className={({ isActive }) =>
                      `px-4 py-2 rounded-lg font-medium transition ${
                        isActive
                          ? "bg-orange-500 text-white"
                          : "text-gray-800 hover:bg-orange-50 hover:text-orange-500"
                      }`
                    }
                  >
                    Admin
                  </NavLink>
                )}

                {/* Logout */}
                <button
                  onClick={handleLogout}
                  className="flex items-center space-x-1 text-red-500 hover:text-red-700 px-3 py-2 rounded-lg hover:bg-red-50 transition"
                >
                  <LogOut size={18} />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <NavLink
                to="/login"
                className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-8 py-3 rounded-2xl font-semibold shadow-lg hover:from-orange-600 hover:to-orange-700 transition-all hover:shadow-xl"
              >
                Get Started
              </NavLink>
            )}
          </div>
        </div>

        {/* Mobile dropdown - UNCHANGED */}
        {open && (
          <div className="md:hidden pb-4 space-y-2 border-t pt-3">
            <NavLink
              to="/menu"
              className={({ isActive }) =>
                `${linkBase} ${
                  isActive
                    ? "bg-orange-500 text-white"
                    : "text-gray-800 hover:text-orange-500 hover:bg-orange-50"
                }`
              }
              onClick={() => setOpen(false)}
            >
              Menu
            </NavLink>

            {user ? (
              <>
                <NavLink
                  to="/book-table"
                  className={({ isActive }) =>
                    `${linkBase} flex items-center space-x-2 ${
                      isActive
                        ? "bg-orange-500 text-white"
                        : "text-gray-800 hover:text-orange-500 hover:bg-orange-50"
                    }`
                  }
                  onClick={() => setOpen(false)}
                >
                  <Calendar size={18} />
                  <span>Book Table</span>
                </NavLink>

                <NavLink
                  to="/my-bookings"
                  className={({ isActive }) =>
                    `${linkBase} flex items-center space-x-2 ${
                      isActive
                        ? "bg-orange-500 text-white"
                        : "text-gray-800 hover:text-orange-500 hover:bg-orange-50"
                    }`
                  }
                  onClick={() => setOpen(false)}
                >
                  <Calendar size={18} />
                  <span>Booked</span>
                </NavLink>

                {user.role === "admin" && (
                  <NavLink
                    to="/admin"
                    className={({ isActive }) =>
                      `${linkBase} ${
                        isActive
                          ? "bg-orange-500 text-white"
                          : "text-gray-800 hover:text-orange-500 hover:bg-orange-50"
                      }`
                    }
                    onClick={() => setOpen(false)}
                  >
                    Admin
                  </NavLink>
                )}

                <button
                  onClick={handleLogout}
                  className="w-full flex items-center justify-start space-x-2 text-red-500 px-3 py-2 rounded-lg hover:bg-red-50 transition"
                >
                  <LogOut size={18} />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <NavLink
                to="/login"
                className="block text-center bg-gradient-to-r from-orange-500 to-red-500 text-white px-8 py-3 rounded-2xl font-semibold shadow-lg hover:from-orange-600 hover:to-red-600 transition-all"
                onClick={() => setOpen(false)}
              >
                Get Started
              </NavLink>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
