import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckSquare, GitBranch, Sparkles } from "lucide-react";
import TaskBoard from "./components/TaskBoard";
import TaskSplitter from "./components/TaskSplitter";

type TabType = "board" | "splitter";

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>("board");

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <header className="sticky top-0 z-50 glass-card border-b border-white/30">
        <div className="max-w-lg mx-auto px-4 py-3">
          <div className="flex items-center justify-center gap-2 mb-3">
            <Sparkles className="w-5 h-5 text-[#4A90D9]" />
            <h1 className="text-lg font-bold text-[#2C5F8A]">ADHD任务助手</h1>
            <Sparkles className="w-5 h-5 text-[#4A90D9]" />
          </div>
          
          {/* Tab Navigation */}
          <div className="flex gap-2">
            <button
              onClick={() => setActiveTab("board")}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl font-medium text-sm transition-all duration-300 ${
                activeTab === "board"
                  ? "bg-[#4A90D9] text-white shadow-lg shadow-[#4A90D9]/30"
                  : "bg-white/60 text-[#4A90D9] hover:bg-white/80"
              }`}
            >
              <CheckSquare className="w-4 h-4" />
              任务打卡板
            </button>
            <button
              onClick={() => setActiveTab("splitter")}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl font-medium text-sm transition-all duration-300 ${
                activeTab === "splitter"
                  ? "bg-[#4A90D9] text-white shadow-lg shadow-[#4A90D9]/30"
                  : "bg-white/60 text-[#4A90D9] hover:bg-white/80"
              }`}
            >
              <GitBranch className="w-4 h-4" />
              任务拆分器
            </button>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-lg mx-auto px-4 pt-4">
        <AnimatePresence mode="wait">
          {activeTab === "board" ? (
            <motion.div
              key="board"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
            >
              <TaskBoard />
            </motion.div>
          ) : (
            <motion.div
              key="splitter"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <TaskSplitter />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
