import React, { useState, useEffect } from "react";
import UserAvatar from "../../Components/UserAvatar";
import axios from "axios";
import AdminLayout from "../../Components/AdminLayout";
import { API_ENDPOINTS } from "../../config/api";
import { SITE } from "../../config/site";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  RefreshCw,
  Pencil,
  Trash2,
  X,
  UserPlus,
  Users as UsersIcon,
} from "lucide-react";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import AdminPagination, {
  AdminStatCard,
  usePaginatedSlice,
} from "../../Components/AdminPagination";

const PER_PAGE = 10;

function RoleBadge({ role }) {
  const isAdmin = role === "admin";
  return (
    <span
      className={`text-[10px] uppercase tracking-wider px-2 py-0.5 border ${
        isAdmin
          ? "border-brand/30 bg-brand/10 text-brand"
          : "border-slate-300 bg-slate-100 text-slate-700"
      }`}
    >
      {role || "user"}
    </span>
  );
}

function UserFormModal({ editingUser, formData, onInputChange, onCancel, onSubmit }) {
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
        className="bg-cream border border-brand/15 w-full max-w-md shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-parchment flex items-center justify-between">
          <h2 className="font-display text-xl text-ink">
            {editingUser ? "Edit user" : "Add user"}
          </h2>
          <button type="button" onClick={onCancel} className="p-2 text-muted-dark hover:text-ink">
            <X className="w-5 h-5" />
          </button>
        </div>
        <form onSubmit={onSubmit} className="p-6 space-y-4">
          <div>
            <label className="text-xs uppercase tracking-widest text-muted-dark">Full name</label>
            <input
              name="name"
              value={formData.name}
              onChange={onInputChange}
              required
              className="mt-1 w-full px-3 py-2 border border-parchment bg-white text-sm focus:outline-none focus:border-brand"
            />
          </div>
          <div>
            <label className="text-xs uppercase tracking-widest text-muted-dark">Email</label>
            <input
              name="email"
              type="email"
              value={formData.email}
              onChange={onInputChange}
              required
              className="mt-1 w-full px-3 py-2 border border-parchment bg-white text-sm focus:outline-none focus:border-brand"
            />
          </div>
          {!editingUser && (
            <div>
              <label className="text-xs uppercase tracking-widest text-muted-dark">Password</label>
              <input
                name="password"
                type="password"
                value={formData.password}
                onChange={onInputChange}
                required
                className="mt-1 w-full px-3 py-2 border border-parchment bg-white text-sm focus:outline-none focus:border-brand"
              />
            </div>
          )}
          <div>
            <label className="text-xs uppercase tracking-widest text-muted-dark">Role</label>
            <select
              name="role"
              value={formData.role}
              onChange={onInputChange}
              required
              className="mt-1 w-full px-3 py-2 border border-parchment bg-white text-sm focus:outline-none focus:border-brand"
            >
              <option value="">Select role</option>
              <option value="admin">Admin</option>
              <option value="user">User</option>
            </select>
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
              {editingUser ? "Update" : "Add"} user
            </button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
}

