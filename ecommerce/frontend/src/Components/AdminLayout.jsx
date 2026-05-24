import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../AuthContext";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  Users,
  Package,
  ShoppingBag,
  MessageSquare,
  Menu,
  X,
  LogOut,
  ExternalLink,
} from "lucide-react";
import { SITE } from "../config/site";

const menuItems = [
  { title: "Dashboard", path: "/admin", icon: LayoutDashboard },
  { title: "Users", path: "/admin/users", icon: Users },
  { title: "Products", path: "/admin/products", icon: Package },
  { title: "Orders", path: "/admin/orders", icon: ShoppingBag },
  { title: "Messages", path: "/admin/messages", icon: MessageSquare },
];

function NavLink({ item, active, onNavigate }) {
  const Icon = item.icon;
  return (
    <Link
      to={item.path}
      onClick={onNavigate}
      className={`flex items-center gap-3 px-4 py-3 text-sm font-medium transition-colors ${
        active
          ? "bg-cream/10 text-cream border-l-2 border-accent"
          : "text-cream/70 hover:bg-cream/5 hover:text-cream border-l-2 border-transparent"
      }`}
    >
      <Icon className="w-5 h-5 shrink-0" strokeWidth={1.5} />
      {item.title}
    </Link>
  );
}

function SidebarContent({ location, user, onNavigate, onLogout }) {
  return (
    <>
      <div className="px-5 py-6 border-b border-cream/10">
        <p className="font-display text-xl text-cream tracking-tight">
          {SITE.name}
        </p>
        <p className="text-[10px] uppercase tracking-[0.25em] text-cream/50 mt-1">
          Admin console
        </p>
        {user?.email && (
          <p className="text-xs text-cream/60 mt-3 truncate">{user.email}</p>
        )}
      </div>

      <nav className="py-4 flex-1">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            item={item}
            active={
              item.path === "/admin"
                ? location.pathname === "/admin"
                : location.pathname.startsWith(item.path)
            }
            onNavigate={onNavigate}
          />
        ))}
      </nav>

      <div className="p-4 border-t border-cream/10 space-y-2">
        <Link
          to="/"
          className="flex items-center gap-2 px-4 py-2.5 text-xs uppercase tracking-[0.15em] text-cream/60 hover:text-cream transition-colors"
        >
          <ExternalLink className="w-4 h-4" />
          View storefront
        </Link>
        <button
          type="button"
          onClick={onLogout}
          className="w-full flex items-center gap-2 px-4 py-2.5 text-xs uppercase tracking-[0.15em] text-cream/80 hover:bg-burgundy/30 border border-cream/15 transition-colors"
        >
          <LogOut className="w-4 h-4" />
          Sign out
        </button>
      </div>
    </>
  );
}

const AdminLayout = ({ children }) => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-slate-100 flex">
      {/* Mobile header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 h-14 bg-ink border-b border-cream/10 z-30 flex items-center justify-between px-4">
        <button
          type="button"
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="p-2 text-cream/80 hover:text-cream"
          aria-label="Toggle menu"
        >
          {isSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
        <span className="font-display text-lg text-cream">{SITE.name}</span>
        <span className="w-9" />
      </div>

      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSidebarOpen(false)}
            className="fixed inset-0 bg-ink/60 z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Mobile sidebar */}
      <motion.aside
        initial={false}
        animate={{ x: isSidebarOpen ? 0 : -280 }}
        className="fixed inset-y-0 left-0 w-[280px] bg-ink z-50 flex flex-col lg:hidden"
      >
        <SidebarContent
          location={location}
          user={user}
          onNavigate={() => setIsSidebarOpen(false)}
          onLogout={handleLogout}
        />
      </motion.aside>

      {/* Desktop sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 bg-ink shrink-0">
        <SidebarContent
          location={location}
          user={user}
          onNavigate={() => {}}
          onLogout={handleLogout}
        />
      </aside>

      <main className="flex-1 lg:ml-64 min-h-screen pt-14 lg:pt-0">
        <div className="p-4 sm:p-6 lg:p-8 max-w-[1600px] mx-auto">{children}</div>
      </main>
    </div>
  );
};

export default AdminLayout;
