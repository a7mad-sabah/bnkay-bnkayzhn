import React from "react";
import { Facebook, Instagram, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-black text-gray-300 mt-10">
      <div className="max-w-6xl mx-auto px-4 py-10 flex flex-col gap-6 items-center">
        {/* Brand */}
        <h2 className="text-2xl font-bold text-white tracking-wide">
         بنکەی ژیــــن
        </h2>

        {/* Copyright */}
        <p className="text-xs text-gray-500">
          © {new Date().getFullYear()} Bnkai Zhin — All rights reserved
        </p>
      </div>
    </footer>
  );
};

export default Footer;
