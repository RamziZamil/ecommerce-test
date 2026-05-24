import React, { useState, useEffect } from "react";
import { useAuth } from "../AuthContext";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { API_ENDPOINTS } from "../config/api";
import AdminLayout from "../Components/AdminLayout";
import UserAvatar from "../Components/UserAvatar";
import { motion } from "framer-motion";
import {
  Users,
  ShoppingBag,
  Package,
  Mail,
  ChevronRight,
  RefreshCw,
  Trash2,
} from "lucide-react";
import Swal from "sweetalert2";
import { toast } from "react-toastify";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Pie } from "react-chartjs-2";
import { SITE } from "../config/site";
import { formatAdminStat } from "../Components/AdminPagination";

ChartJS.register(CategoryScale, LinearScale, ArcElement, Tooltip, Legend);

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, delay: i * 0.05 },
  }),
};

const chartFont = {
  family: "'DM Sans', system-ui, sans-serif",
  size: 11,
};

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: "bottom",
      labels: {
        boxWidth: 10,
        padding: 12,
        font: chartFont,
        color: "#736a62",
      },
    },
    tooltip: {
      bodyFont: chartFont,
      titleFont: { ...chartFont, weight: "600" },
    },
  },
};

function Panel({ title, actionLabel, onAction, children }) {
  return (
    <div className="bg-white border border-slate-200/80 shadow-sm overflow-hidden">
      <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between gap-3">
        <h2 className="text-sm font-semibold text-ink uppercase tracking-[0.12em]">
          {title}
        </h2>
        {actionLabel && onAction && (
          <button
            type="button"
            onClick={onAction}
            className="text-xs font-medium text-brand hover:text-brand-dark flex items-center gap-1 shrink-0"
          >
            {actionLabel}
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
      <div className="px-5 py-4">{children}</div>
    </div>
  );
}

function StatCard({ label, value, icon: Icon, loading }) {
  return (
    <div className="bg-white border border-slate-200/80 shadow-sm p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[10px] uppercase tracking-[0.2em] text-muted-dark font-medium">
            {label}
          </p>
          {loading ? (
            <div className="h-9 w-16 bg-slate-100 animate-pulse mt-2 rounded" />
          ) : (
            <p className="mt-1 text-3xl font-semibold tabular-nums tracking-normal text-ink">
              {formatAdminStat(value)}
            </p>
          )}
        </div>
        <div className="p-2.5 bg-parchment/80 text-brand">
          <Icon className="w-5 h-5" strokeWidth={1.5} />
        </div>
      </div>
    </div>
  );
}

function QuickAction({ title, description, icon: Icon, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group text-left bg-white border border-slate-200/80 shadow-sm p-5 hover:border-brand/30 hover:shadow-md transition-all w-full"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="p-2 bg-ink text-cream">
          <Icon className="w-5 h-5" strokeWidth={1.5} />
        </div>
        <ChevronRight className="w-4 h-4 text-muted group-hover:text-brand transition-colors shrink-0 mt-1" />
      </div>
      <h3 className="font-display text-lg text-ink mt-4">{title}</h3>
      <p className="text-sm text-muted-dark mt-1">{description}</p>
    </button>
  );
}

function orderStatusBadge(status) {
  const styles = {
    delivered: "bg-brand/10 text-brand border-brand/20",
    pending: "bg-accent/15 text-accent-dark border-accent/30",
    processing: "bg-parchment text-ink border-parchment",
    shipped: "bg-slate-100 text-slate-700 border-slate-200",
    cancelled: "bg-burgundy/10 text-burgundy border-burgundy/20",
  };
  return (
    <span
      className={`text-[10px] uppercase tracking-wider px-2 py-0.5 border ${
        styles[status] || "bg-slate-100 text-slate-600"
      }`}
    >
      {status || "pending"}
    </span>
  );
}

function AdminDashboard() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalOrders: 0,
    totalProducts: 0,
    totalMessages: 0,
  });
  const [loadingStats, setLoadingStats] = useState(true);
  const [error, setError] = useState(null);
  const [recentUsers, setRecentUsers] = useState([]);
  const [recentProducts, setRecentProducts] = useState([]);
  const [recentOrders, setRecentOrders] = useState([]);
  const [recentMessages, setRecentMessages] = useState([]);
  const [loadingPreviews, setLoadingPreviews] = useState(true);

  useEffect(() => {
    if (!loading) {
      if (!user || user.role !== "admin") {
        navigate("/");
      } else {
        fetchStats();
        fetchPreviews();
      }
    }
  }, [user, loading, navigate]);

  const fetchStats = async () => {
    try {
      setLoadingStats(true);
      const [usersRes, ordersRes, productsRes, messagesRes] = await Promise.all([
        axios.get(API_ENDPOINTS.USERS, { withCredentials: true }),
        axios.get(API_ENDPOINTS.ORDERS, { withCredentials: true }),
        axios.get(API_ENDPOINTS.ITEMS, { withCredentials: true }),
        axios.get(API_ENDPOINTS.CONTACT_MESSAGES, { withCredentials: true }),
      ]);

      setStats({
        totalUsers: usersRes.data.count ?? usersRes.data.data?.length ?? 0,
        totalOrders: ordersRes.data.count ?? ordersRes.data.data?.length ?? 0,
        totalProducts: productsRes.data.count ?? productsRes.data.data?.length ?? 0,
        totalMessages: Array.isArray(messagesRes.data)
          ? messagesRes.data.length
          : messagesRes.data?.length ?? 0,
      });
      setError(null);
    } catch (err) {
      console.error("Error fetching stats:", err);
      setError("Failed to load dashboard statistics");
    } finally {
      setLoadingStats(false);
    }
  };

  const fetchPreviews = async () => {
    try {
      setLoadingPreviews(true);
      const [usersRes, productsRes, ordersRes, messagesRes] = await Promise.all([
        axios.get(`${API_ENDPOINTS.USERS}?limit=5`, { withCredentials: true }),
        axios.get(`${API_ENDPOINTS.ITEMS}?limit=5`, { withCredentials: true }),
        axios.get(`${API_ENDPOINTS.ORDERS}?limit=5`, { withCredentials: true }),
        axios.get(`${API_ENDPOINTS.CONTACT_MESSAGES}?limit=5`, {
          withCredentials: true,
        }),
      ]);

      setRecentUsers(usersRes.data.data || []);
      setRecentProducts(productsRes.data.data || []);
      setRecentOrders(ordersRes.data.data || []);
      setRecentMessages(
        Array.isArray(messagesRes.data) ? messagesRes.data : messagesRes.data?.data || []
      );
    } catch (err) {
      console.error("Error fetching previews:", err);
    } finally {
      setLoadingPreviews(false);
    }
  };

  const refreshAll = () => {
    fetchStats();
    fetchPreviews();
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
      await axios.delete(API_ENDPOINTS.ORDER_BY_ID(orderId), {
        withCredentials: true,
      });
      setRecentOrders((prev) => prev.filter((o) => o._id !== orderId));
      setStats((prev) => ({
        ...prev,
        totalOrders: Math.max(0, prev.totalOrders - 1),
      }));
      toast.success("Order deleted successfully");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to delete order");
    }
  };

  const getOrderStatusChart = () => {
    const counts = {
      pending: recentOrders.filter((o) => o.status === "pending").length,
      processing: recentOrders.filter((o) => o.status === "processing").length,
      shipped: recentOrders.filter((o) => o.status === "shipped").length,
      cancelled: recentOrders.filter((o) => o.status === "cancelled").length,
      delivered: recentOrders.filter((o) => o.status === "delivered").length,
    };

    return {
      labels: ["Pending", "Processing", "Shipped", "Cancelled", "Delivered"],
      datasets: [
        {
          data: [
            counts.pending,
            counts.processing,
            counts.shipped,
            counts.cancelled,
            counts.delivered,
          ],
          backgroundColor: [
            "#ede6da",
            "#d4c4a8",
            "#6b5344",
            "#8a5555",
            "#4a3728",
          ],
          borderColor: ["#b8956a", "#96784f", "#4a3728", "#6b3d3d", "#3d2e22"],
          borderWidth: 1,
        },
      ],
    };
  };

  const getMessageStatusChart = () => {
    const counts = {
      new: recentMessages.filter((m) => m.status === "new").length,
      read: recentMessages.filter((m) => m.status === "read").length,
      replied: recentMessages.filter((m) => m.status === "replied").length,
    };

    return {
      labels: ["New", "Read", "Replied"],
      datasets: [
        {
          data: [counts.new, counts.read, counts.replied],
          backgroundColor: ["#4a3728", "#b8956a", "#ede6da"],
          borderColor: ["#3d2e22", "#96784f", "#b8956a"],
          borderWidth: 1,
        },
      ],
    };
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center">
        <div className="h-10 w-10 border-2 border-slate-200 border-t-brand rounded-full animate-spin" />
      </div>
    );
  }

  if (!user || user.role !== "admin") return null;

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <AdminLayout>
      <div className="space-y-8">
        {/* Page header */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          custom={0}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4"
        >
          <div>
            <p className="text-[10px] uppercase tracking-[0.3em] text-muted-dark font-medium">
              {SITE.name} · Admin
            </p>
            <h1 className="font-display text-3xl sm:text-4xl text-ink mt-1">
              Dashboard
            </h1>
            <p className="text-sm text-muted-dark mt-2">
              Welcome back, <span className="text-ink font-medium">{user.name}</span>
              {" · "}
              {today}
            </p>
          </div>
          <button
            type="button"
            onClick={refreshAll}
            disabled={loadingStats || loadingPreviews}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-ink text-cream text-xs uppercase tracking-[0.2em] font-medium hover:bg-brand-dark transition-colors disabled:opacity-60"
          >
            <RefreshCw
              className={`w-4 h-4 ${loadingStats || loadingPreviews ? "animate-spin" : ""}`}
            />
            Refresh data
          </button>
        </motion.div>

        {error && (
          <div className="border border-burgundy/30 bg-burgundy/5 text-burgundy px-4 py-3 text-sm">
            {error}
          </div>
        )}

        {/* Quick actions */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={1}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4"
        >
          <QuickAction
            title="Users"
            description="Manage accounts and roles"
            icon={Users}
            onClick={() => navigate("/admin/users")}
          />
          <QuickAction
            title="Products"
            description="Inventory and catalogue"
            icon={Package}
            onClick={() => navigate("/admin/products")}
          />
          <QuickAction
            title="Orders"
            description="Fulfillment and status"
            icon={ShoppingBag}
            onClick={() => navigate("/admin/orders")}
          />
        </motion.div>

        {/* Stats */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={2}
          className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4"
        >
          <StatCard
            label="Total users"
            value={stats.totalUsers}
            icon={Users}
            loading={loadingStats}
          />
          <StatCard
            label="Total orders"
            value={stats.totalOrders}
            icon={ShoppingBag}
            loading={loadingStats}
          />
          <StatCard
            label="Products"
            value={stats.totalProducts}
            icon={Package}
            loading={loadingStats}
          />
          <StatCard
            label="Messages"
            value={stats.totalMessages}
            icon={Mail}
            loading={loadingStats}
          />
        </motion.div>

        {/* Charts */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={3}
          className="grid grid-cols-1 lg:grid-cols-2 gap-4"
        >
          <div className="bg-white border border-slate-200/80 shadow-sm p-5">
            <h2 className="text-sm font-semibold text-ink uppercase tracking-[0.12em] mb-4">
              Order status
            </h2>
            <div className="h-56">
              {recentOrders.length > 0 ? (
                <Pie data={getOrderStatusChart()} options={chartOptions} />
              ) : (
                <p className="text-sm text-muted-dark flex items-center justify-center h-full">
                  No recent orders to chart
                </p>
              )}
            </div>
          </div>
          <div className="bg-white border border-slate-200/80 shadow-sm p-5">
            <h2 className="text-sm font-semibold text-ink uppercase tracking-[0.12em] mb-4">
              Message status
            </h2>
            <div className="h-56">
              {recentMessages.length > 0 ? (
                <Pie data={getMessageStatusChart()} options={chartOptions} />
              ) : (
                <p className="text-sm text-muted-dark flex items-center justify-center h-full">
                  No messages to chart
                </p>
              )}
            </div>
          </div>
        </motion.div>

        {/* Recent activity */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
          <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={4}>
            <Panel
              title="Recent users"
              actionLabel="View all"
              onAction={() => navigate("/admin/users")}
            >
              {loadingPreviews ? (
                <div className="space-y-3">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="h-12 bg-slate-100 animate-pulse" />
                  ))}
                </div>
              ) : recentUsers.length === 0 ? (
                <p className="text-sm text-muted-dark">No users yet</p>
              ) : (
                <ul className="divide-y divide-slate-100">
                  {recentUsers.map((u) => (
                    <li
                      key={u._id}
                      className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <UserAvatar name={u.name} image={u.image} size="md" />
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-ink truncate">
                            {u.name}
                          </p>
                          <p className="text-xs text-muted-dark truncate">{u.email}</p>
                        </div>
                      </div>
                      <span className="text-xs text-muted-dark shrink-0">
                        {new Date(u.createdAt).toLocaleDateString()}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </Panel>
          </motion.div>

          <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={5}>
            <Panel
              title="Recent products"
              actionLabel="View all"
              onAction={() => navigate("/admin/products")}
            >
              {loadingPreviews ? (
                <div className="space-y-3">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="h-12 bg-slate-100 animate-pulse" />
                  ))}
                </div>
              ) : recentProducts.length === 0 ? (
                <p className="text-sm text-muted-dark">No products yet</p>
              ) : (
                <ul className="divide-y divide-slate-100">
                  {recentProducts.map((product) => (
                    <li
                      key={product._id}
                      className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-10 h-10 bg-parchment flex items-center justify-center shrink-0">
                          <Package className="w-4 h-4 text-brand" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-ink truncate">
                            {product.name}
                          </p>
                          <p className="text-xs text-muted-dark tabular-nums">
                            Stock:{" "}
                            {product.stockQuantity != null
                              ? Number(product.stockQuantity).toLocaleString()
                              : "—"}
                          </p>
                        </div>
                      </div>
                      <p className="text-sm font-medium tabular-nums text-ink shrink-0">
                        {SITE.currency}{" "}
                        {Number(product.pricePerUnit).toLocaleString(undefined, {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })}
                      </p>
                    </li>
                  ))}
                </ul>
              )}
            </Panel>
          </motion.div>

          <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={6}>
            <Panel
              title="Recent orders"
              actionLabel="View all"
              onAction={() => navigate("/admin/orders")}
            >
              {loadingPreviews ? (
                <div className="space-y-3">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="h-12 bg-slate-100 animate-pulse" />
                  ))}
                </div>
              ) : recentOrders.length === 0 ? (
                <p className="text-sm text-muted-dark">No orders yet</p>
              ) : (
                <ul className="divide-y divide-slate-100">
                  {recentOrders.map((order) => (
                    <li
                      key={order._id}
                      className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-ink">
                          #{order._id.slice(-6)}
                        </p>
                        <div className="mt-1">{orderStatusBadge(order.status)}</div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <div className="text-right">
                          <p className="text-sm font-medium tabular-nums text-ink">
                            {SITE.currency}{" "}
                            {order.total != null
                              ? Number(order.total).toLocaleString(undefined, {
                                  minimumFractionDigits: 2,
                                  maximumFractionDigits: 2,
                                })
                              : "—"}
                          </p>
                          <p className="text-xs text-muted-dark">
                            {new Date(order.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleDeleteOrder(order._id)}
                          className="p-2 text-burgundy hover:bg-burgundy/10 transition-colors"
                          title="Delete order"
                          aria-label="Delete order"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </Panel>
          </motion.div>

          <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={7}>
            <Panel
              title="Recent messages"
              actionLabel="View all"
              onAction={() => navigate("/admin/messages")}
            >
              {loadingPreviews ? (
                <div className="space-y-3">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="h-12 bg-slate-100 animate-pulse" />
                  ))}
                </div>
              ) : recentMessages.length === 0 ? (
                <p className="text-sm text-muted-dark">No messages yet</p>
              ) : (
                <ul className="divide-y divide-slate-100">
                  {recentMessages.map((message) => (
                    <li
                      key={message._id}
                      className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-ink truncate">
                          {message.name}
                        </p>
                        <p className="text-xs text-muted-dark truncate">
                          {message.subject}
                        </p>
                      </div>
                      <div className="text-right shrink-0">
                        <span
                          className={`text-[10px] uppercase tracking-wider px-2 py-0.5 border ${
                            message.status === "read"
                              ? "bg-brand/10 text-brand border-brand/20"
                              : "bg-accent/15 text-accent-dark border-accent/30"
                          }`}
                        >
                          {message.status || "new"}
                        </span>
                        <p className="text-xs text-muted-dark mt-1">
                          {new Date(message.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </Panel>
          </motion.div>
        </div>
      </div>
    </AdminLayout>
  );
}

export default AdminDashboard;
