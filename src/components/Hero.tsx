"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-20 relative overflow-hidden">
      {/* Background grid pattern */}
      <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.02]">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `linear-gradient(var(--color-primary) 1px, transparent 1px),
                           linear-gradient(90deg, var(--color-primary) 1px, transparent 1px)`,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      {/* Animated visual elements - right side */}
      <div className="hidden lg:block absolute right-0 top-1/2 -translate-y-1/2 w-1/2 h-full pointer-events-none">
        <motion.div
          className="relative w-full h-full"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          {/* Abstract network visualization */}
          <svg
            className="w-full h-full"
            viewBox="0 0 400 600"
            preserveAspectRatio="xMidYMid meet"
          >
            {/* Nodes */}
            {[...Array(12)].map((_, i) => (
              <motion.circle
                key={i}
                cx={100 + (i % 4) * 70 + Math.random() * 20}
                cy={80 + Math.floor(i / 4) * 120 + Math.random() * 30}
                r={3 + Math.random() * 3}
                fill="var(--color-accent)"
                opacity={0.3 + Math.random() * 0.3}
                animate={{
                  opacity: [0.3 + Math.random() * 0.3, 0.6 + Math.random() * 0.3, 0.3 + Math.random() * 0.3],
                }}
                transition={{
                  duration: 2 + Math.random() * 2,
                  repeat: Infinity,
                  delay: Math.random() * 2,
                }}
              />
            ))}

            {/* Connecting lines */}
            {[...Array(8)].map((_, i) => (
              <motion.line
                key={`line-${i}`}
                x1={120 + (i % 3) * 50}
                y1={100 + Math.floor(i / 3) * 100}
                x2={180 + ((i + 1) % 3) * 50}
                y2={100 + Math.floor(i / 3) * 100}
                stroke="var(--color-accent)"
                strokeWidth="0.5"
                strokeDasharray="4 4"
                opacity={0.2}
                animate={{
                  strokeDashoffset: [0, 20],
                  opacity: [0.1, 0.3, 0.1],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "linear",
                }}
              />
            ))}

            {/* Floating AI icon */}
            <motion.g
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              <rect
                x="280"
                y="250"
                width="60"
                height="60"
                rx="12"
                fill="none"
                stroke="var(--color-accent)"
                strokeWidth="1"
                opacity="0.3"
              />
              <path
                d="M295 270h30M295 280h30M295 290h20M310 260v30"
                stroke="var(--color-accent)"
                strokeWidth="1.5"
                strokeLinecap="round"
                opacity="0.5"
              />
            </motion.g>

            {/* Data flow blocks */}
            <motion.g
              animate={{ x: [0, 20, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            >
              {[...Array(3)].map((_, i) => (
                <rect
                  key={`block-${i}`}
                  x="50"
                  y={450 + i * 35}
                  width={80 + i * 20}
                  height="20"
                  rx="4"
                  fill="none"
                  stroke="var(--color-accent)"
                  strokeWidth="0.5"
                  opacity="0.2"
                />
              ))}
            </motion.g>
          </svg>
        </motion.div>
      </div>

      {/* Main content */}
      <div className="max-w-4xl mx-auto text-center lg:text-left relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          {/* Main headline */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold leading-tight tracking-tight">
            <span className="block">10年新媒体老兵，</span>
            <span className="block">专注 AI 内容表达。</span>
          </h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-lg md:text-xl text-secondary max-w-xl"
          >
            黄国强 · 文案/视频/运营/AI工具 · 求职 Topbook{" "}
            <span className="text-accent">AI 内容编辑</span>
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex flex-wrap gap-4 justify-center lg:justify-start"
          >
            <button
              onClick={() => scrollToSection("portfolio")}
              className="group flex items-center gap-2 px-6 py-3 bg-accent text-white font-medium rounded-lg hover:bg-accent-hover transition-all duration-200 hover:scale-[1.02]"
            >
              查看作品
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="flex items-center gap-2 px-6 py-3 border border-border-medium text-primary font-medium rounded-lg hover:border-accent hover:text-accent transition-all duration-200"
            >
              联系我
            </button>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 flex justify-center"
        >
          <div className="w-1 h-2 bg-secondary rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}