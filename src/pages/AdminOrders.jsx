import { useState, useEffect } from "react";
import {
  ShoppingCart,
  Package,
  MapPin,
  CreditCard,
  Calendar,
  User,
  Phone,
  RefreshCw,
} from "lucide-react";
import { orderAPI } from "../services/api";

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const { data } = await orderAPI.getAllOrders();
      setOrders(data);
    } catch (err) {
      setError("Failed to load orders");
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/orders/${orderId}/status`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${
              JSON.parse(localStorage.getItem("user")).token
            }`,
          },
          body: JSON.stringify({ orderStatus: newStatus }),
        }
      );

      if (response.ok) {
        alert("Order status updated!");
        fetchOrders();
      }
    } catch (err) {
      alert("Failed to update status");
    }
  };

  const getOrderStatusStyle = (status) => {
    switch (status) {
      case "processing":
        return "bg-yellow-100 text-yellow-800 border-yellow-300";
      case "shipped":
        return "bg-blue-100 text-blue-800 border-blue-300";
      case "delivered":
        return "bg-green-100 text-green-800 border-green-300";
      case "cancelled":
        return "bg-red-100 text-red-800 border-red-300";
      default:
        return "bg-slate-100 text-slate-800 border-slate-300";
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-amber-50">
        <div className="text-center">
          <RefreshCw className="w-12 h-12 mx-auto mb-4 text-amber-700 animate-spin" />
          <p className="text-lg text-amber-800">Loading orders...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen p-6 bg-amber-50">
        <div className="max-w-md p-6 border-l-4 border-red-500 rounded-r-lg shadow-lg bg-red-50">
          <p className="text-lg font-medium text-red-700">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="flex items-center gap-3 mb-2 text-4xl font-bold text-amber-900">
            <ShoppingCart className="w-10 h-10 text-amber-700" />
            All Orders
          </h1>
          <p className="text-amber-800">Manage and track customer orders</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 gap-4 mb-8 md:grid-cols-4">
          <div className="p-4 bg-white border rounded-lg shadow-sm border-slate-200">
            <p className="mb-1 text-sm text-slate-600">Total Orders</p>
            <p className="text-2xl font-bold text-amber-700">{orders.length}</p>
          </div>
          <div className="p-4 bg-white border rounded-lg shadow-sm border-slate-200">
            <p className="mb-1 text-sm text-slate-600">Processing</p>
            <p className="text-2xl font-bold text-yellow-600">
              {orders.filter((o) => o.orderStatus === "processing").length}
            </p>
          </div>
          <div className="p-4 bg-white border rounded-lg shadow-sm border-slate-200">
            <p className="mb-1 text-sm text-slate-600">Shipped</p>
            <p className="text-2xl font-bold text-blue-600">
              {orders.filter((o) => o.orderStatus === "shipped").length}
            </p>
          </div>
          <div className="p-4 bg-white border rounded-lg shadow-sm border-slate-200">
            <p className="mb-1 text-sm text-slate-600">Delivered</p>
            <p className="text-2xl font-bold text-green-600">
              {orders.filter((o) => o.orderStatus === "delivered").length}
            </p>
          </div>
        </div>

        {/* Orders List */}
        {orders.length === 0 ? (
          <div className="p-12 text-center bg-white border shadow-lg rounded-xl border-slate-200">
            <Package className="w-16 h-16 mx-auto mb-4 text-slate-300" />
            <p className="text-lg font-medium text-slate-500">No orders yet</p>
            <p className="text-sm text-slate-400">
              Orders will appear here when customers make purchases
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <div
                key={order._id}
                className="overflow-hidden bg-white border shadow-lg rounded-xl border-slate-200"
              >
                {/* Order Header */}
                <div className="p-6 text-white bg-gradient-to-r from-amber-800 to-amber-700">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <h3 className="flex items-center gap-2 mb-2 text-xl font-bold">
                        <Package className="w-5 h-5" />
                        Order #{order._id.slice(-8).toUpperCase()}
                      </h3>
                      <div className="flex items-center gap-2 mb-1 text-sm text-amber-100">
                        <User className="w-4 h-4" />
                        <span>
                          {order.userId?.name || "N/A"} (
                          {order.userId?.email || "N/A"})
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-amber-100">
                        <Calendar className="w-4 h-4" />
                        <span>
                          {new Date(order.createdAt).toLocaleString()}
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <div className="px-4 py-2 text-sm font-semibold text-center text-white bg-green-500 rounded-lg">
                        Payment: {order.paymentStatus}
                      </div>
                      <div
                        className={`px-4 py-2 rounded-lg text-sm font-semibold border-2 text-center ${getOrderStatusStyle(
                          order.orderStatus
                        )}`}
                      >
                        Order: {order.orderStatus}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <div className="grid grid-cols-1 gap-6 mb-6 lg:grid-cols-2">
                    {/* Shipping Address */}
                    <div className="p-5 border rounded-lg bg-amber-50 border-amber-200">
                      <h4 className="flex items-center gap-2 mb-4 text-lg font-bold text-amber-900">
                        <MapPin className="w-5 h-5 text-amber-700" />
                        Shipping Address
                      </h4>
                      <div className="space-y-2 text-sm text-slate-700">
                        <p className="font-semibold text-slate-900">
                          {order.shippingAddress.fullName}
                        </p>
                        <p>{order.shippingAddress.address}</p>
                        <p>
                          {order.shippingAddress.city},{" "}
                          {order.shippingAddress.state}{" "}
                          {order.shippingAddress.postalCode}
                        </p>
                        <p>{order.shippingAddress.country}</p>
                        <p className="flex items-center gap-2 pt-2 border-t border-amber-200">
                          <Phone className="w-4 h-4 text-amber-700" />
                          <span>{order.shippingAddress.phone}</span>
                        </p>
                      </div>
                    </div>

                    {/* Order Items */}
                    <div className="p-5 border rounded-lg bg-slate-50 border-slate-200">
                      <h4 className="flex items-center gap-2 mb-4 text-lg font-bold text-slate-900">
                        <Package className="w-5 h-5 text-slate-700" />
                        Order Items
                      </h4>
                      <div className="space-y-3">
                        {order.items.map((item, idx) => (
                          <div
                            key={idx}
                            className="flex items-center justify-between pb-3 text-sm border-b border-slate-200 last:border-0 last:pb-0"
                          >
                            <div>
                              <p className="font-medium text-slate-900">
                                {item.name}
                              </p>
                              <p className="text-slate-600">
                                Quantity: {item.quantity}
                              </p>
                            </div>
                            <span className="font-semibold text-amber-700">
                              ${(item.price * item.quantity).toFixed(2)}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Order Footer */}
                  <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-slate-200">
                    <div>
                      <p className="mb-1 text-2xl font-bold text-amber-900">
                        Total: ${order.totalAmount.toFixed(2)}
                      </p>
                      <p className="flex items-center gap-1 text-xs text-slate-500">
                        <CreditCard className="w-3 h-3" />
                        Payment ID: {order.paymentId}
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <label className="text-sm font-semibold text-slate-700">
                        Update Status:
                      </label>
                      <select
                        value={order.orderStatus}
                        onChange={(e) =>
                          handleStatusChange(order._id, e.target.value)
                        }
                        className="px-4 py-2 text-sm font-medium transition-all bg-white border-2 rounded-lg outline-none cursor-pointer border-amber-300 focus:ring-2 focus:ring-amber-700 focus:border-amber-700 hover:border-amber-400"
                      >
                        <option value="processing">Processing</option>
                        <option value="shipped">Shipped</option>
                        <option value="delivered">Delivered</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminOrders;
