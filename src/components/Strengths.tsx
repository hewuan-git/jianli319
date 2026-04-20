"use client";

import { motion } from "framer-motion";
import {
  PenTool,
  Cpu,
  Clapperboard,
  TrendingUp,
  Gauge,
  BarChart3,
  Camera,
} from "lucide-react";

const strengths = [
  {
    icon: PenTool,
    title: "文案策划",
    description: "广告文案 · 软新闻 · 推广方案 · 品牌定位",
  },
  {
    icon: Clapperboard,
    title: "视频制作",
    description: "编导拍摄 · 后期剪辑 · AE/PR/剪映 · 节奏把控",
  },
  {
    icon: TrendingUp,
    title: "新媒体运营",
    description: "公众号 · 短视频 · 小红书 · 知乎 · 微博",
  },
  {
    icon: BarChart3,
    title: "数据分析",
    description: "用户洞察 · 留存分析 · SEO/SEM · 效果优化",
  },
  {
    icon: Camera,
    title: "摄影摄像",
    description: "产品拍摄 · 活动记录 · 短片创作 · 器材操作",
  },
  {
    icon: Cpu,
    title: "AI工具应用",
    description: "快速上手 · 场景拆解 · 效率提升 · 持续学习",
  },
];

export default function Strengths() {
  return (
    <section id="strengths" className="min-h-screen flex items-center px-6 py-20 bg-bg-secondary">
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
              Core Strengths
            </h2>
            <h3 className="text-3xl md:text-4xl font-semibold">核心能力</h3>
          </div>

          {/* Cards grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
            {strengths.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="group bg-white dark:bg-bg-secondary p-6 rounded-xl border border-border-light hover:border-accent/50 transition-colors duration-200 shadow-sm hover:shadow-md"
              >
                <div className="space-y-4">
                  {/* Icon */}
                  <div className="w-12 h-12 rounded-lg bg-accent-subtle flex items-center justify-center group-hover:bg-accent transition-colors duration-200">
                    <item.icon className="w-6 h-6 text-accent group-hover:text-white transition-colors duration-200" />
                  </div>

                  {/* Content */}
                  <div className="space-y-2">
                    <h4 className="text-lg font-semibold">{item.title}</h4>
                    <p className="text-sm text-secondary leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}