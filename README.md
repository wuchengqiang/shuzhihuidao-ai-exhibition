# 数字慧道 · 文博空间与 AI 智能展陈

数字慧道企业官网前端，围绕“未来数字艺术展馆”重新构建视觉系统，展示传统展陈、AI 展陈平台与数字人产品能力。

## 技术栈

- React 19
- TypeScript
- Vite 6
- Tailwind CSS 4
- Motion

## 本地开发

```bash
pnpm install
pnpm dev
```

默认开发地址为 `http://localhost:3000`。

## 常用命令

```bash
pnpm lint     # TypeScript 类型检查
pnpm build    # 生产构建
pnpm preview  # 预览生产构建
```

## 配置

复制 `.env.example` 为 `.env.local`，按需设置：

```bash
VITE_DIGITAL_HUMAN_DEMO_URL="https://example.com"
```

未配置数字人体验地址时，页面会展示“体验通道配置中”，不会跳转到虚假链接。

## 资料与设计文档

- `docs/current-project-audit.md`：原项目审查
- `docs/content-map.md`：内容映射
- `docs/design-system-plan.md`：视觉重构方案
- `docs/asset-manifest.md`：素材清单
- `docs/implementation-plan.md`：实施计划

PDF 原始资料保存在 `materials/pdf/`，因体积较大不纳入 Git。后续阶段将从 PDF 落地真实案例图文。
