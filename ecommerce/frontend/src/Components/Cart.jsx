import { useState } from "react";
import { useCart } from "../context/CartContext";
import { useAuth } from "../AuthContext";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Trash2, ShoppingBag, Minus, Plus, ArrowRight, ArrowLeft } from "lucide-react";
import { SITE } from "../config/site";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.05 },
  }),
};

function SectionLabel({ children }) {
  return (
    <p className="text-[11px] uppercase tracking-[0.35em] text-accent-dark font-medium mb-3">
      {children}
    </p>
  );
}

function CartPageShell({ children }) {
  return (
    <div className="min-h-screen bg-cream text-ink">
      <header className="border-b border-parchment bg-parchment/40">
        <div className="max-w-5xl mx-auto px-6 sm:px-10 lg:px-14 pt-12 pb-8">
          <SectionLabel>{SITE.name} · Your bag</SectionLabel>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight">
            Shopping bag
          </h1>
          <div className="w-16 h-px bg-accent mt-5" />
        </div>
      </header>
      <div className="max-w-5xl mx-auto px-6 sm:px-10 lg:px-14 py-10 sm:py-14">
        {children}
      </div>
    </div>
  );
}

const Cart = () => {
  const { cart, loading, error, updateCartItem, removeFromCart, clearCart } =
    useCart();
  const { isAuthenticated } = useAuth();
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const calculateTotal = () => {
    if (!cart?.items?.length) return 0;
    return cart.items.reduce(
      (total, cartItem) =>
        total + cartItem.item.pricePerUnit * cartItem.quantity,
      0
    );
  };

  const handleQuantityChange = async (itemId, newQuantity) => {
    if (newQuantity < 1) return;
    const result = await updateCartItem(itemId, newQuantity);
    if (!result.success) {
      setMessage(result.message);
      setTimeout(() => setMessage(""), 3000);
    }
  };

  const handleRemoveItem = async (itemId) => {
    const result = await removeFromCart(itemId);
    if (!result.success) {
      setMessage(result.message);
      setTimeout(() => setMessage(""), 3000);
    }
  };

  if (!isAuthenticated) {
    return (
      <CartPageShell>
        <div className="border border-parchment bg-parchment/30 p-10 sm:p-14 text-center max-w-lg mx-auto">
          <ShoppingBag className="w-10 h-10 text-brand mx-auto mb-6" strokeWidth={1.25} />
          <h2 className="font-display text-2xl text-ink mb-3">Sign in to view your bag</h2>
          <p className="text-muted text-sm mb-8 leading-relaxed">
            Your selected pieces are saved to your account once you are logged in.
          </p>
          <Link
            to="/login"
            className="inline-flex items-center gap-2 bg-brand text-cream px-8 py-3.5 text-sm uppercase tracking-[0.2em] font-medium hover:bg-brand-dark transition-colors"
          >
            Sign in
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </CartPageShell>
    );
  }

  if (loading) {
    return (
      <CartPageShell>
        <div className="flex justify-center py-24">
          <div className="h-10 w-10 border-2 border-parchment border-t-brand rounded-full animate-spin" />
        </div>
      </CartPageShell>
    );
  }

  if (error) {
    return (
      <CartPageShell>
        <div className="border border-burgundy/30 bg-burgundy/5 text-burgundy p-6 text-sm">
          <p className="font-medium">{error}</p>
          <p className="mt-2 text-burgundy/80">Try refreshing or signing in again.</p>
        </div>
      </CartPageShell>
    );
  }

  return (
    <CartPageShell>
      <Link
        to="/products"
        className="inline-flex items-center gap-2 text-sm text-muted hover:text-brand mb-8 uppercase tracking-[0.15em] transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Continue shopping
      </Link>

      {message && (
        <div className="mb-6 border border-burgundy/30 bg-burgundy/5 text-burgundy px-4 py-3 text-sm">
          {message}
        </div>
      )}

      {!cart?.items?.length ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-16 border border-parchment bg-parchment/20"
        >
          <ShoppingBag className="w-12 h-12 text-muted mx-auto mb-6" strokeWidth={1} />
          <p className="font-display text-3xl text-ink mb-3">Your bag is empty</p>
          <p className="text-muted text-sm max-w-md mx-auto mb-10 leading-relaxed">
            Discover ties and bags from the edit — each piece chosen for lasting style.
          </p>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 bg-brand text-cream px-8 py-3.5 text-sm uppercase tracking-[0.2em] font-medium hover:bg-brand-dark transition-colors"
          >
            Browse the shop
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      ) : (
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14">
          <div className="lg:col-span-7 space-y-0 border border-parchment divide-y divide-parchment bg-cream">
            <div className="px-6 py-4 bg-parchment/40 flex items-center justify-between">
              <p className="text-[10px] uppercase tracking-[0.3em] text-muted">
                {cart.items.length} {cart.items.length === 1 ? "piece" : "pieces"}
              </p>
              <button
                type="button"
                onClick={clearCart}
                className="text-[10px] uppercase tracking-[0.2em] text-muted hover:text-burgundy transition-colors flex items-center gap-1"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Clear bag
              </button>
            </div>

            {cart.items.map((cartItem, index) => (
              <motion.div
                key={cartItem.item._id}
                custom={index}
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                className="p-6 flex gap-5 sm:gap-6"
              >
                <Link
                  to={`/products/${cartItem.item._id}`}
                  className="shrink-0 w-24 sm:w-28 aspect-[3/4] overflow-hidden bg-parchment"
                >
                  <img
                    src={cartItem.item.image}
                    alt={cartItem.item.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </Link>

                <div className="flex-1 min-w-0 flex flex-col">
                  <Link
                    to={`/products/${cartItem.item._id}`}
                    className="font-display text-xl text-ink hover:text-brand transition-colors line-clamp-2"
                  >
                    {cartItem.item.name}
                  </Link>
                  {cartItem.item.category && (
                    <p className="text-[10px] uppercase tracking-widest text-muted mt-1">
                      {cartItem.item.category}
                    </p>
                  )}
                  <p className="text-brand font-medium mt-2">
                    {SITE.currency} {cartItem.item.pricePerUnit}
                  </p>

                  <div className="mt-auto pt-4 flex flex-wrap items-center justify-between gap-4">
                    <div className="inline-flex items-center border border-parchment">
                      <button
                        type="button"
                        onClick={() =>
                          handleQuantityChange(
                            cartItem.item._id,
                            cartItem.quantity - 1
                          )
                        }
                        className="w-10 h-10 flex items-center justify-center text-brand hover:bg-parchment transition-colors"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-10 text-center text-sm font-medium">
                        {cartItem.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          handleQuantityChange(
                            cartItem.item._id,
                            cartItem.quantity + 1
                          )
                        }
                        className="w-10 h-10 flex items-center justify-center text-brand hover:bg-parchment transition-colors"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex items-center gap-4">
                      <span className="font-display text-lg text-ink">
                        {SITE.currency}{" "}
                        {(cartItem.quantity * cartItem.item.pricePerUnit).toFixed(2)}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleRemoveItem(cartItem.item._id)}
                        className="p-2 text-muted hover:text-burgundy transition-colors"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <aside className="lg:col-span-5">
            <div className="border border-parchment bg-parchment/30 p-8 lg:sticky lg:top-24">
              <SectionLabel>Summary</SectionLabel>
              <h2 className="font-display text-2xl text-ink mb-6">Order total</h2>

              <div className="space-y-3 text-sm border-b border-parchment pb-6 mb-6">
                <div className="flex justify-between">
                  <span className="text-muted">Subtotal</span>
                  <span className="text-ink">
                    {SITE.currency} {calculateTotal().toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted">Shipping</span>
                  <span className="text-muted text-xs uppercase tracking-wider">
                    At checkout
                  </span>
                </div>
              </div>

              <div className="flex justify-between items-baseline mb-8">
                <span className="text-[10px] uppercase tracking-[0.3em] text-muted">
                  Total
                </span>
                <span className="font-display text-3xl text-brand">
                  {SITE.currency} {calculateTotal().toFixed(2)}
                </span>
              </div>

              <button
                type="button"
                onClick={() => navigate("/checkout")}
                className="w-full flex items-center justify-center gap-2 bg-brand text-cream py-4 text-sm uppercase tracking-[0.2em] font-medium hover:bg-brand-dark transition-colors"
              >
                Proceed to checkout
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </aside>
        </div>
      )}
    </CartPageShell>
  );
};

export default Cart;
