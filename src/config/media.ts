const caseMedia = (slug: string, title: string) => ({
  main: {
    src: `/assets/cases/${slug}/main-1166.webp`,
    srcSet: `/assets/cases/${slug}/main-768.webp 768w, /assets/cases/${slug}/main-1166.webp 1166w`,
    alt: `${title}主展厅设计效果图`,
    kind: 'render' as const,
    role: 'main' as const,
  },
  detail01: {
    src: `/assets/cases/${slug}/detail-01-640.webp`,
    alt: `${title}空间设计细节效果图一`,
    kind: 'render' as const,
    role: 'detail' as const,
  },
  detail02: {
    src: `/assets/cases/${slug}/detail-02-640.webp`,
    alt: `${title}空间设计细节效果图二`,
    kind: 'render' as const,
    role: 'detail' as const,
  },
});

export const CASE_MEDIA = {
  luzhou: caseMedia('luzhou-discipline-education', '泸州市党员干部法纪教育中心'),
  wusheng: caseMedia('wusheng-silk-museum', '四川省武胜县中国南方丝绸博物馆'),
  finance: caseMedia('chongqing-finance-museum', '重庆市金融博物馆'),
  aerospace: caseMedia('aerospace-science-museum', '四川航天技术研究院科普馆'),
  huijin: caseMedia('huijin-water-digital-hall', '成都环境集团汇锦水务数字化展厅'),
  normalUniversity: caseMedia('chengdu-normal-university-history', '成都师范学院校史馆'),
  tianfuyuan: caseMedia('tianfuyuan-environment-space', '成都现代农业天府源环境空间设计'),
} as const;

export const BUSINESS_MEDIA = [
  { ...CASE_MEDIA.aerospace.main, sourcePage: 21 },
  { ...CASE_MEDIA.wusheng.main, sourcePage: 12 },
  { ...CASE_MEDIA.tianfuyuan.main, sourcePage: 38 },
  { ...CASE_MEDIA.huijin.main, sourcePage: 23 },
] as const;

export const PLATFORM_MEDIA = {
  display: { src: '/assets/platform/ai-display.webp', alt: '平台手册中的数字人终端应用场景', sourcePage: 11 },
  data: { src: '/assets/platform/ai-data.webp', alt: '平台手册中的数字内容处理应用场景', sourcePage: 14 },
  device: { src: '/assets/platform/ai-device.webp', alt: '平台手册中的展厅中控设备应用场景', sourcePage: 16 },
} as const;

export const QUALIFICATION_MEDIA = [
  { src: '/assets/qualifications/qualification-01.webp', alt: '建筑业企业资质证书', title: '建筑业企业资质证书' },
  { src: '/assets/qualifications/qualification-02.webp', alt: '工程设计资质证书', title: '工程设计资质证书' },
  { src: '/assets/qualifications/qualification-03.webp', alt: '博物馆陈列展览施工单位资质证书', title: '陈列展览施工资质' },
  { src: '/assets/qualifications/qualification-04.webp', alt: '博物馆陈列展览设计单位资质证书', title: '陈列展览设计资质' },
] as const;

