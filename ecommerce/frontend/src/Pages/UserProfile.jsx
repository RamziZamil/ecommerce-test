import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../AuthContext";
import { API_ENDPOINTS } from "../config/api";
import { motion, AnimatePresence } from "framer-motion";
import { Tab } from "@headlessui/react";
import {
  Package,
  Edit3,
  MapPin,
  Phone,
  Mail,
  Calendar,
  Clock,
  ArrowRight,
  Upload,
} from "lucide-react";
import Swal from "sweetalert2";
import UserAvatar from "../Components/UserAvatar";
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

const inputClass =
  "w-full px-4 py-3.5 bg-cream border border-parchment text-ink placeholder:text-muted-dark/70 focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand/20 text-sm";

const labelClass =
  "block text-[10px] uppercase tracking-[0.25em] text-ink/85 font-medium mb-2";

const EditModal = ({
  formData,
  formErrors,
  handleInputChange,
  handleImageChange,
  handleSubmit,
  loading,
  onClose,
}) => (
  <div className="fixed inset-0 backdrop-blur-sm bg-ink/40 flex items-center justify-center z-50 p-4">
    <motion.div
      initial={{ opacity: 0, scale: 0.96, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96, y: 12 }}
      className="bg-cream border border-brand/15 w-full max-w-md shadow-xl"
    >
      <div className="p-6 sm:p-8 border-b border-parchment">
        <SectionLabel>{SITE.name}</SectionLabel>
        <h2 className="font-display text-2xl text-ink flex items-center gap-2">
          <Edit3 className="w-5 h-5 text-brand" strokeWidth={1.25} />
          Edit profile
        </h2>
      </div>

      <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-5">
        <div>
          <label htmlFor="profile-name" className={labelClass}>
            Name *
          </label>
          <input
            id="profile-name"
            type="text"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            className={`${inputClass} ${
              formErrors.name ? "border-burgundy" : ""
            }`}
            placeholder="Your name"
          />
          {formErrors.name && (
            <p className="text-burgundy text-xs mt-1">{formErrors.name}</p>
          )}
        </div>

        <div>
          <label htmlFor="profile-address" className={labelClass}>
            Address
          </label>
          <input
            id="profile-address"
            type="text"
            name="address"
            value={formData.address}
            onChange={handleInputChange}
            className={inputClass}
            placeholder="Delivery address"
          />
        </div>

        <div>
          <label htmlFor="profile-phone" className={labelClass}>
            Phone
          </label>
          <input
            id="profile-phone"
            type="tel"
            name="phoneNumber"
            value={formData.phoneNumber}
            onChange={handleInputChange}
            className={`${inputClass} ${
              formErrors.phoneNumber ? "border-burgundy" : ""
            }`}
            placeholder="Phone number"
          />
          {formErrors.phoneNumber && (
            <p className="text-burgundy text-xs mt-1">{formErrors.phoneNumber}</p>
          )}
        </div>

        <div>
          <label className={labelClass}>Profile photo</label>
          <div className="flex items-center gap-3 flex-wrap">
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="hidden"
              id="profile-upload"
            />
            <label
              htmlFor="profile-upload"
              className="inline-flex items-center gap-2 px-4 py-2.5 border border-brand text-brand text-xs uppercase tracking-[0.2em] cursor-pointer hover:bg-parchment transition-colors"
            >
              <Upload className="w-4 h-4" />
              Choose file
            </label>
            <span className="text-xs text-muted-dark truncate max-w-[180px]">
              {formData.image ? formData.image.name : "No file chosen"}
            </span>
          </div>
        </div>

        <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-3 border border-parchment text-ink text-xs uppercase tracking-[0.2em] hover:bg-parchment transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-3 bg-brand text-cream text-xs uppercase tracking-[0.2em] font-medium hover:bg-brand-dark transition-colors disabled:opacity-70 relative min-w-[140px]"
          >
            <span className={loading ? "opacity-0" : ""}>Save changes</span>
            {loading && (
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="h-4 w-4 border-2 border-cream/40 border-t-cream rounded-full animate-spin" />
              </span>
            )}
          </button>
        </div>
      </form>
    </motion.div>
  </div>
);

