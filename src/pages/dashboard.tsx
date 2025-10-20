"use client";

import React, { useState } from "react";
import { LayoutDashboard, ListTodo, BarChart3, LogOut } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { signOut } from "firebase/auth";
import { auth } from "@/firebase/config";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const router = useRouter();

  const handleLogout = async () => {
    await signOut(auth);
    router.push("/login");
  };

  const tabs = [
    { id: "dashboard", name: "Dashboard", icon: <LayoutDashboard size={20} /> },
    { id: "topics", name: "Topics", icon: <ListTodo size={20} /> },
    { id: "progress", name: "Progress", icon: <BarChart3 size={20} /> },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case "topics":
        return (
          <motion.div
            key="topics"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="p-4"
          >
            <h2 className="text-lg font-semibold mb-3 text-gray-800">📚 Topics</h2>
            <p className="text-gray-600">
              Here you’ll see your study topics and progress.
            </p>
          </motion.div>
        );

      case "progress":
        return (
          <motion.div
            key="progress"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="p-4"
          >
            <h2 className="text-lg font-semibold mb-3 text-gray-800">📈 Progress</h2>
            <p className="text-gray-600">
              You’ll be able to view charts showing your learning progress here.
            </p>
          </motion.div>
        );

      default:
        return (
          <motion.div
            key="dashboard"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="p-4"
          >
            <h2 className="text-lg font-semibold mb-3 text-gray-800">👋 Welcome Back</h2>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white rounded-xl shadow p-4 text-center">
                <p className="font-medium text-gray-800">Total Topics</p>
                <h3 className="text-2xl font-bold text-emerald-600 mt-2">12</h3>
              </div>
              <div className="bg-white rounded-xl shadow p-4 text-center">
                <p className="font-medium text-gray-800">Completed</p>
                <h3 className="text-2xl font-bold text-emerald-600 mt-2">5</h3>
              </div>
              <div className="bg-white rounded-xl shadow p-4 text-center">
                <p className="font-medium text-gray-800">Pending</p>
                <h3 className="text-2xl font-bold text-emerald-600 mt-2">7</h3>
              </div>
            </div>
          </motion.div>
        );
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 relative">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 bg-white shadow-sm p-4 flex justify-between items-center z-10">
        <h1 className="text-lg font-bold text-emerald-600">Task Tracker</h1>
        <button
          onClick={handleLogout}
          className="text-gray-500 hover:text-red-500 transition"
        >
          <LogOut size={20} />
        </button>
      </header>

      {/* Main Content */}
      <main className="flex-1 mt-16 mb-20">
        <AnimatePresence mode="wait">{renderContent()}</AnimatePresence>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-3 left-0 right-0 flex justify-center z-20">
        <div className="bg-white border shadow-md flex justify-between items-center w-[90%] max-w-md rounded-full px-4 py-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`
                flex flex-col items-center justify-center gap-1 px-3 py-1 text-sm transition-all duration-200
                ${activeTab === tab.id ? "text-emerald-600 font-medium" : "text-gray-500"}
              `}
            >
              <motion.div
                animate={{
                  scale: activeTab === tab.id ? 1.2 : 1,
                  y: activeTab === tab.id ? -2 : 0,
                }}
                transition={{ type: "spring", stiffness: 300, damping: 15 }}
              >
                {tab.icon}
              </motion.div>
              <span className="text-xs">{tab.name}</span>
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
}
