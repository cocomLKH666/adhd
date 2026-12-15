import React, { useState, useEffect } from "react";
import {
  Plus,
  Check,
  Trash2,
  Star,
  TreePine,
  Calendar,
  X,
  Gift,
} from "lucide-react";

interface Task {
  id: string;
  text: string;
  completed: boolean;
  createdAt: string;
}

const TASKS_PER_TREE = 5;
const POINTS_PER_TASK = 10;

export default function TaskBoard() {
  const [tasks, setTasks] = useState<Task[]>(() => {
    try {
      const saved = localStorage.getItem("adhd-tasks");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [newTask, setNewTask] = useState("");
  const [points, setPoints] = useState<number>(() => {
    try {
      return parseInt(localStorage.getItem("adhd-points") || "0");
    } catch {
      return 0;
    }
  });
  const [trees, setTrees] = useState<number>(() => {
    try {
      return parseInt(localStorage.getItem("adhd-trees") || "0");
    } catch {
      return 0;
    }
  });
  const [showReward, setShowReward] = useState(false);
  const [todayCompleted, setTodayCompleted] = useState(0);
  const [showShop, setShowShop] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  const today = new Date().toISOString().split("T")[0];

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("adhd-tasks", JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem("adhd-points", points.toString());
  }, [points]);

  useEffect(() => {
    localStorage.setItem("adhd-trees", trees.toString());
  }, [trees]);

  // Count today's completed tasks
  useEffect(() => {
    const completedToday = tasks.filter(
      (t) => t.completed && t.createdAt.startsWith(today)
    ).length;
    setTodayCompleted(completedToday);
  }, [tasks, today]);

  const addTask = () => {
    if (!newTask.trim()) return;
    const task: Task = {
      id: Date.now().toString(),
      text: newTask.trim(),
      completed: false,
      createdAt: new Date().toISOString(),
    };
    setTasks([task, ...tasks]);
    setNewTask("");
  };

  const toggleTask = (id: string) => {
    setTasks((prevTasks) => {
      const targetTask = prevTasks.find((t) => t.id === id);
      if (!targetTask) return prevTasks;

      if (!targetTask.completed) {
        // Task being completed - award points
        setPoints((p) => p + POINTS_PER_TASK);

        // Check if we should plant a tree
        const completedTodayCount =
          prevTasks.filter(
            (task) => task.completed && task.createdAt.startsWith(today)
          ).length + 1;

        if (completedTodayCount % TASKS_PER_TREE === 0) {
          setTrees((t) => t + 1);
          setShowReward(true);
          setShowConfetti(true);
          setTimeout(() => setShowConfetti(false), 2000);
          setTimeout(() => setShowReward(false), 3000);
        }
      }

      return prevTasks.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      );
    });
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const clearCompleted = () => {
    setTasks(tasks.filter((t) => !t.completed));
  };

  const completedCount = tasks.filter((t) => t.completed).length;
  const pendingCount = tasks.filter((t) => !t.completed).length;
  const progress = tasks.length > 0 ? (completedCount / tasks.length) * 100 : 0;

  return (
    <div className="space-y-4">
      {/* Stats Cards */}
      <div className="grid grid-cols-3 gap-3">
        <div className="glass-card rounded-2xl p-3 text-center">
          <div className="flex items-center justify-center gap-1 mb-1">
            <Star className="w-4 h-4 text-[#FFD93D]" fill="#FFD93D" />
          </div>
          <div className="text-xl font-bold text-[#2C5F8A]">{points}</div>
          <div className="text-xs text-[#6B9DC8]">积分</div>
        </div>
        <div className="glass-card rounded-2xl p-3 text-center">
          <div className="flex items-center justify-center gap-1 mb-1">
            <TreePine className="w-4 h-4 text-[#6BCB77]" />
          </div>
          <div className="text-xl font-bold text-[#2C5F8A]">{trees}</div>
          <div className="text-xs text-[#6B9DC8]">种树</div>
        </div>
        <div className="glass-card rounded-2xl p-3 text-center">
          <div className="flex items-center justify-center gap-1 mb-1">
            <Calendar className="w-4 h-4 text-[#4A90D9]" />
          </div>
          <div className="text-xl font-bold text-[#2C5F8A]">{todayCompleted}</div>
          <div className="text-xs text-[#6B9DC8]">今日完成</div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="glass-card rounded-2xl p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-[#2C5F8A]">今日进度</span>
          <span className="text-sm text-[#6B9DC8]">
            {completedCount}/{tasks.length}
          </span>
        </div>
        <div className="h-3 bg-[#E8F4FD] rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#4A90D9] to-[#7EC8E3] rounded-full transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        {tasks.length > 0 && progress === 100 && (
          <p className="text-center text-sm text-[#6BCB77] font-medium mt-2 animate-slide-up">
            🎉 太棒了！今日任务全部完成！
          </p>
        )}
      </div>

      {/* Add Task Input */}
      <div className="glass-card rounded-2xl p-4">
        <div className="flex gap-2">
          <input
            type="text"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTask()}
            placeholder="输入今天要做的任务..."
            className="flex-1 px-4 py-3 rounded-xl bg-[#F0F8FF] border border-[#D4EDFC] text-[#2C5F8A] placeholder-[#A0C4E0] focus:outline-none focus:ring-2 focus:ring-[#4A90D9]/30 text-sm"
          />
          <button
            onClick={addTask}
            className="w-12 h-12 flex items-center justify-center rounded-xl bg-[#4A90D9] text-white shadow-lg shadow-[#4A90D9]/30 active:scale-95 transition-transform"
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Forest Display */}
      {trees > 0 && (
        <div className="glass-card rounded-2xl p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-[#2C5F8A]">🌳 我的森林</span>
            <button
              onClick={() => setShowShop(true)}
              className="text-xs text-[#4A90D9] flex items-center gap-1"
            >
              <Gift className="w-3 h-3" />
              积分商城
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {Array.from({ length: Math.min(trees, 20) }).map((_, i) => (
              <span
                key={i}
                className="text-2xl animate-bounce-in"
                style={{ animationDelay: `${i * 0.05}s` }}
              >
                🌳
              </span>
            ))}
            {trees > 20 && (
              <span className="text-sm text-[#6B9DC8] self-center">
                +{trees - 20}
              </span>
            )}
          </div>
        </div>
      )}

      {/* Task List */}
      <div className="glass-card rounded-2xl p-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-medium text-[#2C5F8A]">
            📋 任务清单
            {pendingCount > 0 && (
              <span className="ml-2 text-xs text-[#6B9DC8]">
                ({pendingCount}项待完成)
              </span>
            )}
          </h3>
          {completedCount > 0 && (
            <button
              onClick={clearCompleted}
              className="text-xs text-[#FF6B6B] hover:text-[#FF4444] transition-colors"
            >
              清除已完成
            </button>
          )}
        </div>

        {tasks.length === 0 ? (
          <div className="text-center py-8">
            <div className="text-4xl mb-2">📝</div>
            <p className="text-sm text-[#A0C4E0]">还没有任务，添加一个开始吧！</p>
          </div>
        ) : (
          <div className="space-y-2">
            {tasks.map((task) => (
              <div
                key={task.id}
                className={`flex items-center gap-3 p-3 rounded-xl transition-all duration-300 animate-slide-up ${
                  task.completed
                    ? "bg-[#F0F8FF]/50"
                    : "bg-[#F0F8FF] hover:bg-[#E8F4FD]"
                }`}
              >
                <button
                  onClick={() => toggleTask(task.id)}
                  className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all duration-200 active:scale-90 ${
                    task.completed
                      ? "bg-[#6BCB77] border-[#6BCB77]"
                      : "border-[#B0D4F1] hover:border-[#4A90D9]"
                  }`}
                >
                  {task.completed && <Check className="w-3 h-3 text-white" />}
                </button>
                <span
                  className={`flex-1 text-sm transition-all duration-300 ${
                    task.completed
                      ? "line-through text-[#A0C4E0]"
                      : "text-[#2C5F8A]"
                  }`}
                >
                  {task.text}
                </span>
                <button
                  onClick={() => deleteTask(task.id)}
                  className="text-[#FF6B6B]/50 hover:text-[#FF6B6B] transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Reward Modal */}
      {showReward && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm animate-fade-in">
          <div className="glass-card rounded-3xl p-8 mx-4 text-center animate-bounce-in">
            <div className="text-6xl mb-4 animate-float">🌳</div>
            <h3 className="text-xl font-bold text-[#2C5F8A] mb-2">
              种下了一棵树！
            </h3>
            <p className="text-sm text-[#6B9DC8]">
              太厉害了！你已完成{TASKS_PER_TREE}个任务，
              <br />
              获得一棵新树苗 🎉
            </p>
            <div className="mt-4 text-2xl font-bold text-[#FFD93D]">
              +{TASKS_PER_TREE * POINTS_PER_TASK} 积分
            </div>
          </div>
        </div>
      )}

      {/* Confetti Effect */}
      {showConfetti && (
        <div className="fixed inset-0 z-40 pointer-events-none overflow-hidden">
          {Array.from({ length: 20 }).map((_, i) => (
            <div
              key={i}
              className="absolute w-3 h-3 rounded-full animate-confetti"
              style={{
                left: `${Math.random() * 100}%`,
                backgroundColor: ["#FFD93D", "#6BCB77", "#4A90D9", "#FF6B6B"][
                  i % 4
                ],
                animationDelay: `${Math.random() * 0.5}s`,
                animationDuration: `${2 + Math.random() * 2}s`,
              }}
            />
          ))}
        </div>
      )}

      {/* Shop Modal */}
      {showShop && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/30 backdrop-blur-sm animate-fade-in"
          onClick={() => setShowShop(false)}
        >
          <div
            className="glass-card rounded-t-3xl p-6 w-full max-w-lg animate-slide-up-from-bottom"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-[#2C5F8A]">🎁 积分商城</h3>
              <button onClick={() => setShowShop(false)}>
                <X className="w-5 h-5 text-[#6B9DC8]" />
              </button>
            </div>
            <p className="text-sm text-[#6B9DC8] mb-4">
              当前积分：{points} ⭐
            </p>
            <div className="space-y-3">
              {[
                { name: "一杯咖啡", cost: 100, icon: "☕" },
                { name: "一份甜点", cost: 150, icon: "🍰" },
                { name: "游戏30分钟", cost: 200, icon: "🎮" },
                { name: "追剧1小时", cost: 250, icon: "📺" },
                { name: "小礼物", cost: 500, icon: "🎁" },
              ].map((item) => (
                <div
                  key={item.name}
                  className="flex items-center justify-between p-3 rounded-xl bg-[#F0F8FF]"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{item.icon}</span>
                    <span className="text-sm font-medium text-[#2C5F8A]">
                      {item.name}
                    </span>
                  </div>
                  <div
                    className={`text-sm font-medium ${
                      points >= item.cost ? "text-[#6BCB77]" : "text-[#A0C4E0]"
                    }`}
                  >
                    {item.cost} ⭐
                  </div>
                </div>
              ))}
            </div>
            <p className="text-xs text-[#A0C4E0] text-center mt-4">
              * 积分奖励为自我激励工具，请自行兑现奖励哦～
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
