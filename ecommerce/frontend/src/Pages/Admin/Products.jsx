import React, { useState, useEffect } from "react";
import axios from "axios";
import AdminLayout from "../../Components/AdminLayout";
import { API_ENDPOINTS } from "../../config/api";
import { SITE, PRODUCT_CATEGORIES } from "../../config/site";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  RefreshCw,
  Pencil,
  Trash2,
  X,
  Plus,
  Package,
  ImageIcon,
} from "lucide-react";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import AdminPagination, {
  AdminStatCard,
  usePaginatedSlice,
} from "../../Components/AdminPagination";

const PER_PAGE = 12;

function buildCategoryList(products, customCategories = []) {
  const fromSite = PRODUCT_CATEGORIES.map((c) => c.slug);
  const fromProducts = products.map((p) => p.category).filter(Boolean);
  return [...new Set([...fromSite, ...fromProducts, ...customCategories])].sort(
    (a, b) => a.localeCompare(b)
  );
}

function ProductFormModal({
  editingProduct,
  formData,
  categoryOptions,
  onInputChange,
  onImageChange,
  onAddCategory,
  onCancel,
  onSubmit,
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-ink/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      onClick={onCancel}
    >
      <motion.div
        initial={{ scale: 0.96, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.96, opacity: 0 }}
        className="bg-cream border border-brand/15 w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-cream border-b border-parchment px-6 py-4 flex items-center justify-between z-10">
          <h2 className="font-display text-xl text-ink">
            {editingProduct ? "Edit product" : "Add product"}
          </h2>
          <button type="button" onClick={onCancel} className="p-2 text-muted-dark hover:text-ink">
            <X className="w-5 h-5" />
          </button>
        </div>
        <form onSubmit={onSubmit} className="p-6 space-y-4">
          <div>
            <label className="text-xs uppercase tracking-widest text-muted-dark">Name</label>
            <input
              name="name"
              value={formData.name}
              onChange={onInputChange}
              required
              className="mt-1 w-full px-3 py-2 border border-parchment bg-white text-sm focus:outline-none focus:border-brand"
            />
          </div>
          <div>
            <label className="text-xs uppercase tracking-widest text-muted-dark">Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={onInputChange}
              rows={3}
              required
              className="mt-1 w-full px-3 py-2 border border-parchment bg-white text-sm focus:outline-none focus:border-brand"
            />
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs uppercase tracking-widest text-muted-dark">
                Price ({SITE.currency})
              </label>
              <input
                name="pricePerUnit"
                type="number"
                step="0.01"
                value={formData.pricePerUnit}
                onChange={onInputChange}
                required
                className="mt-1 w-full px-3 py-2 border border-parchment bg-white text-sm focus:outline-none focus:border-brand"
              />
            </div>
            <div>
              <label className="text-xs uppercase tracking-widest text-muted-dark">Stock</label>
              <input
                name="stockQuantity"
                type="number"
                value={formData.stockQuantity}
                onChange={onInputChange}
                required
                className="mt-1 w-full px-3 py-2 border border-parchment bg-white text-sm focus:outline-none focus:border-brand"
              />
            </div>
          </div>
          <div>
            <label className="text-xs uppercase tracking-widest text-muted-dark">Category</label>
            <div className="flex gap-2 mt-1">
              <select
                name="category"
                value={formData.category}
                onChange={onInputChange}
                required
                className="flex-1 px-3 py-2 border border-parchment bg-white text-sm focus:outline-none focus:border-brand"
              >
                <option value="" disabled>
                  Select category
                </option>
                {categoryOptions.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={onAddCategory}
                className="shrink-0 px-3 py-2 border border-brand/30 text-brand text-xs uppercase tracking-wider hover:bg-brand/5"
              >
                <Plus className="w-4 h-4 inline mr-1" />
                New
              </button>
            </div>
          </div>
          <div>
            <label className="text-xs uppercase tracking-widest text-muted-dark">Images</label>
            <label className="mt-1 flex items-center justify-center gap-2 px-4 py-6 border border-dashed border-parchment bg-white cursor-pointer hover:border-brand/40">
              <ImageIcon className="w-5 h-5 text-brand" />
              <span className="text-sm text-muted-dark">
                {formData.images?.length > 0
                  ? `${formData.images.length} file(s) selected`
                  : "Upload images"}
              </span>
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={onImageChange}
                className="hidden"
              />
            </label>
          </div>
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onCancel}
              className="flex-1 py-2.5 border border-slate-200 text-sm text-ink hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 py-2.5 bg-ink text-cream text-xs uppercase tracking-[0.15em] hover:bg-brand-dark"
            >
              {editingProduct ? "Update" : "Add"} product
            </button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
}

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [categories, setCategories] = useState(() => buildCategoryList([], []));
  const [customCategories, setCustomCategories] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    pricePerUnit: "",
    stockQuantity: "",
    category: "",
    images: [],
  });

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    setCategories(buildCategoryList(products, customCategories));
  }, [products, customCategories]);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, filterCategory]);

  async function fetchProducts() {
    try {
      setLoading(true);
      const res = await axios.get(API_ENDPOINTS.ITEMS, { withCredentials: true });
      setProducts(res.data.data || []);
      setError(null);
    } catch {
      setError("Failed to fetch products");
      toast.error("Failed to fetch products");
    } finally {
      setLoading(false);
    }
  }

  const handleAddCategory = async () => {
    const { value } = await Swal.fire({
      title: "Add new category",
      input: "text",
      inputPlaceholder: "e.g. accessories",
      showCancelButton: true,
      confirmButtonColor: "#4a3728",
      cancelButtonColor: "#9a8f84",
      inputValidator: (val) => {
        if (!val?.trim()) return "Enter a category name";
        if (categories.some((c) => c.toLowerCase() === val.trim().toLowerCase())) {
          return "Category already exists";
        }
        return undefined;
      },
    });
    if (value?.trim()) {
      const name = value.trim();
      setCustomCategories((prev) => [...prev, name]);
      setFormData((prev) => ({ ...prev, category: name }));
      toast.success(`Category "${name}" added`);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    setFormData((prev) => ({ ...prev, images: Array.from(e.target.files || []) }));
  };

  const handleCancel = () => {
    setShowModal(false);
    setEditingProduct(null);
    setFormData({
      name: "",
      description: "",
      pricePerUnit: "",
      stockQuantity: "",
      category: "",
      images: [],
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const fd = new FormData();
      Object.keys(formData).forEach((key) => {
        if (key === "images") {
          formData.images.forEach((file) => fd.append("images", file));
        } else {
          fd.append(key, formData[key]);
        }
      });

      if (editingProduct) {
        await axios.put(API_ENDPOINTS.ITEM_BY_ID(editingProduct._id), fd, {
          withCredentials: true,
          headers: { "Content-Type": "multipart/form-data" },
        });
        toast.success("Product updated");
      } else {
        await axios.post(API_ENDPOINTS.ITEMS, fd, {
          withCredentials: true,
          headers: { "Content-Type": "multipart/form-data" },
        });
        toast.success("Product added");
      }
      handleCancel();
      fetchProducts();
    } catch {
      toast.error("Failed to save product");
    }
  };

  const openNew = () => {
    setEditingProduct(null);
    setFormData({
      name: "",
      description: "",
      pricePerUnit: "",
      stockQuantity: "",
      category: "",
      images: [],
    });
    setShowModal(true);
  };

  const handleEdit = (prod) => {
    setEditingProduct(prod);
    setFormData({
      name: prod.name,
      description: prod.description,
      pricePerUnit: prod.pricePerUnit,
      stockQuantity: prod.stockQuantity,
      category: prod.category,
      images: [],
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: "Delete this product?",
      text: "This cannot be undone.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#6b3d3d",
      cancelButtonColor: "#9a8f84",
      confirmButtonText: "Delete",
      cancelButtonText: "Cancel",
    });
    if (!result.isConfirmed) return;

    try {
      await axios.delete(API_ENDPOINTS.ITEM_BY_ID(id), { withCredentials: true });
      setProducts((prev) => prev.filter((p) => p._id !== id));
      toast.success("Product deleted");
    } catch {
      toast.error("Failed to delete product");
    }
  };

  const filteredProducts = products.filter((p) => {
    const q = searchTerm.toLowerCase();
    const matchesSearch =
      p.name.toLowerCase().includes(q) ||
      (p.category || "").toLowerCase().includes(q);
    const matchesCat =
      filterCategory === "all" || p.category === filterCategory;
    return matchesSearch && matchesCat;
  });

  const { slice: currentProducts, totalPages, indexOfFirst, indexOfLast } =
    usePaginatedSlice(filteredProducts, currentPage, PER_PAGE);

  const lowStock = products.filter((p) => parseInt(p.stockQuantity, 10) < 10).length;
  const totalStock = products.reduce(
    (sum, p) => sum + parseInt(p.stockQuantity, 10) || 0,
    0
  );

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <p className="text-[10px] uppercase tracking-[0.3em] text-muted-dark font-medium">
              {SITE.name} · Admin
            </p>
            <h1 className="font-display text-3xl text-ink mt-1">Products</h1>
            <p className="text-sm text-muted-dark mt-1">Inventory and catalogue</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={openNew}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-ink text-cream text-xs uppercase tracking-[0.2em] font-medium hover:bg-brand-dark"
            >
              <Plus className="w-4 h-4" />
              Add product
            </button>
            <button
              type="button"
              onClick={fetchProducts}
              disabled={loading}
              className="inline-flex items-center gap-2 px-5 py-2.5 border border-slate-200 text-xs uppercase tracking-[0.2em] text-ink hover:bg-slate-50 disabled:opacity-60"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
              Refresh
            </button>
          </div>
        </div>

        {error && (
          <div className="border border-burgundy/30 bg-burgundy/5 text-burgundy px-4 py-3 text-sm">
            {error}
          </div>
        )}

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <AdminStatCard label="Products" value={products.length} />
          <AdminStatCard label="Total stock" value={totalStock} />
          <AdminStatCard label="Categories" value={categories.length} />
          <AdminStatCard label="Low stock" value={lowStock} />
        </div>

        <div className="bg-white border border-slate-200/80 shadow-sm p-4 space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-dark" />
            <input
              type="text"
              placeholder="Search by name or category…"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border border-slate-200 text-sm focus:outline-none focus:border-brand"
            />
          </div>
          <div className="flex flex-wrap gap-2 max-h-32 overflow-y-auto">
            <button
              type="button"
              onClick={() => setFilterCategory("all")}
              className={`px-3 py-1.5 text-xs uppercase tracking-[0.15em] font-medium border transition-colors ${
                filterCategory === "all"
                  ? "bg-ink text-cream border-ink"
                  : "bg-white text-muted-dark border-slate-200 hover:border-brand/40"
              }`}
            >
              All ({products.length})
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilterCategory(cat)}
                className={`px-3 py-1.5 text-xs uppercase tracking-[0.15em] font-medium border transition-colors ${
                  filterCategory === cat
                    ? "bg-ink text-cream border-ink"
                    : "bg-white text-muted-dark border-slate-200 hover:border-brand/40"
                }`}
              >
                {cat} ({products.filter((p) => p.category === cat).length})
              </button>
            ))}
          </div>
        </div>

        {loading && products.length === 0 ? (
          <div className="flex justify-center py-20">
            <div className="h-10 w-10 border-2 border-slate-200 border-t-brand rounded-full animate-spin" />
          </div>
        ) : currentProducts.length === 0 ? (
          <div className="bg-white border border-slate-200/80 p-12 text-center">
            <Package className="w-10 h-10 text-muted-dark mx-auto mb-3" />
            <p className="font-display text-xl text-ink">No products found</p>
            <p className="text-sm text-muted-dark mt-1">Try a different search or category</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {currentProducts.map((product) => {
              const stock = parseInt(product.stockQuantity, 10);
              const isLow = stock < 10;
              return (
                <motion.article
                  key={product._id}
                  layout
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white border border-slate-200/80 shadow-sm hover:border-brand/25 transition-colors overflow-hidden"
                >
                  <div className="aspect-[4/3] bg-parchment overflow-hidden">
                    {product.image ? (
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <Package className="w-10 h-10 text-muted-dark" />
                      </div>
                    )}
                  </div>
                  <div className="p-4">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="font-display text-lg text-ink truncate">{product.name}</p>
                        <p className="text-[10px] uppercase tracking-wider text-muted-dark mt-0.5">
                          {product.category}
                        </p>
                      </div>
                      <p className="font-display text-lg text-ink shrink-0">
                        {SITE.currency} {product.pricePerUnit}
                      </p>
                    </div>
                    <p
                      className={`text-xs mt-2 ${
                        isLow ? "text-burgundy font-medium" : "text-muted-dark"
                      }`}
                    >
                      {stock} in stock
                    </p>
                    <div className="flex gap-2 mt-4">
                      <button
                        type="button"
                        onClick={() => handleEdit(product)}
                        className="flex-1 flex items-center justify-center gap-1.5 py-2 border border-slate-200 text-sm text-ink hover:bg-slate-50"
                      >
                        <Pencil className="w-4 h-4" />
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(product._id)}
                        className="p-2 border border-burgundy/30 text-burgundy hover:bg-burgundy/10"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}

        <AdminPagination
          currentPage={currentPage}
          totalPages={totalPages}
          totalItems={filteredProducts.length}
          indexOfFirst={indexOfFirst}
          indexOfLast={indexOfLast}
          onPageChange={setCurrentPage}
        />
      </div>

      <AnimatePresence>
        {showModal && (
          <ProductFormModal
            editingProduct={editingProduct}
            formData={formData}
            categoryOptions={categories}
            onInputChange={handleInputChange}
            onImageChange={handleImageChange}
            onAddCategory={handleAddCategory}
            onCancel={handleCancel}
            onSubmit={handleSubmit}
          />
        )}
      </AnimatePresence>
    </AdminLayout>
  );
};

export default Products;
