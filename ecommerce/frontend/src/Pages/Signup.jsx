import React, { useState } from "react";
import axios from "axios";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import Swal from "sweetalert2";
import { Link, useNavigate } from "react-router-dom";
import { API_ENDPOINTS } from "../config/api";
import UserAvatar from "../Components/UserAvatar";
import AuthPageLayout, { AUTH_INPUT, AUTH_LABEL, SWAL_BOUTIQUE } from "../Components/AuthPageLayout";

const PANEL_FEATURES = [
  "Wishlist and order history for ties and bags",
  "Early word on new collections and restocks",
  "Faster checkout with saved details",
];

function Signup() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phoneNumber: "",
    address: "",
    password: "",
    retypePassword: "",
  });
  const [image, setImage] = useState(null);
  const [previewImage, setPreviewImage] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validateStep1 = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.name.trim()) {
      setError("Please enter your full name.");
      return false;
    }
    if (!emailRegex.test(formData.email)) {
      setError("Invalid email format.");
      return false;
    }
    const phoneRegex = /^(\+962|0)(7[0-9]{8})$/;
    if (!phoneRegex.test(formData.phoneNumber)) {
      setError("Use a valid Jordanian number (e.g. +9627XXXXXXXX).");
      return false;
    }
    if (!formData.address.trim()) {
      setError("Please enter your address.");
      return false;
    }
    return true;
  };

  const validateStep2 = () => {
    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return false;
    }
    if (formData.password !== formData.retypePassword) {
      setError("Passwords do not match.");
      return false;
    }
    return true;
  };

  const nextStep = () => {
    setError("");
    if (validateStep1()) setStep(2);
  };

  const prevStep = () => {
    setStep(1);
    setError("");
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      const reader = new FileReader();
      reader.onloadend = () => setPreviewImage(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (step === 1) {
      nextStep();
      return;
    }

    if (!validateStep2()) return;

    setLoading(true);

    const formDataToSend = new FormData();
    formDataToSend.append("name", formData.name);
    formDataToSend.append("email", formData.email);
    formDataToSend.append("password", formData.password);
    formDataToSend.append("phoneNumber", formData.phoneNumber);
    formDataToSend.append("address", formData.address);
    if (image) formDataToSend.append("image", image);

    try {
      await axios.post(API_ENDPOINTS.REGISTER, formDataToSend, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      await Swal.fire({
        icon: "success",
        title: "Welcome to ThreadLine",
        text: "Your account has been created. Please sign in.",
        confirmButtonText: "Sign in",
        ...SWAL_BOUTIQUE,
      });
      navigate("/login");
    } catch (err) {
      const msg = err.response?.data?.message || "Signup failed. Please try again.";
      setError(msg);
      Swal.fire({
        icon: "error",
        title: "Could not create account",
        text: msg,
        ...SWAL_BOUTIQUE,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthPageLayout
      title={step === 1 ? "Create your account" : "Almost there"}
      subtitle={
        step === 1
          ? "Your details for delivery across Jordan."
          : "Password and optional profile photo."
      }
      panelHeadline="Join the boutique"
      panelSubhead="Create a free account to save favourites, track orders, and hear about new ties and bags first."
      panelFeatures={PANEL_FEATURES}
      allowScroll={step === 2}
      compact
      footer={
        <p className="text-center text-sm text-muted-dark">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-medium text-brand border-b border-brand/30 hover:text-brand-dark transition-colors"
          >
            Sign in
          </Link>
        </p>
      }
    >
      <div className="flex items-center justify-center gap-2 mb-4">
        <div
          className={`h-1.5 w-12 transition-colors ${step >= 1 ? "bg-brand" : "bg-parchment"}`}
        />
        <div
          className={`h-1.5 w-12 transition-colors ${step >= 2 ? "bg-brand" : "bg-parchment"}`}
        />
      </div>

      {error && (
        <div className="mb-4 border border-burgundy/30 bg-burgundy/5 text-burgundy px-4 py-3 text-sm">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-3">
        {step === 1 ? (
          <>
            <div>
              <label htmlFor="name" className={AUTH_LABEL}>
                Full name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                className={AUTH_INPUT}
                placeholder="Your name"
                value={formData.name}
                onChange={handleChange}
              />
            </div>
            <div>
              <label htmlFor="email" className={AUTH_LABEL}>
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                className={AUTH_INPUT}
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
              />
            </div>
            <div>
              <label htmlFor="phoneNumber" className={AUTH_LABEL}>
                Phone
              </label>
              <input
                id="phoneNumber"
                name="phoneNumber"
                type="tel"
                required
                className={AUTH_INPUT}
                placeholder="+962 7 …"
                value={formData.phoneNumber}
                onChange={handleChange}
              />
            </div>
            <div>
              <label htmlFor="address" className={AUTH_LABEL}>
                Address
              </label>
              <input
                id="address"
                name="address"
                type="text"
                required
                className={AUTH_INPUT}
                placeholder="City, street, building"
                value={formData.address}
                onChange={handleChange}
              />
            </div>
            <button
              type="button"
              onClick={nextStep}
              className="w-full bg-ink text-cream py-3.5 text-xs uppercase tracking-[0.2em] font-medium hover:bg-brand-dark transition-colors mt-2"
            >
              Continue
            </button>
          </>
        ) : (
          <>
            <div>
              <label htmlFor="password" className={AUTH_LABEL}>
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  required
                  className={`${AUTH_INPUT} pr-11`}
                  placeholder="At least 6 characters"
                  value={formData.password}
                  onChange={handleChange}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-dark hover:text-ink"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? (
                    <FaEyeSlash className="w-4 h-4" />
                  ) : (
                    <FaEye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>
            <div>
              <label htmlFor="retypePassword" className={AUTH_LABEL}>
                Confirm password
              </label>
              <input
                id="retypePassword"
                name="retypePassword"
                type={showPassword ? "text" : "password"}
                required
                className={AUTH_INPUT}
                placeholder="Repeat password"
                value={formData.retypePassword}
                onChange={handleChange}
              />
            </div>
            <div>
              <label className={AUTH_LABEL}>Profile photo (optional)</label>
              <div
                className={`border border-dashed p-4 cursor-pointer transition-colors ${
                  previewImage
                    ? "border-brand/50 bg-brand/5"
                    : "border-parchment hover:border-brand/40"
                }`}
                onClick={() => document.getElementById("image").click()}
              >
                <div className="flex items-center gap-4">
                  {previewImage ? (
                    <img
                      src={previewImage}
                      alt=""
                      className="h-14 w-14 object-cover shrink-0"
                    />
                  ) : (
                    <UserAvatar
                      name={formData.name || "Guest"}
                      image={null}
                      size="lg"
                      className="h-14 w-14 shrink-0"
                    />
                  )}
                  <p className="text-sm text-muted-dark">
                    {previewImage ? "Tap to change image" : "Tap to upload a photo"}
                  </p>
                </div>
                <input
                  id="image"
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                />
              </div>
            </div>
            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={prevStep}
                className="flex-1 border border-parchment text-ink py-3.5 text-xs uppercase tracking-[0.15em] hover:bg-parchment/80 transition-colors"
              >
                Back
              </button>
              <button
                type="submit"
                disabled={loading}
                className="flex-1 bg-ink text-cream py-3.5 text-xs uppercase tracking-[0.15em] font-medium hover:bg-brand-dark transition-colors disabled:opacity-60"
              >
                {loading ? "Creating…" : "Create account"}
              </button>
            </div>
          </>
        )}
      </form>
    </AuthPageLayout>
  );
}

export default Signup;
