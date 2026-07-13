# 文博空间与 AI 智能展陈综合服务网站 Demo

本项目是一个展示企业“传统展馆与空间建设”和“AI 智能展陈”一体化服务能力的演示网站。

## 开发技术栈

- React 19
- TypeScript
- Vite
- Tailwind CSS (v4)
- Framer Motion

## 项目结构

\`\`\`
src/
  components/     # 页面分块组件
  config/         # 品牌、链接和媒体配置
  data/           # 页面内容数据（案例、业务、资质等）
  utils/          # 工具函数
  App.tsx         # 根组件
\`\`\`

## 替换本地素材和资料

本项目中的所有具体业务数据和图片都是占位符。在继续开发时，请在以下目录或文件中修改：

1. **基本信息和配置**: 修改 \`src/config/brand.ts\` 和 \`src/config/links.ts\`
2. **案例数据**: 修改 \`src/data/cases.ts\`
3. **资质数据**: 修改 \`src/data/qualifications.ts\`
4. **图片素材**: 本项目组件中目前使用了 CSS 渐变生成的占位图组件 (\`<PlaceholderImage />\`)，你可以建立 \`public/assets/\` 文件夹并使用真实的 \`<img>\` 标签替换占位图组件。

推荐的图片素材放置位置：
- \`public/assets/hero/\`
- \`public/assets/cases/\`
- \`public/assets/platform/\`
- \`public/assets/digital-human/\`
- \`public/assets/qualifications/\`
- \`public/assets/about/\`

## 本地启动

\`\`\`bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build
\`\`\`