const getStatusStyle = (status) => {
  switch (status) {
    case "delivered":
      return "border-brand/30 bg-brand/10 text-brand";
    case "pending":
      return "border-accent/40 bg-accent/10 text-accent-dark";
    case "processing":
      return "border-parchment bg-parchment text-ink";
    case "shipped":
      return "border-brand/30 bg-parchment text-brand";
    case "cancelled":
      return "border-burgundy/30 bg-burgundy/10 text-burgundy";
    default:
      return "border-parchment bg-cream text-muted-dark";
  }
};

const OrderCard = ({ order }) => (
  <motion.article
    initial={{ opacity: 0, y: 16 }}
    animate={{ opacity: 1, y: 0 }}
    className="border border-parchment bg-white p-6 hover:border-brand/25 transition-colors"
  >
    <div className="flex justify-between items-start gap-4 mb-4">
      <div>
        <p className="text-xs text-muted-dark flex items-center gap-2 mb-1 uppercase tracking-wider">
          <Calendar className="w-3.5 h-3.5" />
          {new Date(order.createdAt).toLocaleDateString()}
        </p>
        <h3 className="font-display text-xl text-ink">
          Order #{order._id.slice(-6)}
        </h3>
      </div>
      <span
        className={`px-2.5 py-1 text-[10px] uppercase tracking-[0.15em] font-medium border ${getStatusStyle(
          order.status
        )}`}
      >
        {order.status}
      </span>
    </div>

    <div className="space-y-2 mb-4 text-sm text-muted-dark">
      <p className="flex items-center gap-2">
        <Package className="w-4 h-4 text-brand shrink-0" strokeWidth={1.25} />
        {order.items?.length || 0}{" "}
        {(order.items?.length || 0) === 1 ? "piece" : "pieces"}
      </p>
      {order.estimatedDelivery && (
        <p className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-brand shrink-0" strokeWidth={1.25} />
          Est. delivery{" "}
          {new Date(order.estimatedDelivery).toLocaleDateString()}
        </p>
      )}
    </div>

    <div className="pt-4 border-t border-parchment flex items-center justify-between">
      <p className="font-display text-2xl text-ink">
        {SITE.currency} {order.total?.toFixed(2) || "0.00"}
      </p>
    </div>
  </motion.article>
);

