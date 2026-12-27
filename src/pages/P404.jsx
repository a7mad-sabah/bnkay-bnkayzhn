import React from 'react'
import { Link } from "react-router-dom";
import { BASE_URL } from "../config/api";

const P404 = () => {
  return (
    <div className="mt-10">
      <div className="flex flex-col items-center justify-center text-sm max-md:px-4">
        <div className="flex items-center gap-4 mt-6">
          <Link
            className="bg-gray-800 hover:bg-black px-7 py-2.5 text-white
          rounded-md active:scale-95 transition-all"
            to="/"
          >
            {" "}
گەڕانەوە بۆ پەیجی سەرەکی           </Link>
   
        </div>
      </div>
    </div>
  );



}




export default P404



