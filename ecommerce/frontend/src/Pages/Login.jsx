import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../AuthContext";
import Swal from "sweetalert2";
import { Eye, EyeOff } from "lucide-react";
import { API_ENDPOINTS } from "../config/api";
import AuthPageLayout, { AUTH_INPUT, AUTH_LABEL, SWAL_BOUTIQUE } from "../Components/AuthPageLayout";

const PANEL_FEATURES = [
  "Curated silk ties and full-grain leather bags",
  "Track orders and save pieces to your wishlist",
  "Styling notes and member offers from the boutique",
];

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        API_ENDPOINTS.LOGIN,
        { email, password },
        { withCredentials: true }
      );

      if (!response.data?.data?.token) {
        throw new Error("No token received from server");
      }

      const { token } = response.data.data;
      const userData = await login(token);

      if (!userData) {
        throw new Error("Failed to get user data");
      }

      await Swal.fire({
        icon: "success",
        title: "Welcome back",
        text: "You are signed in.",
        timer: 1500,
        showConfirmButton: false,
        ...SWAL_BOUTIQUE,
      });

      navigate(userData.role === "admin" ? "/admin" : "/");
    } catch (error) {
      const errorMessage =
        error.response?.data?.message ||
        error.message ||
        "Something went wrong. Please try again.";

      Swal.fire({
        icon: "error",
        title: "Sign in failed",
        text: errorMessage,
        ...SWAL_BOUTIQUE,
      });
    }
  };

  return (
    <AuthPageLayout
      compact
      title="Welcome back"
      subtitle="Sign in to access your bag, wishlist, and order history."
      panelHeadline="Return to the edit"
      panelSubhead="Your account keeps favourites, orders, and checkout details in one place — like a regular at the boutique."
      panelFeatures={PANEL_FEATURES}
      footer={
        <p className="text-center text-sm text-muted-dark">
          New here?{" "}
          <Link
            to="/signup"
            className="font-medium text-brand border-b border-brand/30 hover:text-brand-dark transition-colors"
          >
            Create an account
          </Link>
        </p>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-3.5">
        <div>
          <label htmlFor="email" className={AUTH_LABEL}>
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            className={AUTH_INPUT}
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div>
          <label htmlFor="password" className={AUTH_LABEL}>
            Password
          </label>
          <div className="relative">
            <input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              required
              className={`${AUTH_INPUT} pr-11`}
              placeholder="Your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-dark hover:text-ink p-1"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 text-sm">
          <label className="flex items-center gap-2 text-muted-dark cursor-pointer">
            <input
              type="checkbox"
              className="h-4 w-4 border-parchment text-brand focus:ring-accent"
            />
            <span className="text-xs">Remember me</span>
          </label>
          <span className="text-xs text-muted-dark">Forgot password? Contact us</span>
        </div>

        <button
          type="submit"
          className="w-full bg-ink text-cream py-3.5 text-xs uppercase tracking-[0.2em] font-medium hover:bg-brand-dark transition-colors"
        >
          Sign in
        </button>
      </form>
    </AuthPageLayout>
  );
}

export default Login;
