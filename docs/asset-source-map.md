# 资产来源映射

本文件记录第三阶段已接入网站的 PDF 图片资产。页码均指 PDF 文件页码（从 1 开始），不是画册页面中印刷的跨页编号。

## 1. 提取规则

- 不使用整页 PDF 截图作为网站图片。
- 从 PDF 图像对象中提取独立画面，去除页眉、页脚、项目说明和装饰边框。
- 案例画面按公司画册属性统一标注为“设计效果图”，不表述为完工实景。
- `materials/extracted/` 保存原始像素提取版本，不进入网站构建；页面读取 `public/assets/` 下的 WebP 优化版本。
- 生成脚本：`scripts/extract_pdf_assets.py`。

## 2. 首页案例

来源文件：`materials/pdf/数字慧道公司画册.pdf`

| 项目 | PDF 页 | 印刷跨页 | PDF 图像序号 | 网站目录 | 属性 |
|---|---:|---:|---|---|---|
| 泸州市党员干部法纪教育中心 | 7 | 09/10 | 主图 2；细节 0、1 | `public/assets/cases/luzhou-discipline-education/` | 设计效果图 |
| 四川省武胜县中国南方丝绸博物馆 | 12 | 19/20 | 主图 2；细节 0、3 | `public/assets/cases/wusheng-silk-museum/` | 设计效果图 |
| 重庆市金融博物馆 | 15 | 25/26 | 主图 6；细节 7、5 | `public/assets/cases/chongqing-finance-museum/` | 设计效果图 |
| 四川航天技术研究院科普馆 | 21 | 37/38 | 主图 7；细节 4、5 | `public/assets/cases/aerospace-science-museum/` | 设计效果图 |
| 成都环境集团汇锦水务数字化展厅 | 23 | 41/42 | 主图 2；细节 0、1 | `public/assets/cases/huijin-water-digital-hall/` | 设计效果图 |
| 成都师范学院校史馆 | 31 | 57/58 | 主图 3；细节 0、2 | `public/assets/cases/chengdu-normal-university-history/` | 设计效果图 |
| 成都现代农业天府源环境空间设计 | 38 | 71/72 | 主图 4；细节 0、1 | `public/assets/cases/tianfuyuan-environment-space/` | 设计效果图 |

每个案例输出：

- `materials/extracted/cases/{slug}/source-p{page}-image{index}.jpg`：原始像素备份。
- `main-768.webp`、`main-1166.webp`：响应式主图。
- `detail-01-640.webp`、`detail-02-640.webp`：细节图。

## 3. 修远苍擎平台

来源文件：`materials/pdf/（已压缩）修远苍擎AI展览展示云平台-电子版手册.pdf`

| 网站用途 | PDF 页 | 图像序号 | 输出文件 | 资料属性 |
|---|---:|---:|---|---|
| AI 智能展示系统 | 11 | 17 | `public/assets/platform/ai-display.webp` | 手册应用场景图 |
| AI 数据处理系统 | 14 | 4 | `public/assets/platform/ai-data.webp` | 手册内容处理应用图 |
| AI 设备集成系统 | 16 | 0 | `public/assets/platform/ai-device.webp` | 手册中控设备应用图 |

平台原始提取版本位于 `materials/extracted/platform/`。

## 4. 代表性资质

来源文件：`materials/pdf/数字慧道公司画册.pdf` 第 4 页。

| 图像序号 | 输出文件 | 展示名称 |
|---:|---|---|
| 3 | `public/assets/qualifications/qualification-01.webp` | 建筑业企业资质证书 |
| 4 | `public/assets/qualifications/qualification-02.webp` | 工程设计资质证书 |
| 2 | `public/assets/qualifications/qualification-03.webp` | 博物馆陈列展览施工资质 |
| 1 | `public/assets/qualifications/qualification-04.webp` | 博物馆陈列展览设计资质 |

资质原始提取版本位于 `materials/extracted/qualifications/`。网站版仅保留证书标题区域，不展示证书编号，不对有效期和当前有效状态作结论。

## 5. 页面内容来源

| 内容 | 来源 |
|---|---|
| 公司介绍 | 公司画册第 3 页 |
| 资质名称与等级 | 公司画册第 4 页 |
| 平台定义与三大系统 | 平台手册第 6、8 页 |
| AI 智能展示能力 | 平台手册第 10 页 |
| AI 数据处理能力 | 平台手册第 13 页 |
| AI 设备集成能力 | 平台手册第 15-16 页 |

平台手册第 7、17-19 页包含成本和成效百分比，因缺少商务与法务复核，本阶段未在官网使用。

## 6. 第四阶段概念视觉

下列素材由图像生成模型原创生成，只用于页面氛围与功能概念表达；不用于项目案例、资质或客户成果的事实证明。

| 网站用途 | 原始文件 | 网站输出 | 视觉属性 | 页面位置 |
|---|---|---|---|---|
| 未来展厅 Hero（当前） | `materials/generated/hero-digital-guide-original.png` | `public/assets/generated/hero-digital-guide-{960,1600}.{avif,webp,jpg}` | 概念视觉；基于已提供数字人形象作身份参考 | 首页首屏背景 |
| 未来展厅 Hero（初版保留） | `materials/generated/hero-future-exhibition-original.png` | `public/assets/generated/hero-future-exhibition-{960,1600}.{avif,webp,jpg}` | 概念视觉 | 原始备选 |
| AI 平台空间 | `materials/generated/platform-system-original.png` | `public/assets/generated/platform-system-{960,1600}.{avif,webp,jpg}` | 概念视觉 | AI 平台章节背景 |
| AI 数字人终端 | `materials/generated/digital-human-stage-original.png` | `public/assets/generated/digital-human-stage-{480,960}.{avif,webp,jpg}` | 概念视觉；基于已提供数字人形象作身份参考 | 数字人章节主视觉 |
| 空间实践页展厅背景 | `materials/generated/exhibition-corridor-original.png` | `public/assets/generated/exhibition-corridor-{960,1600}.{avif,webp,jpg}` | 用户提供的展厅氛围图 | `/spaces` 页首背景 |
| AI 数字人页首背景 | `materials/generated/digital-human-technology-original.png` | `public/assets/generated/digital-human-technology-{960,1600}.{avif,webp,jpg}` | 图像生成模型原创概念视觉 | `/digital-human` 页首背景 |
| 项目案例页首背景 | `materials/generated/cases-archive-original.png` | `public/assets/generated/cases-archive-{960,1600}.{avif,webp,jpg}` | 图像生成模型原创概念视觉 | `/cases` 页首背景 |
| 关于我们页首背景 | `materials/generated/about-studio-original.png` | `public/assets/generated/about-studio-{960,1600}.{avif,webp,jpg}` | 图像生成模型原创概念视觉 | `/about` 页首背景 |
| 数字人形象资料 | `materials/digital-human/数字人形象{1,2,3}.png` | `public/assets/digital-human/avatar-{01,02,03}-{480,960}.{avif,webp,jpg}` | 用户提供的形象资料 | `/digital-human` 形象库 |

生成提示词、构图安全区和用途记录在 `docs/concept-visual-prompts.md`；派生格式由 `scripts/optimize_generated_assets.py` 生成。
