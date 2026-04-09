import React from 'react';
import { motion } from 'framer-motion';

const Skills = () => {
  const skillCategories = [
    {
      number: '001',
      title: '品牌策划',
      titleEn: 'Branding',
      skills: ['品牌定位', '品牌视觉', 'VI设计', '品牌手册', '整合营销'],
    },
    {
      number: '002',
      title: '新媒体运营',
      titleEn: 'Social Media',
      skills: ['公众号运营', '小红书运营', '爆文策划', 'KOL投放', '内容创作'],
    },
    {
      number: '003',
      title: '时尚拍摄',
      titleEn: 'Photography',
      skills: ['摄影策划', '形象拍摄', '产品摄影', '视频拍摄', '无人机航拍'],
    },
    {
      number: '004',
      title: '活动事件',
      titleEn: 'Events',
      skills: ['活动策划', '线下执行', '发布会统筹', '媒体邀约'],
    },
    {
      number: '005',
      title: '品牌设计',
      titleEn: 'Brand Design',
      skills: ['Logo设计', 'VI系统', '包装设计', '物料设计'],
    },
    {
      number: '006',
      title: '媒体公关',
      titleEn: 'Public Relations',
      skills: ['媒体资源', '奖项申报', '杂志投稿', '品牌合作'],
    },
  ];

  return (
    <section id="skills" className="py-24 lg:py-32 bg-black">
      <div className="container mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <span className="text-gray-500 text-sm tracking-[0.3em] uppercase font-medium mb-4 block">
            Explore / 探索
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
            专业能力
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div 
              key={category.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: categoryIndex * 0.1 }}
              viewport={{ once: true }}
              className="p-8 bg-white/[0.02] border border-white/5 hover:border-white/10 transition-colors group"
            >
              <div className="flex items-start justify-between mb-6">
                <div>
                  <span className="text-gray-600 text-sm font-mono">{category.number}</span>
                  <h3 className="text-xl font-bold text-white mt-2">{category.title}</h3>
                  <p className="text-gray-500 text-sm mt-1">{category.titleEn}</p>
                </div>
              </div>
              <div className="space-y-3">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div 
                    key={skill}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: skillIndex * 0.05 }}
                    viewport={{ once: true }}
                    className="flex items-center justify-between py-2 border-b border-white/5 group-hover:border-white/10 transition-colors"
                  >
                    <span className="text-gray-400 group-hover:text-gray-300 transition-colors">
                      {skill}
                    </span>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
