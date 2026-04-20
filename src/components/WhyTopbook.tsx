"use client";

import { motion } from "framer-motion";
import {
  Compass,
  MessageSquare,
  Factory,
  Eye,
  GraduationCap,
} from "lucide-react";

const reasons = [
  {
    icon: Compass,
    title: "深度使用效率工具",
    description: "10年新媒体经验告诉我：好工具+好内容=高效产出",
  },
  {
    icon: MessageSquare,
    title: "把复杂变简单",
    description: "从广告文案到视频脚本，擅长把专业内容讲成人话",
  },
  {
    icon: Factory,
    title: "全链路内容经验",
    description: "文案、拍摄、剪辑、投放、运营——内容生产的每个环节都亲自跑通过",
  },
  {
    icon: Eye,
    title: "审美与执行并重",
    description: "AE/PR/剪映全能，视觉品味与执行力兼具",
  },
  {
    icon: GraduationCap,
    title: "持续学习进化",
    description: "AI工具浪潮中，保持每周深度研究，用技术赋能内容",
  },
];

export default function WhyTopbook() {
  return (
    <section id="why-topbook" className="min-h-screen flex items-center px-6 py-20 bg-bg-secondary">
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
              Why Topbook
            </h2>
            <h3 className="text-3xl md:text-4xl font-semibold">
              为什么是 Topbook
            </h3>
            <p className="text-secondary max-w-2xl mx-auto">
              因为我相信：懂工具的人，也应该懂内容。
            </p>
          </div>

          {/* Reasons grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reasons.map((reason, index) => (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -4 }}
                className="bg-white dark:bg-bg-secondary p-6 rounded-xl border border-border-light hover:border-accent/50 transition-all duration-200 shadow-sm hover:shadow-md"
              >
                <div className="space-y-4">
                  {/* Icon */}
                  <div className="w-12 h-12 rounded-lg bg-accent text-white flex items-center justify-center">
                    <reason.icon className="w-6 h-6" />
                  </div>

                  {/* Content */}
                  <div className="space-y-2">
                    <h4 className="text-lg font-semibold">{reason.title}</h4>
                    <p className="text-sm text-secondary leading-relaxed">
                      {reason.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Closing statement */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-center pt-12"
          >
            <p className="text-lg md:text-xl font-medium text-primary">
              如果你也在寻找一个既懂工具、又懂内容的人——
            </p>
            <p className="text-lg md:text-xl text-accent mt-2">
              我想和 Topbook 聊聊。
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}