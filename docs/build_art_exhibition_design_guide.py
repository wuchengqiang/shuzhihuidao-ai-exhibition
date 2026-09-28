from pathlib import Path

from docx import Document
from docx.enum.section import WD_SECTION
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT, WD_CELL_VERTICAL_ALIGNMENT
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Inches, Pt, RGBColor


OUT = Path("docs/deliverables/艺术展陈类官网设计方法与提示词手册.docx")

INK = "07121C"
CYAN = "43D9DD"
BLUE = "2C89B5"
WARM = "C9BBA4"
PAPER = "F1F0EB"
MUTED = "6E7B84"
WHITE = "F5F6F4"
LIGHT_CYAN = "E7FAFA"
LIGHT_BLUE = "EAF2F7"


def set_cell_shading(cell, fill):
    tc_pr = cell._tc.get_or_add_tcPr()
    shd = OxmlElement("w:shd")
    shd.set(qn("w:fill"), fill)
    tc_pr.append(shd)


def set_cell_margins(cell, top=100, start=140, bottom=100, end=140):
    tc = cell._tc
    tc_pr = tc.get_or_add_tcPr()
    tc_mar = tc_pr.first_child_found_in("w:tcMar")
    if tc_mar is None:
        tc_mar = OxmlElement("w:tcMar")
        tc_pr.append(tc_mar)
    for side, value in (("top", top), ("start", start), ("bottom", bottom), ("end", end)):
        node = tc_mar.find(qn(f"w:{side}"))
        if node is None:
            node = OxmlElement(f"w:{side}")
            tc_mar.append(node)
        node.set(qn("w:w"), str(value))
        node.set(qn("w:type"), "dxa")


def set_table_borders(table, color="D6E2E6", size="6"):
    tbl_pr = table._tbl.tblPr
    borders = tbl_pr.first_child_found_in("w:tblBorders")
    if borders is None:
        borders = OxmlElement("w:tblBorders")
        tbl_pr.append(borders)
    for edge in ("top", "left", "bottom", "right", "insideH", "insideV"):
        tag = qn(f"w:{edge}")
        element = borders.find(tag)
        if element is None:
            element = OxmlElement(f"w:{edge}")
            borders.append(element)
        element.set(qn("w:val"), "single")
        element.set(qn("w:sz"), size)
        element.set(qn("w:color"), color)


def set_table_geometry(table, widths):
    table.autofit = False
    table.alignment = WD_TABLE_ALIGNMENT.LEFT
    tbl_pr = table._tbl.tblPr
    tbl_w = tbl_pr.first_child_found_in("w:tblW")
    if tbl_w is None:
        tbl_w = OxmlElement("w:tblW")
        tbl_pr.append(tbl_w)
    tbl_w.set(qn("w:w"), "9360")
    tbl_w.set(qn("w:type"), "dxa")
    tbl_ind = tbl_pr.first_child_found_in("w:tblInd")
    if tbl_ind is None:
        tbl_ind = OxmlElement("w:tblInd")
        tbl_pr.append(tbl_ind)
    tbl_ind.set(qn("w:w"), "120")
    tbl_ind.set(qn("w:type"), "dxa")
    for row in table.rows:
        for idx, cell in enumerate(row.cells):
            cell.width = Inches(widths[idx])
            tc_pr = cell._tc.get_or_add_tcPr()
            tc_w = tc_pr.find(qn("w:tcW"))
            if tc_w is None:
                tc_w = OxmlElement("w:tcW")
                tc_pr.append(tc_w)
            tc_w.set(qn("w:w"), str(round(widths[idx] * 1440)))
            tc_w.set(qn("w:type"), "dxa")
            set_cell_margins(cell)
            cell.vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.CENTER
    set_table_borders(table)


def set_font(run, size=None, color=None, bold=None, italic=None, name="Microsoft YaHei"):
    run.font.name = name
    run._element.rPr.rFonts.set(qn("w:eastAsia"), name)
    run._element.rPr.rFonts.set(qn("w:ascii"), "Arial")
    run._element.rPr.rFonts.set(qn("w:hAnsi"), "Arial")
    if size is not None:
        run.font.size = Pt(size)
    if color:
        run.font.color.rgb = RGBColor.from_string(color)
    if bold is not None:
        run.bold = bold
    if italic is not None:
        run.italic = italic


