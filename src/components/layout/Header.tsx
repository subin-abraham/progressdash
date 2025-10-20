"use client";

import React from "react";
import { Menu } from "lucide-react";

interface HeaderProps {
  onToggleSidebar: () => void;
}

const Header: React.FC<HeaderProps> = ({ onToggleSidebar }) => {
  return (
    <header className="bg-white shadow-md px-4 py-3 flex items-center justify-between sticky top-0 z-20">
      <button
        onClick={onToggleSidebar}
        className="md:hidden text-gray-700 hover:text-[#1ABC9C] transition"
      >
        <Menu className="w-6 h-6" />
      </button>
      <h1 className="text-xl font-bold text-[#2C3E50]">Dashboard</h1>
    </header>
  );
};

export default Header;
