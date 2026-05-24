// src/Components/Navbar.jsx
import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "../AuthContext";
import { FaUser, FaHeart } from "react-icons/fa";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import CartIcon from "./CartIcon";
import { SITE, NAV_LINKS } from "../config/site";

const menuPanel = {
  closed: {
    opacity: 0,
    height: 0,
    transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
  },
  open: {
    opacity: 1,
    height: "auto",
    transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
  },
};

const menuList = {
  open: {
    transition: { staggerChildren: 0.07, delayChildren: 0.06 },
  },
  closed: {},
};

const menuItem = {
  closed: { opacity: 0, x: -16 },
  open: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
  },
};

function MobileNavRow({ children, className = "" }) {
  return (
    <motion.div variants={menuItem} className={className}>
      {children}
    </motion.div>
  );
}

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  // Add scroll effect
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Add navigation function for wishlist
  const handleWishlistClick = () => {
    navigate("/wishlist");
  };

  const handleLogout = () => {
    logout();
    toast.success("Logged Out Successfully!", {
      position: "top-right",
      autoClose: 2000, // Slightly longer duration for readability
      hideProgressBar: false, // Keep the progress bar for a polished feel
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      className: "maxpower-toast", // Custom class for additional styling
      style: {
        background: "linear-gradient(135deg, #4a3728, #6b3d3d)",
        color: "#FFFFFF", // White text for contrast
        borderRadius: "12px", // Softer, modern rounded corners
        padding: "12px 20px", // More spacious padding
        boxShadow: "0 4px 15px rgba(0, 0, 0, 0.15)", // Subtle, elevated shadow
        fontFamily: "inherit", // Inherit font from your site (or specify one)
        fontSize: "16px", // Slightly larger for readability
        fontWeight: "500", // Medium weight for a clean look
      },
      progressStyle: {
        background: "rgba(255, 255, 255, 0.3)", // White with transparency for a sleek progress bar
        height: "4px", // Thinner, modern progress bar
        borderRadius: "4px", // Rounded edges
      },
      icon: () => (
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M10 0C4.48 0 0 4.48 0 10s4.48 10 10 10 10-4.48 10-10S15.52 0 10 0zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-11.59L5.41 10 4 8.59 6.59 6 4 3.41 5.41 2 9 5.59 12.59 2 14 3.41 11.41 6 14 8.59 12.59 10 9 6.41z"
            fill="#FFFFFF"
          />
        </svg>
      ), // Custom logout icon
    });
  };

  return (
    <nav
      className={`transition-all duration-300 sticky top-0 z-50 ${
        scrolled
          ? "bg-cream text-ink shadow-md border-b border-parchment"
          : "bg-brand text-cream"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link to="/" className="flex items-center">
              <span
                className={`text-2xl font-extrabold ${
                  scrolled ? "text-brand" : "text-white"
                }`}
              >
                {SITE.namePrimary}
                <span className={scrolled ? "text-muted" : "text-white/90"}>
                  {SITE.nameAccent}
                </span>
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:block">
            <div className="ml-10 flex items-center space-x-1">
              {NAV_LINKS.map((item, index) => (
                  <Link
                    key={index}
                    to={item.to}
                    className={`px-4 py-2 mx-1 text-sm font-medium rounded-full transition-all duration-200 ${
                      scrolled
                        ? "hover:bg-brand/10 hover:text-brand"
                        : "hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
            </div>
          </div>

          {/* Desktop Auth Actions */}
          <div className="hidden lg:flex items-center space-x-3">
            {isAuthenticated ? (
              <>
                <Link to="/userprofile">
                  <div
                    className={`rounded-full p-2 ${
                      scrolled ? "hover:bg-brand/10" : "hover:bg-white/10"
                    }`}
                  >
                    <FaUser
                      className={`text-xl cursor-pointer ${
                        scrolled ? "text-brand" : "text-white"
                      }`}
                    />
                  </div>
                </Link>
                <Link to="/cart">
                  <div
                    className={`rounded-full p-2 ${
                      scrolled ? "hover:bg-brand/10" : "hover:bg-white/10"
                    }`}
                  >
                    <CartIcon />
                  </div>
                </Link>
                <div
                  onClick={handleWishlistClick}
                  className={`rounded-full p-2 cursor-pointer ${
                    scrolled ? "hover:bg-brand/10" : "hover:bg-white/10"
                  }`}
                >
                  <FaHeart
                    className={`text-xl ${
                      scrolled ? "text-brand" : "text-white"
                    }`}
                  />
                </div>
                <button
                  onClick={handleLogout}
                  className="bg-accent hover:bg-brand-dark px-4 py-2 rounded-full text-white text-sm font-medium transition-colors duration-200"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className={`px-5 py-2 rounded-full text-sm font-medium transition-colors duration-200 ${
                    scrolled
                      ? "bg-brand text-white hover:bg-brand-dark"
                      : "bg-white text-brand hover:bg-white/90"
                  }`}
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className={`px-5 py-2 rounded-full text-sm font-medium transition-colors duration-200 ${
                    scrolled
                      ? "border border-brand text-brand hover:bg-brand hover:text-white"
                      : "border border-white hover:bg-white hover:text-brand"
                  }`}
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden flex items-center">
            <button
              type="button"
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
              className={`rounded-md p-2 ${
                scrolled
                  ? "text-brand hover:bg-brand/10"
                  : "text-white hover:bg-white/10"
              } focus:outline-none`}
              onClick={() => setIsOpen(!isOpen)}
            >
              <div className="relative w-6 h-5">
                <motion.span
                  className="absolute left-0 top-0 block h-0.5 w-6 rounded-full bg-current"
                  animate={
                    isOpen
                      ? { rotate: 45, y: 9, transition: { duration: 0.25 } }
                      : { rotate: 0, y: 0, transition: { duration: 0.25 } }
                  }
                />
                <motion.span
                  className="absolute left-0 top-[9px] block h-0.5 w-6 rounded-full bg-current"
                  animate={
                    isOpen
                      ? { opacity: 0, scaleX: 0, transition: { duration: 0.2 } }
                      : { opacity: 1, scaleX: 1, transition: { duration: 0.2 } }
                  }
                />
                <motion.span
                  className="absolute left-0 bottom-0 block h-0.5 w-6 rounded-full bg-current"
                  animate={
                    isOpen
                      ? { rotate: -45, y: -9, transition: { duration: 0.25 } }
                      : { rotate: 0, y: 0, transition: { duration: 0.25 } }
                  }
                />
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="mobile-menu"
            initial="closed"
            animate="open"
            exit="closed"
            variants={menuPanel}
            className={`lg:hidden overflow-hidden ${
              scrolled ? "bg-cream text-ink border-t border-parchment" : "bg-brand text-cream"
            }`}
          >
            <motion.div
              className="px-4 pt-3 pb-6 space-y-1"
              variants={menuList}
              initial="closed"
              animate="open"
              exit="closed"
            >
              {NAV_LINKS.map((item, index) => (
                <MobileNavRow key={index}>
                  <Link
                    to={item.to}
                    className={`block px-3 py-3 text-base font-medium rounded-lg transition-colors ${
                      scrolled
                        ? "text-ink hover:bg-brand/10"
                        : "text-cream hover:bg-white/10"
                    }`}
                    onClick={() => setIsOpen(false)}
                  >
                    {item.label}
                  </Link>
                </MobileNavRow>
              ))}

                {isAuthenticated ? (
                  <>
                    <MobileNavRow>
                      <Link
                        to="/userprofile"
                        className={`flex items-center gap-3 px-3 py-3 mt-3 pt-4 border-t rounded-lg transition-colors ${
                          scrolled ? "border-parchment" : "border-cream/25"
                        } ${
                          scrolled
                            ? "text-ink hover:bg-brand/10"
                            : "text-cream hover:bg-white/10"
                        }`}
                        onClick={() => setIsOpen(false)}
                      >
                        <span className="w-6 h-6 flex items-center justify-center shrink-0">
                          <FaUser className="w-5 h-5" />
                        </span>
                        <span className="text-base font-medium">My Account</span>
                      </Link>
                    </MobileNavRow>

                    <MobileNavRow>
                      <Link
                        to="/cart"
                        className={`flex items-center gap-3 px-3 py-3 rounded-lg transition-colors ${
                          scrolled
                            ? "text-ink hover:bg-brand/10"
                            : "text-cream hover:bg-white/10"
                        }`}
                        onClick={() => setIsOpen(false)}
                      >
                        <span className="w-6 h-6 flex items-center justify-center shrink-0">
                          <CartIcon
                            className="w-5 h-5"
                            badgeClassName="bg-burgundy"
                          />
                        </span>
                        <span className="text-base font-medium">Shopping bag</span>
                      </Link>
                    </MobileNavRow>

                    <MobileNavRow>
                      <button
                        type="button"
                        className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg transition-colors text-left ${
                          scrolled
                            ? "text-ink hover:bg-brand/10"
                            : "text-cream hover:bg-white/10"
                        }`}
                        onClick={() => {
                          handleWishlistClick();
                          setIsOpen(false);
                        }}
                      >
                        <span className="w-6 h-6 flex items-center justify-center shrink-0">
                          <FaHeart className="w-5 h-5" />
                        </span>
                        <span className="text-base font-medium">Wishlist</span>
                      </button>
                    </MobileNavRow>

                    <MobileNavRow>
                      <button
                        type="button"
                        onClick={() => {
                          handleLogout();
                          setIsOpen(false);
                        }}
                        className={`mt-4 w-full py-3.5 text-sm uppercase tracking-[0.2em] font-medium transition-colors ${
                          scrolled
                            ? "border-2 border-burgundy text-burgundy hover:bg-burgundy hover:text-cream"
                            : "border-2 border-cream/90 text-cream bg-burgundy/40 hover:bg-burgundy hover:border-burgundy"
                        }`}
                      >
                        Logout
                      </button>
                    </MobileNavRow>
                  </>
                ) : (
                  <>
                    <MobileNavRow>
                      <Link
                        to="/login"
                        className={`block w-full py-3.5 mt-3 pt-4 border-t text-center text-sm uppercase tracking-[0.2em] font-medium transition-colors ${
                          scrolled ? "border-parchment" : "border-cream/25"
                        } ${
                          scrolled
                            ? "bg-brand text-cream hover:bg-brand-dark"
                            : "bg-cream text-brand hover:bg-cream/90"
                        }`}
                        onClick={() => setIsOpen(false)}
                      >
                        Login
                      </Link>
                    </MobileNavRow>
                    <MobileNavRow>
                      <Link
                        to="/signup"
                        className={`block w-full py-3.5 text-center text-sm uppercase tracking-[0.2em] font-medium border-2 transition-colors ${
                          scrolled
                            ? "border-brand text-brand hover:bg-brand hover:text-cream"
                            : "border-cream text-cream hover:bg-cream hover:text-brand"
                        }`}
                        onClick={() => setIsOpen(false)}
                      >
                        Sign Up
                      </Link>
                    </MobileNavRow>
                  </>
                )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
