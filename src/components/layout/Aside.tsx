"use client";

import React from "react";
import { useRouter } from "next/router";
import {
  LayoutDashboard,
  FolderKanban,
  ListTodo,
  BarChart3,
  LogOut,
} from "lucide-react";
import clsx from "clsx";

const menuItems = [
  { name: "Overview", path: "/dashboard", icon: LayoutDashboard },
  { name: "Projects", path: "/dashboard/projects", icon: FolderKanban },
  { name: "Tasks", path: "/dashboard/tasks", icon: ListTodo },
  { name: "Reports", path: "/dashboard/reports", icon: BarChart3 },
];

const Aside: React.FC = () => {
  const router = useRouter();

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 bg-white border-r border-gray-200 p-4 fixed top-0 left-0 h-full z-10">
        <nav className="mt-8 space-y-2">
          {menuItems.map((item) => {
            const isActive = router.pathname === item.path;
            const Icon = item.icon;
            return (
              <button
                key={item.name}
                onClick={() => router.push(item.path)}
                className={clsx(
                  "flex items-center gap-3 w-full text-left px-4 py-2 rounded-xl transition",
                  isActive
                    ? "bg-[#1ABC9C]/10 text-[#1ABC9C] font-medium"
                    : "text-gray-600 hover:bg-gray-100 hover:text-[#2C3E50]"
                )}
              >
                <Icon className="w-5 h-5" />
                {item.name}
              </button>
            );
          })}
        </nav>

        <div className="mt-auto px-4 py-2 text-sm text-gray-500 border-t border-gray-100 flex items-center gap-2 cursor-pointer">
          <LogOut className="w-4 h-4" /> Logout
        </div>
      </aside>

      {/* Mobile Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 w-full bg-white border-t border-gray-200 flex justify-around py-2 md:hidden">
        {menuItems.map((item) => {
          const isActive = router.pathname === item.path;
          const Icon = item.icon;
          return (
            <button
              key={item.name}
              onClick={() => router.push(item.path)}
              className={clsx(
                "flex flex-col items-center text-xs",
                isActive ? "text-[#1ABC9C]" : "text-gray-500"
              )}
            >
              <Icon className="w-5 h-5 mb-1" />
              {item.name}
            </button>
          );
        })}
      </nav>
    </>
  );
};

export default Aside;