def add_text(doc, text, size=11, color=INK, bold=False, after=6, before=0, align=None, italic=False):
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(before)
    p.paragraph_format.space_after = Pt(after)
    p.paragraph_format.line_spacing = 1.25
    if align:
        p.alignment = align
    r = p.add_run(text)
    set_font(r, size=size, color=color, bold=bold, italic=italic)
    return p


def add_heading(doc, text, level=1):
    sizes = {1: 18, 2: 14, 3: 12}
    colors = {1: BLUE, 2: INK, 3: "1F4D78"}
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt({1: 18, 2: 14, 3: 10}[level])
    p.paragraph_format.space_after = Pt({1: 10, 2: 7, 3: 5}[level])
    p.paragraph_format.keep_with_next = True
    r = p.add_run(text)
    set_font(r, size=sizes[level], color=colors[level], bold=True)
    return p


def add_bullets(doc, items):
    for item in items:
        p = doc.add_paragraph(style="List Bullet")
        p.paragraph_format.space_after = Pt(4)
        p.paragraph_format.line_spacing = 1.25
        r = p.add_run(item)
        set_font(r, size=10.7, color=INK)


def add_numbered(doc, items):
    for item in items:
        p = doc.add_paragraph(style="List Number")
        p.paragraph_format.space_after = Pt(4)
        p.paragraph_format.line_spacing = 1.25
        r = p.add_run(item)
        set_font(r, size=10.7, color=INK)


def add_callout(doc, label, body, fill=LIGHT_CYAN):
    table = doc.add_table(rows=1, cols=1)
    set_table_geometry(table, [6.5])
    cell = table.cell(0, 0)
    set_cell_shading(cell, fill)
    p = cell.paragraphs[0]
    p.paragraph_format.space_after = Pt(2)
    r = p.add_run(label + "  ")
    set_font(r, size=10.5, color=BLUE, bold=True)
    r = p.add_run(body)
    set_font(r, size=10.5, color=INK)
    doc.add_paragraph().paragraph_format.space_after = Pt(1)


def add_matrix(doc, headers, rows, widths):
    table = doc.add_table(rows=1, cols=len(headers))
    set_table_geometry(table, widths)
    header_row_props = table.rows[0]._tr.get_or_add_trPr()
    header_marker = OxmlElement("w:tblHeader")
    header_marker.set(qn("w:val"), "true")
    header_row_props.append(header_marker)
    hdr = table.rows[0].cells
    for i, text in enumerate(headers):
        set_cell_shading(hdr[i], "DCECEE")
        p = hdr[i].paragraphs[0]
        r = p.add_run(text)
        set_font(r, size=10, color=INK, bold=True)
    for ridx, row in enumerate(rows):
        cells = table.add_row().cells
        for i, text in enumerate(row):
            if ridx % 2 == 1:
                set_cell_shading(cells[i], "F7FAFA")
            p = cells[i].paragraphs[0]
            p.paragraph_format.space_after = Pt(0)
            r = p.add_run(text)
            set_font(r, size=9.6, color=INK)
    doc.add_paragraph().paragraph_format.space_after = Pt(2)


def set_document_styles(doc):
    section = doc.sections[0]
    section.top_margin = Inches(0.85)
    section.bottom_margin = Inches(0.8)
    section.left_margin = Inches(1.0)
    section.right_margin = Inches(1.0)
    section.header_distance = Inches(0.45)
    section.footer_distance = Inches(0.45)
    styles = doc.styles
    normal = styles["Normal"]
    normal.font.name = "Microsoft YaHei"
    normal._element.rPr.rFonts.set(qn("w:eastAsia"), "Microsoft YaHei")
    normal.font.size = Pt(11)
    normal.paragraph_format.space_after = Pt(6)
    normal.paragraph_format.line_spacing = 1.25
    for name in ("List Bullet", "List Number"):
        st = styles[name]
        st.font.name = "Microsoft YaHei"
        st._element.rPr.rFonts.set(qn("w:eastAsia"), "Microsoft YaHei")
        st.font.size = Pt(10.7)
    footer = section.footer
    p = footer.paragraphs[0]
    p.alignment = WD_ALIGN_PARAGRAPH.RIGHT
    r = p.add_run("数字慧道展览展示有限公司  ·  设计方法与提示词手册")
    set_font(r, size=8.5, color=MUTED)


