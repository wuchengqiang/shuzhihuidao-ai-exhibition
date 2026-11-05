from pathlib import Path

from docx import Document
from docx.enum.section import WD_SECTION
from docx.enum.style import WD_STYLE_TYPE
from docx.enum.table import WD_CELL_VERTICAL_ALIGNMENT, WD_TABLE_ALIGNMENT
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Inches, Pt, RGBColor


OUT = Path('docs/deliverables/数字慧道文博空间与AI智能展陈项目简历素材.docx')
BLACK = '000000'
GRAY = '595959'
LIGHT_GRAY = 'F2F2F2'
BORDER = 'D9D9D9'
TABLE_BLUE = '1F4E78'


def set_run_font(run, size=10.5, color=BLACK, bold=False, italic=False):
    run.font.name = 'Microsoft YaHei'
    run._element.rPr.rFonts.set(qn('w:eastAsia'), 'Microsoft YaHei')
    run._element.rPr.rFonts.set(qn('w:ascii'), 'Arial')
    run._element.rPr.rFonts.set(qn('w:hAnsi'), 'Arial')
    run.font.size = Pt(size)
    run.font.color.rgb = RGBColor.from_string(color)
    run.bold = bold
    run.italic = italic


def border_cell(cell, color=BORDER):
    tc_pr = cell._tc.get_or_add_tcPr()
    tc_borders = tc_pr.first_child_found_in('w:tcBorders')
    if tc_borders is None:
        tc_borders = OxmlElement('w:tcBorders')
        tc_pr.append(tc_borders)
    for edge in ('top', 'left', 'bottom', 'right'):
        tag = qn(f'w:{edge}')
        element = tc_borders.find(tag)
        if element is None:
            element = OxmlElement(f'w:{edge}')
            tc_borders.append(element)
        element.set(qn('w:val'), 'single')
        element.set(qn('w:sz'), '6')
        element.set(qn('w:space'), '0')
        element.set(qn('w:color'), color)


def shade_cell(cell, fill):
    tc_pr = cell._tc.get_or_add_tcPr()
    shd = OxmlElement('w:shd')
    shd.set(qn('w:fill'), fill)
    tc_pr.append(shd)


def set_cell_margins(cell, top=90, start=120, bottom=90, end=120):
    tc_pr = cell._tc.get_or_add_tcPr()
    tc_mar = tc_pr.first_child_found_in('w:tcMar')
    if tc_mar is None:
        tc_mar = OxmlElement('w:tcMar')
        tc_pr.append(tc_mar)
    for side, value in [('top', top), ('start', start), ('bottom', bottom), ('end', end)]:
        item = tc_mar.find(qn(f'w:{side}'))
        if item is None:
            item = OxmlElement(f'w:{side}')
            tc_mar.append(item)
        item.set(qn('w:w'), str(value))
        item.set(qn('w:type'), 'dxa')


def set_table_widths(table, widths):
    table.autofit = False
    table.alignment = WD_TABLE_ALIGNMENT.LEFT
    tbl_pr = table._tbl.tblPr
    tbl_w = tbl_pr.first_child_found_in('w:tblW')
    if tbl_w is None:
        tbl_w = OxmlElement('w:tblW')
        tbl_pr.append(tbl_w)
    tbl_w.set(qn('w:w'), '9360')
    tbl_w.set(qn('w:type'), 'dxa')
    for row in table.rows:
        for i, cell in enumerate(row.cells):
            cell.width = Inches(widths[i])
            cell.vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.CENTER
            set_cell_margins(cell)
            border_cell(cell)


def set_repeat_header(row):
    tr_pr = row._tr.get_or_add_trPr()
    marker = OxmlElement('w:tblHeader')
    marker.set(qn('w:val'), 'true')
    tr_pr.append(marker)


def paragraph(doc, text='', size=10.5, color=BLACK, bold=False, after=5, before=0, style=None, alignment=None, italic=False):
    p = doc.add_paragraph(style=style)
    p.paragraph_format.space_before = Pt(before)
    p.paragraph_format.space_after = Pt(after)
    p.paragraph_format.line_spacing = 1.25
    if alignment is not None:
        p.alignment = alignment
    if text:
        set_run_font(p.add_run(text), size=size, color=color, bold=bold, italic=italic)
    return p


