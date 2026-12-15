import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Scissors,
  Check,
  RotateCcw,
  Sparkles,
  ChevronRight,
  Copy,
  ArrowRight,
} from "lucide-react";

interface SubTask {
  id: string;
  text: string;
  completed: boolean;
  estimatedMinutes: number;
}

interface SplitResult {
  originalTask: string;
  subtasks: SubTask[];
}

// 任务拆分规则库
const splitRules: Record<string, string[]> = {
  写: [
    "明确写作主题和目的",
    "收集相关素材和参考资料",
    "列出文章大纲（3-5个要点）",
    "撰写第一部分/段落",
    "撰写第二部分/段落",
    "撰写第三部分/段落",
    "通读全文，检查逻辑连贯性",
    "修改错别字和语法",
    "最终润色和排版",
  ],
  论文: [
    "确定论文选题方向",
    "查找并阅读5篇相关文献",
    "整理文献笔记和关键观点",
    "撰写论文大纲",
    "完成引言部分",
    "完成文献综述部分",
    "完成研究方法部分",
    "完成结果与分析部分",
    "完成结论部分",
    "检查格式和参考文献",
  ],
  报告: [
    "明确报告目的和受众",
    "收集数据和信息",
    "整理数据并制作图表",
    "撰写报告框架",
    "填写各部分内容",
    "添加数据支撑和案例",
    "校对和排版",
  ],
  复习: [
    "列出需要复习的科目/章节",
    "整理笔记和重点内容",
    "制作思维导图或知识卡片",
    "复习第一章/第一个知识点",
    "做相关练习题",
    "复习第二章/第二个知识点",
    "做相关练习题",
    "回顾错题和薄弱点",
    "进行自我测试",
  ],
  考试: [
    "确认考试时间和地点",
    "整理考试所需材料",
    "制定复习计划表",
    "复习重点知识点",
    "做历年真题",
    "整理错题本",
    "考前模拟测试",
    "准备考试用品",
    "提前休息保证状态",
  ],
  打扫: [
    "准备清洁工具",
    "整理桌面/台面杂物",
    "擦拭桌面和家具",
    "扫地/吸尘",
    "拖地",
    "清理垃圾",
    "整理物品归位",
    "通风换气",
  ],
  整理: [
    "确定整理范围和优先级",
    "准备收纳工具",
    "分类现有物品",
    "丢弃不需要的物品",
    "按类别整理归位",
    "标记和贴标签",
    "检查整理效果",
  ],
  做饭: [
    "确定今天要做的菜品",
    "检查冰箱食材",
    "列出需要购买的食材",
    "采购食材（如需）",
    "清洗和切配食材",
    "按步骤烹饪第一道菜",
    "烹饪第二道菜（如有）",
    "摆盘和上桌",
    "清洗厨具和台面",
  ],
  运动: [
    "换上运动服装",
    "热身拉伸（5分钟）",
    "进行主要运动（20-30分钟）",
    "放松拉伸（5分钟）",
    "补充水分",
    "记录运动数据",
  ],
  读书: [
    "选择今天要读的章节",
    "找一个安静的阅读环境",
    "阅读前10页",
    "休息2分钟，回顾内容",
    "继续阅读10页",
    "做读书笔记或摘抄",
    "总结今天阅读的内容",
  ],
  学习: [
    "确定今天的学习目标",
    "回顾上次学习内容",
    "学习新的知识点（25分钟）",
    "休息5分钟",
    "做配套练习题",
    "整理笔记",
    "总结今天学到的内容",
  ],
  工作: [
    "查看今日待办事项",
    "回复重要邮件和消息",
    "处理最紧急的任务",
    "完成日常工作任务",
    "与同事沟通协作事项",
    "整理今日工作成果",
    "规划明日工作安排",
  ],
  项目: [
    "明确项目目标和范围",
    "制定项目计划和时间线",
    "分配任务和资源",
    "执行第一阶段任务",
    "进行阶段性检查和调整",
    "执行第二阶段任务",
    "测试和验收",
    "总结项目经验",
  ],
  旅行: [
    "确定目的地和日期",
    "查询交通和住宿信息",
    "预订机票/车票",
    "预订酒店/民宿",
    "制定行程计划",
    "准备行李清单",
    "打包行李",
    "确认出行前事项",
  ],
  购物: [
    "列出需要购买的物品清单",
    "确定预算范围",
    "网上比价或查找优惠",
    "确认购买决策",
    "下单购买",
    "等待收货并验货",
  ],
};

// 通用拆分模板
const genericSplit = [
  "明确任务的具体目标和预期结果",
  "列出完成任务需要的资源和工具",
  "将任务分解为可执行的小步骤",
  "确定每个步骤的优先级",
  "开始执行第一个小步骤",
  "检查进度，调整计划",
  "完成剩余步骤",
  "检查最终结果是否达标",
];

