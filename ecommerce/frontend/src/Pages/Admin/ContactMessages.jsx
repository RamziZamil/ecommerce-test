import React, { useState, useEffect } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import AdminLayout from "../../Components/AdminLayout";
import { API_ENDPOINTS } from "../../config/api";
import { SITE } from "../../config/site";
import Swal from "sweetalert2";
import {
  Search,
  RefreshCw,
  Mail,
  Trash2,
  X,
  Phone,
  Calendar,
  MessageSquare,
} from "lucide-react";
import { toast } from "react-toastify";
import AdminPagination, {
  AdminStatCard,
  usePaginatedSlice,
} from "../../Components/AdminPagination";

const PER_PAGE = 10;
const STATUS_OPTIONS = ["new", "read", "replied"];

const statusStyles = {
  new: "border-accent/40 bg-accent/15 text-accent-dark",
  read: "border-brand/30 bg-brand/10 text-brand",
  replied: "border-slate-300 bg-slate-100 text-slate-700",
};

function StatusBadge({ status }) {
  return (
    <span
      className={`text-[10px] uppercase tracking-wider px-2 py-0.5 border ${
        statusStyles[status] || "border-slate-200 bg-slate-50 text-slate-600"
      }`}
    >
      {status || "new"}
    </span>
  );
}

