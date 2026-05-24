import React from "react";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";
import { Link } from "react-router-dom";
import { SITE, FOOTER_SHOP_LINKS } from "../config/site";

const footerLinks = [
  {
    title: "Shop",
    links: FOOTER_SHOP_LINKS,
  },
  {
    title: "Discover",
    links: [
      { name: "Collections", to: "/collections" },
      { name: "Contact", to: "/contact" },
      { name: "Shop All", to: "/products" },
    ],
  },
  {
    title: "Support",
    links: [
      { name: "FAQ", to: "/contact" },
      { name: "Shipping & Returns", to: "/contact" },
      { name: "Contact Us", to: "/contact" },
      { name: "Terms & Conditions", to: "/terms-and-conditions" },
      { name: "Privacy Policy", to: "/privacy-policy" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative pt-16 pb-12 overflow-hidden">
      {/* Dark gray background */}
      <div className="absolute inset-0 bg-gradient-to-br from-ink via-brand-dark to-ink"></div>

      {/* Main content */}
      <div className="container relative mx-auto px-4">
        {/* Top section with brand and columns */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-x-8 gap-y-12">
          {/* Brand column */}
          <div className="space-y-4">
            <h3 className="text-2xl font-extrabold">
              <span className="text-accent-light">{SITE.namePrimary}</span>
              <span className="text-cream">{SITE.nameAccent}</span>
            </h3>
            <p className="text-gray-300">{SITE.description}</p>
            <div className="flex space-x-3 pt-3">
              {[FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn].map(
                (Icon, index) => (
                  <a
                    key={index}
                    href="#"
                    className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent hover:text-ink transition-all duration-300 text-cream/90"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                )
              )}
            </div>
          </div>

          {/* Links columns */}
          {footerLinks.map((column, index) => (
            <div key={index}>
              <h4 className="text-lg font-semibold mb-5 text-white">{column.title}</h4>
              <ul className="space-y-3">
                {column.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <Link
                      to={link.to}
                      className="text-gray-400 hover:text-accent-light transition-colors flex items-center group"
                    >
                      <span className="w-0 group-hover:w-2 h-1 bg-accent-light rounded-full mr-0 group-hover:mr-2 transition-all duration-300"></span>
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom copyright section */}
        <div className="mt-12 pt-8 border-t border-gray-600 text-center text-gray-400">
          <p className="mb-2">
            © {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
          <p>Connecting quality products with discerning customers</p>
        </div>
      </div>
    </footer>
  );
}