const Users = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterRole, setFilterRole] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "",
  });

  useEffect(() => {
    fetchUsers();
  }, []);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, filterRole]);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await axios.get(API_ENDPOINTS.USERS, {
        withCredentials: true,
      });
      setUsers(response.data.data || []);
      setError(null);
    } catch (err) {
      setError("Failed to fetch users");
      toast.error("Failed to fetch users");
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCancel = () => {
    setShowModal(false);
    setEditingUser(null);
    setFormData({ name: "", email: "", password: "", role: "" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingUser) {
        const { password, ...updateData } = formData;
        await axios.put(API_ENDPOINTS.USER_BY_ID(editingUser._id), updateData, {
          withCredentials: true,
        });
        toast.success("User updated successfully");
      } else {
        await axios.post(API_ENDPOINTS.USERS, formData, {
          withCredentials: true,
        });
        toast.success("User added successfully");
      }
      handleCancel();
      fetchUsers();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to save user");
    }
  };

  const openEdit = (userId) => {
    if (userId === "new") {
      setEditingUser(null);
      setFormData({ name: "", email: "", password: "", role: "" });
    } else {
      const u = users.find((x) => x._id === userId);
      if (u) {
        setEditingUser(u);
        setFormData({ name: u.name, email: u.email, password: "", role: u.role });
      }
    }
    setShowModal(true);
  };

  const handleDelete = async (userId) => {
    const result = await Swal.fire({
      title: "Delete this user?",
      text: "This action cannot be undone.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#6b3d3d",
      cancelButtonColor: "#9a8f84",
      confirmButtonText: "Yes, delete",
      cancelButtonText: "Cancel",
    });
    if (!result.isConfirmed) return;

    try {
      await axios.delete(API_ENDPOINTS.USER_BY_ID(userId), {
        withCredentials: true,
      });
      setUsers((prev) => prev.filter((u) => u._id !== userId));
      toast.success("User deleted successfully");
    } catch {
      toast.error("Failed to delete user");
    }
  };

  const filteredUsers = users.filter((u) => {
    const q = searchTerm.toLowerCase();
    const matchesSearch =
      u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q);
    const matchesRole = filterRole === "all" || u.role === filterRole;
    return matchesSearch && matchesRole;
  });

  const { slice: currentUsers, totalPages, indexOfFirst, indexOfLast } =
    usePaginatedSlice(filteredUsers, currentPage, PER_PAGE);

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <p className="text-[10px] uppercase tracking-[0.3em] text-muted-dark font-medium">
              {SITE.name} · Admin
            </p>
            <h1 className="font-display text-3xl text-ink mt-1">Users</h1>
            <p className="text-sm text-muted-dark mt-1">Manage accounts and roles</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => openEdit("new")}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-ink text-cream text-xs uppercase tracking-[0.2em] font-medium hover:bg-brand-dark"
            >
              <UserPlus className="w-4 h-4" />
              Add user
            </button>
            <button
              type="button"
              onClick={fetchUsers}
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

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
          <AdminStatCard label="Total" value={users.length} />
          <AdminStatCard
            label="Admins"
            value={users.filter((u) => u.role === "admin").length}
          />
          <AdminStatCard
            label="Customers"
            value={users.filter((u) => u.role === "user").length}
          />
        </div>

        <div className="bg-white border border-slate-200/80 shadow-sm p-4 space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-dark" />
            <input
              type="text"
              placeholder="Search by name or email…"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border border-slate-200 text-sm focus:outline-none focus:border-brand"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {["all", "admin", "user"].map((role) => (
              <button
                key={role}
                type="button"
                onClick={() => setFilterRole(role)}
                className={`px-3 py-1.5 text-xs uppercase tracking-[0.15em] font-medium border transition-colors ${
                  filterRole === role
                    ? "bg-ink text-cream border-ink"
                    : "bg-white text-muted-dark border-slate-200 hover:border-brand/40"
                }`}
              >
                {role === "all" ? "All" : role}
                {role !== "all" && (
                  <span className="ml-1.5 opacity-70">
                    ({users.filter((u) => u.role === role).length})
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          {loading && users.length === 0 ? (
            <div className="flex justify-center py-20">
              <div className="h-10 w-10 border-2 border-slate-200 border-t-brand rounded-full animate-spin" />
            </div>
          ) : currentUsers.length === 0 ? (
            <div className="bg-white border border-slate-200/80 p-12 text-center">
              <UsersIcon className="w-10 h-10 text-muted-dark mx-auto mb-3" />
              <p className="font-display text-xl text-ink">No users found</p>
              <p className="text-sm text-muted-dark mt-1">Try a different search or filter</p>
            </div>
          ) : (
            currentUsers.map((u) => (
              <motion.article
                key={u._id}
                layout
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white border border-slate-200/80 shadow-sm hover:border-brand/25 transition-colors"
              >
                <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-4">
                  <div className="flex items-center gap-4 flex-1 min-w-0">
                    <UserAvatar name={u.name} image={u.image} size="md" />
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-ink truncate">{u.name}</p>
                      <p className="text-xs text-muted-dark truncate">{u.email}</p>
                      <p className="text-xs text-muted-dark mt-1">
                        Joined {new Date(u.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <RoleBadge role={u.role} />
                    <button
                      type="button"
                      onClick={() => openEdit(u._id)}
                      className="p-2 border border-slate-200 text-ink hover:bg-slate-50"
                      title="Edit"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(u._id)}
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
          totalItems={filteredUsers.length}
          indexOfFirst={indexOfFirst}
          indexOfLast={indexOfLast}
          onPageChange={setCurrentPage}
        />
      </div>

      <AnimatePresence>
        {showModal && (
          <UserFormModal
            editingUser={editingUser}
            formData={formData}
            onInputChange={handleInputChange}
            onCancel={handleCancel}
            onSubmit={handleSubmit}
          />
        )}
      </AnimatePresence>
    </AdminLayout>
  );
};

export default Users;
