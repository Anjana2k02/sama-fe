import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import {
  Home,
  Package,
  ShoppingCart,
  FileText,
  User,
  Shield,
  LogOut,
  LogIn,
  UserPlus,
  Menu,
  X,
  Flower2,
} from "lucide-react";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 shadow-lg bg-gradient-to-r from-amber-800 to-amber-700">
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 text-2xl font-bold text-white transition-colors hover:text-amber-100"
          >
            <span className="text-3xl">🧅</span>
            <span>Big Onion Store</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="items-center hidden gap-1 md:flex">
            <Link
              to="/"
              className="flex items-center gap-2 px-4 py-2 text-white transition-colors rounded-lg hover:bg-amber-900"
            >
              <Home className="w-4 h-4" />
              <span>Home</span>
            </Link>

            <Link
              to="/products"
              className="flex items-center gap-2 px-4 py-2 text-white transition-colors rounded-lg hover:bg-amber-900"
            >
              <Package className="w-4 h-4" />
              <span>Products</span>
            </Link>

            <Link
              to="/calculator"
              className="flex items-center gap-2 px-4 py-2 text-white transition-colors rounded-lg hover:bg-amber-900"
            >
              <Package className="w-4 h-4" />
              <span>Calculator</span>
            </Link>

            {user ? (
              <>
                <Link
                  to="/cart"
                  className="flex items-center gap-2 px-4 py-2 text-white transition-colors rounded-lg hover:bg-amber-900"
                >
                  <ShoppingCart className="w-4 h-4" />
                  <span>Cart</span>
                </Link>

                <Link
                  to="/orders"
                  className="flex items-center gap-2 px-4 py-2 text-white transition-colors rounded-lg hover:bg-amber-900"
                >
                  <FileText className="w-4 h-4" />
                  <span>Orders</span>
                </Link>

                <Link
                  to="/profile"
                  className="flex items-center gap-2 px-4 py-2 text-white transition-colors rounded-lg hover:bg-amber-900"
                >
                  <User className="w-4 h-4" />
                  <span>Profile</span>
                </Link>

                {user.role === "admin" && (
                  <Link
                    to="/admin"
                    className="flex items-center gap-2 px-4 py-2 text-white transition-colors rounded-lg hover:bg-amber-900"
                  >
                    <Shield className="w-4 h-4" />
                    <span>Admin</span>
                  </Link>
                )}

                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 px-4 py-2 ml-2 text-white transition-colors rounded-lg shadow-md bg-amber-600 hover:bg-amber-500"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="flex items-center gap-2 px-4 py-2 text-white transition-colors rounded-lg hover:bg-amber-900"
                >
                  <LogIn className="w-4 h-4" />
                  <span>Login</span>
                </Link>

                <Link
                  to="/register"
                  className="flex items-center gap-2 px-4 py-2 ml-2 text-white transition-colors rounded-lg shadow-md bg-amber-600 hover:bg-amber-500"
                >
                  <UserPlus className="w-4 h-4" />
                  <span>Register</span>
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-white transition-colors rounded-lg md:hidden hover:bg-amber-900"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="border-t md:hidden bg-amber-900 border-amber-700">
          <div className="px-4 py-3 space-y-1">
            <Link
              to="/"
              onClick={closeMobileMenu}
              className="flex items-center w-full gap-3 px-4 py-3 text-white transition-colors rounded-lg hover:bg-amber-800"
            >
              <Home className="w-5 h-5" />
              <span>Home</span>
            </Link>

            <Link
              to="/products"
              onClick={closeMobileMenu}
              className="flex items-center w-full gap-3 px-4 py-3 text-white transition-colors rounded-lg hover:bg-amber-800"
            >
              <Package className="w-5 h-5" />
              <span>Products</span>
            </Link>

            {user ? (
              <>
                <Link
                  to="/cart"
                  onClick={closeMobileMenu}
                  className="flex items-center w-full gap-3 px-4 py-3 text-white transition-colors rounded-lg hover:bg-amber-800"
                >
                  <ShoppingCart className="w-5 h-5" />
                  <span>Cart</span>
                </Link>

                <Link
                  to="/orders"
                  onClick={closeMobileMenu}
                  className="flex items-center w-full gap-3 px-4 py-3 text-white transition-colors rounded-lg hover:bg-amber-800"
                >
                  <FileText className="w-5 h-5" />
                  <span>Orders</span>
                </Link>

                <Link
                  to="/profile"
                  onClick={closeMobileMenu}
                  className="flex items-center w-full gap-3 px-4 py-3 text-white transition-colors rounded-lg hover:bg-amber-800"
                >
                  <User className="w-5 h-5" />
                  <span>Profile</span>
                </Link>

                {user.role === "admin" && (
                  <Link
                    to="/admin"
                    onClick={closeMobileMenu}
                    className="flex items-center w-full gap-3 px-4 py-3 text-white transition-colors rounded-lg hover:bg-amber-800"
                  >
                    <Shield className="w-5 h-5" />
                    <span>Admin</span>
                  </Link>
                )}

                <button
                  onClick={handleLogout}
                  className="flex items-center w-full gap-3 px-4 py-3 mt-2 text-white transition-colors rounded-lg bg-amber-600 hover:bg-amber-500"
                >
                  <LogOut className="w-5 h-5" />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={closeMobileMenu}
                  className="flex items-center w-full gap-3 px-4 py-3 text-white transition-colors rounded-lg hover:bg-amber-800"
                >
                  <LogIn className="w-5 h-5" />
                  <span>Login</span>
                </Link>

                <Link
                  to="/register"
                  onClick={closeMobileMenu}
                  className="flex items-center w-full gap-3 px-4 py-3 mt-2 text-white transition-colors rounded-lg bg-amber-600 hover:bg-amber-500"
                >
                  <UserPlus className="w-5 h-5" />
                  <span>Register</span>
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
