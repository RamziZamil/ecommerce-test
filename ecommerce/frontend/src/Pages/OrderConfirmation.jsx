import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useAuth } from "../AuthContext";
import axios from "axios";
import { API_ENDPOINTS } from "../config/api";
import { toast } from "react-toastify";
import { motion } from "framer-motion";
import {
  Check,
  ShoppingBag,
  MapPin,
  Banknote,
  Calendar,
  Phone,
  ArrowRight,
} from "lucide-react";
import { SITE } from "../config/site";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] },
  }),
};

function SectionLabel({ children }) {
  return (
    <p className="text-[11px] uppercase tracking-[0.35em] text-brand font-semibold mb-3">
      {children}
    </p>
  );
}

const formatPaymentMethod = (method) => {
  if (method === "cash") return "Cash on delivery";
  if (method === "cliq") return "Cliq";
  return method?.charAt(0).toUpperCase() + method?.slice(1) || "—";
};

const OrderConfirmation = () => {
  const { orderId } = useParams();
  const { isAuthenticated } = useAuth();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchOrder = async () => {
      if (!isAuthenticated || !orderId) {
        setLoading(false);
        return;
      }

      try {
        const token = localStorage.getItem("token");
        const response = await axios.get(API_ENDPOINTS.ORDER_BY_ID(orderId), {
          headers: { Authorization: `Bearer ${token}` },
          withCredentials: true,
        });
        setOrder(response.data.data);
        setError(null);
      } catch (err) {
        console.error("Error fetching order:", err);
        setError(err.response?.data?.message || "Error fetching order details");
        toast.error("Failed to load order details");
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [orderId, isAuthenticated]);

  const formatDate = (dateString) =>
    new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });

  if (loading) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center">
        <div className="h-10 w-10 border-2 border-parchment border-t-brand rounded-full animate-spin" />
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center px-6">
        <div className="max-w-md w-full border border-parchment bg-parchment/30 p-10 text-center">
          <p className="font-display text-3xl text-ink mb-3">Order not found</p>
          <p className="text-muted-dark text-sm mb-8 leading-relaxed">
            {error || "We could not find the order you are looking for."}
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-brand text-cream px-8 py-3.5 text-sm uppercase tracking-[0.2em] font-medium hover:bg-brand-dark transition-colors"
          >
            Return home
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream text-ink">
      <header className="border-b border-parchment bg-parchment/40">
        <div className="max-w-5xl mx-auto px-6 sm:px-10 lg:px-14 pt-14 pb-12 text-center sm:text-left">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            custom={0}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.15, duration: 0.4 }}
              className="w-14 h-14 border-2 border-brand flex items-center justify-center mx-auto sm:mx-0 mb-6"
            >
              <Check className="w-7 h-7 text-brand" strokeWidth={1.5} />
            </motion.div>

            <SectionLabel>{SITE.name} · Thank you</SectionLabel>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight">
              Your order is confirmed
            </h1>
            <div className="w-16 h-px bg-accent mt-6 mb-5 mx-auto sm:mx-0" />
            <p className="text-muted-dark max-w-xl leading-relaxed mx-auto sm:mx-0">
              We have received your order and will prepare your pieces for
              delivery. A confirmation will follow by email when available.
            </p>
            <p className="mt-5 text-sm text-ink">
              <span className="text-[10px] uppercase tracking-[0.25em] text-muted-dark mr-2">
                Reference
              </span>
              <span className="font-mono font-medium">#{order._id.slice(-8)}</span>
            </p>
          </motion.div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 sm:px-10 lg:px-14 py-10 sm:py-14">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14">
          <div className="lg:col-span-7 space-y-8">
            <motion.section
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={1}
              className="border border-parchment bg-white p-6 sm:p-8"
            >
              <SectionLabel>Your pieces</SectionLabel>
              <h2 className="font-display text-2xl text-ink mb-6 flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-brand" strokeWidth={1.25} />
                Order items
              </h2>
              <div className="space-y-5 divide-y divide-parchment">
                {order.items.map((item, index) => (
                  <motion.div
                    key={item._id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + index * 0.05 }}
                    className={`flex gap-4 ${index > 0 ? "pt-5" : ""}`}
                  >
                    {item.item?.image && (
                      <div className="shrink-0 w-16 aspect-3/4 overflow-hidden bg-parchment">
                        <img
                          src={item.item.image}
                          alt={item.item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <h3 className="font-display text-lg text-ink line-clamp-2">
                        {item.item?.name}
                      </h3>
                      <p className="text-xs text-muted-dark mt-1 uppercase tracking-wider">
                        {item.quantity} × {SITE.currency} {item.price.toFixed(2)}
                      </p>
                    </div>
                    <p className="font-display text-lg text-ink shrink-0">
                      {SITE.currency}{" "}
                      {(item.price * item.quantity).toFixed(2)}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.section>

            <motion.section
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={2}
              className="border border-parchment bg-white p-6 sm:p-8"
            >
              <SectionLabel>Delivery</SectionLabel>
              <h2 className="font-display text-2xl text-ink mb-5 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-brand" strokeWidth={1.25} />
                Shipping address
              </h2>
              <div className="border border-parchment bg-cream/50 p-5 space-y-2 text-sm">
                <p className="font-display text-xl text-ink">
                  {order.shippingAddress.fullName}
                </p>
                <p className="text-muted-dark">{order.shippingAddress.address}</p>
                <p className="text-muted-dark">
                  {order.shippingAddress.city}, {order.shippingAddress.state}{" "}
                  {order.shippingAddress.zipCode}
                </p>
                <p className="flex items-center gap-2 text-muted-dark pt-3 border-t border-parchment">
                  <Phone className="w-4 h-4 text-brand shrink-0" />
                  {order.shippingAddress.phone}
                </p>
              </div>
            </motion.section>
          </div>

          <aside className="lg:col-span-5 space-y-6">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={2}
              className="border border-parchment bg-parchment/30 p-6 sm:p-8 lg:sticky lg:top-24"
            >
              <SectionLabel>Summary</SectionLabel>
              <h2 className="font-display text-2xl text-ink mb-6">Order total</h2>

              <div className="space-y-3 text-sm border-b border-brand/15 pb-6 mb-6">
                <div className="flex justify-between">
                  <span className="text-muted-dark">Subtotal</span>
                  <span className="text-ink font-medium">
                    {SITE.currency} {order.subtotal.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-dark">Tax (7%)</span>
                  <span className="text-ink font-medium">
                    {SITE.currency} {order.tax.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-dark">Shipping</span>
                  <span className="text-ink font-medium">
                    {order.shipping === 0
                      ? "Complimentary"
                      : `${SITE.currency} ${order.shipping.toFixed(2)}`}
                  </span>
                </div>
              </div>

              <div className="flex justify-between items-baseline mb-8">
                <span className="text-[10px] uppercase tracking-[0.3em] text-muted-dark">
                  Total
                </span>
                <span className="font-display text-3xl text-ink">
                  {SITE.currency} {order.total.toFixed(2)}
                </span>
              </div>

              <div className="space-y-5 pt-6 border-t border-parchment">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.25em] text-muted-dark mb-1">
                    Payment
                  </p>
                  <p className="font-display text-lg text-ink flex items-center gap-2">
                    <Banknote className="w-4 h-4 text-brand" strokeWidth={1.25} />
                    {formatPaymentMethod(order.paymentMethod)}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.25em] text-muted-dark mb-2">
                    Status
                  </p>
                  <span className="inline-block px-2.5 py-1 text-[10px] uppercase tracking-[0.15em] font-medium border border-brand/30 bg-brand/10 text-brand">
                    {order.status || "Pending"}
                  </span>
                </div>
                <div className="flex items-center gap-3 pt-2">
                  <Calendar className="w-4 h-4 text-brand shrink-0" strokeWidth={1.25} />
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.25em] text-muted-dark">
                      Placed on
                    </p>
                    <p className="text-sm text-ink font-medium">
                      {formatDate(order.createdAt)}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </aside>
        </div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={3}
          className="flex flex-col sm:flex-row gap-3 justify-center mt-14 pt-10 border-t border-parchment"
        >
          <Link
            to="/products"
            className="inline-flex items-center justify-center gap-2 bg-brand text-cream px-8 py-3.5 text-sm uppercase tracking-[0.2em] font-medium hover:bg-brand-dark transition-colors"
          >
            <ShoppingBag className="w-4 h-4" />
            Continue shopping
          </Link>
          <Link
            to="/userprofile"
            className="inline-flex items-center justify-center gap-2 border-2 border-brand text-brand px-8 py-3.5 text-sm uppercase tracking-[0.2em] font-medium hover:bg-parchment transition-colors"
          >
            View your orders
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </main>
    </div>
  );
};

export default OrderConfirmation;
