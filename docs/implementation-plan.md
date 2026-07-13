# 分阶段实施计划

## 1. 当前阶段状态

第一至第五阶段已完成：项目审查与重构方案、首页全新 UI、PDF 真实案例与内容落地、概念背景图生成、详情页与性能优化均已进入 Git 历史。

第三阶段交付状态：

1. 从公司画册落地 7 个案例、21 张案例图，并统一标注为“设计效果图”。
2. 从平台手册落地 AI 智能展示、AI 数据处理、AI 设备集成三大系统的真实内容与配图。
3. 建立案例、平台、资质、业务和公司介绍的强类型数据与集中媒体配置。
4. 资质证书仅展示标题区域，不公开证书编号，也不推断当前有效状态。
5. 详细页码、图像对象和页面用途记录在 `asset-source-map.md`。

当前开发阶段已完成。未知联系人、体验 URL 和资质时效继续保持为待确认项，不编造，详见 `docs/remaining-todos.md`。

## 2. 第二阶段：首页全新 UI

目标：在不依赖 PDF 最终提图的前提下，完成全新视觉语言、首页构图和响应式骨架；使用明确的高质量临时媒体占位，不沿用旧 Demo 外观。

工作项：

- 重建全局设计 Token、排版、网格、按钮、展签、导航和动效系统。
- 重写 Hero，删除外链 Unsplash、模拟终端、设备 ID、延迟和假在线界面。
- 重写“从空间到智能”，建立实体空间向数字展厅过渡。
- 把传统业务、案例、三大系统、数字人、联动、交付、资质、关于和 CTA 改成策展式章节。
- 建立统一数字导览光流组件。
- 建立 `prefers-reduced-motion` 基线。
- 桌面与移动端同时完成，不先堆完桌面再补手机。

建议组件结构：

```text
src/
  components/
    layout/        SiteHeader, SiteFooter, PageShell
    primitives/    Button, ExhibitLabel, SectionIntro, MediaFrame
    motion/        Reveal, MaskReveal, LightFlow
    home/          HomeHero, SpaceToIntelligence, BusinessGallery,
                   FeaturedCases, PlatformJourney, DigitalHumanStage,
                   LinkageMap, DeliveryRoute, QualificationWall,
                   AboutHall, FinalInvitation
  config/          brand.ts, links.ts, media.ts, seo.ts
  data/            navigation.ts, business.ts, platform.ts, cases.ts,
                   qualifications.ts, about.ts
  pages/           HomePage.tsx
  styles/          tokens.css, base.css, motion.css
```

第二阶段验收：第一眼与旧 Demo 明显不同；无玻璃卡片墙、无雷达终端、无紫色霓虹、无虚构交互。

## 3. 第三阶段：PDF 真实案例和内容落地

目标：用可追溯的真实资料替换全部占位内容。

工作项：

- 从公司画册提取 6-8 个首页案例和详情页完整图组。
- 从平台手册整理三大系统、应用场景和部署能力。
- 每张图记录 PDF、页码、项目、图像类型和用途。
- 区分实景图、设计效果图、概念图。
- 将资质整理为代表性类别；证书编号未经确认不展示。
- 公司介绍使用 PDF 可确认内容，删除“领先、国家级”等未经证实的宣传语。
- 建立强类型数据模型，页面不再硬编码业务文案。

建议案例类型：

```ts
type CaseStudy = {
  slug: string;
  title: string;
  category: CaseCategory;
  summary: string;
  source: { pdf: string; pages: number[] };
  media: Array<{
    src: string;
    srcSet?: string;
    alt: string;
    kind: 'photo' | 'render';
  }>;
};
```

## 4. 第四阶段：生成并替换概念背景图

目标：形成统一且高质量的三组概念视觉，不混入真实案例。

工作项：

- 基于正式 Logo、单一数字人和参考方法生成 Hero、平台、数字人三类概念图。
- 不复制参考网站建筑、人物或构图。
- 生成前明确文字安全区和桌面/移动裁切策略。
- 原图保留；输出 AVIF、WebP 和 JPEG fallback。
- 对人物手部、服装文字、空间透视、屏幕内容做人工质量检查。
- 每处显式登记为概念视觉。

## 5. 第五阶段：详情页、响应式与性能

目标：完成正式网站结构和上线质量。

页面：

- 展馆与空间
- 智能展陈
- AI 数字人
- 项目案例列表
- 项目案例详情
- 关于我们

路由策略：在 React 技术栈内增加轻量路由能力，不迁移框架。首页锚点保留，详情页使用稳定 URL；每页管理 title、description、Open Graph 和 canonical。

优化项：

- 图片组件统一 `picture/srcset/sizes`。
- Hero 图预加载、非首屏懒加载、固定宽高比。
- 路由级代码分割。
- 删除未使用依赖、死代码、旧占位组件和旧样式。
- 联系表单仅前端验证和明确“演示提交”反馈，不做虚假服务时效承诺。
- 键盘、焦点、对比度、ARIA、reduced motion 完整检查。

## 6. 数据与配置边界

- `brand.ts`：展示品牌、法定主体、平台品牌、数字人品牌、版权信息。
- `links.ts`：数字人体验、咨询入口、电话、邮箱、地图等链接。
- `media.ts`：全部本地图片路径、响应式源、OG 图。
- `cases.ts`：可独立维护的真实案例。
- `qualifications.ts`：只存已核验资质。
- `about.ts`：公司简介和服务能力。
- 页面组件只负责呈现，不承载品牌事实和长列表数据。

## 7. 验证矩阵

### 工程

- 安装依赖并生成有效锁文件。
- TypeScript 检查。
- Production build。
- 清理控制台错误和 React 警告。
- 检查未使用依赖和重复组件。

### 路由与内容

- 所有导航、锚点、详情路由和返回路径。
- 数字人体验链接新标签打开且安全属性正确。
- 所有项目名称与 PDF 页码映射。
- 无 `example.com`、无占位项目、无虚构证书编号。

### 视觉与响应式

- 1920×1080、1440×900、1280×800。
- 1024px 平板、768px 小平板。
- 390×844、375×812 手机。
- 桌面/手机截图逐屏检查：裁切、文字安全区、导航、CTA、底部留白。

### 性能与可访问性

- LCP、CLS、图片体积和首屏请求数。
- 键盘导航、可见焦点、对比度、alt、ARIA。
- `prefers-reduced-motion` 实机验证。
- 慢速网络下首屏可读、媒体渐进加载。

## 8. 实施顺序与检查点

1. 基线检查点：Git/备份、依赖和构建基线。
2. 设计系统检查点：Token、排版、导航、动效原语。
3. 首页骨架检查点：全新章节构图和响应式。
4. 真实资料检查点：案例、资质、平台内容与来源表。
5. 概念视觉检查点：三类图完成并优化。
6. 详情页检查点：路由、SEO、完整内容。
7. 上线前检查点：构建、截图、性能、可访问性和 TODO 清单。

## 9. 当前不阻塞、但上线前必须确认

- `DIGITAL_HUMAN_DEMO_URL` 真实值。
- 数字人正式产品名。
- 公司关联/历史主体展示口径。
- 联系电话、邮箱、地址、ICP备案。
- 资质有效期和编号。
- 是否允许公开平台手册中的具体客户案例及成效百分比；默认不公开百分比。

## 10. 最终交付文档

项目全部完成后补充：

- `docs/final-change-log.md`
- `docs/remaining-todos.md`
- `docs/asset-source-map.md`

并明确列出修改文件、PDF 提取内容、真实项目图、概念图、待确认事项、体验链接配置位置、启动/构建方式和建议人工精修项。