const UserProfile = () => {
  const { user, login } = useAuth();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTab, setSelectedTab] = useState(0);
  const [formData, setFormData] = useState({
    name: "",
    address: "",
    phoneNumber: "",
    image: null,
  });
  const [formErrors, setFormErrors] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [orders, setOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(true);

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || "",
        address: user.address || "",
        phoneNumber: user.phoneNumber || "",
        image: null,
      });
    }
  }, [user]);

  useEffect(() => {
    if (!user) {
      fetchUserProfile();
    } else {
      setLoading(false);
      fetchUserOrders();
    }
  }, [user]);

  const fetchUserOrders = async () => {
    try {
      setOrdersLoading(true);
      const response = await axios.get(API_ENDPOINTS.MY_ORDERS, {
        withCredentials: true,
      });

      if (response.data && Array.isArray(response.data.data)) {
        setOrders(response.data.data);
      } else if (response.data && Array.isArray(response.data)) {
        setOrders(response.data);
      } else {
        setOrders([]);
      }
    } catch (err) {
      console.error("Error fetching user orders:", err);
      setError("Failed to load orders. Please try again later.");
      setOrders([]);
    } finally {
      setOrdersLoading(false);
    }
  };

  const fetchUserProfile = async () => {
    try {
      setLoading(true);
      await axios.get(API_ENDPOINTS.PROFILE, { withCredentials: true });
      const token = localStorage.getItem("token");
      if (token) {
        await login(token);
      }
      setLoading(false);
    } catch (err) {
      console.error("Error fetching user profile:", err);
      setError(err.response?.data?.message || "Failed to load user profile");
      setLoading(false);
    }
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.name.trim()) {
      errors.name = "Name is required";
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    setFormData((prev) => ({ ...prev, image: e.target.files[0] }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      await Swal.fire({
        icon: "error",
        title: "Validation Error",
        text: "Please check all required fields",
      });
      return;
    }

    try {
      setLoading(true);
      const formDataToSend = new FormData();

      if (formData.name && formData.name !== user.name) {
        formDataToSend.append("name", formData.name.trim());
      }
      if (formData.address && formData.address !== user.address) {
        formDataToSend.append("address", formData.address.trim());
      }
      if (formData.phoneNumber && formData.phoneNumber !== user.phoneNumber) {
        formDataToSend.append("phoneNumber", formData.phoneNumber.trim());
      }
      if (formData.image) {
        formDataToSend.append("image", formData.image);
      }

      if ([...formDataToSend.entries()].length > 0) {
        await axios.put(API_ENDPOINTS.USER_BY_ID(user._id), formDataToSend, {
          headers: { "Content-Type": "multipart/form-data" },
          withCredentials: true,
        });

        const token = localStorage.getItem("token");
        if (token) {
          await login(token);
        }

        setIsModalOpen(false);

        await Swal.fire({
          icon: "success",
          title: "Success!",
          text: "Profile updated successfully",
          timer: 1500,
          showConfirmButton: false,
        });
      } else {
        setIsModalOpen(false);
        await Swal.fire({
          icon: "info",
          title: "No Changes",
          text: "No changes were made to your profile",
          timer: 1500,
          showConfirmButton: false,
        });
      }
    } catch (err) {
      await Swal.fire({
        icon: "error",
        title: "Update Failed",
        text:
          err.response?.data?.message ||
          "An error occurred while updating your profile. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center">
        <div className="h-10 w-10 border-2 border-parchment border-t-brand rounded-full animate-spin" />
      </div>
    );
  }

  if (error && !user) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center px-6">
        <div className="max-w-md w-full border border-burgundy/30 bg-burgundy/5 p-8 text-center">
          <p className="font-display text-2xl text-ink mb-2">Could not load profile</p>
          <p className="text-muted-dark text-sm mb-6">{error}</p>
          <button
            type="button"
            onClick={fetchUserProfile}
            className="inline-flex items-center gap-2 bg-brand text-cream px-8 py-3 text-sm uppercase tracking-[0.2em]"
          >
            Try again
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center px-6">
        <div className="max-w-md w-full border border-parchment bg-parchment/30 p-8 text-center">
          <p className="font-display text-2xl text-ink mb-2">No profile data</p>
          <p className="text-muted-dark text-sm mb-6">
            Sign in again or retry loading your account.
          </p>
          <button
            type="button"
            onClick={fetchUserProfile}
            className="inline-flex items-center gap-2 bg-brand text-cream px-8 py-3 text-sm uppercase tracking-[0.2em]"
          >
            Retry
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream text-ink">
      {/* Header */}
      <header className="border-b border-parchment bg-parchment/40">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-14 pt-12 pb-10">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            custom={0}
            className="flex flex-col sm:flex-row items-center sm:items-start gap-8"
          >
            <div className="relative shrink-0">
              <div className="ring-2 ring-brand/20 ring-offset-4 ring-offset-parchment/40 rounded-full">
                <UserAvatar name={user?.name} image={user?.image} size="xl" />
              </div>
              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="absolute bottom-1 right-1 p-2.5 bg-brand text-cream border-2 border-cream hover:bg-brand-dark transition-colors"
                aria-label="Edit profile"
              >
                <Edit3 className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </div>

            <div className="text-center sm:text-left flex-1">
              <SectionLabel>{SITE.name} · Your account</SectionLabel>
              <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-ink">
                {user?.name}
              </h1>
              <div className="w-16 h-px bg-accent mt-5 mb-5 mx-auto sm:mx-0" />
              <div className="flex flex-col gap-2 text-sm text-muted-dark">
                {user?.email && (
                  <span className="flex items-center justify-center sm:justify-start gap-2">
                    <Mail className="w-4 h-4 text-brand shrink-0" strokeWidth={1.25} />
                    {user.email}
                  </span>
                )}
                {user?.phoneNumber && (
                  <span className="flex items-center justify-center sm:justify-start gap-2">
                    <Phone className="w-4 h-4 text-brand shrink-0" strokeWidth={1.25} />
                    {user.phoneNumber}
                  </span>
                )}
                {user?.address && (
                  <span className="flex items-center justify-center sm:justify-start gap-2">
                    <MapPin className="w-4 h-4 text-brand shrink-0" strokeWidth={1.25} />
                    {user.address}
                  </span>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-14 py-10 sm:py-14">
        <Tab.Group selectedIndex={selectedTab} onChange={setSelectedTab}>
          <Tab.List className="flex border border-parchment bg-white mb-10">
            <Tab
              className={({ selected }) =>
                `flex-1 py-3.5 text-xs uppercase tracking-[0.2em] font-medium transition-colors border-r border-parchment last:border-r-0 ${
                  selected
                    ? "bg-brand text-cream"
                    : "text-brand hover:bg-parchment"
                }`
              }
            >
              Profile
            </Tab>
            <Tab
              className={({ selected }) =>
                `flex-1 py-3.5 text-xs uppercase tracking-[0.2em] font-medium transition-colors ${
                  selected
                    ? "bg-brand text-cream"
                    : "text-brand hover:bg-parchment"
                }`
              }
            >
              Orders
            </Tab>
          </Tab.List>

          <Tab.Panels>
            <Tab.Panel>
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                className="border border-parchment bg-white p-6 sm:p-10"
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8 pb-6 border-b border-parchment">
                  <div>
                    <SectionLabel>Details</SectionLabel>
                    <h2 className="font-display text-2xl sm:text-3xl text-ink">
                      Profile information
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(true)}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-brand text-cream text-xs uppercase tracking-[0.2em] font-medium hover:bg-brand-dark transition-colors"
                  >
                    <Edit3 className="w-4 h-4" />
                    Edit profile
                  </button>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-parchment border border-parchment">
                  {[
                    { label: "Name", value: user?.name },
                    { label: "Email", value: user?.email },
                    {
                      label: "Phone",
                      value: user?.phoneNumber || "Not provided",
                    },
                    {
                      label: "Address",
                      value: user?.address || "Not provided",
                    },
                  ].map((field) => (
                    <div key={field.label} className="bg-cream p-5 sm:p-6">
                      <dt className="text-[10px] uppercase tracking-[0.25em] text-muted-dark mb-2">
                        {field.label}
                      </dt>
                      <dd className="font-display text-lg text-ink">{field.value}</dd>
                    </div>
                  ))}
                </dl>
              </motion.div>
            </Tab.Panel>

            <Tab.Panel>
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
              >
                {ordersLoading ? (
                  <div className="text-center py-20 border border-parchment bg-white">
                    <div className="h-10 w-10 border-2 border-parchment border-t-brand rounded-full animate-spin mx-auto" />
                    <p className="mt-4 text-muted-dark text-sm uppercase tracking-[0.15em]">
                      Loading orders…
                    </p>
                  </div>
                ) : error && orders.length === 0 ? (
                  <div className="text-center py-16 border border-parchment bg-white px-6">
                    <p className="font-display text-2xl text-ink mb-2">
                      Could not load orders
                    </p>
                    <p className="text-muted-dark text-sm mb-6">{error}</p>
                    <button
                      type="button"
                      onClick={fetchUserOrders}
                      className="inline-flex items-center gap-2 bg-brand text-cream px-8 py-3 text-sm uppercase tracking-[0.2em]"
                    >
                      Try again
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                ) : orders.length > 0 ? (
                  <>
                    <p className="text-sm text-muted-dark mb-6 pb-4 border-b border-parchment">
                      <span className="font-display text-2xl text-ink mr-2">
                        {orders.length}
                      </span>
                      {orders.length === 1 ? "order" : "orders"} on record
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {orders.map((order) => (
                        <OrderCard key={order._id} order={order} />
                      ))}
                    </div>
                  </>
                ) : (
                  <div className="text-center py-20 border border-parchment bg-parchment/20 px-6">
                    <Package
                      className="w-10 h-10 text-brand mx-auto mb-5"
                      strokeWidth={1.25}
                    />
                    <p className="font-display text-3xl text-ink mb-3">No orders yet</p>
                    <p className="text-muted-dark text-sm mb-8 max-w-sm mx-auto leading-relaxed">
                      When you place your first order, it will appear here with
                      status and delivery details.
                    </p>
                    <Link
                      to="/products"
                      className="inline-flex items-center gap-2 bg-brand text-cream px-8 py-3.5 text-sm uppercase tracking-[0.2em] font-medium hover:bg-brand-dark transition-colors"
                    >
                      Browse the shop
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                )}
              </motion.div>
            </Tab.Panel>
          </Tab.Panels>
        </Tab.Group>
      </main>

      <AnimatePresence>
        {isModalOpen && (
          <EditModal
            formData={formData}
            formErrors={formErrors}
            handleInputChange={handleInputChange}
            handleImageChange={handleImageChange}
            handleSubmit={handleSubmit}
            loading={loading}
            onClose={() => setIsModalOpen(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default UserProfile;
