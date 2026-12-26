export const SITE = {
  name: '九天华章',
  nameEn: 'JIUTIAN HUAZHANG',
  tagline: '于数字时代，谱写创新华章',
  description:
    '九天华章是一家融合东方审美与现代软件工程的数字产品与技术公司，提供客户定制、自研产品与技术咨询，服务智慧文旅、金融科技、智慧教育、智慧农业等领域。',
  url: 'https://jiutianhuazhang.com',
  email: 'jiutianhuazhang@163.com',
  wechat: 'jiutianhuazhang',
  address: '北京市顺义区北务镇政府街9号-1725',
  icp: '京ICP备2026013230号',
  founded: '2025',
} as const;

export const NAV = [
  { href: '/', label: '首页', en: 'HOME' },
  { href: '/about', label: '关于我们', en: 'ABOUT' },
  { href: '/services', label: '业务服务', en: 'SERVICES' },
  { href: '/projects', label: '项目案例', en: 'WORK' },
  { href: '/insights', label: '行业洞察', en: 'INSIGHTS' },
  { href: '/contact', label: '联系我们', en: 'CONTACT' },
] as const;

export const SERVICE_NAV = [
  { label: '客户项目定制', href: '/services#custom' },
  { label: '自研产品创新', href: '/services#products' },
  { label: '技术咨询服务', href: '/services#consulting' },
] as const;

export const PROJECT_CATEGORIES = [
  { key: 'all', label: '全部案例' },
  { key: 'culture', label: '智慧文旅' },
  { key: 'finance', label: '金融科技' },
  { key: 'education', label: '智慧教育' },
  { key: 'agriculture', label: '智慧农业' },
] as const;

export const CATEGORY_LABEL: Record<string, string> = {
  culture: '智慧文旅',
  finance: '金融科技',
  education: '智慧教育',
  agriculture: '智慧农业',
};
