import React, { useState, useEffect } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Search, SlidersHorizontal, X, Heart, ShoppingBag } from "lucide-react";
import { toast } from "react-toastify";
import { useWishlist } from "../context/WishlistContext";
import { useCart } from "../context/CartContext";
import { useAuth } from "../AuthContext";
import { useNavigate, useSearchParams } from "react-router-dom";
import { API_ENDPOINTS } from "../config/api";
import { PRODUCT_CATEGORIES, SITE } from "../config/site";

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

function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryFromUrl = searchParams.get("category") || "";

  const [items, setItems] = useState([]);
  const [filteredItems, setFilteredItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);

  const [searchQuery, setSearchQuery] = useState("");
  const [priceRange, setPriceRange] = useState({ min: "", max: "" });
  const [selectedCategory, setSelectedCategory] = useState(categoryFromUrl);

  const categories = [
    ...new Set([
      ...PRODUCT_CATEGORIES.map((c) => c.slug),
      ...items.map((item) => item.category).filter(Boolean),
    ]),
  ];

  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 8;

  useEffect(() => {
    setSelectedCategory(categoryFromUrl);
  }, [categoryFromUrl]);

  useEffect(() => {
    const fetchItems = async () => {
      setIsLoading(true);
      try {
        const response = await axios.get(API_ENDPOINTS.ITEMS);
        if (Array.isArray(response.data.data)) {
          setItems(response.data.data);
          setFilteredItems(response.data.data);
        }
      } catch (error) {
        console.error("Error fetching items:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchItems();
  }, []);

  useEffect(() => {
    let result = [...items];

    if (searchQuery) {
      result = result.filter((item) =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    if (priceRange.min !== "") {
      result = result.filter(
        (item) => item.pricePerUnit >= Number(priceRange.min)
      );
    }
    if (priceRange.max !== "") {
      result = result.filter(
        (item) => item.pricePerUnit <= Number(priceRange.max)
      );
    }
    if (selectedCategory) {
      result = result.filter((item) => item.category === selectedCategory);
    }

    setFilteredItems(result);
  }, [searchQuery, priceRange, selectedCategory, items]);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, priceRange, selectedCategory, items]);

  const totalPages = Math.ceil(filteredItems.length / productsPerPage);
  const paginatedItems = filteredItems.slice(
    (currentPage - 1) * productsPerPage,
    currentPage * productsPerPage
  );

  const setCategory = (slug) => {
    setSelectedCategory(slug);
    if (slug) {
      setSearchParams({ category: slug });
    } else {
      setSearchParams({});
    }
  };

  const resetFilters = () => {
    setSearchQuery("");
    setPriceRange({ min: "", max: "" });
    setCategory("");
    setShowFilters(false);
  };

  const activeCategoryLabel =
    PRODUCT_CATEGORIES.find((c) => c.slug === selectedCategory)?.label ||
    (selectedCategory || "All pieces");

  return (
    <div className="min-h-screen bg-cream text-ink">
      {/* ——— Shop header ——— */}
      <header className="border-b border-parchment bg-parchment/40">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 pt-14 pb-10">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            custom={0}
          >
            <SectionLabel>{SITE.name} · Shop</SectionLabel>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold text-ink tracking-tight">
              {selectedCategory ? activeCategoryLabel : "The shop"}
            </h1>
            <div className="w-16 h-px bg-accent mt-6 mb-5" />
            <p className="text-muted max-w-xl leading-relaxed">
              {selectedCategory
                ? `Browse our ${activeCategoryLabel.toLowerCase()} selection — curated with the same care as everything in the house.`
                : SITE.description}
            </p>
          </motion.div>

          {/* Category tabs */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            custom={1}
            className="flex flex-wrap gap-2 mt-10"
          >
            <CategoryTab
              active={!selectedCategory}
              onClick={() => setCategory("")}
            >
              All
            </CategoryTab>
            {PRODUCT_CATEGORIES.map((cat) => (
              <CategoryTab
                key={cat.slug}
                active={selectedCategory === cat.slug}
                onClick={() => setCategory(cat.slug)}
              >
                {cat.label}
              </CategoryTab>
            ))}
          </motion.div>

          {/* Search + filters */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            custom={2}
            className="mt-8 flex flex-col sm:flex-row gap-3"
          >
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by name…"
                className="w-full pl-11 pr-4 py-3.5 bg-cream border border-parchment text-ink placeholder:text-muted/70 focus:outline-none focus:border-accent text-sm"
              />
            </div>
            <button
              type="button"
              onClick={() => setShowFilters((v) => !v)}
              className={`inline-flex items-center justify-center gap-2 px-6 py-3.5 border text-sm uppercase tracking-[0.15em] font-medium transition-colors ${
                showFilters
                  ? "bg-brand text-cream border-brand"
                  : "bg-cream border-parchment text-brand hover:border-accent"
              }`}
            >
              <SlidersHorizontal className="w-4 h-4" />
              Refine
              {filteredItems.length !== items.length && (
                <span className="ml-1 text-[10px] bg-accent/20 px-1.5 py-0.5">
                  {filteredItems.length}
                </span>
              )}
            </button>
          </motion.div>
        </div>

        {/* Filter panel */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden border-t border-parchment bg-cream"
            >
              <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 py-8">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="font-display text-2xl text-ink">Refine your search</h2>
                  <button
                    type="button"
                    onClick={() => setShowFilters(false)}
                    className="p-2 text-muted hover:text-ink"
                    aria-label="Close filters"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div>
                    <label className="text-[10px] uppercase tracking-[0.25em] text-muted block mb-2">
                      Min price ({SITE.currency})
                    </label>
                    <input
                      type="number"
                      value={priceRange.min}
                      onChange={(e) =>
                        setPriceRange({ ...priceRange, min: e.target.value })
                      }
                      className="w-full px-4 py-2.5 border border-parchment bg-parchment/30 focus:outline-none focus:border-accent"
                      placeholder="0"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] uppercase tracking-[0.25em] text-muted block mb-2">
                      Max price ({SITE.currency})
                    </label>
                    <input
                      type="number"
                      value={priceRange.max}
                      onChange={(e) =>
                        setPriceRange({ ...priceRange, max: e.target.value })
                      }
                      className="w-full px-4 py-2.5 border border-parchment bg-parchment/30 focus:outline-none focus:border-accent"
                      placeholder="500"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] uppercase tracking-[0.25em] text-muted block mb-2">
                      Category
                    </label>
                    <select
                      value={selectedCategory}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full px-4 py-2.5 border border-parchment bg-parchment/30 focus:outline-none focus:border-accent"
                    >
                      <option value="">All categories</option>
                      {categories.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="flex items-end">
                    <button
                      type="button"
                      onClick={resetFilters}
                      className="w-full py-2.5 border border-brand text-brand text-sm uppercase tracking-[0.2em] hover:bg-brand hover:text-cream transition-colors"
                    >
                      Reset all
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* ——— Product grid ——— */}
      <main className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 py-12 sm:py-16">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10 pb-6 border-b border-parchment">
          <p className="text-sm text-muted">
            <span className="font-display text-2xl text-ink mr-2">
              {filteredItems.length}
            </span>
            {filteredItems.length === 1 ? "piece" : "pieces"}
            {items.length > 0 && (
              <span className="text-muted/80"> · {items.length} in collection</span>
            )}
          </p>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-10 sm:gap-x-8">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="aspect-[3/4] bg-parchment mb-4" />
                <div className="h-5 bg-parchment w-3/4 mb-2" />
                <div className="h-4 bg-parchment w-1/2" />
              </div>
            ))}
          </div>
        ) : filteredItems.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20 px-6 border border-parchment bg-parchment/30 max-w-lg mx-auto"
          >
            <p className="font-display text-3xl text-ink mb-3">Nothing on the rail</p>
            <p className="text-muted text-sm mb-8">
              Try another category or clear your filters.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-2 bg-brand text-cream px-8 py-3 text-sm uppercase tracking-[0.2em]"
            >
              View all pieces
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        ) : (
          <>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-10 sm:gap-x-8 sm:gap-y-12">
              {paginatedItems.map((item, index) => (
                <ShopProductCard key={item._id} item={item} index={index} />
              ))}
            </div>

            {totalPages > 1 && (
              <nav
                className="flex flex-wrap justify-center items-center gap-2 mt-16 pt-10 border-t border-parchment"
                aria-label="Pagination"
              >
                <PaginationBtn
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                >
                  Previous
                </PaginationBtn>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <PaginationBtn
                    key={page}
                    active={currentPage === page}
                    onClick={() => setCurrentPage(page)}
                  >
                    {page}
                  </PaginationBtn>
                ))}
                <PaginationBtn
                  disabled={currentPage === totalPages}
                  onClick={() =>
                    setCurrentPage((p) => Math.min(totalPages, p + 1))
                  }
                >
                  Next
                </PaginationBtn>
              </nav>
            )}
          </>
        )}
      </main>
    </div>
  );
}

