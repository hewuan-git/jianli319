import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  const highlights = [
    { icon: '💡', title: '内容创意策划者', desc: '从事创意品牌策划、文案策划、媒介公关工作四年' },
    { icon: '🔧', title: '实用主义技工', desc: '精通PS、AE/PR、摄影摄像，热衷学习新技术' },
    { icon: '🤖', title: 'AI技术狂热者', desc: '善于运用ChatGPT、Deepseek等AI工具提升效率' },
  ];

  const skills = [
    '品牌策划', '新媒体运营', '公众号运营', '小红书运营',
    '视频编导', '摄影摄像', 'PS设计', 'AE/PR剪辑',
    '文案撰写', '媒介公关', 'KOL投放', '活动策划',
    'AI工具', 'ChatGPT', 'Deepseek', '整合营销',
    '内容营销', '品牌定位', '视觉设计', '视频制作'
  ];

  return (
    <section id="about" className="py-24 lg:py-32 bg-black relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -left-20 -right-20 top-0 h-full flex flex-col justify-around">
          {Array.from({ length: 6 }).map((_, rowIndex) => (
            <motion.div
              key={rowIndex}
              className="whitespace-nowrap"
              animate={{ x: rowIndex % 2 === 0 ? [0, -1500] : [-1500, 0] }}
              transition={{ 
                duration: 40 + rowIndex * 8, 
                repeat: Infinity, 
                ease: 'linear' 
              }}
              style={{ opacity: 0.08 + rowIndex * 0.02 }}
            >
              {Array.from({ length: 30 }).map((_, i) => (
                <span 
                  key={i} 
                  className="text-3xl md:text-4xl lg:text-5xl font-bold text-white/60 mx-6 inline-block"
                >
                  {skills[(rowIndex * 3 + i) % skills.length]}
                </span>
              ))}
            </motion.div>
          ))}
        </div>
      </div>

      <div className="absolute inset-0 bg-gradient-to-b from-black via-black/50 to-black pointer-events-none"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black pointer-events-none"></div>

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <span className="text-gray-500 text-sm tracking-[0.3em] uppercase font-medium mb-4 block">
            Intro / 介绍
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
            关于我
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="lg:col-span-5"
          >
            <div className="relative flex items-center justify-center">
              <div className="relative w-full max-w-sm">
                <div className="aspect-[3/4] relative">
                  <motion.div
                    className="absolute inset-0 rounded-lg overflow-hidden"
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1 }}
                    viewport={{ once: true }}
                  >
                    <img 
                      src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=500&h=667&fit=crop&crop=face"
                      alt="黄国强"
                      className="w-full h-full object-cover"
                      style={{ 
                        filter: 'grayscale(30%) contrast(1.1)',
                        maskImage: 'linear-gradient(to bottom, black 70%, transparent 100%)',
                        WebkitMaskImage: 'linear-gradient(to bottom, black 70%, transparent 100%)'
                      }}
                    />
                    
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
                  </motion.div>

                  <motion.div
                    className="absolute inset-0 rounded-lg pointer-events-none"
                    style={{
                      border: '2px solid rgba(255,255,255,0.2)',
                      boxShadow: '0 0 30px rgba(255,255,255,0.1), inset 0 0 30px rgba(0,0,0,0.3)'
                    }}
                    animate={{ 
                      borderColor: ['rgba(255,255,255,0.2)', 'rgba(255,255,255,0.4)', 'rgba(255,255,255,0.2)'],
                    }}
                    transition={{ duration: 3, repeat: Infinity }}
                  />

                  <motion.div
                    className="absolute -inset-2 rounded-lg pointer-events-none"
                    style={{
                      border: '1px solid rgba(255,255,255,0.1)',
                    }}
                    animate={{ opacity: [0.3, 0.6, 0.3] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                </div>

                <motion.div
                  className="absolute bottom-4 left-1/2 -translate-x-1/2 text-center"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.5 }}
                  viewport={{ once: true }}
                >
                  <p className="text-white text-lg font-medium">黄国强</p>
                  <p className="text-gray-500 text-sm whitespace-nowrap">新媒体运营 & 品牌策划 & AI探索者</p>
                </motion.div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="lg:col-span-7"
          >
            <div className="space-y-8">
              <p className="text-xl md:text-2xl text-white leading-relaxed font-light">
                我是一名擅长<span className="text-white font-medium">资源整合</span>的新媒体运营全能手 & 品牌全案策划者。
              </p>
              
              <p className="text-gray-400 text-lg leading-relaxed">
                本科毕业于广东工贸职业技术学院市场营销专业，能写稿、拥有新媒体运营、视频编导、视频拍摄/后期编辑、图片设计等技能，好奇心极强，热爱探索AI工具。
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8 border-t border-white/10">
                {highlights.map((item, index) => (
                  <motion.div 
                    key={item.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="p-6 bg-white/5 rounded-sm border border-white/10 hover:border-white/20 transition-colors"
                  >
                    <div className="text-3xl mb-4">{item.icon}</div>
                    <h3 className="text-white font-medium mb-2">{item.title}</h3>
                    <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                  </motion.div>
                ))}
              </div>

              <div className="flex flex-wrap gap-4 pt-8">
                <div className="px-6 py-3 bg-white/5 border border-white/10">
                  <span className="text-gray-400 text-sm">国、粤语流利</span>
                </div>
                <div className="px-6 py-3 bg-white/5 border border-white/10">
                  <span className="text-gray-400 text-sm">PS, AE, PR, AI工具</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
