# 最终改动记录

## 第五阶段

- 新增轻量客户端路由：`/spaces`、`/smart-exhibition`、`/digital-human`、`/cases`、`/cases/:slug`、`/about`。
- 新增 7 个可直达的项目详情 URL；详情页展示来源、页码、设计效果图属性和三张项目图片。
- 导航、页脚、案例详情入口与 CTA 均使用站内无刷新跳转，并保留浏览器前进/后退行为。
- 为每个路由写入独立 title、description、canonical 与 Open Graph 基础元数据。
- 概念图以 `picture` 提供 AVIF、WebP、JPEG 回退；首屏图片高优先级加载，非首屏图片维持懒加载。
- 完成 390px 与 1440px 的所有页面路由、SEO、导航和无横向溢出检查。

## 验证

- `tsc --noEmit` 通过。
- `vite build` 通过。
- 所有首页与详情路由均无控制台错误；案例入口可正确跳转至 `/cases/:slug`。