export const GENERATED_MEDIA = {
  hero: {
    avifSrcSet: '/assets/generated/hero-digital-guide-960.avif 960w, /assets/generated/hero-digital-guide-1600.avif 1600w',
    webpSrcSet: '/assets/generated/hero-digital-guide-960.webp 960w, /assets/generated/hero-digital-guide-1600.webp 1600w',
    fallbackSrc: '/assets/generated/hero-digital-guide-1600.jpg',
    alt: '概念视觉：数字人位于未来展厅右侧透明终端中',
  },
  spaces: {
    avifSrcSet: '/assets/generated/exhibition-corridor-960.avif 960w, /assets/generated/exhibition-corridor-1600.avif 1600w',
    webpSrcSet: '/assets/generated/exhibition-corridor-960.webp 960w, /assets/generated/exhibition-corridor-1600.webp 1600w',
    fallbackSrc: '/assets/generated/exhibition-corridor-1600.jpg',
    alt: '概念视觉：黑色石材展厅、弧形顶面与蓝色导览光线',
  },
  platform: {
    avifSrcSet: '/assets/generated/platform-system-960.avif 960w, /assets/generated/platform-system-1600.avif 1600w',
    webpSrcSet: '/assets/generated/platform-system-960.webp 960w, /assets/generated/platform-system-1600.webp 1600w',
    fallbackSrc: '/assets/generated/platform-system-1600.jpg',
    alt: '概念视觉：展厅大屏、互动桌与中控节点的联动空间',
  },
  digitalHuman: {
    avifSrcSet: '/assets/generated/digital-human-technology-960.avif 960w, /assets/generated/digital-human-technology-1600.avif 1600w',
    webpSrcSet: '/assets/generated/digital-human-technology-960.webp 960w, /assets/generated/digital-human-technology-1600.webp 1600w',
    fallbackSrc: '/assets/generated/digital-human-technology-1600.jpg',
    alt: '概念视觉：全息科技数字人位于未来博物馆展厅中',
  },
  digitalHumanStage: {
    avifSrcSet: '/assets/generated/digital-human-stage-480.avif 480w, /assets/generated/digital-human-stage-960.avif 960w',
    webpSrcSet: '/assets/generated/digital-human-stage-480.webp 480w, /assets/generated/digital-human-stage-960.webp 960w',
    fallbackSrc: '/assets/generated/digital-human-stage-960.jpg',
    alt: '概念视觉：数字人位于透明立式终端中的展厅场景',
  },
  cases: {
    avifSrcSet: '/assets/generated/cases-archive-960.avif 960w, /assets/generated/cases-archive-1600.avif 1600w',
    webpSrcSet: '/assets/generated/cases-archive-960.webp 960w, /assets/generated/cases-archive-1600.webp 1600w',
    fallbackSrc: '/assets/generated/cases-archive-1600.jpg',
    alt: '概念视觉：项目档案展厅中的展陈模型与光影墙',
  },
  about: {
    avifSrcSet: '/assets/generated/about-studio-960.avif 960w, /assets/generated/about-studio-1600.avif 1600w',
    webpSrcSet: '/assets/generated/about-studio-960.webp 960w, /assets/generated/about-studio-1600.webp 1600w',
    fallbackSrc: '/assets/generated/about-studio-1600.jpg',
    alt: '概念视觉：展陈设计工作室中的材料样本与空间装置',
  },
} as const;

export const DIGITAL_HUMAN_PROFILE_MEDIA = [
  { id: '01', avifSrcSet: '/assets/digital-human/avatar-01-480.avif 480w, /assets/digital-human/avatar-01-960.avif 960w', webpSrcSet: '/assets/digital-human/avatar-01-480.webp 480w, /assets/digital-human/avatar-01-960.webp 960w', fallbackSrc: '/assets/digital-human/avatar-01-960.jpg', alt: '数字人形象资料 01' },
  { id: '02', avifSrcSet: '/assets/digital-human/avatar-02-480.avif 480w, /assets/digital-human/avatar-02-960.avif 960w', webpSrcSet: '/assets/digital-human/avatar-02-480.webp 480w, /assets/digital-human/avatar-02-960.webp 960w', fallbackSrc: '/assets/digital-human/avatar-02-960.jpg', alt: '数字人形象资料 02' },
  { id: '03', avifSrcSet: '/assets/digital-human/avatar-03-480.avif 480w, /assets/digital-human/avatar-03-960.avif 960w', webpSrcSet: '/assets/digital-human/avatar-03-480.webp 480w, /assets/digital-human/avatar-03-960.webp 960w', fallbackSrc: '/assets/digital-human/avatar-03-960.jpg', alt: '数字人形象资料 03' },
] as const;
