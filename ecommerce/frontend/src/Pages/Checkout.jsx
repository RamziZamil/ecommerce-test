import React, { useState, useEffect } from "react";
import { useCart } from "../context/CartContext";
import { useAuth } from "../AuthContext";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";
import axios from "axios";
import { API_ENDPOINTS } from "../config/api";
import { motion } from "framer-motion";
import {
  ShoppingBag,
  Banknote,
  ChevronDown,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";
import { SITE } from "../config/site";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.06 },
  }),
};

function SectionLabel({ children }) {
  return (
    <p className="text-[11px] uppercase tracking-[0.35em] text-brand font-semibold mb-3">
      {children}
    </p>
  );
}

const inputClass =
  "w-full px-4 py-3.5 bg-white border border-brand/25 text-ink placeholder:text-muted-dark/80 focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand/20 text-sm";

const labelClass =
  "block text-[10px] uppercase tracking-[0.25em] text-ink/85 font-medium mb-2";

function OrderSummaryLines({ cart, calculateSubtotal, calculateTax, calculateShipping, calculateTotal }) {
  return (
    <>
      <div className="max-h-72 overflow-y-auto space-y-5 mb-6">
        {cart.items.map((item) => (
          <div key={item.item._id} className="flex gap-4">
            <div className="shrink-0 w-16 aspect-3/4 overflow-hidden bg-parchment">
              <img
                src={item.item.image}
                alt={item.item.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="font-display text-base text-ink line-clamp-2">
                {item.item.name}
              </h4>
              <p className="text-xs text-muted-dark mt-1 uppercase tracking-wider">
                {SITE.currency} {item.item.pricePerUnit} × {item.quantity}
              </p>
            </div>
            <p className="text-sm font-medium text-ink shrink-0">
              {SITE.currency}{" "}
              {(item.item.pricePerUnit * item.quantity).toFixed(2)}
            </p>
          </div>
        ))}
      </div>

      <div className="space-y-3 text-sm border-t border-brand/15 pt-6">
        <div className="flex justify-between">
          <span className="text-muted-dark">Subtotal</span>
          <span className="text-ink font-medium">
            {SITE.currency} {calculateSubtotal().toFixed(2)}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-dark">Shipping</span>
          <span className="text-ink font-medium">
            {calculateShipping() === 0
              ? "Complimentary"
              : `${SITE.currency} ${calculateShipping().toFixed(2)}`}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-dark">Tax (7%)</span>
          <span className="text-ink font-medium">
            {SITE.currency} {calculateTax().toFixed(2)}
          </span>
        </div>
        <div className="flex justify-between items-baseline pt-4 border-t border-brand/15">
          <span className="text-[10px] uppercase tracking-[0.3em] text-ink font-medium">
            Total
          </span>
          <span className="font-display text-2xl text-ink">
            {SITE.currency} {calculateTotal().toFixed(2)}
          </span>
        </div>
      </div>

      {calculateShipping() === 0 ? (
        <p className="mt-6 text-sm text-ink border border-brand/25 bg-white px-4 py-3">
          Your order qualifies for complimentary shipping.
        </p>
      ) : (
        <p className="mt-6 text-sm text-ink/90 border border-brand/20 bg-white px-4 py-3">
          Add {SITE.currency} {(100 - calculateSubtotal()).toFixed(2)} more for
          complimentary shipping on orders over {SITE.currency} 100.
        </p>
      )}
    </>
  );
}

const Checkout = () => {
  const { cart, loading, clearCart } = useCart();
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [orderSummaryOpen, setOrderSummaryOpen] = useState(false);
  const [formData, setFormData] = useState({
    fullName: user?.name || "",
    email: user?.email || "",
    phone: user?.phoneNumber || "",
    address: user?.address || "",
    city: "",
    state: "",
    zipCode: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const paymentMethod = "cash";

  useEffect(() => {
    if (!isAuthenticated) {
      toast.warning("Please log in to proceed to checkout");
      navigate("/login");
    }
  }, [isAuthenticated, navigate]);

  useEffect(() => {
    if (user) {
      setFormData((prevState) => ({
        ...prevState,
        fullName: user.name || prevState.fullName,
        email: user.email || prevState.email,
        phone: user.phoneNumber || prevState.phone,
        address: user.address || prevState.address,
      }));
    }
  }, [user]);

  const calculateSubtotal = () => {
    if (!cart?.items?.length) return 0;
    return cart.items.reduce(
      (total, item) => total + item.item.pricePerUnit * item.quantity,
      0
    );
  };

  const calculateTax = () => calculateSubtotal() * 0.07;

  const calculateShipping = () => {
    const subtotal = calculateSubtotal();
    return subtotal > 100 ? 0 : 15;
  };

  const calculateTotal = () =>
    calculateSubtotal() + calculateTax() + calculateShipping();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!cart?.items?.length) {
      toast.error("Your bag is empty");
      return;
    }

    setIsSubmitting(true);

    try {
      const orderData = {
        items: cart.items.map((item) => ({
          item: item.item._id,
          quantity: item.quantity,
          price: item.item.pricePerUnit,
        })),
        shippingAddress: {
          fullName: formData.fullName,
          address: formData.address,
          city: formData.city,
          state: formData.state,
          zipCode: formData.zipCode,
          phone: formData.phone,
        },
        paymentMethod,
        subtotal: calculateSubtotal(),
        tax: calculateTax(),
        shipping: calculateShipping(),
        total: calculateTotal(),
      };

      const token = localStorage.getItem("token");
      const config = {
        headers: { Authorization: `Bearer ${token}` },
        withCredentials: true,
      };

      const response = await axios.post(
        API_ENDPOINTS.CREATE_ORDER,
        orderData,
        config
      );

      await clearCart();
      toast.success("Order placed successfully!");
      navigate(`/order-confirmation/${response.data.data._id}`);
    } catch (error) {
      console.error("Error placing order:", error);
      toast.error(error.response?.data?.message || "Failed to place order");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center">
        <div className="h-10 w-10 border-2 border-parchment border-t-brand rounded-full animate-spin" />
      </div>
    );
  }

  if (!cart?.items?.length) {
    return (
      <div className="min-h-screen bg-cream text-ink">
        <header className="border-b border-parchment bg-parchment/40">
          <div className="max-w-3xl mx-auto px-6 sm:px-10 pt-12 pb-8 text-center">
            <SectionLabel>{SITE.name} · Checkout</SectionLabel>
            <h1 className="font-display text-4xl font-semibold">Checkout</h1>
            <div className="w-16 h-px bg-accent mx-auto mt-5" />
          </div>
        </header>
        <div className="max-w-md mx-auto px-6 py-16 text-center border border-parchment bg-parchment/20 mt-10">
          <ShoppingBag className="w-10 h-10 text-muted-dark mx-auto mb-6" strokeWidth={1.25} />
          <p className="font-display text-2xl text-ink mb-3">Your bag is empty</p>
          <p className="text-muted-dark text-sm mb-8 leading-relaxed">
            Add pieces from the shop before completing your order.
          </p>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 bg-brand text-cream px-8 py-3.5 text-sm uppercase tracking-[0.2em] font-medium hover:bg-brand-dark transition-colors"
          >
            Browse the shop
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  const summaryProps = {
    cart,
    calculateSubtotal,
    calculateTax,
    calculateShipping,
    calculateTotal,
  };

  return (
    <div className="min-h-screen bg-cream text-ink">
      <header className="border-b border-parchment bg-parchment/40">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 pt-12 pb-8">
          <SectionLabel>{SITE.name} · Complete your order</SectionLabel>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight">
            Checkout
          </h1>
          <div className="w-16 h-px bg-accent mt-5 mb-4" />
          <p className="text-muted-dark text-sm max-w-lg leading-relaxed">
            Delivery details and payment — we will confirm your order once
            submitted.
          </p>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 py-10 sm:py-14">
        <Link
          to="/cart"
          className="inline-flex items-center gap-2 text-sm text-ink/80 hover:text-brand mb-10 uppercase tracking-[0.15em] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to bag
        </Link>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14">
          <div className="lg:col-span-7">
            <form onSubmit={handleSubmit} className="space-y-10">
              <motion.section
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                custom={0}
                className="border border-brand/15 bg-white p-6 sm:p-8 shadow-sm"
              >
                <SectionLabel>Delivery</SectionLabel>
                <h2 className="font-display text-2xl text-ink mb-6">
                  Shipping details
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="fullName" className={labelClass}>
                      Full name
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      className={inputClass}
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className={labelClass}>
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className={inputClass}
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className={labelClass}>
                      Phone
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className={inputClass}
                      required
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label htmlFor="address" className={labelClass}>
                      Address
                    </label>
                    <input
                      id="address"
                      type="text"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      className={inputClass}
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="city" className={labelClass}>
                      City
                    </label>
                    <input
                      id="city"
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      className={inputClass}
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="state" className={labelClass}>
                      Governorate
                    </label>
                    <input
                      id="state"
                      type="text"
                      name="state"
                      value={formData.state}
                      onChange={handleInputChange}
                      className={inputClass}
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="zipCode" className={labelClass}>
                      Postal code
                    </label>
                    <input
                      id="zipCode"
                      type="text"
                      name="zipCode"
                      value={formData.zipCode}
                      onChange={handleInputChange}
                      className={inputClass}
                      required
                    />
                  </div>
                </div>
              </motion.section>

              <motion.section
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                custom={1}
                className="border border-brand/15 bg-white p-6 sm:p-8 shadow-sm"
              >
                <SectionLabel>Payment</SectionLabel>
                <h2 className="font-display text-2xl text-ink mb-4">
                  Cash on delivery
                </h2>
                <div className="flex gap-4 border border-brand/20 bg-cream/50 p-5">
                  <Banknote
                    className="w-5 h-5 text-brand shrink-0 mt-0.5"
                    strokeWidth={1.25}
                  />
                  <p className="text-sm text-ink/90 leading-relaxed">
                    Pay in cash when your order is delivered. Our team will
                    confirm your order by email after you submit this form.
                  </p>
                </div>
              </motion.section>

              <div className="lg:hidden">
                <button
                  type="button"
                  className="w-full border border-brand/20 bg-white px-5 py-4 flex justify-between items-center text-sm"
                  onClick={() => setOrderSummaryOpen(!orderSummaryOpen)}
                >
                  <span className="uppercase tracking-[0.15em] text-ink">
                    Order summary ({cart.items.length})
                  </span>
                  <span className="flex items-center gap-2 font-display text-lg text-ink font-semibold">
                    {SITE.currency} {calculateTotal().toFixed(2)}
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        orderSummaryOpen ? "rotate-180" : ""
                      }`}
                    />
                  </span>
                </button>
                {orderSummaryOpen && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="border border-t-0 border-brand/20 p-6 bg-white"
                  >
                    <OrderSummaryLines {...summaryProps} />
                  </motion.div>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full flex items-center justify-center gap-2 bg-brand text-cream py-4 text-sm uppercase tracking-[0.2em] font-medium hover:bg-brand-dark transition-colors ${
                  isSubmitting ? "opacity-70 cursor-not-allowed" : ""
                }`}
              >
                {isSubmitting ? (
                  <>
                    <span className="h-4 w-4 border-2 border-cream/40 border-t-cream rounded-full animate-spin" />
                    Placing order…
                  </>
                ) : (
                  <>
                    Complete order — {SITE.currency}{" "}
                    {calculateTotal().toFixed(2)}
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </div>

          <aside className="lg:col-span-5 hidden lg:block">
            <div className="border border-brand/15 bg-white p-8 sticky top-24 shadow-sm">
              <SectionLabel>Your order</SectionLabel>
              <h2 className="font-display text-2xl text-ink mb-6">
                Order summary
              </h2>
              <OrderSummaryLines {...summaryProps} />
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