function CategoryTab({ active, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`px-5 py-2 text-xs uppercase tracking-[0.2em] font-medium transition-colors border ${
        active
          ? "bg-brand text-cream border-brand"
          : "bg-cream text-brand border-parchment hover:border-accent"
      }`}
    >
      {children}
    </button>
  );
}

function PaginationBtn({ children, onClick, disabled, active }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`min-w-[2.5rem] px-4 py-2 text-xs uppercase tracking-[0.15em] transition-colors border ${
        disabled
          ? "border-parchment text-muted/50 cursor-not-allowed"
          : active
            ? "bg-brand text-cream border-brand"
            : "border-parchment text-brand hover:bg-parchment"
      }`}
    >
      {children}
    </button>
  );
}

function ShopProductCard({ item, index }) {
  const { addToWishlist, isInWishlist } = useWishlist();
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const isWishlisted = isInWishlist(item._id);

  const handleAddToWishlist = (e) => {
    e.stopPropagation();
    if (isWishlisted) {
      toast.info(`${item.name} is already in your wishlist`);
      return;
    }
    addToWishlist({
      id: item._id,
      name: item.name,
      price: item.pricePerUnit,
      image: item.image,
      description: item.description,
    });
    toast.success(`Added ${item.name} to wishlist`);
  };

  const handleAddToCart = async (e) => {
    e.stopPropagation();
    if (!isAuthenticated) {
      toast.warning("Please log in to add items to cart");
      navigate("/login");
      return;
    }
    const result = await addToCart(item._id, 1);
    if (result.success) {
      toast.success(`Added ${item.name} to cart`);
    } else {
      toast.error(result.message || "Could not add to cart");
    }
  };

  return (
    <motion.article
      custom={index}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-40px" }}
      className="group"
    >
      <div
        className="relative aspect-[3/4] overflow-hidden bg-parchment mb-4 cursor-pointer"
        onClick={() => navigate(`/products/${item._id}`)}
        onKeyDown={(e) => e.key === "Enter" && navigate(`/products/${item._id}`)}
        role="button"
        tabIndex={0}
      >
        <img
          src={item.image}
          alt={item.name}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        {item.category && (
          <span className="absolute top-4 left-4 px-2.5 py-1 bg-cream/95 text-ink text-[10px] uppercase tracking-widest">
            {item.category}
          </span>
        )}
      </div>

      <div
        className="cursor-pointer"
        onClick={() => navigate(`/products/${item._id}`)}
      >
        <h3 className="font-display text-xl text-ink group-hover:text-brand transition-colors line-clamp-1">
          {item.name}
        </h3>
        <p className="text-sm text-muted mt-1 line-clamp-2 min-h-10">
          {item.description}
        </p>
        <p className="mt-2 text-brand font-medium tracking-wide">
          {SITE.currency} {item.pricePerUnit}
        </p>
      </div>

      <div className="mt-4 flex flex-col gap-2">
        <button
          type="button"
          onClick={handleAddToCart}
          className="w-full py-2.5 bg-brand text-cream text-[11px] uppercase tracking-[0.2em] font-medium hover:bg-brand-dark transition-colors flex items-center justify-center gap-2"
        >
          <ShoppingBag className="w-4 h-4" />
          Add to bag
        </button>
        <button
          type="button"
          onClick={handleAddToWishlist}
          className={`w-full py-2.5 border text-[11px] uppercase tracking-[0.2em] font-medium transition-colors flex items-center justify-center gap-2 ${
            isWishlisted
              ? "border-burgundy text-burgundy bg-burgundy/5"
              : "border-brand text-brand hover:bg-parchment"
          }`}
        >
          <Heart
            className={`w-4 h-4 ${isWishlisted ? "fill-burgundy" : ""}`}
            strokeWidth={1.5}
          />
          {isWishlisted ? "Saved" : "Wishlist"}
        </button>
      </div>
    </motion.article>
  );
}

export default Products;