def heading(doc, text, level=1):
    p = doc.add_paragraph(style=f'Heading {level}')
    p.paragraph_format.keep_with_next = True
    p.paragraph_format.space_before = Pt(16 if level == 1 else 10)
    p.paragraph_format.space_after = Pt(7 if level == 1 else 5)
    set_run_font(p.add_run(text), size=15 if level == 1 else 12, color=BLACK, bold=True)
    return p


def bullet(doc, text):
    p = doc.add_paragraph(style='List Bullet')
    p.paragraph_format.space_after = Pt(3)
    p.paragraph_format.line_spacing = 1.2
    set_run_font(p.add_run(text), size=10.2)
    return p


def project_facts(doc):
    rows = [
        ('项目名称', '数字慧道文博空间与 AI 智能展陈官网'),
        ('项目类型', '企业官网前端重构 / 展览展示数字化品牌站'),
        ('技术栈', 'React 19、TypeScript、Vite 6、Tailwind CSS 4、Motion、Lucide React'),
        ('项目贡献', '前端 UI 重构、内容与资产工程化、路由与 SEO、响应式与性能优化'),
        ('交付状态', '本地构建与类型检查通过；上线前仍需配置数字人体验地址、确认部署路由回退与线上域名元数据'),
    ]
    for label, value in rows:
        p = doc.add_paragraph()
        p.paragraph_format.space_after = Pt(2)
        p.paragraph_format.line_spacing = 1.2
        set_run_font(p.add_run(f'{label}：'), size=9.8, bold=True)
        set_run_font(p.add_run(value), size=9.8)


def evidence_table(doc):
    headers = ['能力维度', '已核验实现', '面试可展开的技术点']
    rows = [
        ('内容与素材工程化', '将公司画册与 AI 平台手册中的 7 个案例、21 张案例图、3 组平台场景图和 4 张资质图拆分为本地资源，并保留页码与图像属性。', 'PDF 素材提取、来源映射、真实案例与概念图边界、响应式图片导出。'),
        ('多页面与 SEO', '实现首页、展馆与空间、智能展陈、AI 数字人、案例列表、关于页及 7 个案例详情 URL；按路由维护 title、description、canonical 与 OG 基础元数据。', '轻量客户端路由、History API、详情页参数解析、页面级代码分割。'),
        ('媒体性能与可访问性', '首屏使用 AVIF/WebP/JPEG 回退与高优先级加载；其余内容采用懒加载和异步解码；为导航、焦点和减少动效场景提供支持。', 'picture/srcset/sizes、fetchPriority、loading/decoding、prefers-reduced-motion、ARIA。'),
    ]
    table = doc.add_table(rows=1, cols=3)
    set_repeat_header(table.rows[0])
    for i, value in enumerate(headers):
        cell = table.rows[0].cells[i]
        shade_cell(cell, TABLE_BLUE)
        p = cell.paragraphs[0]
        p.paragraph_format.space_after = Pt(0)
        set_run_font(p.add_run(value), size=9.3, color='FFFFFF', bold=True)
    for row_idx, row_values in enumerate(rows):
        cells = table.add_row().cells
        for i, value in enumerate(row_values):
            if row_idx % 2 == 1:
                shade_cell(cells[i], 'F7FAFC')
            p = cells[i].paragraphs[0]
            p.paragraph_format.space_after = Pt(0)
            p.paragraph_format.line_spacing = 1.15
            set_run_font(p.add_run(value), size=8.9)
    set_table_widths(table, [1.35, 2.95, 2.20])
    return table


