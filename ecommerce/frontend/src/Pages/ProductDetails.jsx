import React, { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { motion } from "framer-motion";
import { FaHeart } from "react-icons/fa";
import {
  ArrowLeft,
  ArrowRight,
  Minus,
  Plus,
  ShoppingBag,
  Truck,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { toast } from "react-toastify";
import { useWishlist } from "../context/WishlistContext";
import { useCart } from "../context/CartContext";
import { useAuth } from "../AuthContext";
import SEO from "../Components/SEO";
import StructuredData from "../Components/StructuredData";
import { API_ENDPOINTS } from "../config/api";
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
    <p className="text-[11px] uppercase tracking-[0.35em] text-accent-dark font-medium mb-3">
      {children}
    </p>
  );
}

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const { addToWishlist, isInWishlist } = useWishlist();
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    const fetchProductDetails = async () => {
      setIsLoading(true);
      setActiveImageIndex(0);
      try {
        const response = await axios.get(API_ENDPOINTS.ITEM_BY_ID(id));
        const item = response.data.data;
        setProduct(item);

        if (item?.category) {
          const relatedRes = await axios.get(
            `${API_ENDPOINTS.ITEMS_BY_CATEGORY}?category=${encodeURIComponent(item.category)}&limit=5`
          );
          setRelatedProducts(
            (relatedRes.data.data || []).filter((p) => p._id !== id).slice(0, 4)
          );
        }
      } catch (error) {
        console.error("Error fetching product details:", error);
        toast.error("Could not load this piece");
      } finally {
        setIsLoading(false);
      }
    };

    fetchProductDetails();
  }, [id]);

  const handleAddToWishlist = () => {
    if (!product) return;
    if (isInWishlist(product._id)) {
      toast.info(`${product.name} is already in your wishlist`);
      return;
    }
    addToWishlist({
      id: product._id,
      name: product.name,
      price: product.pricePerUnit,
      image: product.image,
      description: product.description,
    });
    toast.success(`Added ${product.name} to wishlist`);
  };

  const handleAddToCart = async () => {
    if (!product) return;
    if (!isAuthenticated) {
      toast.warning("Please log in to add items to your bag");
      navigate("/login");
      return;
    }
    const result = await addToCart(product._id, quantity);
    if (result.success) {
      toast.success(
        quantity > 1
          ? `Added ${quantity} × ${product.name} to your bag`
          : `Added ${product.name} to your bag`
      );
    } else {
      toast.error(result.message || "Could not add to bag");
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center">
        <div className="h-10 w-10 border-2 border-parchment border-t-brand rounded-full animate-spin" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center px-6">
        <div className="text-center max-w-md border border-parchment p-10">
          <p className="font-display text-3xl text-ink mb-3">Piece not found</p>
          <p className="text-muted text-sm mb-8">
            This item may have been removed from the collection.
          </p>
          <button
            type="button"
            onClick={() => navigate("/products")}
            className="inline-flex items-center gap-2 bg-brand text-cream px-8 py-3 text-sm uppercase tracking-[0.2em]"
          >
            Back to shop
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  }

  const images =
    product.images?.length > 0
      ? product.images
      : product.image
        ? [product.image]
        : [];

  const specs = [
    product.materialType && { label: "Material", value: product.materialType },
    product.size && { label: "Size", value: product.size },
    product.thickness && { label: "Thickness", value: `${product.thickness} mm` },
    product.weight && { label: "Weight", value: `${product.weight} g` },
    product.supplier && { label: "House", value: product.supplier },
  ].filter(Boolean);

  const inStock = product.stockQuantity > 0 && product.availability !== false;

  return (
    <div className="min-h-screen bg-cream text-ink">
      {product && (
        <>
          <SEO
            title={`${product.name} | ${SITE.name}`}
            description={
              product.description ||
              `${product.name} — ${product.category || "accessories"} at ${SITE.name}.`
            }
            keywords={`${product.name}, ${product.category}, ${SITE.name}`}
            image={product.image}
            type="product"
          />
          <StructuredData product={product} />
        </>
      )}

      {/* Breadcrumb bar */}
      <div className="border-b border-parchment bg-parchment/40">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 py-4 flex items-center justify-between">
          <button
            type="button"
            onClick={() => navigate("/products")}
            className="inline-flex items-center gap-2 text-sm text-muted hover:text-brand transition-colors uppercase tracking-[0.15em]"
          >
            <ArrowLeft className="w-4 h-4" />
            Shop
          </button>
          <button
            type="button"
            onClick={handleAddToWishlist}
            className="p-2 border border-parchment hover:border-accent transition-colors"
            aria-label="Add to wishlist"
          >
            <FaHeart
              className={`w-5 h-5 ${
                isInWishlist(product._id) ? "text-burgundy" : "text-brand"
              }`}
            />
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 py-10 sm:py-14">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14">
          {/* ——— Gallery ——— */}
          <motion.div
            className="lg:col-span-5 flex flex-col items-center lg:items-start"
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            custom={0}
          >
            <div className="relative w-full max-w-sm sm:max-w-md lg:max-w-lg mx-auto lg:mx-0 aspect-3/4 bg-parchment overflow-hidden mb-4">
              {images.length > 0 ? (
                <img
                  src={images[activeImageIndex]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-muted">
                  No image
                </div>
              )}
            </div>

            {images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-1 w-full max-w-sm sm:max-w-md lg:max-w-lg mx-auto lg:mx-0">
                {images.map((img, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => setActiveImageIndex(index)}
                    className={`relative h-20 w-16 shrink-0 overflow-hidden border-2 transition-colors ${
                      index === activeImageIndex
                        ? "border-brand"
                        : "border-parchment hover:border-accent"
                    }`}
                  >
                    <img
                      src={img}
                      alt=""
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </motion.div>

          {/* ——— Purchase panel ——— */}
          <motion.div
            className="lg:col-span-7 lg:sticky lg:top-24 lg:self-start"
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            custom={1}
          >
            {product.category && (
              <Link
                to={`/products?category=${encodeURIComponent(product.category)}`}
                className="inline-block text-[10px] uppercase tracking-[0.35em] text-brand hover:text-brand-dark mb-4"
              >
                {product.category}
              </Link>
            )}

            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-ink leading-tight">
              {product.name}
            </h1>
            <div className="w-12 h-px bg-accent my-6" />

            <p className="font-display text-3xl text-brand mb-1">
              {SITE.currency} {product.pricePerUnit}
            </p>
            <p className="text-xs text-muted uppercase tracking-widest mb-6">
              {inStock
                ? `${product.stockQuantity} in stock`
                : "Currently unavailable"}
            </p>

            <p className="text-muted leading-relaxed text-sm sm:text-base mb-8">
              {product.description ||
                "A carefully selected piece from the ThreadLine edit — crafted for lasting wear and quiet confidence."}
            </p>

            {/* Quantity */}
            <div className="mb-6">
              <p className={labelClass}>Quantity</p>
              <div className="inline-flex items-center border border-parchment">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-12 h-12 flex items-center justify-center text-brand hover:bg-parchment transition-colors"
                  aria-label="Decrease quantity"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-14 text-center font-medium">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="w-12 h-12 flex items-center justify-center text-brand hover:bg-parchment transition-colors"
                  aria-label="Increase quantity"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={handleAddToCart}
              disabled={!inStock}
              className="w-full flex items-center justify-center gap-2 bg-brand text-cream py-4 text-sm uppercase tracking-[0.2em] font-medium hover:bg-brand-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed mb-3"
            >
              <ShoppingBag className="w-4 h-4" />
              {inStock ? "Add to bag" : "Out of stock"}
            </button>

            <button
              type="button"
              onClick={handleAddToWishlist}
              className="w-full py-3 border border-brand text-brand text-sm uppercase tracking-[0.2em] hover:bg-parchment transition-colors"
            >
              Save to wishlist
            </button>

            {/* Boutique promises */}
            <ul className="mt-10 pt-8 border-t border-parchment space-y-4">
              {[
                {
                  icon: Truck,
                  title: "Delivery across Jordan",
                  text: "Rates confirmed at checkout",
                },
                {
                  icon: RotateCcw,
                  title: "Thoughtful returns",
                  text: "See terms for eligibility",
                },
                {
                  icon: Sparkles,
                  title: "Styling advice",
                  text: "Message us before you buy",
                },
              ].map((item) => (
                <li key={item.title} className="flex gap-3">
                  <item.icon
                    className="w-4 h-4 text-accent shrink-0 mt-0.5"
                    strokeWidth={1.5}
                  />
                  <div>
                    <p className="text-sm font-medium text-ink">{item.title}</p>
                    <p className="text-xs text-muted">{item.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* ——— Specifications ——— */}
        {specs.length > 0 && (
          <section className="mt-16 sm:mt-20 pt-12 border-t border-parchment">
            <SectionLabel>Details</SectionLabel>
            <h2 className="font-display text-2xl sm:text-3xl text-ink mb-8">
              The particulars
            </h2>
            <dl className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-px bg-parchment border border-parchment">
              {specs.map((spec) => (
                <div key={spec.label} className="bg-cream p-5 sm:p-6">
                  <dt className="text-[10px] uppercase tracking-[0.25em] text-muted mb-2">
                    {spec.label}
                  </dt>
                  <dd className="font-display text-lg text-ink">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        {/* ——— Related ——— */}
        {relatedProducts.length > 0 && (
          <section className="mt-16 sm:mt-24 pt-12 border-t border-parchment">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
              <div>
                <SectionLabel>From the same collection</SectionLabel>
                <h2 className="font-display text-3xl sm:text-4xl text-ink font-semibold">
                  You may also like
                </h2>
              </div>
              {product.category && (
                <Link
                  to={`/products?category=${encodeURIComponent(product.category)}`}
                  className="text-sm uppercase tracking-[0.2em] text-brand border-b border-brand pb-0.5 hover:text-brand-dark"
                >
                  View all {product.category}
                </Link>
              )}
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-10 sm:gap-x-8">
              {relatedProducts.map((item, index) => (
                <motion.article
                  key={item._id}
                  custom={index}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                >
                  <Link to={`/products/${item._id}`} className="group block">
                    <div className="relative aspect-[3/4] overflow-hidden bg-parchment mb-4">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <h3 className="font-display text-lg text-ink group-hover:text-brand transition-colors line-clamp-1">
                      {item.name}
                    </h3>
                    <p className="text-sm text-brand mt-1">
                      {SITE.currency} {item.pricePerUnit}
                    </p>
                  </Link>
                </motion.article>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

const labelClass =
  "text-[10px] uppercase tracking-[0.25em] text-muted mb-2 block";

export default ProductDetails;
