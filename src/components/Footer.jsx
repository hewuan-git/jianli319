import React from 'react';
import { motion } from 'framer-motion';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-16 bg-black border-t border-white/5">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
              黄国强作品集
            </h3>
            <p className="text-gray-500 mb-8">
              THANKS FOR YOUR WATCHING
            </p>
            <p className="text-gray-600 text-sm">
              谢谢观看
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6"
          >
            <div className="text-gray-500 text-sm">
              © {currentYear} 黄国强. 版权所有
            </div>

            <div className="flex items-center gap-8">
              <a 
                href="mailto:358232876@qq.com"
                className="text-gray-500 hover:text-white text-sm transition-colors"
              >
                358232876@qq.com
              </a>
              <span className="text-gray-600">|</span>
              <span className="text-gray-500 text-sm">
                微信: admin915323
              </span>
            </div>

            <a 
              href="#"
              className="text-gray-500 hover:text-white text-sm transition-colors"
            >
              回到顶部 ↑
            </a>
          </motion.div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
