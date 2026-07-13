export type CaseCategory =
  | '党建／廉洁馆'
  | '博物／纪念馆'
  | '企业／科技馆'
  | '历史／文化馆'
  | '空间／环创';

export type MediaKind = 'photo' | 'render';

export type SourceReference = {
  document: string;
  filePage: number;
  printedSpread?: string;
};

export type ResponsiveMedia = {
  src: string;
  srcSet?: string;
  alt: string;
  kind: MediaKind;
  role: 'main' | 'detail';
};

export type CaseStudy = {
  id: string;
  slug: string;
  title: string;
  category: CaseCategory;
  summary: string;
  source: SourceReference;
  media: readonly ResponsiveMedia[];
};

export type PlatformSystem = {
  id: string;
  title: string;
  value: string;
  summary: string;
  features: readonly string[];
  media: { src: string; alt: string; sourcePage: number };
  source: SourceReference;
};