def set_styles(doc):
    section = doc.sections[0]
    section.top_margin = Inches(0.72)
    section.bottom_margin = Inches(0.7)
    section.left_margin = Inches(0.88)
    section.right_margin = Inches(0.88)
    section.header_distance = Inches(0.35)
    section.footer_distance = Inches(0.35)
    styles = doc.styles
    normal = styles['Normal']
    normal.font.name = 'Microsoft YaHei'
    normal._element.rPr.rFonts.set(qn('w:eastAsia'), 'Microsoft YaHei')
    normal.font.size = Pt(10.5)
    normal.paragraph_format.space_after = Pt(5)
    normal.paragraph_format.line_spacing = 1.25
    for style_name in ['Title', 'Heading 1', 'Heading 2', 'Heading 3']:
        style = styles[style_name]
        style.font.name = 'Microsoft YaHei'
        style._element.rPr.rFonts.set(qn('w:eastAsia'), 'Microsoft YaHei')
        style.font.color.rgb = RGBColor.from_string(BLACK)
    styles['Title'].font.size = Pt(22)
    styles['Heading 1'].font.size = Pt(15)
    styles['Heading 2'].font.size = Pt(12)
    for style_name in ['List Bullet', 'List Number']:
        style = styles[style_name]
        style.font.name = 'Microsoft YaHei'
        style._element.rPr.rFonts.set(qn('w:eastAsia'), 'Microsoft YaHei')
        style.font.size = Pt(10.2)
    footer = section.footer.paragraphs[0]
    footer.alignment = WD_ALIGN_PARAGRAPH.RIGHT
    set_run_font(footer.add_run('数字慧道文博空间与 AI 智能展陈项目简历素材'), size=8, color=GRAY)


