# Arxiv 论文收集器

一个现代化的 Web 应用，用于自动获取、收集和管理 Arxiv 研究论文，并提供 AI 智能总结。

## 功能特点

- 🔍 按研究方向自动获取最新论文
- 🎯 支持多个研究领域（机器人、NLP、计算机视觉、智能体、机器学习、强化学习）
- 🤖 基于 DeepSeek API 的 AI 论文总结
- 💾 保存论文到个人收藏
- 📱 响应式设计，支持桌面和移动端
- 🎨 简洁现代的 UI，使用 Tailwind CSS
- 💻 基于 Next.js 14 和 TypeScript 构建

## 开始使用

### 前置要求

- Node.js 18+ 已安装
- DeepSeek API key（从 https://platform.deepseek.com/ 获取）

### 安装步骤

1. 安装依赖：
```bash
npm install
```

2. 配置 DeepSeek API key：
```bash
# 复制示例环境变量文件
cp .env.local.example .env.local

# 编辑 .env.local 并添加你的 DeepSeek API key
DEEPSEEK_API_KEY=你的实际API密钥
```

3. 运行开发服务器：
```bash
npm run dev
```

4. 在浏览器中打开 [http://localhost:3000](http://localhost:3000)

## 使用说明

### 获取最新论文
- 点击任意研究方向按钮（机器人、NLP、计算机视觉等）
- 系统自动获取该领域最新的 20 篇论文
- 等待 AI 自动生成所有论文的中文总结

### AI 总结
- 每篇论文会自动生成 AI 总结，包含：
  - 核心创新点（2-3 个关键点）
  - 主要方法和思路
  - 潜在应用价值
- 总结由 DeepSeek API 生成，使用中文呈现

### 保存论文
- 点击论文卡片上的"保存"按钮将论文添加到收藏
- 已保存的论文存储在浏览器的本地存储中

### 管理收藏
- 切换到"已保存"标签页查看你的收藏
- 点击"删除"按钮从收藏中移除论文
- 收藏在浏览器会话之间持久保存

## 技术栈

- **框架**: Next.js 14
- **语言**: TypeScript
- **样式**: Tailwind CSS
- **API**: Arxiv API + DeepSeek API
- **存储**: 浏览器 localStorage

## 项目结构

```
arxiv-collector/
├── app/
│   ├── api/
│   │   ├── search/route.ts      # Arxiv API 集成
│   │   └── summarize/route.ts   # DeepSeek AI 总结
│   ├── layout.tsx               # 根布局
│   ├── page.tsx                 # 主页面
│   └── globals.css              # 全局样式
├── components/
│   ├── SearchBar.tsx            # 分类按钮组件
│   ├── PaperList.tsx            # 论文列表展示
│   └── SavedPapers.tsx          # 已保存论文展示
└── package.json
```

## 生产环境构建

```bash
npm run build
npm start
```

## 许可证

MIT
