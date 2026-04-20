"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MessageCircle } from "lucide-react";
import Image from "next/image";

export default function Contact() {
  const contactInfo = [
    {
      icon: Phone,
      label: "电话",
      value: "18320101557",
      href: "tel:18320101557",
      showQr: false,
    },
    {
      icon: MessageCircle,
      label: "微信",
      value: "admin915323",
      href: "",
      showQr: true,
    },
    {
      icon: Mail,
      label: "Discord",
      value: "tiantain2212_85453",
      href: "",
      showQr: false,
    },
  ];

  return (
    <section id="contact" className="min-h-screen flex items-center px-6 py-20">
      <div className="max-w-4xl mx-auto w-full">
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
              Contact
            </h2>
            <h3 className="text-3xl md:text-4xl font-semibold">让我们聊聊</h3>
          </div>

          {/* Contact cards */}
          <div className="grid sm:grid-cols-3 gap-6">
            {contactInfo.map((item, index) => (
              <div key={item.label} className="relative group">
                <motion.a
                  href={item.href || undefined}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -4 }}
                  className="flex flex-col items-center p-6 bg-white dark:bg-bg-secondary rounded-xl border border-border-light hover:border-accent/50 transition-all duration-200 shadow-sm hover:shadow-md cursor-pointer"
                >
                  <div className="w-12 h-12 rounded-full bg-accent-subtle flex items-center justify-center mb-4 group-hover:bg-accent transition-colors duration-200">
                    <item.icon className="w-6 h-6 text-accent" />
                  </div>
                  <span className="text-sm text-tertiary">{item.label}</span>
                  <span className="text-base font-medium text-primary mt-1 text-center">
                    {item.value}
                  </span>
                </motion.a>

                {/* QR Code popup for WeChat */}
                {item.showQr && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    whileHover={{ opacity: 1, y: 0, scale: 1 }}
                    className="absolute left-1/2 -translate-x-1/2 bottom-full mb-3 hidden group-hover:block z-10"
                  >
                    <div className="bg-white dark:bg-bg-secondary p-3 rounded-lg shadow-lg border border-border-light">
                      <div className="w-32 h-32 relative">
                        <Image
                          src="/wechat-qr.jpg"
                          alt="微信二维码"
                          fill
                          className="object-cover rounded"
                        />
                      </div>
                      <p className="text-xs text-center text-secondary mt-2">
                        扫码添加微信
                      </p>
                    </div>
                  </motion.div>
                )}
              </div>
            ))}
          </div>

          {/* Closing statement */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-center pt-12"
          >
            <p className="text-xl md:text-2xl font-medium text-primary max-w-2xl mx-auto leading-relaxed">
              如果内容也需要产品思维，
              <br />
              <span className="text-accent">我们应该聊聊。</span>
            </p>
          </motion.div>

          {/* Footer */}
          <motion.footer
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-center pt-16 border-t border-border-light"
          >
            <p className="text-sm text-tertiary">
              © 2024 黄国强 · 作品集 · Powered by Next.js
            </p>
          </motion.footer>
        </motion.div>
      </div>
    </section>
  );
}