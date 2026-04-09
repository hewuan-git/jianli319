import React from 'react';
import { motion } from 'framer-motion';

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: '塔塔依·TATA EASE',
      category: '品牌策划 Branding',
      year: '2024',
      location: '汕头',
      description: '女装品牌0-1全案策划，包含品牌概念策划、品牌视觉与包装设计、产品规划与门店运营、社媒营销传播规划。',
      tags: ['品牌策划', '视觉设计', '小红书运营', '爆文'],
      image: 'image2.jpeg',
    },
    {
      id: 2,
      title: '诸老大·中国非遗品牌',
      category: '新媒体运营 Social Media',
      year: '2024',
      location: '湖州',
      description: '中国枕头粽首创者，负责年度营销日历规划、达人投放对接、公众号内容运营。鲁迅曾致信友人"购湖州诸姓粽子"。',
      tags: ['公众号运营', '达人投放', '年度营销', '非遗文化'],
      image: 'image3.jpeg',
    },
    {
      id: 3,
      title: 'HAYDON 黑洞',
      category: '新媒体运营 Social Media',
      year: '2022',
      location: '广州',
      description: '全球高端美妆零售品牌华南首店，负责文案策划与排版设计、摄影策划与执行等后期宣传工作。',
      tags: ['文案策划', '摄影执行', '高端美妆'],
      image: 'image4.jpeg',
    },
    {
      id: 4,
      title: '汇正研究所',
      category: '新媒体运营 Social Media',
      year: '2022',
      location: '上海',
      description: '上海汇正财经所属研究机构，负责分析师故事文案策划、排版设计，传达研究所长期扎根细分产业领域的专业形象。',
      tags: ['文案策划', '排版设计', '财经'],
      image: 'image5.jpeg',
    },
    {
      id: 5,
      title: '敦煌研究院',
      category: '新媒体运营 Social Media',
      year: '2021',
      location: '敦煌',
      description: '负责「敦煌乐礼」中国风礼盒产品文案策划及媒体推广工作。礼盒于敦煌研究院天猫淘宝店、线下文创店均有售。',
      tags: ['产品文案', '媒体推广', '文创'],
      image: 'image6.jpeg',
    },
    {
      id: 6,
      title: '无态 WUTAI',
      category: '时尚拍摄 Photography',
      year: '2022',
      location: '广州',
      description: 'LGBTQ+群体生活方式品牌，负责品牌首次上线形象拍摄（平面Lookbook、品宣形象片），策划执行摄影主题风格、模特选角等。',
      tags: ['摄影策划', '形象拍摄', '品牌日'],
      image: 'image10.jpeg',
    },
    {
      id: 7,
      title: '卓航控股集团',
      category: '品牌设计 Brand Design',
      year: '2021',
      location: '香港',
      description: '香港联交所主板上市企业，负责品牌视觉形象升级，包括市场调研、品牌定位、Logo升级设计及VI/SI应用系统。',
      tags: ['品牌策划', 'VI设计', '上市企业'],
      image: 'image14.jpeg',
    },
    {
      id: 8,
      title: '媒体公关',
      category: 'Public Relations',
      year: '2019-2022',
      location: '广州',
      description: '负责公司媒体公关资源维护，国内外奖项申报（FRAME AWARDS、DNA、IDA、缪斯奖等），杂志投稿（《FRAME》《瑞丽家居》等）。',
      tags: ['媒体公关', '奖项申报', '杂志投稿'],
      image: 'image23.jpeg',
    },
  ];

  return (
    <section id="projects" className="py-24 lg:py-32 bg-black relative">
      <div className="container mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <span className="text-gray-500 text-sm tracking-[0.3em] uppercase font-medium mb-4 block">
            Archive / 作品
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
            精选项目
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {projects.map((project, index) => (
            <motion.article 
              key={project.id}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden bg-gradient-to-br from-gray-900 to-gray-800 aspect-[16/10] mb-6">
                <img 
                  src={`/src/assets/images/${project.image}`}
                  alt={project.title}
                  className="w-full h-full object-cover opacity-70 group-hover:opacity-90 group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                
                <div className="absolute top-6 left-6">
                  <span className="px-3 py-1 text-xs bg-white/10 text-white/80 backdrop-blur-sm">
                    {project.category}
                  </span>
                </div>

                <div className="absolute bottom-6 left-6 right-6">
                  <div className="flex flex-wrap gap-2 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                    {project.tags.map((tag) => (
                      <span key={tag} className="px-3 py-1 text-xs bg-white/20 text-white backdrop-blur-sm">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-gray-500 text-xs tracking-[0.2em] uppercase">
                    {project.location} / {project.year}
                  </span>
                </div>
                <h3 className="text-2xl lg:text-3xl font-bold text-white group-hover:text-gray-300 transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {project.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
