# 个人作品集网站

高完成度的个人作品集网站，专为应聘 Topbook AI 内容编辑岗位设计。

## 特性

- **极简设计** - Apple 级细节感，Notion 式信息秩序
- **动效流畅** - Framer Motion 驱动的平滑动画
- **响应式** - 完美支持桌面、平板、手机
- **暗黑模式** - 自动跟随系统，支持手动切换
- **SEO 优化** - 完整的元数据配置

## 技术栈

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS v4
- Framer Motion
- Lucide Icons

## 本地开发

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

打开 http://localhost:3000 查看。

## 构建部署

```bash
# 构建生产版本
npm run build

# 本地预览构建结果
npm run start
```

## Vercel 部署

1. 将代码推送到 GitHub
2. 在 Vercel 导入项目
3. 自动部署完成

## 自定义配置

### 修改联系信息

编辑 `src/components/Contact.tsx` 中的联系信息。

### 修改作品集

编辑 `src/components/Portfolio.tsx` 中的 projects 数组。

### 修改个人介绍

编辑 `src/components/About.tsx` 中的内容。

## 文件结构

```
src/
├── app/
│   ├── layout.tsx      # 根布局
│   ├── page.tsx        # 主页面
│   └── globals.css     # 全局样式
└── components/
    ├── Hero.tsx        # 首屏
    ├── About.tsx       # 关于我
    ├── Strengths.tsx   # 核心能力
    ├── Portfolio.tsx   # 作品展示
    ├── WhyTopbook.tsx  # 为什么是 Topbook
    └── Contact.tsx    # 联系
```

## 设计规范

- 主色调: #0066FF (蓝色强调)
- 背景: #FAFAFA (亮) / #0A0A0A (暗)
- 字体: Source Sans 3 + JetBrains Mono
- 间距: 8px 网格系统