function ContactMessages() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [updatingId, setUpdatingId] = useState(null);

  useEffect(() => {
    fetchMessages();
  }, []);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, statusFilter]);

  const fetchMessages = async () => {
    try {
      setLoading(true);
      const response = await axios.get(API_ENDPOINTS.CONTACT_MESSAGES, {
        withCredentials: true,
      });
      const data = Array.isArray(response.data)
        ? response.data
        : response.data?.data || [];
      setMessages(data);
      setError(null);
    } catch (err) {
      console.error("Error fetching messages:", err);
      setError("Failed to load messages");
      toast.error("Failed to load messages");
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (messageId, status) => {
    try {
      setUpdatingId(messageId);
      await axios.put(
        API_ENDPOINTS.CONTACT_MESSAGE_STATUS(messageId),
        { status },
        { withCredentials: true }
      );
      setMessages((prev) =>
        prev.map((m) => (m._id === messageId ? { ...m, status } : m))
      );
      if (selectedMessage?._id === messageId) {
        setSelectedMessage((prev) => ({ ...prev, status }));
      }
      toast.success(`Marked as ${status}`);
    } catch {
      toast.error("Failed to update status");
    } finally {
      setUpdatingId(null);
    }
  };

  const handleDeleteMessage = async (messageId) => {
    const result = await Swal.fire({
      title: "Delete this message?",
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
      await axios.delete(API_ENDPOINTS.CONTACT_MESSAGE_DELETE(messageId), {
        withCredentials: true,
      });
      setMessages((prev) => prev.filter((m) => m._id !== messageId));
      if (selectedMessage?._id === messageId) setSelectedMessage(null);
      toast.success("Message deleted");
    } catch {
      toast.error("Failed to delete message");
    }
  };

  const filteredMessages = messages.filter((m) => {
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      m.name.toLowerCase().includes(q) ||
      m.subject.toLowerCase().includes(q) ||
      m.message.toLowerCase().includes(q);
    const matchesStatus = statusFilter === "all" || m.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const { slice: currentMessages, totalPages, indexOfFirst, indexOfLast } =
    usePaginatedSlice(filteredMessages, currentPage, PER_PAGE);

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <p className="text-[10px] uppercase tracking-[0.3em] text-muted-dark font-medium">
              {SITE.name} · Admin
            </p>
            <h1 className="font-display text-3xl text-ink mt-1">Messages</h1>
            <p className="text-sm text-muted-dark mt-1">Customer inquiries from contact form</p>
          </div>
          <button
            type="button"
            onClick={fetchMessages}
            disabled={loading}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-ink text-cream text-xs uppercase tracking-[0.2em] font-medium hover:bg-brand-dark disabled:opacity-60"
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

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <AdminStatCard label="Total" value={messages.length} />
          <AdminStatCard
            label="New"
            value={messages.filter((m) => m.status === "new").length}
          />
          <AdminStatCard
            label="Read"
            value={messages.filter((m) => m.status === "read").length}
          />
          <AdminStatCard
            label="Replied"
            value={messages.filter((m) => m.status === "replied").length}
          />
        </div>

        <div className="bg-white border border-slate-200/80 shadow-sm p-4 space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-dark" />
            <input
              type="text"
              placeholder="Search name, subject, or message…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border border-slate-200 text-sm focus:outline-none focus:border-brand"
            />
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
                    ({messages.filter((m) => m.status === status).length})
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          {loading && messages.length === 0 ? (
            <div className="flex justify-center py-20">
              <div className="h-10 w-10 border-2 border-slate-200 border-t-brand rounded-full animate-spin" />
            </div>
          ) : currentMessages.length === 0 ? (
            <div className="bg-white border border-slate-200/80 p-12 text-center">
              <Mail className="w-10 h-10 text-muted-dark mx-auto mb-3" />
              <p className="font-display text-xl text-ink">No messages found</p>
              <p className="text-sm text-muted-dark mt-1">Try a different filter or search</p>
            </div>
          ) : (
            currentMessages.map((message) => (
              <motion.article
                key={message._id}
                layout
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white border border-slate-200/80 shadow-sm hover:border-brand/25 transition-colors cursor-pointer"
                onClick={() => setSelectedMessage(message)}
              >
                <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-4">
                  <div className="flex items-start gap-4 flex-1 min-w-0">
                    <div className="w-10 h-10 bg-parchment flex items-center justify-center shrink-0 font-display text-lg text-brand">
                      {message.name.charAt(0).toUpperCase()}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-ink truncate">{message.name}</p>
                      <p className="text-sm text-ink truncate">{message.subject}</p>
                      <p className="text-xs text-muted-dark mt-1 line-clamp-2">
                        {message.message}
                      </p>
                    </div>
                  </div>
                  <div
                    className="flex flex-wrap items-center gap-3 shrink-0"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <StatusBadge status={message.status} />
                    <p className="text-xs text-muted-dark">
                      {new Date(message.createdAt).toLocaleDateString()}
                    </p>
                    <select
                      value={message.status || "new"}
                      disabled={updatingId === message._id}
                      onChange={(e) =>
                        handleUpdateStatus(message._id, e.target.value)
                      }
                      className="px-2 py-1.5 text-sm border border-slate-200 bg-white focus:outline-none focus:border-brand disabled:opacity-50"
                    >
                      {STATUS_OPTIONS.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      onClick={() => handleDeleteMessage(message._id)}
                      className="p-2 border border-burgundy/30 text-burgundy hover:bg-burgundy/10"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.article>
            ))
          )}
        </div>

        <AdminPagination
          currentPage={currentPage}
          totalPages={totalPages}
          totalItems={filteredMessages.length}
          indexOfFirst={indexOfFirst}
          indexOfLast={indexOfLast}
          onPageChange={setCurrentPage}
        />
      </div>

      <AnimatePresence>
        {selectedMessage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-ink/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            onClick={() => setSelectedMessage(null)}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              className="bg-cream border border-brand/15 w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="sticky top-0 bg-cream border-b border-parchment px-6 py-4 flex items-start justify-between gap-4 z-10">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.3em] text-brand font-semibold">
                    Message
                  </p>
                  <h2 className="font-display text-2xl text-ink mt-1">
                    {selectedMessage.subject}
                  </h2>
                  <div className="mt-2">
                    <StatusBadge status={selectedMessage.status} />
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedMessage(null)}
                  className="p-2 text-muted-dark hover:text-ink"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 space-y-4">
                <div className="border border-parchment bg-white p-4 space-y-2">
                  <p className="text-sm font-medium text-ink">{selectedMessage.name}</p>
                  <p className="text-sm text-muted-dark flex items-center gap-2">
                    <Phone className="w-4 h-4 text-brand" />
                    {selectedMessage.phone || "—"}
                  </p>
                  <p className="text-sm text-muted-dark flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-brand" />
                    {new Date(selectedMessage.createdAt).toLocaleString()}
                  </p>
                </div>
                <div className="border border-parchment bg-white p-4">
                  <div className="flex items-center gap-2 text-brand mb-2">
                    <MessageSquare className="w-4 h-4" />
                    <h3 className="text-xs uppercase tracking-widest font-semibold">Body</h3>
                  </div>
                  <p className="text-sm text-ink whitespace-pre-wrap">
                    {selectedMessage.message}
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 pt-2 border-t border-parchment">
                  <select
                    value={selectedMessage.status || "new"}
                    disabled={updatingId === selectedMessage._id}
                    onChange={(e) =>
                      handleUpdateStatus(selectedMessage._id, e.target.value)
                    }
                    className="flex-1 min-w-[160px] px-3 py-2 border border-parchment bg-white text-sm focus:outline-none focus:border-brand"
                  >
                    {STATUS_OPTIONS.map((s) => (
                      <option key={s} value={s}>
                        {s.charAt(0).toUpperCase() + s.slice(1)}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={() => handleDeleteMessage(selectedMessage._id)}
                    className="px-4 py-2 border border-burgundy/40 text-burgundy text-sm hover:bg-burgundy/10 flex items-center gap-2"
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
}

export default ContactMessages;
