import { Link } from "react-router-dom";
import {
  Package,
  Users,
  ShoppingCart,
  LayoutDashboard,
  ArrowRight,
} from "lucide-react";

const AdminDashboard = () => {
  return (
    <div className="min-h-screen p-6 bg-amber-50">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="flex items-center justify-center gap-4 mb-3 text-5xl font-bold text-amber-900">
            <LayoutDashboard className="w-12 h-12 text-amber-700" />
            Admin Dashboard
          </h1>
          <p className="text-lg text-amber-800">
            Manage your saffron store efficiently
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid max-w-5xl grid-cols-1 gap-8 mx-auto md:grid-cols-2 lg:grid-cols-3">
          {/* Manage Products Card */}
          <Link
            to="/admin/products"
            className="block w-full p-8 text-left transition-all duration-300 bg-white border-2 shadow-lg cursor-pointer group rounded-2xl border-slate-200 hover:shadow-2xl hover:border-amber-400 hover:-translate-y-2"
          >
            <div className="flex flex-col items-center text-center">
              <div className="flex items-center justify-center w-20 h-20 mb-6 transition-transform duration-300 shadow-lg bg-gradient-to-br from-amber-600 to-amber-700 rounded-2xl group-hover:scale-110">
                <Package className="w-10 h-10 text-white" />
              </div>
              <h2 className="mb-3 text-2xl font-bold text-amber-900">
                Manage Products
              </h2>
              <p className="mb-4 text-slate-600">
                Add, edit, or delete saffron products
              </p>
              <div className="flex items-center gap-2 font-semibold transition-all text-amber-700 group-hover:gap-3">
                <span>Go to Products</span>
                <ArrowRight className="w-5 h-5" />
              </div>
            </div>
          </Link>

          {/* Manage Users Card */}
          <Link
            to="/admin/users"
            className="block w-full p-8 text-left transition-all duration-300 bg-white border-2 shadow-lg cursor-pointer group rounded-2xl border-slate-200 hover:shadow-2xl hover:border-amber-400 hover:-translate-y-2"
          >
            <div className="flex flex-col items-center text-center">
              <div className="flex items-center justify-center w-20 h-20 mb-6 transition-transform duration-300 shadow-lg bg-gradient-to-br from-amber-600 to-amber-700 rounded-2xl group-hover:scale-110">
                <Users className="w-10 h-10 text-white" />
              </div>
              <h2 className="mb-3 text-2xl font-bold text-amber-900">
                Manage Users
              </h2>
              <p className="mb-4 text-slate-600">
                View and manage user accounts
              </p>
              <div className="flex items-center gap-2 font-semibold transition-all text-amber-700 group-hover:gap-3">
                <span>Go to Users</span>
                <ArrowRight className="w-5 h-5" />
              </div>
            </div>
          </Link>

          {/* View Orders Card */}
          <Link
            to="/admin/orders"
            className="block w-full p-8 text-left transition-all duration-300 bg-white border-2 shadow-lg cursor-pointer group rounded-2xl border-slate-200 hover:shadow-2xl hover:border-amber-400 hover:-translate-y-2 md:col-span-2 lg:col-span-1"
          >
            <div className="flex flex-col items-center text-center">
              <div className="flex items-center justify-center w-20 h-20 mb-6 transition-transform duration-300 shadow-lg bg-gradient-to-br from-amber-600 to-amber-700 rounded-2xl group-hover:scale-110">
                <ShoppingCart className="w-10 h-10 text-white" />
              </div>
              <h2 className="mb-3 text-2xl font-bold text-amber-900">
                View Orders
              </h2>
              <p className="mb-4 text-slate-600">View all customer orders</p>
              <div className="flex items-center gap-2 font-semibold transition-all text-amber-700 group-hover:gap-3">
                <span>Go to Orders</span>
                <ArrowRight className="w-5 h-5" />
              </div>
            </div>
          </Link>
        </div>

        {/* Quick Stats */}
        <div className="max-w-5xl p-8 mx-auto mt-16 bg-white border-2 shadow-lg rounded-2xl border-slate-200">
          <h3 className="mb-6 text-2xl font-bold text-center text-amber-900">
            Quick Access
          </h3>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="p-4 text-center border rounded-lg bg-amber-50 border-amber-200">
              <Package className="w-8 h-8 mx-auto mb-2 text-amber-700" />
              <p className="text-sm text-slate-600">Products</p>
              <p className="text-2xl font-bold text-amber-900">
                Manage Inventory
              </p>
            </div>
            <div className="p-4 text-center border rounded-lg bg-amber-50 border-amber-200">
              <Users className="w-8 h-8 mx-auto mb-2 text-amber-700" />
              <p className="text-sm text-slate-600">Users</p>
              <p className="text-2xl font-bold text-amber-900">
                Control Access
              </p>
            </div>
            <div className="p-4 text-center border rounded-lg bg-amber-50 border-amber-200">
              <ShoppingCart className="w-8 h-8 mx-auto mb-2 text-amber-700" />
              <p className="text-sm text-slate-600">Orders</p>
              <p className="text-2xl font-bold text-amber-900">Track Sales</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
