import { PLATFORM_MEDIA } from '../config/media';
import type { PlatformSystem } from '../types/content';

const DOCUMENT = '（已压缩）修远苍擎AI展览展示云平台-电子版手册.pdf';

export const PLATFORM_SYSTEMS = [
  {
    id: '01',
    title: 'AI 智能展示系统',
    value: '让内容主动回应观众',
    summary: '通过数字人、视频生成与云端内容管理，连接内容生产、多终端分发和现场展示。',
    features: ['AI 数字人定制系统', 'AI 虚拟人视频定制系统', '云平台内容管理系统', '多终端内容分发', '局域网终端控制'],
    media: PLATFORM_MEDIA.display,
    source: { document: DOCUMENT, filePage: 10 },
  },
  {
    id: '02',
    title: 'AI 数据处理系统',
    value: '让展陈内容持续生长',
    summary: '围绕文字、声音、图片和视频建立多模态内容处理能力，辅助展陈资料的归纳与生产。',
    features: ['文字处理系统', '声音处理系统', '图片处理系统', '视频处理系统'],
    media: PLATFORM_MEDIA.data,
    source: { document: DOCUMENT, filePage: 13 },
  },
  {
    id: '03',
    title: 'AI 设备集成系统',
    value: '让整个展厅协同运行',
    summary: '通过触控程序与中控程序生成能力，连接展厅终端、声光电设备和内容播放。',
    features: ['触控程序生成系统', '中控程序生成系统', '多设备协议兼容', '多类型终端支持', '工程自动化控制'],
    media: PLATFORM_MEDIA.device,
    source: { document: DOCUMENT, filePage: 15 },
  },
] as const satisfies readonly PlatformSystem[];
