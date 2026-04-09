import React, { useState } from 'react';
import { motion } from 'framer-motion';
import qrCode from '../assets/images/image7.png';

const Hero = () => {
  const [showContact, setShowContact] = useState(false);

  const nameChars = ['黄', '国', '强'];
  const repeatCount = 50;

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-black overflow-hidden">
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="whitespace-nowrap animate-marquee opacity-20">
          {Array.from({ length: repeatCount }).map((_, i) => (
            <span key={i} className="text-[120px] md:text-[200px] lg:text-[300px] font-black text-white/30 tracking-wider mx-4">
              黄国强
            </span>
          ))}
        </div>
      </div>

      <div className="absolute inset-0 flex items-center justify-center">
        <div className="whitespace-nowrap animate-marquee-reverse opacity-10" style={{ animationDelay: '-5s' }}>
          {Array.from({ length: repeatCount }).map((_, i) => (
            <span key={i} className="text-[80px] md:text-[150px] lg:text-[200px] font-black text-white/20 tracking-wider mx-4">
              HUANG GUOQIANG
            </span>
          ))}
        </div>
      </div>

      <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black pointer-events-none"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black pointer-events-none"></div>

      <div className="container mx-auto px-6 lg:px-12 relative z-10 pt-20">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
          className="max-w-7xl mx-auto text-center"
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="mb-16"
          >
            <div className="flex items-center justify-center gap-4 mb-8">
              <span className="w-16 h-[1px] bg-white/30"></span>
              <span className="text-gray-500 text-sm tracking-[0.4em] uppercase font-light">
                新媒体运营 & 品牌策划
              </span>
              <span className="w-16 h-[1px] bg-white/30"></span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.8 }}
            className="mb-20"
          >
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-light text-white tracking-wider">
              <span className="font-light">你好，我是</span>
              <span className="block mt-8 font-black tracking-tight">
                {nameChars.map((char, index) => (
                  <motion.span
                    key={index}
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 1.2 + index * 0.15 }}
                    className="inline-block"
                  >
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-gray-200 to-gray-400">
                      {char}
                    </span>
                  </motion.span>
                ))}
              </span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 2 }}
            className="text-gray-400 text-lg md:text-xl font-light max-w-2xl leading-relaxed mb-16"
          >
            内容创意策划者 · 实用主义技工 · AI技术狂热者
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 2.2 }}
            className="flex items-center justify-center gap-10"
          >
            <motion.a 
              href="#projects"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-4 border border-white/30 text-white font-medium text-sm tracking-wider hover:bg-white/10 transition-colors"
            >
              查看作品
            </motion.a>
            
            <div className="relative">
              <motion.button 
                onMouseEnter={() => setShowContact(true)}
                onMouseLeave={() => setShowContact(false)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-4 border border-white/30 text-white font-medium text-sm tracking-wider hover:bg-white/10 transition-colors"
              >
                赶快联系我吧
              </motion.button>
              
              {showContact && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.2 }}
                  className="absolute top-full left-1/2 -translate-x-1/2 mt-4 p-6 bg-gray-900 border border-white/10 rounded-lg shadow-2xl z-50 min-w-[280px]"
                  onMouseEnter={() => setShowContact(true)}
                  onMouseLeave={() => setShowContact(false)}
                >
                  <div className="text-center">
                    <div className="w-32 h-32 mx-auto mb-4 bg-white rounded-lg p-2 flex items-center justify-center overflow-hidden">
                      <img 
                        src={qrCode} 
                        alt="微信二维码" 
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <p className="text-white font-medium mb-2">微信扫码联系</p>
                    <p className="text-gray-400 text-sm">微信：admin915323</p>
                    <p className="text-gray-500 text-xs mt-2">或直接添加微信好友</p>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