function splitTask(task: string): string[] {
  const lowerTask = task.toLowerCase();

  // 匹配关键词
  for (const [keyword, steps] of Object.entries(splitRules)) {
    if (lowerTask.includes(keyword)) {
      // 根据任务长度返回适当数量的步骤
      const maxSteps = Math.min(steps.length, Math.max(4, Math.ceil(task.length / 3)));
      return steps.slice(0, maxSteps);
    }
  }

  // 通用拆分
  return genericSplit;
}

function estimateMinutes(step: string): number {
  if (step.includes("准备") || step.includes("确认")) return 5;
  if (step.includes("阅读") || step.includes("学习") || step.includes("复习")) return 25;
  if (step.includes("撰写") || step.includes("完成") || step.includes("执行")) return 30;
  if (step.includes("检查") || step.includes("整理") || step.includes("总结")) return 10;
  if (step.includes("休息")) return 5;
  return 15;
}

export default function TaskSplitter() {
  const [inputTask, setInputTask] = useState("");
  const [splitResult, setSplitResult] = useState<SplitResult | null>(null);
  const [isSplitting, setIsSplitting] = useState(false);
  const [history, setHistory] = useState<SplitResult[]>(() => {
    const saved = localStorage.getItem("adhd-split-history");
    return saved ? JSON.parse(saved) : [];
  });

  const handleSplit = () => {
    if (!inputTask.trim()) return;

    setIsSplitting(true);

    // 模拟AI处理延迟
    setTimeout(() => {
      const steps = splitTask(inputTask);
      const subtasks: SubTask[] = steps.map((text, index) => ({
        id: `${Date.now()}-${index}`,
        text,
        completed: false,
        estimatedMinutes: estimateMinutes(text),
      }));

      const result: SplitResult = {
        originalTask: inputTask,
        subtasks,
      };

      setSplitResult(result);
      setHistory([result, ...history].slice(0, 10));
      localStorage.setItem(
        "adhd-split-history",
        JSON.stringify([result, ...history].slice(0, 10))
      );
      setIsSplitting(false);
    }, 1500);
  };

  const toggleSubtask = (subtaskId: string) => {
    if (!splitResult) return;
    setSplitResult({
      ...splitResult,
      subtasks: splitResult.subtasks.map((st) =>
        st.id === subtaskId ? { ...st, completed: !st.completed } : st
      ),
    });
  };

  const resetSplit = () => {
    setSplitResult(null);
    setInputTask("");
  };

  const copyToBoard = () => {
    if (!splitResult) return;
    // 将拆分结果保存到任务打卡板
    const existingTasks = JSON.parse(localStorage.getItem("adhd-tasks") || "[]");
    const newTasks = splitResult.subtasks.map((st) => ({
      id: `${Date.now()}-${st.id}`,
      text: `[${splitResult.originalTask}] ${st.text}`,
      completed: false,
      createdAt: new Date().toISOString(),
    }));
    localStorage.setItem(
      "adhd-tasks",
      JSON.stringify([...newTasks, ...existingTasks])
    );
    alert("✅ 已复制到任务打卡板！");
  };

  const completedSubtasks = splitResult?.subtasks.filter((s) => s.completed).length || 0;
  const totalSubtasks = splitResult?.subtasks.length || 0;
  const totalTime = splitResult?.subtasks.reduce((sum, s) => sum + s.estimatedMinutes, 0) || 0;

  return (
    <div className="space-y-4">
      {/* Input Section */}
      {!splitResult && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card rounded-2xl p-5"
        >
          <div className="flex items-center gap-2 mb-3">
            <Scissors className="w-5 h-5 text-[#4A90D9]" />
            <h2 className="text-base font-bold text-[#2C5F8A]">输入你的大任务</h2>
          </div>
          <p className="text-xs text-[#6B9DC8] mb-4">
            把让你感到压力的大任务输入进来，我会帮你拆分成容易执行的小步骤 ✨
          </p>
          <textarea
            value={inputTask}
            onChange={(e) => setInputTask(e.target.value)}
            placeholder="例如：写一篇5000字的论文&#10;例如：打扫整个房间&#10;例如：准备下周的考试"
            className="w-full h-28 px-4 py-3 rounded-xl bg-[#F0F8FF] border border-[#D4EDFC] text-[#2C5F8A] placeholder-[#A0C4E0] focus:outline-none focus:ring-2 focus:ring-[#4A90D9]/30 text-sm resize-none"
          />
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={handleSplit}
            disabled={!inputTask.trim() || isSplitting}
            className="w-full mt-3 py-3 rounded-xl bg-gradient-to-r from-[#4A90D9] to-[#7EC8E3] text-white font-medium text-sm shadow-lg shadow-[#4A90D9]/20 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isSplitting ? (
              <>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                >
                  <Sparkles className="w-4 h-4" />
                </motion.div>
                正在拆分中...
              </>
            ) : (
              <>
                <Scissors className="w-4 h-4" />
                开始拆分任务
              </>
            )}
          </motion.button>
        </motion.div>
      )}

      {/* Split Result */}
      <AnimatePresence>
        {splitResult && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-4"
          >
            {/* Original Task */}
            <div className="glass-card rounded-2xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs px-2 py-0.5 rounded-full bg-[#4A90D9]/10 text-[#4A90D9] font-medium">
                  原始任务
                </span>
              </div>
              <p className="text-[#2C5F8A] font-medium">{splitResult.originalTask}</p>
              <div className="flex items-center gap-4 mt-2 text-xs text-[#6B9DC8]">
                <span>拆分为 {totalSubtasks} 个步骤</span>
                <span>预计 {totalTime} 分钟</span>
              </div>
            </div>

            {/* Progress */}
            <div className="glass-card rounded-2xl p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-[#2C5F8A]">完成进度</span>
                <span className="text-sm text-[#6B9DC8]">
                  {completedSubtasks}/{totalSubtasks}
                </span>
              </div>
              <div className="h-2.5 bg-[#E8F4FD] rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-[#6BCB77] to-[#4A90D9] rounded-full"
                  animate={{
                    width: `${(completedSubtasks / totalSubtasks) * 100}%`,
                  }}
                  transition={{ duration: 0.3 }}
                />
              </div>
              {completedSubtasks === totalSubtasks && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center text-sm text-[#6BCB77] font-medium mt-2"
                >
                  🎉 所有步骤已完成！你太棒了！
                </motion.p>
              )}
            </div>

            {/* Subtasks List */}
            <div className="glass-card rounded-2xl p-4">
              <h3 className="text-sm font-medium text-[#2C5F8A] mb-3">
                📋 拆分步骤
              </h3>
              <div className="space-y-2">
                {splitResult.subtasks.map((subtask, index) => (
                  <motion.div
                    key={subtask.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className={`flex items-center gap-3 p-3 rounded-xl transition-all ${
                      subtask.completed
                        ? "bg-[#F0F8FF]/50"
                        : "bg-[#F0F8FF] hover:bg-[#E8F4FD]"
                    }`}
                  >
                    <div className="w-6 h-6 rounded-full bg-[#4A90D9]/10 flex items-center justify-center text-xs font-bold text-[#4A90D9] flex-shrink-0">
                      {index + 1}
                    </div>
                    <motion.button
                      whileTap={{ scale: 0.8 }}
                      onClick={() => toggleSubtask(subtask.id)}
                      className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all ${
                        subtask.completed
                          ? "bg-[#6BCB77] border-[#6BCB77]"
                          : "border-[#B0D4F1] hover:border-[#4A90D9]"
                      }`}
                    >
                      {subtask.completed && <Check className="w-3 h-3 text-white" />}
                    </motion.button>
                    <div className="flex-1">
                      <span
                        className={`text-sm ${
                          subtask.completed
                            ? "line-through text-[#A0C4E0]"
                            : "text-[#2C5F8A]"
                        }`}
                      >
                        {subtask.text}
                      </span>
                      <span className="text-xs text-[#A0C4E0] ml-2">
                        ~{subtask.estimatedMinutes}分钟
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={copyToBoard}
                className="flex-1 py-3 rounded-xl bg-[#6BCB77] text-white font-medium text-sm shadow-lg shadow-[#6BCB77]/20 flex items-center justify-center gap-2"
              >
                <Copy className="w-4 h-4" />
                复制到打卡板
              </motion.button>
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={resetSplit}
                className="flex-1 py-3 rounded-xl bg-white/80 text-[#4A90D9] font-medium text-sm border border-[#D4EDFC] flex items-center justify-center gap-2"
              >
                <RotateCcw className="w-4 h-4" />
                拆分新任务
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Tips */}
      {!splitResult && (
        <div className="glass-card rounded-2xl p-4">
          <h3 className="text-sm font-medium text-[#2C5F8A] mb-3">💡 ADHD友好小贴士</h3>
          <div className="space-y-2">
            {[
              "🎯 每次只关注当前一个小步骤",
              "⏱️ 使用番茄钟：专注25分钟，休息5分钟",
              "🎵 播放白噪音或轻音乐帮助集中注意力",
              "✅ 完成每个小步骤后给自己一个小奖励",
              "📱 减少干扰：手机静音，关闭通知",
            ].map((tip, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="text-xs text-[#6B9DC8] py-1"
              >
                {tip}
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* History */}
      {history.length > 0 && !splitResult && (
        <div className="glass-card rounded-2xl p-4">
          <h3 className="text-sm font-medium text-[#2C5F8A] mb-3">📜 拆分历史</h3>
          <div className="space-y-2">
            {history.slice(0, 5).map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center gap-2 p-2 rounded-lg bg-[#F0F8FF] cursor-pointer hover:bg-[#E8F4FD] transition-colors"
                onClick={() => {
                  setSplitResult(item);
                  setInputTask(item.originalTask);
                }}
              >
                <ChevronRight className="w-4 h-4 text-[#4A90D9]" />
                <span className="text-sm text-[#2C5F8A] flex-1 truncate">
                  {item.originalTask}
                </span>
                <span className="text-xs text-[#A0C4E0]">
                  {item.subtasks.length}步
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