def add_cover(doc):
    add_text(doc, "数字慧道展览展示有限公司官网", size=10.5, color=BLUE, bold=True, after=32, align=WD_ALIGN_PARAGRAPH.CENTER)
    add_text(doc, "艺术展陈类网站\n设计方法与提示词手册", size=30, color=INK, bold=True, after=14, align=WD_ALIGN_PARAGRAPH.CENTER)
    add_text(doc, "从“科技官网”走向“未来数字艺术展馆”的完整设计框架", size=13.5, color=MUTED, after=28, align=WD_ALIGN_PARAGRAPH.CENTER)
    add_callout(doc, "适用范围", "展览展示公司官网、文化空间官网、数字展厅、AI 展陈平台与数字人体验入口。", fill=LIGHT_BLUE)
    add_text(doc, "版本：项目沉淀版  |  2026 年 7 月", size=9.5, color=MUTED, after=0, align=WD_ALIGN_PARAGRAPH.CENTER)
    doc.add_page_break()


def build():
    OUT.parent.mkdir(parents=True, exist_ok=True)
    doc = Document()
    set_document_styles(doc)
    add_cover(doc)

    add_heading(doc, "01  设计定位：不是换肤，而是一次策展", 1)
    add_text(doc, "艺术展陈类官网的第一任务不是“展示很多能力”，而是让访客在前 10 秒感到自己正进入一个有空间、有光线、有叙事节奏的展馆。企业信息、案例与产品能力随后才被逐层揭示。")
    add_callout(doc, "本项目的核心判断", "保留 React、数据、路由、配置和已验证业务逻辑；重建视觉系统、首屏、章节构图、图片组织、动效与桌面/移动端节奏。", fill=LIGHT_CYAN)
    add_matrix(doc, ["常规科技官网", "未来数字艺术展馆官网"], [
        ("用卡片归类信息", "用空间、画面、光线和章节引导信息"),
        ("首屏堆产品卖点和按钮", "首屏只承载一个主题与一次进入仪式"),
        ("渐变、玻璃、网格、雷达", "实体材质、暗场、留白、光流、真实展陈画面"),
        ("统一模块，阅读效率优先", "有秩序的非对称构图，体验与可信度并重"),
    ], [3.25, 3.25])

    add_heading(doc, "02  三类参考网站：学习方法，不复制画面", 1)
    add_matrix(doc, ["参考方向", "可学习的设计原则", "转化到本项目的方法"], [
        ("Museum of the Future", "满屏主视觉、单一主题、章节如空间切换。", "Hero 只讲一个主张；让标题嵌入空间透视与光线关系。"),
        ("teamLab", "暗场大图、弱 UI、非对称策展、作品之间连续流动。", "图片不做整齐卡片墙；用主墙、侧墙、细节带组织案例。"),
        ("讯飞虚拟人", "产品、终端、场景、能力与商业入口层次清楚。", "数字人页保留真实部署信息和明确 CTA，不伪造聊天、实时波形或设备状态。"),
    ], [1.45, 2.35, 2.70])
    add_text(doc, "参考链接：Museum of the Future（museumofthefuture.ae）；teamLab Borderless（teamlab.art）；讯飞虚拟人（virtual-man.xfyun.cn）。使用边界：不复制其 Logo、文案、建筑、人物、作品、界面或完整布局。", size=9.5, color=MUTED, after=8)

    add_heading(doc, "03  视觉系统：以空间而非装饰建立高级感", 1)
    add_heading(doc, "色彩与材质", 2)
    add_matrix(doc, ["角色", "建议色值", "用途与约束"], [
        ("深墨黑", "#05080D / #07121C", "主暗场、深层空间；保留细节，不做死黑。"),
        ("展墙浅灰", "#F1F0EB / #E8E9E6", "关于页、真实案例转场、信任信息。"),
        ("导览青", "#5EE7E7 / #48BFD8", "仅用于光流、焦点、导航状态和交互反馈。"),
        ("暖灰金", "#C9BBA4", "实体空间、展签、材料说明；降低冷色单调感。"),
    ], [1.25, 1.55, 3.70])
    add_bullets(doc, [
        "颜色比例可按 70% 深场、20% 图像/浅展墙、10% 青色或暖灰强调控制；青色不能承担整页背景。",
        "用遮罩、局部提亮、反射、细线和前后景深制造层次；避免蓝紫渐变、玻璃拟态和厚重卡片阴影。",
        "高质量背景图需要为文字预留安全区：先确定文字位置，再定人物、屏幕、建筑物与高光的位置。",
    ])
    add_heading(doc, "字体与标题", 2)
    add_bullets(doc, [
        "中文优先使用 Noto Sans SC、思源黑体、苹方或微软雅黑；以 300/400/500 字重构建展览感，避免全站重粗体。",
        "大标题的力量来自字号、留白、局部光影、色彩层级与画面对比，不来自 700/800 的硬加粗。",
        "标题需有最大行数、最大宽度和安全区：桌面两行优先；笔记本和 1920px 屏幕都必须稳定换行；不能依赖某一台电脑的分辨率。",
    ])

    add_heading(doc, "04  页面构图：把网站设计成一条参观动线", 1)
    add_matrix(doc, ["章节", "构图目的", "可落地做法"], [
        ("首页 Hero", "完成进入仪式", "全屏概念空间 + 单一数字人/导览终端；左侧 40% 左右文字安全区；至多两个 CTA。"),
        ("展馆与空间", "建立实体展陈能力", "横向长画幅或真实项目主图，文字附着于墙面、展签或留白，而非浮卡。"),
        ("智能展陈", "解释内容—终端—设备协同", "一条可读的光流穿过三段内容；标题固定为预设两行，背景完整展示而不是裁出无意义留白。"),
        ("AI 数字人", "给出可体验入口", "人物放在一侧，标题限制在另一侧安全区；少量功能说明 + 真实在线体验链接。"),
        ("项目案例", "用工程实绩建立信任", "主图 + 侧墙 + 细节条；项目各自不同画幅，避免九宫格产品卡。"),
        ("关于与联系", "完成信任转场", "浅展墙或柔和背景；清晰展示公司、联系方式、地址与可核验资料。"),
    ], [1.22, 1.85, 3.43])
    add_callout(doc, "构图检验", "如果任一章节去掉文字后仍像一个有前后景、入口与焦点的展厅，它就具备了“展陈空间”而不是“组件拼盘”的基础。", fill=LIGHT_BLUE)

    add_heading(doc, "05  图像与真实资料：可信度来自可追溯的素材链", 1)
    add_numbered(doc, [
        "原始 PDF 或画册只作为资料源；先按项目、页码和用途提取图片，保留可追溯的命名。",
        "网页资源放入 public/assets：案例图按主图与细节图输出，背景图按 1600/960px 等尺寸输出 AVIF、WebP 和 JPG 兜底。",
        "materials/extracted 保留 PDF 提取的来源图；materials/generated 保留生成图原图；二者都不是运行时首选加载位置。",
        "组件只引用优化后的 public/assets，图片使用 srcset、sizes、width/height、懒加载和准确 alt。",
        "生成图与真实案例图明确分层：概念背景可以生成，工程案例必须采用可核验原图或标注为概念图。",
    ])
    add_heading(doc, "水印与版权边界", 2)
    add_text(doc, "不要通过裁剪、修补或生成式填充去移除来源不明图片的水印。应更换为拥有授权的无水印原图、取得授权，或使用自有/合规生成的概念图。对客户项目与人物肖像，发布前还需确认对外展示许可。", color="8B3A3A")

    add_heading(doc, "06  生成概念背景图：提示词写法与模板", 1)
    add_text(doc, "提示词必须先写“画面任务”，再写空间、材质、光线、构图和留白。不要只写“科技感、未来感、高级感”；这些形容词不会自动解决标题安全区和页面内容关系。")
    add_heading(doc, "通用结构", 2)
    add_text(doc, "[画面用途] + [主体与空间] + [镜头与构图] + [文字安全区] + [材质与光线] + [色彩] + [质量约束] + [排除项]", size=10.5, color=INK)
    add_matrix(doc, ["页面", "可直接复用的核心提示词"], [
        ("首页 Hero", "高端未来数字艺术展馆入口，深色弧形展墙与发光导览路径，一位克制、专业的数字导览人像位于画面右侧，左侧 42% 保持低细节深色文字安全区，地面有青色细光反射，建筑摄影，16:9，真实材质，高动态范围，无文字、无 Logo、无人群、无 UI 面板。"),
        ("智能展陈", "明亮但深邃的智能展陈空间，横向超宽 LED 展墙呈现流动数据纹理，内容终端与设备协同的空间线索，主体画面覆盖全幅，左侧为标题安全区，右侧保持有内容的展厅透视，不留空黑墙，建筑摄影，16:9，无文字、无 Logo。"),
        ("AI 数字人", "先进而有人情温度的数字人体验展厅，一位真实感数字人站在右侧透明终端前，左侧 45% 为低细节深色标题安全区，柔和青蓝轮廓光与暖灰展墙，干净展馆空间，专业商业摄影，16:9，无文字、无水印、无悬浮聊天框。"),
        ("关于/案例", "安静的现代展览档案空间，暖灰展墙、真实工程模型或项目图册、自然顶光和细腻阴影，画面留出可读文字区，建筑摄影，16:9，无文字、无品牌标识、无水印。"),
    ], [1.20, 5.30])
    add_heading(doc, "负面约束（建议每次附带）", 2)
    add_text(doc, "no text, no watermark, no logo, no unreadable symbols, no floating UI panels, no cyberpunk purple gradient, no glassmorphism cards, no crowded people, no distorted hands, no duplicate person, no oversaturated neon", size=10, color=MUTED)

    add_heading(doc, "07  动效：让光流承担导航意义", 1)
    add_matrix(doc, ["允许", "避免"], [
        ("图片遮罩揭示、标题淡入、1.00 → 1.025 的轻微缩放、进入章节时一次性的光流路径。", "无限旋转雷达、全屏粒子、持续 ping/pulse、文本乱跳、强制横向滚动、假装实时运行的数据。"),
        ("导航状态 240–360ms；章节入场 600–800ms；光流 1200–2400ms。", "将动效当作装饰；任何会抢走正文阅读或增加晕动风险的循环动画。"),
    ], [3.25, 3.25])
    add_text(doc, "必须实现 prefers-reduced-motion：关闭视差、缩放和路径流动，仅保留约 150–200ms 的透明度过渡。", size=10.5, color=INK, bold=True)

    add_heading(doc, "08  响应式：先制定规则，再微调像素", 1)
    add_bullets(doc, [
        "不要把标题换行交给偶然的容器宽度：针对每个关键标题设置 max-width、显式换行或稳定的 CSS Grid 区域，并在 1024、1280、1440、1920px 实测。",
        "Hero 使用固定的文字安全网格与背景 object-position；当画面裁切变化时，人物和标题不能相互覆盖。",
        "桌面可用 12 列，1024–1279px 降为 8 列；平板改为主图 + 说明；手机采用单列作品流、44px 触控区和更少的动效。",
        "所有背景图应覆盖有意义的空间而非出现无内容留白；需要调整的是图片画幅、object-position、内容区宽度和布局，而不仅是 font-size。",
    ])

    add_heading(doc, "09  上线前验收清单", 1)
    add_matrix(doc, ["维度", "必须确认"], [
        ("内容", "公司名称、电话、邮箱、地址、在线数字人体验地址均为真实可用信息；不展示未经确认的承诺或证书编号。"),
        ("文字", "所有大标题在 1024/1280/1440/1920px 及手机端不溢出、不压图、不出现孤字；字重不过粗。"),
        ("图片", "每页背景不同且已提亮到可读水平；首屏优先加载；案例图来自已核验资料；无未经授权的水印处理。"),
        ("交互", "导航有当前状态和键盘焦点；移动菜单可用；外链安全；reduced motion 生效。"),
        ("性能", "图片有 AVIF/WebP/JPG 兜底和响应式尺寸；非首屏懒加载；固定图片比例降低 CLS；不引入沉重图形库。"),
        ("工程", "npm run lint 与 npm run build 均通过；环境变量只承载配置；assets、原图与 PDF 提取图有清晰边界。"),
    ], [1.18, 5.32])

    add_heading(doc, "10  团队交接时的工作顺序", 1)
    add_numbered(doc, [
        "先确认业务内容、真实案例、企业资料与链接，再安排视觉。",
        "为每页写一句“参观者进入了什么空间”的策展命题，并定义图片和标题的安全区。",
        "先出静态构图与素材清单，确认后再重构组件、样式和动效。",
        "生成或选择背景图后，立即导出网页尺寸和多格式衍生资源；不要直接把原图塞入页面。",
        "在关键断点逐页验收标题、背景、导航与 CTA；最后完成性能、可访问性和构建检查。",
    ])
    add_callout(doc, "一句话原则", "让空间先说话，让资料证明能力，让技术只在需要的地方发光。", fill=LIGHT_BLUE)

    doc.core_properties.title = "艺术展陈类网站设计方法与提示词手册"
    doc.core_properties.subject = "数字慧道展览展示有限公司官网设计沉淀"
    doc.core_properties.author = "数字慧道"
    doc.save(OUT)
    print(OUT.resolve())


if __name__ == "__main__":
    build()
