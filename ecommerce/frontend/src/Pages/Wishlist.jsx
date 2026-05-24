import React from "react";
import { useWishlist } from "../context/WishlistContext";
import { useCart } from "../context/CartContext";
import { useAuth } from "../AuthContext";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Heart, ShoppingBag, Trash2, ArrowRight, ArrowLeft } from "lucide-react";
import { toast } from "react-toastify";
import { SITE } from "../config/site";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.06 },
  }),
};

function SectionLabel({ children }) {
  return (
    <p className="text-[11px] uppercase tracking-[0.35em] text-accent-dark font-medium mb-3">
      {children}
    </p>
  );
}

function Wishlist() {
  const { wishlistItems, removeFromWishlist, clearWishlist } = useWishlist();
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleAddToBag = async (item) => {
    if (!isAuthenticated) {
      toast.warning("Please log in to add items to your bag");
      navigate("/login");
      return;
    }

    const result = await addToCart(item.id, 1);
    if (result.success) {
      toast.success(`Added ${item.name} to your bag`);
    } else {
      toast.error(result.message || "Could not add to bag");
    }
  };

  const handleClearAll = () => {
    clearWishlist();
    toast.success("Wishlist cleared");
  };

  return (
    <div className="min-h-screen bg-cream text-ink">
      <header className="border-b border-parchment bg-parchment/40">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 pt-14 pb-10">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              custom={0}
            >
              <SectionLabel>{SITE.name} · Saved pieces</SectionLabel>
              <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight">
                Wishlist
              </h1>
              <div className="w-16 h-px bg-accent mt-6 mb-4" />
              <p className="text-muted max-w-lg leading-relaxed">
                Pieces you love, kept aside until you are ready — like notes on
                the dressing room mirror.
              </p>
            </motion.div>

            {wishlistItems.length > 0 && (
              <motion.button
                type="button"
                initial="hidden"
                animate="visible"
                variants={fadeUp}
                custom={1}
                onClick={handleClearAll}
                className="self-start sm:self-auto inline-flex items-center gap-2 border border-parchment text-muted px-5 py-2.5 text-xs uppercase tracking-[0.2em] hover:border-burgundy hover:text-burgundy transition-colors"
              >
                <Trash2 className="w-4 h-4" />
                Clear all
              </motion.button>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 py-10 sm:py-14">
        <Link
          to="/products"
          className="inline-flex items-center gap-2 text-sm text-muted hover:text-brand mb-10 uppercase tracking-[0.15em] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to shop
        </Link>

        {wishlistItems.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20 border border-parchment bg-parchment/20 max-w-lg mx-auto"
          >
            <Heart className="w-10 h-10 text-burgundy mx-auto mb-6" strokeWidth={1.25} />
            <p className="font-display text-3xl text-ink mb-3">Nothing saved yet</p>
            <p className="text-muted text-sm mb-10 leading-relaxed px-6">
              Tap the heart on any piece in the shop to build your personal shortlist.
            </p>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 bg-brand text-cream px-8 py-3.5 text-sm uppercase tracking-[0.2em] font-medium hover:bg-brand-dark transition-colors"
            >
              Explore the shop
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        ) : (
          <>
            <p className="text-sm text-muted mb-8 pb-6 border-b border-parchment">
              <span className="font-display text-2xl text-ink mr-2">
                {wishlistItems.length}
              </span>
              {wishlistItems.length === 1 ? "saved piece" : "saved pieces"}
            </p>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
              {wishlistItems.map((item, index) => (
                <motion.article
                  key={item.id}
                  custom={index}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-30px" }}
                  className="group relative"
                >
                  <button
                    type="button"
                    onClick={() => removeFromWishlist(item.id)}
                    className="absolute top-3 right-3 z-10 p-2 bg-cream/95 border border-parchment text-muted hover:text-burgundy hover:border-burgundy/30 transition-colors"
                    aria-label="Remove from wishlist"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>

                  <Link
                    to={`/products/${item.id}`}
                    className="block relative aspect-[3/4] overflow-hidden bg-parchment mb-4"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/10 transition-colors" />
                  </Link>

                  <Link to={`/products/${item.id}`}>
                    <h3 className="font-display text-xl text-ink group-hover:text-brand transition-colors line-clamp-2 pr-8">
                      {item.name}
                    </h3>
                  </Link>

                  {item.description && (
                    <p className="text-sm text-muted mt-2 line-clamp-2 min-h-[2.5rem]">
                      {item.description}
                    </p>
                  )}

                  <p className="mt-3 text-brand font-medium tracking-wide">
                    {SITE.currency} {item.price}
                  </p>

                  <div className="mt-4 flex flex-col gap-2">
                    <button
                      type="button"
                      onClick={() => handleAddToBag(item)}
                      className="w-full py-2.5 bg-brand text-cream text-[11px] uppercase tracking-[0.2em] font-medium hover:bg-brand-dark transition-colors flex items-center justify-center gap-2"
                    >
                      <ShoppingBag className="w-4 h-4" />
                      Add to bag
                    </button>
                    <Link
                      to={`/products/${item.id}`}
                      className="w-full py-2.5 border border-brand text-brand text-[11px] uppercase tracking-[0.2em] text-center hover:bg-parchment transition-colors"
                    >
                      View piece
                    </Link>
                  </div>
                </motion.article>
              ))}
            </div>

            <div className="mt-16 pt-12 border-t border-parchment text-center">
              <p className="text-muted text-sm mb-6">
                Ready to commit? Move pieces to your bag or checkout from the shop.
              </p>
              <Link
                to="/cart"
                className="inline-flex items-center gap-2 border-b border-brand text-brand pb-0.5 text-sm uppercase tracking-[0.2em] hover:text-brand-dark transition-colors"
              >
                View shopping bag
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </>
        )}
      </main>
    </div>
  );
}

export default Wishlist;
