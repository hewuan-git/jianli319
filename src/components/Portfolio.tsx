"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, FileText, Video, Megaphone, Sparkles } from "lucide-react";

type Category = "all" | "content" | "video" | "brand" | "ai";

const categories: { id: Category; label: string }[] = [
  { id: "all", label: "全部" },
  { id: "content", label: "文案策划" },
  { id: "video", label: "视频制作" },
  { id: "brand", label: "品牌传播" },
];

const projects = [
  {
    id: 1,
    category: "content" as Category,
    title: "品牌年度传播方案",
    background: "某上市公司年度PR与内容营销",
    role: "策略制定 + 内容矩阵设计 + 统筹执行",
    highlight: "品牌搜索量提升 220%",
  },
  {
    id: 2,
    category: "content" as Category,
    title: "多平台内容投放",
    background: "微信/微博/小红书/知乎/今日头条矩阵",
    role: "内容策划 + 软文撰写 + 数据复盘",
    highlight: "全网覆盖，精准触达目标用户",
  },
  {
    id: 3,
    category: "video" as Category,
    title: "政务宣传视频",
    background: "政府部门形象宣传片制作",
    role: "编导 + 拍摄 + 后期制作",
    highlight: "AE/PR/剪映全流程",
  },
  {
    id: 4,
    category: "video" as Category,
    title: "品牌推广视频",
    background: "企业品牌宣传片/产品演示视频",
    role: "创意策划 + 拍摄统筹 + 剪辑包装",
    highlight: "从脚本到成片全链路",
  },
  {
    id: 5,
    category: "brand" as Category,
    title: "品牌战略规划",
    background: "企业品牌定位与传播策略",
    role: "市场调研 + 定位梳理 + 策略输出",
    highlight: "明确品牌差异化定位",
  },
  {
    id: 6,
    category: "brand" as Category,
    title: "线上线下活动策划",
    background: "品牌推广/公关活动/社交媒体营销",
    role: "方案策划 + 物料准备 + 项目统筹",
    highlight: "全流程项目管理",
  },
];

const categoryIcons: Record<Category, React.ComponentType<{ className?: string }>> = {
  all: FileText,
  content: FileText,
  video: Video,
  brand: Megaphone,
  ai: Sparkles,
};

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState<Category>("all");

  const filteredProjects =
    activeCategory === "all"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="portfolio" className="min-h-screen flex items-center px-6 py-20">
      <div className="max-w-6xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="space-y-12"
        >
          {/* Section header */}
          <div className="text-center space-y-4">
            <h2 className="text-sm font-medium text-accent uppercase tracking-widest">
              Portfolio
            </h2>
            <h3 className="text-3xl md:text-4xl font-semibold">作品展示</h3>
          </div>

          {/* Category filter */}
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  activeCategory === cat.id
                    ? "bg-accent text-white"
                    : "bg-white dark:bg-bg-secondary text-secondary hover:text-primary hover:border-accent border border-transparent"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Projects grid */}
          <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => {
                const Icon = categoryIcons[project.category];
                return (
                  <motion.div
                    key={project.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                    whileHover={{ y: -4 }}
                    className="group bg-white dark:bg-bg-secondary rounded-xl border border-border-light hover:border-accent/50 overflow-hidden transition-all duration-200 shadow-sm hover:shadow-md"
                  >
                    {/* Card cover */}
                    <div className="aspect-video bg-gradient-to-br from-bg-secondary to-bg-tertiary relative overflow-hidden">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Icon className="w-12 h-12 text-tertiary" />
                      </div>
                      <motion.div
                        className="absolute inset-0 bg-accent/0 group-hover:bg-accent/10 transition-colors duration-200"
                      />
                    </div>

                    {/* Card content */}
                    <div className="p-5 space-y-3">
                      <div className="flex items-start justify-between">
                        <h4 className="font-semibold text-primary line-clamp-1">
                          {project.title}
                        </h4>
                        <ArrowUpRight className="w-4 h-4 text-tertiary group-hover:text-accent transition-colors duration-200 flex-shrink-0" />
                      </div>
                      <p className="text-sm text-secondary line-clamp-1">
                        {project.background}
                      </p>
                      <p className="text-sm text-tertiary">{project.role}</p>
                      <div className="pt-3 border-t border-border-light">
                        <span className="text-sm font-medium text-accent">
                          {project.highlight}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>

          {/* Empty state */}
          {filteredProjects.length === 0 && (
            <div className="text-center py-12">
              <p className="text-secondary">作品持续更新中...</p>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}