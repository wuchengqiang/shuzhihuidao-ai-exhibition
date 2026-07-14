/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { lazy, Suspense } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CorePositioning from './components/CorePositioning';
import TraditionalBusiness from './components/TraditionalBusiness';
import Cases from './components/Cases';
import Platform from './components/Platform';
import DigitalHuman from './components/DigitalHuman';
import SmartLinkage from './components/SmartLinkage';
import ServiceProcess from './components/ServiceProcess';
import Qualifications from './components/Qualifications';
import About from './components/About';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';
import { Seo } from './components/Seo';
import { BRAND } from './config/brand';
import { useRoute } from './router';
const RoutePage = lazy(() => import('./pages/Pages'));

export default function App() {
  const route = useRoute();
  const home = <><Hero /><CorePositioning /><TraditionalBusiness /><Cases /><Platform /><DigitalHuman /><SmartLinkage /><ServiceProcess /><Qualifications /><About /><FinalCTA /></>;
  const pageMeta = route.name === 'home'
    ? { title: BRAND.websiteName, description: '数字慧道提供展馆空间建设、AI 智能展陈、数字人讲解与设备联动的一体化服务。' }
    : route.name === 'spaces' ? { title: '展馆与空间', description: '以策划、空间、内容和施工实施构建可长期运营的展馆体验。' }
    : route.name === 'smart' ? { title: '智能展陈', description: '通过内容管理、AI 处理与设备集成构建协同运行的智能展厅。' }
    : route.name === 'digitalHuman' ? { title: 'AI 数字人', description: '以数字人、知识库、语音交互与设备联动构建展厅智能入口。' }
    : route.name === 'cases' ? { title: '项目案例', description: '数字慧道精选展陈项目案例，全部保留公司画册文件页码与图像属性。' }
    : route.name === 'about' ? { title: '关于我们', description: '了解数字慧道的公司资料、专业能力与代表性资质。' }
    : { title: '项目案例', description: '数字慧道项目案例详情与资料来源。' };
  return (
    <div className="site-shell">
      <Seo title={pageMeta.title} description={pageMeta.description} />
      <Navbar />
      <main>{route.name === 'home' ? home : <Suspense fallback={<div className="route-loading" aria-live="polite">正在加载展览内容…</div>}><RoutePage route={route} /></Suspense>}</main>
      <Footer />
    </div>
  );
}
