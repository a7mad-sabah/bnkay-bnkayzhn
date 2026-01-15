import React from "react";
import { Facebook, Instagram, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-black text-gray-300 mt-10">
      <div className="max-w-6xl mx-auto px-4 py-10 flex flex-col gap-6 items-center">
        {/* Brand */}
        <h2 className="text-2xl font-bold text-white tracking-wide">
          Bnkai Zhin
        </h2>

        {/* Links */}
        <div className="flex gap-6 text-sm">
          <a href="/" className="hover:text-white transition">
            سەرەکی
          </a>
          <a href="/about" className="hover:text-white transition">
            دەربارە
          </a>
          <a href="/contact" className="hover:text-white transition">
            پەیوەندی
          </a>
        </div>

        {/* Social Icons */}
        <div className="flex gap-4">
          <a href="#" className="hover:text-white transition">
            <Facebook size={20} />
          </a>
          <a href="#" className="hover:text-white transition">
            <Instagram size={20} />
          </a>
          <a
            href="mailto:info@bnkaizhin.com"
            className="hover:text-white transition"
          >
            <Mail size={20} />
          </a>
        </div>

        {/* Copyright */}
        <p className="text-xs text-gray-500">
          © {new Date().getFullYear()} Bnkai Zhin — All rights reserved
        </p>
      </div>
    </footer>
  );
};

export default Footer;
