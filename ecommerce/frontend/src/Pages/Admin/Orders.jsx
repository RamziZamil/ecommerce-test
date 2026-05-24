import React, { useState, useEffect } from "react";
import axios from "axios";
import AdminLayout from "../../Components/AdminLayout";
import { API_ENDPOINTS } from "../../config/api";
import { SITE } from "../../config/site";
import { motion, AnimatePresence } from "framer-motion";
import {
  Eye,
  RefreshCw,
  Search,
  Trash2,
  X,
  Package,
  MapPin,
  User,
} from "lucide-react";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import AdminPagination, {
  AdminStatCard,
  usePaginatedSlice,
} from "../../Components/AdminPagination";

const STATUS_OPTIONS = [
  "pending",
  "processing",
  "shipped",
  "delivered",
  "cancelled",
];

const statusStyles = {
  delivered: "border-brand/30 bg-brand/10 text-brand",
  pending: "border-accent/40 bg-accent/15 text-accent-dark",
  processing: "border-slate-300 bg-slate-100 text-slate-700",
  shipped: "border-slate-400 bg-slate-200 text-slate-800",
  cancelled: "border-burgundy/30 bg-burgundy/10 text-burgundy",
};

function StatusBadge({ status }) {
  return (
    <span
      className={`text-[10px] uppercase tracking-wider px-2 py-0.5 border ${
        statusStyles[status] || "border-slate-200 bg-slate-50 text-slate-600"
      }`}
    >
      {status || "pending"}
    </span>
  );
}

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const ordersPerPage = 10;

  useEffect(() => {
    fetchOrders();
  }, []);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, statusFilter]);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const response = await axios.get(API_ENDPOINTS.ORDERS, {
        withCredentials: true,
      });
      setOrders(response.data.data || []);
      setError(null);
    } catch (err) {
      setError("Failed to fetch orders");
      toast.error("Failed to fetch orders");
      console.error("Error fetching orders:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteOrder = async (orderId) => {
    const result = await Swal.fire({
      title: "Delete this order?",
      text: "This will permanently remove the order and restore product stock.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#6b3d3d",
      cancelButtonColor: "#9a8f84",
      confirmButtonText: "Yes, delete it",
      cancelButtonText: "Cancel",
    });

    if (!result.isConfirmed) return;

    try {
      setDeletingId(orderId);
      await axios.delete(API_ENDPOINTS.ORDER_BY_ID(orderId), {
        withCredentials: true,
      });
      setOrders((prev) => prev.filter((o) => o._id !== orderId));
      if (selectedOrder?._id === orderId) {
        setSelectedOrder(null);
        setIsModalOpen(false);
      }
      toast.success("Order deleted successfully");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to delete order");
    } finally {
      setDeletingId(null);
    }
  };

  const handleUpdateStatus = async (orderId, newStatus) => {
    try {
      setUpdatingId(orderId);
      await axios.put(
        API_ENDPOINTS.ORDER_BY_ID(orderId),
        { status: newStatus },
        { withCredentials: true, headers: { "Content-Type": "application/json" } }
      );

      setOrders((prev) =>
        prev.map((o) => (o._id === orderId ? { ...o, status: newStatus } : o))
      );
      if (selectedOrder?._id === orderId) {
        setSelectedOrder((prev) => ({ ...prev, status: newStatus }));
      }
      toast.success(`Status updated to ${newStatus}`);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update status");
    } finally {
      setUpdatingId(null);
    }
  };

  const filteredOrders = orders.filter((order) => {
    const q = searchTerm.toLowerCase();
    const matchesSearch =
      order._id.toLowerCase().includes(q) ||
      (order.user?.name || "").toLowerCase().includes(q) ||
      (order.user?.email || "").toLowerCase().includes(q) ||
      (order.shippingAddress?.fullName || "").toLowerCase().includes(q);
    const matchesStatus =
      statusFilter === "all" || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const { slice: currentOrders, totalPages, indexOfFirst, indexOfLast } =
    usePaginatedSlice(filteredOrders, currentPage, ordersPerPage);

  const formatPayment = (method) => {
    if (method === "cash") return "Cash on delivery";
    return method ? method.charAt(0).toUpperCase() + method.slice(1) : "—";
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <p className="text-[10px] uppercase tracking-[0.3em] text-muted-dark font-medium">
              {SITE.name} · Admin
            </p>
            <h1 className="font-display text-3xl text-ink mt-1">Orders</h1>
            <p className="text-sm text-muted-dark mt-1">
              Manage fulfillment and order status
            </p>
          </div>
          <button
            type="button"
            onClick={fetchOrders}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-ink text-cream text-xs uppercase tracking-[0.2em] font-medium hover:bg-brand-dark transition-colors disabled:opacity-60"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
            Refresh
          </button>
        </div>

        {error && (
          <div className="border border-burgundy/30 bg-burgundy/5 text-burgundy px-4 py-3 text-sm">
            {error}
          </div>
        )}

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <AdminStatCard label="Total" value={orders.length} />
          <AdminStatCard
            label="Delivered"
            value={orders.filter((o) => o.status === "delivered").length}
          />
          <AdminStatCard
            label="Pending"
            value={orders.filter((o) => o.status === "pending").length}
          />
          <AdminStatCard
            label="Cancelled"
            value={orders.filter((o) => o.status === "cancelled").length}
          />
        </div>

        {/* Toolbar */}
        <div className="bg-white border border-slate-200/80 shadow-sm p-4 space-y-4">
          <div className="flex flex-col md:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-dark" />
              <input
                type="text"
                placeholder="Search by order ID, customer, or email…"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 border border-slate-200 text-sm focus:outline-none focus:border-brand"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {["all", ...STATUS_OPTIONS].map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => setStatusFilter(status)}
                className={`px-3 py-1.5 text-xs uppercase tracking-[0.15em] font-medium border transition-colors ${
                  statusFilter === status
                    ? "bg-ink text-cream border-ink"
                    : "bg-white text-muted-dark border-slate-200 hover:border-brand/40"
                }`}
              >
                {status === "all" ? "All" : status}
                {status !== "all" && (
                  <span className="ml-1.5 opacity-70">
                    ({orders.filter((o) => o.status === status).length})
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Orders list */}
        <div className="space-y-3">
          {loading && orders.length === 0 ? (
            <div className="flex justify-center py-20">
              <div className="h-10 w-10 border-2 border-slate-200 border-t-brand rounded-full animate-spin" />
            </div>
          ) : currentOrders.length === 0 ? (
            <div className="bg-white border border-slate-200/80 p-12 text-center">
              <Package className="w-10 h-10 text-muted-dark mx-auto mb-3" />
              <p className="font-display text-xl text-ink">No orders found</p>
              <p className="text-sm text-muted-dark mt-1">
                Try a different filter or search term
              </p>
            </div>
          ) : (
            currentOrders.map((order) => (
              <motion.article
                key={order._id}
                layout
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white border border-slate-200/80 shadow-sm hover:border-brand/25 transition-colors"
              >
                <div className="p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center gap-4">
                  {/* Order info */}
                  <div className="flex-1 min-w-0 grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <p className="text-[10px] uppercase tracking-widest text-muted-dark">
                        Order
                      </p>
                      <p className="font-display text-xl text-ink mt-0.5">
                        #{order._id.slice(-6)}
                      </p>
                      <p className="text-xs text-muted-dark mt-1">
                        {new Date(order.createdAt).toLocaleString()}
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-widest text-muted-dark">
                        Customer
                      </p>
                      <p className="text-sm font-medium text-ink mt-0.5 truncate">
                        {order.user?.name ||
                          order.shippingAddress?.fullName ||
                          "Guest"}
                      </p>
                      <p className="text-xs text-muted-dark truncate">
                        {order.user?.email || order.shippingAddress?.phone || "—"}
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-widest text-muted-dark">
                        Total · {order.items?.length || 0} items
                      </p>
                      <p className="font-display text-xl text-ink mt-0.5">
                        {SITE.currency} {order.total?.toFixed(2) ?? "0.00"}
                      </p>
                      <p className="text-xs text-muted-dark mt-1">
                        {formatPayment(order.paymentMethod)}
                      </p>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-wrap items-center gap-2 lg:flex-col lg:items-stretch lg:w-48 shrink-0">
                    <div className="flex items-center gap-2 w-full">
                      <StatusBadge status={order.status} />
                    </div>
                    <select
                      value={order.status || "pending"}
                      disabled={updatingId === order._id}
                      onChange={(e) =>
                        handleUpdateStatus(order._id, e.target.value)
                      }
                      className="w-full px-3 py-2 text-sm border border-slate-200 bg-white focus:outline-none focus:border-brand disabled:opacity-50"
                    >
                      {STATUS_OPTIONS.map((s) => (
                        <option key={s} value={s}>
                          {s.charAt(0).toUpperCase() + s.slice(1)}
                        </option>
                      ))}
                    </select>
                    <div className="flex gap-2 w-full">
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedOrder(order);
                          setIsModalOpen(true);
                        }}
                        className="flex-1 flex items-center justify-center gap-1.5 py-2 border border-slate-200 text-sm text-ink hover:bg-slate-50 transition-colors"
                      >
                        <Eye className="w-4 h-4" />
                        Details
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteOrder(order._id)}
                        disabled={deletingId === order._id}
                        className="p-2 border border-burgundy/30 text-burgundy hover:bg-burgundy/10 transition-colors disabled:opacity-50"
                        title="Delete order"
                      >
                        <Trash2
                          className={`w-4 h-4 ${deletingId === order._id ? "animate-pulse" : ""}`}
                        />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))
          )}
        </div>

        <AdminPagination
          currentPage={currentPage}
          totalPages={totalPages}
          totalItems={filteredOrders.length}
          indexOfFirst={indexOfFirst}
          indexOfLast={indexOfLast}
          onPageChange={setCurrentPage}
        />
      </div>

      {/* Detail modal */}
      <AnimatePresence>
        {isModalOpen && selectedOrder && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-ink/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            onClick={() => setIsModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              className="bg-cream border border-brand/15 w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="sticky top-0 bg-cream border-b border-parchment px-6 py-4 flex items-start justify-between gap-4 z-10">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.3em] text-brand font-semibold">
                    Order details
                  </p>
                  <h2 className="font-display text-2xl text-ink mt-1">
                    #{selectedOrder._id.slice(-6)}
                  </h2>
                  <div className="mt-2">
                    <StatusBadge status={selectedOrder.status} />
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="p-2 text-muted-dark hover:text-ink"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 space-y-6">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="border border-parchment bg-white p-4">
                    <div className="flex items-center gap-2 text-brand mb-3">
                      <User className="w-4 h-4" />
                      <h3 className="text-xs uppercase tracking-widest font-semibold">
                        Customer
                      </h3>
                    </div>
                    <p className="text-sm text-ink font-medium">
                      {selectedOrder.user?.name ||
                        selectedOrder.shippingAddress?.fullName ||
                        "—"}
                    </p>
                    <p className="text-sm text-muted-dark mt-1">
                      {selectedOrder.user?.email || "—"}
                    </p>
                    <p className="text-sm text-muted-dark">
                      {selectedOrder.shippingAddress?.phone || "—"}
                    </p>
                  </div>
                  <div className="border border-parchment bg-white p-4">
                    <h3 className="text-xs uppercase tracking-widest font-semibold text-brand mb-3">
                      Summary
                    </h3>
                    <p className="text-sm text-muted-dark">
                      {new Date(selectedOrder.createdAt).toLocaleString()}
                    </p>
                    <p className="text-sm text-ink mt-2">
                      Payment: {formatPayment(selectedOrder.paymentMethod)}
                    </p>
                    <p className="font-display text-2xl text-ink mt-2">
                      {SITE.currency} {selectedOrder.total?.toFixed(2)}
                    </p>
                  </div>
                </div>

                {selectedOrder.shippingAddress && (
                  <div className="border border-parchment bg-white p-4">
                    <div className="flex items-center gap-2 text-brand mb-2">
                      <MapPin className="w-4 h-4" />
                      <h3 className="text-xs uppercase tracking-widest font-semibold">
                        Shipping address
                      </h3>
                    </div>
                    <p className="text-sm text-ink">
                      {selectedOrder.shippingAddress.address}
                    </p>
                    <p className="text-sm text-muted-dark">
                      {selectedOrder.shippingAddress.city},{" "}
                      {selectedOrder.shippingAddress.state}{" "}
                      {selectedOrder.shippingAddress.zipCode}
                    </p>
                  </div>
                )}

                <div>
                  <h3 className="text-xs uppercase tracking-widest font-semibold text-brand mb-3">
                    Items
                  </h3>
                  <ul className="border border-parchment divide-y divide-parchment bg-white">
                    {(selectedOrder.items || []).map((line, i) => (
                      <li
                        key={i}
                        className="flex items-center gap-4 p-3"
                      >
                        {line.item?.image && (
                          <img
                            src={line.item.image}
                            alt=""
                            className="w-12 h-14 object-cover bg-parchment shrink-0"
                          />
                        )}
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-ink truncate">
                            {line.item?.name || "Product"}
                          </p>
                          <p className="text-xs text-muted-dark">
                            Qty {line.quantity} × {SITE.currency}{" "}
                            {line.price?.toFixed(2)}
                          </p>
                        </div>
                        <p className="text-sm font-medium text-ink shrink-0">
                          {SITE.currency}{" "}
                          {(line.quantity * line.price).toFixed(2)}
                        </p>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-3 text-sm space-y-1 border-t border-parchment pt-3">
                    <div className="flex justify-between text-muted-dark">
                      <span>Subtotal</span>
                      <span>
                        {SITE.currency}{" "}
                        {selectedOrder.subtotal?.toFixed(2)}
                      </span>
                    </div>
                    <div className="flex justify-between text-muted-dark">
                      <span>Tax</span>
                      <span>
                        {SITE.currency} {selectedOrder.tax?.toFixed(2)}
                      </span>
                    </div>
                    <div className="flex justify-between text-muted-dark">
                      <span>Shipping</span>
                      <span>
                        {selectedOrder.shipping === 0
                          ? "Complimentary"
                          : `${SITE.currency} ${selectedOrder.shipping?.toFixed(2)}`}
                      </span>
                    </div>
                    <div className="flex justify-between font-display text-lg text-ink pt-1">
                      <span>Total</span>
                      <span>
                        {SITE.currency} {selectedOrder.total?.toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-2 border-t border-parchment">
                  <label className="text-xs uppercase tracking-widest text-muted-dark w-full">
                    Update status
                  </label>
                  <select
                    value={selectedOrder.status || "pending"}
                    disabled={updatingId === selectedOrder._id}
                    onChange={(e) =>
                      handleUpdateStatus(selectedOrder._id, e.target.value)
                    }
                    className="flex-1 min-w-[200px] px-3 py-2 border border-parchment bg-white text-sm focus:outline-none focus:border-brand"
                  >
                    {STATUS_OPTIONS.map((s) => (
                      <option key={s} value={s}>
                        {s.charAt(0).toUpperCase() + s.slice(1)}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={() => handleDeleteOrder(selectedOrder._id)}
                    disabled={deletingId === selectedOrder._id}
                    className="px-4 py-2 border border-burgundy/40 text-burgundy text-sm hover:bg-burgundy/10 disabled:opacity-50 flex items-center gap-2"
                  >
                    <Trash2 className="w-4 h-4" />
                    Delete
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </AdminLayout>
  );
};

export default Orders;
