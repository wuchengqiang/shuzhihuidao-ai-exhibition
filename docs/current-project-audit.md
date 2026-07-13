# 当前项目审查报告

审查日期：2026-07-13  
审查范围：现有 React Demo、两份 PDF、品牌/数字人/参考图片、三个参考官网。  
阶段约束：本文件属于第一阶段分析成果；本阶段未修改 `src/`、依赖和页面资产。

## 1. 总体判断

当前项目可以作为“技术与业务章节骨架”继续使用，但不能作为视觉基础继续迭代。它已经具备单页分区、配置文件、数据文件和 Motion 动效能力，适合保留 React + TypeScript + Vite + Tailwind CSS 技术栈；但页面仍是典型深色科技官网 Demo：渐变、网格、玻璃面板、圆形雷达、终端框、卡片和高频循环动效占主导，与“未来数字艺术展馆”的空间体验目标明显不符。

建议保留工程骨架和正确业务逻辑，重新建立页面构图、视觉系统、媒体系统、组件结构与内容数据。不是换肤，而是重新设计。

## 2. 技术栈与运行方式

| 项目 | 当前状态 | 审查意见 |
|---|---|---|
| 框架 | React 19 + TypeScript | 保留 |
| 构建 | Vite 6 | 保留 |
| 样式 | Tailwind CSS 4，集中入口为 `src/index.css` | 保留，但重建 Token 和组件样式 |
| 动效 | Motion 12（`motion/react`） | 保留，减少循环动效并补齐 reduced motion |
| 图标 | Lucide React | 保留，限制为功能性图标 |
| 页面 | 单页应用，无路由库 | 首页保留锚点；详情页阶段引入轻量路由 |
| 启动 | `npm run dev` | 命令定义完整，尚未在本阶段安装依赖 |
| 类型检查 | `npm run lint` 实际执行 `tsc --noEmit` | 可用，但不是真正 ESLint |
| 构建 | `npm run build` | 需在实施阶段验证 |

工程风险：

- `package-lock.json` 是 0 字节，不能作为有效锁文件；实施阶段需重新生成。
- 当前目录不是 Git 仓库，无法直接创建分支或提交检查点。进入第二阶段前需先初始化 Git 或建立完整备份检查点。
- `clean` 脚本使用 `rm -rf`，在当前 Windows 环境兼容性差。
- `@google/genai`、`express`、`dotenv` 等依赖在当前前端代码中未见实际使用，后续应核验并删除无用依赖。
- Vite alias 将 `@` 指向项目根目录而非 `src`，可维护性一般。
- 当前依赖 Google Fonts 外链，在中国大陆网络环境中存在稳定性和 LCP 风险。

## 3. 结构、路由与页面顺序

当前是单页锚点结构：

1. Navbar
2. Hero
3. CorePositioning
4. TraditionalBusiness
5. Cases
6. Platform
7. DigitalHuman
8. SmartLinkage
9. ServiceProcess
10. Qualifications
11. About
12. FinalCTA
13. Footer

导航锚点为 `#hero`、`#traditional-business`、`#platform`、`#digital-human`、`#cases`、`#about`。已有滚动监听和移动菜单逻辑，可保留思路但需重写视觉和可访问性实现。当前没有独立详情页、404、SEO 路由元数据或案例详情路由。

建议后续路由：

- `/` 首页
- `/space` 展馆与空间
- `/intelligent-exhibition` 智能展陈
- `/digital-human` AI 数字人
- `/cases` 项目案例
- `/cases/:slug` 案例详情
- `/about` 关于我们

## 4. 组件与可复用程度

### 可保留的工程思想

- `App.tsx` 已按章节拆分，没有把全部内容堆在根组件。
- `src/config/` 与 `src/data/` 已有初步分离。
- 数字人体验链接被集中在 `src/config/links.ts`。
- 组件已使用语义化 `section`、标题和按钮/链接基础结构。
- Motion 已用于进入视口揭示，可作为后续动效基础。

### 应重构或替换

- `Hero.tsx` 326 行，包含远程 Unsplash 背景、模拟终端、全息 SVG 人形、延迟数字、设备 ID 和多层循环动画，既重又包含不真实信息，应整体重写。
- `PlaceholderImage` 被多个业务区重复调用，必须由真实 PDF 图片或明确标记的概念视觉替换。
- `CorePositioning`、`SmartLinkage`、`ServiceProcess`、`Qualifications` 仍以规则卡片/横排卡片表达，违背新的策展式构图。
- `Platform` 以旋转圆环、雷达和图标代替真实概念视觉，信息表达抽象且模板化。
- `DigitalHuman` 模拟终端、音频波形和扫描线，容易被误认为真实在线交互界面，不符合本次限制。
- `FinalCTA` 以“12 小时联系”等未经确认的模拟反馈对外承诺，应删除或改成中性反馈。

