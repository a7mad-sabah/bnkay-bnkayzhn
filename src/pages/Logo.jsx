import React from "react";
import logo from "../assets/logo.png";
import { useNavigate } from "react-router-dom";
import { BASE_URL } from "../config/api";

const Logo = () => {
  const navigate = useNavigate();

  const goHome = () => {
    navigate("/"); // دەچێتە لاپەڕەی سەرەکی
  };

  return (
    <div className="flex flex-col justify-center items-center pt-8 space-y-2">
      <button onClick={goHome}>
        <img
          src={logo}
          alt="Logo"
          className="w-22 h-22 cursor-pointer hover:scale-105 transition-transform duration-300"
        />
      </button>
      {/* <p className="text-xs text-slate-500 font-medium tracking-wide">
        ژین – بنکەی زانست و فێرکاری
      </p> */}
      <p className="text-xs text-white font-medium tracking-wide">
بنکەی بەڵگاندن و لێکۆڵینەوەی ژین       </p>
    </div>
  );
};

export default Logo;
