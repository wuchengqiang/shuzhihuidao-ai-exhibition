import { ArrowUpRight } from 'lucide-react';
import About from '../components/About';
import Cases from '../components/Cases';
import CorePositioning from '../components/CorePositioning';
import DigitalHuman from '../components/DigitalHuman';
import Qualifications from '../components/Qualifications';
import ServiceProcess from '../components/ServiceProcess';
import SmartLinkage from '../components/SmartLinkage';
import Platform from '../components/Platform';
import TraditionalBusiness from '../components/TraditionalBusiness';
import { AppLink } from '../components/ui/AppLink';
import { CASES } from '../data/cases';
import { PageHero } from './PageHero';
import type { Route } from '../router';

export function SpacesPage() { return <><PageHero visual="spaces" eyebrow="SPATIAL PRACTICE" title="让真实空间先成立" description="从策划定位、文化叙事到施工实施，数字慧道以空间为展览体验的第一层基础。"><AppLink className="button button--light" href="/cases">查看空间案例 <ArrowUpRight /></AppLink></PageHero><CorePositioning /><TraditionalBusiness /><ServiceProcess /></>; }
export function SmartPage() { return <><PageHero visual="platform" eyebrow="INTELLIGENT EXHIBITION" title={<><span>让内容、终端</span><span>与设备协同</span></>} description="以内容管理、智能处理和终端集成为核心，建立可持续更新的展厅运行系统。"><AppLink className="button button--light" href="/digital-human">探索 AI 数字人 <ArrowUpRight /></AppLink></PageHero><Platform /><SmartLinkage /><ServiceProcess /></>; }
export function DigitalHumanPage() { return <><PageHero visual="digitalHuman" eyebrow="AI DIGITAL HUMAN" title="把讲解变成可对话的体验" description="将数字人形象、展项知识、语音交互与现场设备联动，形成展厅中的智能入口。"><AppLink className="button button--light" href="/smart-exhibition">了解系统能力 <ArrowUpRight /></AppLink></PageHero><DigitalHuman /><SmartLinkage /></>; }
export function CasesPage() { return <><PageHero visual="cases" eyebrow="SELECTED WORKS" title="项目案例与来源可追溯" description="项目名称、说明和图片均来自公司画册；页面保留文件页码，并将画册效果图明确标注。" /><Cases /></>; }
export function AboutPage() { return <><PageHero visual="about" eyebrow="ABOUT DIGITAL HUIDAO" title="空间、内容与智能的整合实践" description="以策划、空间、内容与智能系统协同，为展馆创造可感知、可运营的体验。" /><About /><Qualifications /></>; }

export function CaseDetailPage({ slug }: { slug: string }) {
  const item = CASES.find((caseItem) => caseItem.slug === slug);
  if (!item) return <PageHero eyebrow="NOT FOUND" title="未找到该项目" description="请返回项目案例列表查看已收录的项目。"><AppLink className="button button--light" href="/cases">返回案例列表</AppLink></PageHero>;
  const [main, ...details] = item.media;
  return <article className="case-detail light-section"><div className="section-wrap">
    <AppLink className="case-detail__back" href="/cases">← 返回项目案例</AppLink>
    <header className="case-detail__header"><span className="micro-label">{item.category}</span><h1>{item.title}</h1><p>{item.summary}</p><small>资料来源：{item.source.document} · 文件第 {item.source.filePage} 页 · 图像属性：设计效果图</small></header>
    <figure className="case-detail__main"><img src={main.src} srcSet={main.srcSet} sizes="(max-width: 860px) 100vw, 1200px" alt={main.alt} fetchPriority="high" /><figcaption>设计效果图 · COMPANY PROFILE P.{item.source.filePage}</figcaption></figure>
    <div className="case-detail__grid">{details.map((media) => <figure key={media.src}><img src={media.src} alt={media.alt} loading="lazy" decoding="async" /><figcaption>设计效果图</figcaption></figure>)}</div>
  </div></article>;
}

export default function RoutePage({ route }: { route: Exclude<Route, { name: 'home' }> }) {
  switch (route.name) {
    case 'spaces': return <SpacesPage />;
    case 'smart': return <SmartPage />;
    case 'digitalHuman': return <DigitalHumanPage />;
    case 'cases': return <CasesPage />;
    case 'caseDetail': return <CaseDetailPage slug={route.slug} />;
    case 'about': return <AboutPage />;
    case 'notFound': return <PageHero eyebrow="NOT FOUND" title="页面未找到" description="该页面不存在，请返回数字慧道首页。"><AppLink className="button button--light" href="/">返回首页</AppLink></PageHero>;
  }
}