## 5. 内容真实性审查

当前源码包含多项不能直接上线的内容：

| 位置 | 当前内容 | 风险 | 处理原则 |
|---|---|---|---|
| `brand.ts` | 成都时代慧道科技有限公司 | 与用户指定主品牌、正式 Logo 不一致 | 主展示品牌改为“数字慧道”；法定主体按正式资料配置 |
| `brand.ts` | 遨匣 AI 数字人 | 本地正式资料未确认 | 标记 TODO，未经确认不公开使用 |
| `links.ts` | `example.com` | 占位链接 | 必须由真实地址替换后才能发布 |
| `cases.ts` | “党建文化馆项目”等泛化名称 | 非真实案例名 | 全部由 PDF 可核验项目替换 |
| `qualifications.ts` | 多个证书编号 | 与 PDF 无对应核验，疑似占位 | 删除编号，仅使用 PDF 可确认类别；编号需人工核验 |
| `About.tsx` | “业内领先”“国家级”等 | 缺乏资料支持 | 改为 PDF 可证实的客观介绍 |
| Hero | AOXIA-HOLO、12ms、LIVE | 模拟真实运行状态 | 删除 |
| CTA | 12 小时内联系 | 未提供服务承诺 | 删除 |

## 6. 样式与视觉审查

现有视觉特征：

- 深色背景 + 青蓝渐变 + 网格 + 光晕。
- 大量边框面板、玻璃拟态和小型“系统标签”。
- Hero 左文右终端，属于常见 SaaS/AI 官网构图。
- 章节宽度高度一致，缺乏“进入不同展厅”的空间节奏。
- 图片全部为占位或外链，无法建立展馆项目可信度。
- 英文伪系统文案过多，中文业务内容的优先级反而降低。
- Hero 和多个组件使用超大圆角，与新规范冲突。

现有动效特征：

- 淡入、位移和 pathLength 揭示可保留。
- `animate-spin`、`animate-ping`、`animate-pulse`、`animate-bounce` 分布过多。
- 多个元素无限循环，整体更像设备控制台而不是艺术展馆。
- 未发现统一的 `prefers-reduced-motion` 策略。

## 7. 素材现状

- 正式 Logo：1 份，透明 PNG，可用，但后续需要深/浅背景适配版和 SVG/高分辨率导出。
- 数字人：1 个成熟形象、1 张界面截图。人物可作为原型参考，但现有服装、背景与官网高端定位不完全一致；界面截图仅适合内部参考，不宜直接作为首屏素材。
- 参考截图：Museum of the Future 2 张、teamLab 2 张、讯飞 2 张，仅用于方法学习。
- `materials/generated/` 当前为空。
- 当前没有 `public/` 目录，也没有任何已落地的 Web 图片资产。
- 两份 PDF 共 64 页，均主要为转曲/图像内容；已逐页渲染并 OCR 辅助审查。

## 8. 参考官网实际访问结论

访问日期：2026-07-13。

- [Museum of the Future 官网](https://museumofthefuture.ae/en)：首屏只讲一个命题，主视觉占满环境，CTA 极少；下滚后以大留白和体验章节继续叙事。可学习“入口仪式、单屏单观点、明暗转场”，不复制其建筑、文案和视频。
- [teamLab 无界官网](https://www.teamlab.art/zh-hans/e/tokyo/)：强调“没有地图的美术馆”和作品跨空间流动；可学习“连续世界、暗场大图、弱 UI、作品间流动关系”，不复制作品图和具体编排。
- [讯飞 AI 虚拟人官网](https://virtual-man.xfyun.cn/content/index.html)：产品、终端、场景、能力和商务入口层级清晰；可学习 B 端信息清晰度和数字人/终端/大屏关系，不复制人物、界面和能力宣称。

## 9. 审查结论

项目的“业务章节顺序”和“组件/配置分离方向”有复用价值，其余视觉呈现应视为待替换原型。第二阶段应以新设计系统和新首页构图为起点，重写 Hero、导航、章节布局和动效，并严格把真实案例、平台资料、概念视觉分开管理。