def build():
    OUT.parent.mkdir(parents=True, exist_ok=True)
    doc = Document()
    set_styles(doc)

    title = doc.add_paragraph(style='Title')
    title.alignment = WD_ALIGN_PARAGRAPH.LEFT
    title.paragraph_format.space_after = Pt(3)
    set_run_font(title.add_run('数字慧道文博空间与 AI 智能展陈项目简历素材'), size=22, bold=True)
    paragraph(doc, '面向前端开发、全栈开发与 AI 应用前端岗位的项目经历素材', size=10.5, color=GRAY, after=14)

    heading(doc, '项目概述')
    paragraph(doc, '面向展览展示企业的官网前端重构项目。在保留 React、TypeScript、Vite 等既有技术底座和可维护配置的前提下，围绕“未来数字艺术展馆”重建信息架构、视觉系统和多页面体验；将公司画册与 AI 平台手册中的可核验案例、资质与场景资料转化为结构化内容和本地 Web 资源，并完成案例详情路由、SEO、响应式媒体和基础无障碍优化。项目以静态站点前端交付为目标，构建与类型检查已通过。', after=8)
    project_facts(doc)

    heading(doc, '核心亮点', 1)

    heading(doc, '① 从可运行 Demo 重构为面向展陈业务的多页面品牌官网', 2)
    bullet(doc, '在不更换 React 19、TypeScript、Vite 技术栈的前提下，重构首页、导航、页脚和展陈主题章节，形成“空间、内容、智能系统、案例、数字人”的完整内容表达。')
    bullet(doc, '采用组件化拆分与集中数据配置：页面组件负责呈现，品牌、链接、媒体、案例、平台与资质数据分别维护，降低后续内容替换和功能配置成本。')
    bullet(doc, '基于项目需求使用 Motion 构建入场揭示与路径动效，避免模拟实时运行状态、虚假终端界面和未经确认的服务承诺。')

    heading(doc, '② 建立可追溯的 PDF 资料落地与媒体资产管理流程', 2)
    bullet(doc, '从公司画册中整理 7 个代表项目并落地 21 张独立案例图，为项目名称、说明、来源页码、图像属性和详情页建立数据映射。')
    bullet(doc, '将 AI 平台手册中的展示、数据处理、设备集成三类场景转为网站内容；概念背景图与真实案例图分开管理，避免将生成图表述为工程实绩。')
    bullet(doc, '以 assets、materials/extracted、materials/generated 等目录区分网页运行资源、提取来源图与概念图原图，并通过文档记录素材来源、限制与导出策略。')

    heading(doc, '③ 实现轻量前端路由、案例详情页与页面级 SEO', 2)
    bullet(doc, '基于 History API 实现首页及 5 个主题页，并提供 7 个 /cases/:slug 案例详情 URL，支持站内无刷新跳转、浏览器前进/后退和返回案例列表。')
    bullet(doc, '使用 React lazy 与 Suspense 对路由页面分割加载；详情页根据 slug 读取案例数据，输出主图、细节图、类别、摘要与来源页码。')
    bullet(doc, '按页面更新 document title、description、canonical 与 Open Graph 基础元数据，为后续静态站部署与搜索分享提供基础。')

    heading(doc, '④ 用响应式图片与动效降级策略提升加载和可用性', 2)
    bullet(doc, '概念主视觉通过 picture 提供 AVIF、WebP 与 JPEG 回退；首屏图片使用高优先级加载，案例与非首屏图片启用 lazy loading 和 async decoding。')
    bullet(doc, '为案例主图提供 srcset 与 sizes，根据视口选择资源；数字人形象、平台图和页面 Hero 复用统一媒体配置。')
    bullet(doc, '通过 useReducedMotion 与 CSS prefers-reduced-motion 降低动效；导航补充 aria-label、aria-current、展开状态和键盘可达的基础语义。')

    heading(doc, '⑤ 将未确认业务能力从前端体验中隔离，避免伪造上线状态', 2)
    bullet(doc, '数字人在线体验地址通过 VITE_DIGITAL_HUMAN_DEMO_URL 集中配置；未配置时展示“体验地址待配置”，不跳转至占位域名。')
    bullet(doc, '对资质等级、证书有效期、平台成效百分比等未完成核验的信息采取不推断、不展示或待确认策略，减少官网内容风险。')
    bullet(doc, '为静态站部署保留上线检查项：路由回退、正式域名 canonical/OG、数字人真实链接与资质公开授权。')

    heading(doc, '技术细节备忘', 1)
    paragraph(doc, '以下内容用于面试解释实现与取舍，可根据岗位篇幅从“核心亮点”中选取，不建议原样全部写入一页总简历。', size=9.5, color=GRAY, italic=True, after=7)
    evidence_table(doc)

    heading(doc, '架构与数据边界', 2)
    bullet(doc, 'src/config：维护品牌主体、外部体验链接和全量媒体描述，避免页面组件中散落路径与企业事实。')
    bullet(doc, 'src/data：维护案例、业务、平台、资质与公司介绍等强类型内容；案例详情由 slug 查表生成，新增项目不需要复制页面。')
    bullet(doc, 'src/pages 与 src/router：以轻量客户端路由满足多 URL 展示需求，未额外引入重量级路由框架。')
    bullet(doc, 'public/assets：供浏览器运行的优化资源；materials：保存 PDF 提取来源与概念图原图，便于复核和再生成。')

    heading(doc, '验证与交付状态', 2)
    bullet(doc, '已记录 pnpm lint（TypeScript 类型检查）和 pnpm build（Vite 生产构建）通过；案例入口与详情路由完成本地验证。')
    bullet(doc, '完成 390px 与 1440px 下的路由、导航、SEO 与无横向溢出检查；上线前需按实际部署环境复测完整断点与静态站路由回退。')
    bullet(doc, '项目当前为前端交付状态；未将本机验证表述为线上正式运行或客户验收成果。')

    heading(doc, '简历使用建议', 1)
    paragraph(doc, '前端岗位建议保留亮点①、③、④；AI 应用前端岗位建议保留亮点②、④、⑤；全栈岗位可补充“数据与配置边界”和“部署前检查项”。使用前请根据本人在项目中的实际职责，将“项目贡献”替换为独立负责、协作开发或负责模块等准确表述。', after=0)

    doc.core_properties.title = '数字慧道文博空间与 AI 智能展陈项目简历素材'
    doc.core_properties.subject = '项目经历与技术亮点'
    doc.core_properties.author = '项目简历素材'
    doc.save(OUT)
    print(OUT.resolve())


if __name__ == '__main__':
    build()
