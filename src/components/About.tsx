"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="min-h-screen flex items-center px-6 py-20">
      <div className="max-w-6xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="grid lg:grid-cols-2 gap-16 items-center"
        >
          {/* Text content */}
          <div className="space-y-6">
            <h2 className="text-sm font-medium text-accent uppercase tracking-widest">
              About Me
            </h2>

            <div className="space-y-6 text-base md:text-lg leading-relaxed text-secondary">
              <p>
                <span className="text-primary font-semibold">黄国强</span>，10年
                新媒体与内容运营经验。服务过运动、母婴、大健康、地产、金融、数码、政务等行业。
              </p>

              <p>
                从<span className="text-primary"> 微信公众号运营</span>到{" "}
                <span className="text-primary"> 短视频编导</span>，从{" "}
                <span className="text-primary"> 品牌策略</span>到{" "}
                <span className="text-primary"> 视频后期制作</span>（AE/PR/剪映），一直在内容一线。
              </p>

              <p>
                如今专注于 <span className="text-accent">AI 工具</span>与{" "}
                <span className="text-accent">效率内容生产</span>——因为我相信：<span className="text-primary">会工具的人，更应该懂内容。</span>
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-border-light">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="text-center"
              >
                <div className="text-3xl md:text-4xl font-semibold text-accent">
                  10
                </div>
                <div className="text-sm text-tertiary mt-1">年经验</div>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05 }}
                className="text-center"
              >
                <div className="text-3xl md:text-4xl font-semibold text-accent">
                  6+
                </div>
                <div className="text-sm text-tertiary mt-1">行业覆盖</div>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05 }}
                className="text-center"
              >
                <div className="text-3xl md:text-4xl font-semibold text-accent">
                  4
                </div>
                <div className="text-sm text-tertiary mt-1">家企业</div>
              </motion.div>
            </div>
          </div>

          {/* Visual element */}
          <div className="hidden lg:block relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative aspect-square max-w-md mx-auto"
            >
              {/* Abstract composition */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div
                  className="w-full h-full rounded-2xl"
                  style={{
                    background: `linear-gradient(135deg, var(--color-bg-secondary) 0%, var(--color-bg-tertiary) 100%)`,
                  }}
                />
              </div>

              {/* Floating cards */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-1/4 left-1/4 w-32 h-40 bg-white dark:bg-bg-secondary rounded-lg shadow-lg border border-border-light p-4"
              >
                <div className="w-8 h-8 bg-accent/20 rounded mb-3" />
                <div className="w-full h-2 bg-border-light rounded mb-2" />
                <div className="w-3/4 h-2 bg-border-light rounded" />
              </motion.div>

              <motion.div
                animate={{ y: [0, 15, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute bottom-1/3 right-1/4 w-36 h-44 bg-white dark:bg-bg-secondary rounded-lg shadow-lg border border-border-light p-4"
              >
                <div className="w-10 h-10 bg-accent-subtle rounded mb-3" />
                <div className="w-full h-2 bg-border-light rounded mb-2" />
                <div className="w-5/6 h-2 bg-border-light rounded mb-2" />
                <div className="w-2/3 h-2 bg-border-light rounded" />
              </motion.div>

              {/* AI badge */}
              <motion.div
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute top-1/2 right-1/3 w-20 h-20 bg-accent rounded-full flex items-center justify-center shadow-lg"
              >
                <span className="text-white font-semibold text-sm">AI</span>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}