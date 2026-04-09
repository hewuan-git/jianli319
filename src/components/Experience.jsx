import React from 'react';
import { motion } from 'framer-motion';

const Experience = () => {
  const experiences = [
    {
      company: '佛山麦动文化传播有限公司',
      position: '地产文案主笔',
      period: '2022 - 2025',
      description: '负责品牌文案策划、新媒体运营、媒体公关工作。统筹品牌年度营销活动，对接MCN公司进行达人投放。',
      highlights: ['品牌策划', '新媒体运营', '媒介公关', '达人投放'],
    },
    {
      company: '广东天展网络科技有限公司',
      position: '产品运营',
      period: '2019 - 2022',
      description: '负责产品运营工作，协调团队进行产品推广与品牌建设。负责公司空间设计项目的后期媒体推广工作。',
      highlights: ['产品运营', '品牌建设', '媒体推广'],
    },
    {
      company: '广州小金瓜互联网金融服务公司',
      position: '新媒体运营经理',
      period: '2018 - 2019',
      description: '负责公司新媒体平台运营，制定内容策略，提升品牌影响力。',
      highlights: ['新媒体运营', '内容策略', '品牌推广'],
    },
    {
      company: '骆驼集团股份有限公司',
      position: '新媒体运营',
      period: '2016 - 2018',
      description: '负责公司新媒体账号运营，策划品牌宣传活动。',
      highlights: ['新媒体运营', '活动策划', '内容创作'],
    },
  ];

  const education = {
    school: '广东工贸职业技术学院',
    major: '市场营销专业',
    period: '2013 - 2016',
  };

  return (
    <section id="experience" className="py-24 lg:py-32 bg-gradient-to-b from-black to-gray-950">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="lg:col-span-4"
          >
            <span className="text-gray-500 text-sm tracking-[0.3em] uppercase font-medium mb-4 block">
              Archive / 档案
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-8">
              工作经验
            </h2>
            
            <div className="mt-12 p-6 bg-white/5 border border-white/10">
              <span className="text-gray-500 text-sm tracking-wider uppercase mb-4 block">教育背景</span>
              <h3 className="text-xl font-bold text-white mb-2">{education.school}</h3>
              <p className="text-gray-400 mb-2">{education.major}</p>
              <p className="text-gray-500 text-sm">{education.period}</p>
            </div>
          </motion.div>

          <div className="lg:col-span-8">
            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <motion.div 
                  key={exp.company}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="group"
                >
                  <div className="flex flex-col md:flex-row md:items-start gap-6 p-6 bg-white/[0.02] border border-white/5 hover:border-white/10 transition-colors">
                    <div className="md:w-1/3">
                      <span className="text-gray-500 text-sm tracking-wider uppercase">
                        {exp.period}
                      </span>
                    </div>
                    <div className="md:w-2/3">
                      <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-gray-300 transition-colors">
                        {exp.position}
                      </h3>
                      <p className="text-lg text-gray-400 mb-4">{exp.company}</p>
                      <p className="text-gray-500 mb-6 leading-relaxed">
                        {exp.description}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {exp.highlights.map((highlight) => (
                          <span 
                            key={highlight} 
                            className="px-3 py-1 text-sm bg-white/5 text-gray-400 border border-white/10"
                          >
                            {highlight}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
