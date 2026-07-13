import { CASE_MEDIA } from '../config/media';
import type { CaseStudy } from '../types/content';

const DOCUMENT = '数字慧道公司画册.pdf';

export const CASES = [
  {
    id: 'case-01',
    slug: 'luzhou-discipline-education',
    title: '泸州市党员干部法纪教育中心',
    category: '党建／廉洁馆',
    summary: '围绕法、纪、德、廉组织展陈内容，以廉政文化与警示教育构成完整参观叙事。',
    source: { document: DOCUMENT, filePage: 7, printedSpread: '09/10' },
    media: [CASE_MEDIA.luzhou.main, CASE_MEDIA.luzhou.detail01, CASE_MEDIA.luzhou.detail02],
  },
  {
    id: 'case-02',
    slug: 'wusheng-silk-museum',
    title: '四川省武胜县中国南方丝绸博物馆',
    category: '博物／纪念馆',
    summary: '以丝绸文化传承与发展为线索，通过场景、展板和多媒体呈现南方丝绸的历史脉络。',
    source: { document: DOCUMENT, filePage: 12, printedSpread: '19/20' },
    media: [CASE_MEDIA.wusheng.main, CASE_MEDIA.wusheng.detail01, CASE_MEDIA.wusheng.detail02],
  },
  {
    id: 'case-03',
    slug: 'chongqing-finance-museum',
    title: '重庆市金融博物馆',
    category: '博物／纪念馆',
    summary: '以金融历史与金融文化为叙事基础，将展品陈列、空间场景与数字展示结合。',
    source: { document: DOCUMENT, filePage: 15, printedSpread: '25/26' },
    media: [CASE_MEDIA.finance.main, CASE_MEDIA.finance.detail01, CASE_MEDIA.finance.detail02],
  },
  {
    id: 'case-04',
    slug: 'aerospace-science-museum',
    title: '四川航天技术研究院科普馆',
    category: '企业／科技馆',
    summary: '以“星耀天府、筑梦苍穹”为主题，将航天技术成果、文化传承与公众科普融入展陈空间。',
    source: { document: DOCUMENT, filePage: 21, printedSpread: '37/38' },
    media: [CASE_MEDIA.aerospace.main, CASE_MEDIA.aerospace.detail01, CASE_MEDIA.aerospace.detail02],
  },
  {
    id: 'case-05',
    slug: 'huijin-water-digital-hall',
    title: '成都环境集团汇锦水务数字化展厅',
    category: '企业／科技馆',
    summary: '以水为叙事线索，将企业精神、技术实力与文化内容组织成可感知的数字展厅。',
    source: { document: DOCUMENT, filePage: 23, printedSpread: '41/42' },
    media: [CASE_MEDIA.huijin.main, CASE_MEDIA.huijin.detail01, CASE_MEDIA.huijin.detail02],
  },
  {
    id: 'case-06',
    slug: 'chengdu-normal-university-history',
    title: '成都师范学院校史馆',
    category: '历史／文化馆',
    summary: '以学校发展脉络为主线，通过校史资料、人物与场景构建师范教育主题空间。',
    source: { document: DOCUMENT, filePage: 31, printedSpread: '57/58' },
    media: [CASE_MEDIA.normalUniversity.main, CASE_MEDIA.normalUniversity.detail01, CASE_MEDIA.normalUniversity.detail02],
  },
  {
    id: 'case-07',
    slug: 'tianfuyuan-environment-space',
    title: '成都现代农业天府源环境空间设计',
    category: '空间／环创',
    summary: '围绕天府源品牌建设、办公文化与农产品展示，形成多场景一体化空间表达。',
    source: { document: DOCUMENT, filePage: 38, printedSpread: '71/72' },
    media: [CASE_MEDIA.tianfuyuan.main, CASE_MEDIA.tianfuyuan.detail01, CASE_MEDIA.tianfuyuan.detail02],
  },
] as const satisfies readonly CaseStudy[];
