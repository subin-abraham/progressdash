"use client";

import React from "react";

const Footer: React.FC = () => {
  return (
    <footer className="w-full py-4 bg-white/70 backdrop-blur-md border-t border-gray-200 text-center text-sm text-gray-600">
      <p>
        © {new Date().getFullYear()} <span className="font-semibold text-[#2C3E50]">Progress Dash</span>. 
        All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;
