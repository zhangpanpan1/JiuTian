export type ServiceItem = {
  title: string;
  en: string;
  description: string;
  tags: string[];
};

export type ServiceCategory = {
  key: string;
  index: string;
  title: string;
  en: string;
  description: string;
  items: ServiceItem[];
};

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    key: 'custom',
    index: '壹',
    title: '客户项目定制',
    en: 'CUSTOM BUILD',
    description: '从需求出发，以工程为骨，为企业构建真正贴合业务的软件系统。',
    items: [
      {
        title: '企业软件定制',
        en: 'ENTERPRISE SOFTWARE',
        description:
          '根据企业特定需求，提供从需求分析、系统设计到开发实施的全流程定制化软件开发服务。',
        tags: ['需求分析与系统设计', '前后端开发实施', '测试部署与运维'],
      },
      {
        title: '移动应用开发',
        en: 'MOBILE APP',
        description:
          '专业的 iOS 和 Android 原生及跨平台移动应用开发，打造流畅、美观、功能强大的移动体验。',
        tags: ['iOS 原生开发', 'Android 原生开发', '跨平台解决方案'],
      },
      {
        title: 'Web 应用开发',
        en: 'WEB APPLICATION',
        description:
          '基于现代前端框架和后端技术，构建高性能、可扩展的 Web 应用程序，支持云端部署。',
        tags: ['响应式 Web 设计', '前后端分离架构', '云端部署优化'],
      },
    ],
  },
  {
    key: 'products',
    index: '贰',
    title: '自研产品创新',
    en: 'PRODUCT INNOVATION',
    description: '把重复验证过的能力，沉淀为可持续生长的产品。',
    items: [
      {
        title: '智能数据分析平台',
        en: 'DATA ANALYTICS',
        description:
          '自主研发的企业级数据分析和可视化平台，支持多数据源接入，提供智能报表和预测分析功能。',
        tags: ['实时数据处理', '智能预测分析', '可视化报表'],
      },
      {
        title: 'AI 智能助手',
        en: 'AI ASSISTANT',
        description:
          '基于自然语言处理技术的智能对话系统，可集成到各类应用中，提供智能客服、知识问答等功能。',
        tags: ['自然语言理解', '多轮对话管理', '知识库集成'],
      },
      {
        title: '区块链存证系统',
        en: 'BLOCKCHAIN LEDGER',
        description:
          '基于区块链技术的电子数据存证系统，确保数据的不可篡改性和可追溯性，适用于金融、法律等领域。',
        tags: ['分布式存储', '智能合约', '数字身份认证'],
      },
    ],
  },
  {
    key: 'consulting',
    index: '叁',
    title: '技术咨询服务',
    en: 'CONSULTING',
    description: '在关键决策之前，提供清晰、克制、可落地的技术判断。',
    items: [
      {
        title: '技术架构咨询',
        en: 'ARCHITECTURE',
        description:
          '为企业提供专业的技术架构设计咨询服务，帮助客户选择最适合的技术栈和系统架构。',
        tags: ['系统架构设计', '技术选型建议', '性能优化方案'],
      },
      {
        title: '数字化转型咨询',
        en: 'TRANSFORMATION',
        description:
          '帮助企业制定数字化转型战略，优化业务流程，提升运营效率，实现数字化升级。',
        tags: ['数字化战略规划', '业务流程优化', '变革管理支持'],
      },
    ],
  },
];

export const PROCESS_STEPS = [
  {
    title: '需求分析',
    en: 'DISCOVER',
    description: '深入了解客户需求，制定详细的功能规格说明书。',
  },
  {
    title: '系统设计',
    en: 'DESIGN',
    description: '设计系统架构、数据库结构和用户界面原型。',
  },
  {
    title: '开发实施',
    en: 'BUILD',
    description: '按照敏捷开发模式，分阶段进行代码开发。',
  },
  {
    title: '测试验收',
    en: 'VERIFY',
    description: '全面的功能测试、性能测试和安全测试。',
  },
  {
    title: '部署运维',
    en: 'DELIVER',
    description: '系统上线部署，提供持续的技术支持和维护。',
  },
] as const;

export const INDUSTRIES = [
  {
    key: 'culture',
    title: '智慧文旅',
    en: 'CULTURAL TOURISM',
    description: '为文化旅游行业提供数字化解决方案，包括智能导览、在线预订、数据分析等功能。',
    items: ['智能导览系统', '在线预订平台', '游客行为分析', '文化遗产数字化'],
  },
  {
    key: 'finance',
    title: '金融科技',
    en: 'FINTECH',
    description: '为金融机构提供安全可靠的数字化解决方案，包括风控系统、支付平台、智能投顾等。',
    items: ['智能风控系统', '移动支付平台', '量化交易系统', '合规管理系统'],
  },
  {
    key: 'manufacturing',
    title: '智能制造',
    en: 'MANUFACTURING',
    description: '为制造企业提供智能化生产管理解决方案，包括 MES 系统、设备监控、质量管理等。',
    items: ['生产执行系统（MES）', '设备远程监控', '质量管理系统', '供应链协同'],
  },
  {
    key: 'education',
    title: '智慧教育',
    en: 'EDUCATION',
    description: '面向高校与教育机构，构建稳定、流畅、可互动的在线教学与学习管理平台。',
    items: ['在线教学平台', '直播互动课堂', '智能作业批改', '教学数据分析'],
  },
  {
    key: 'agriculture',
    title: '智慧农业',
    en: 'SMART AGRICULTURE',
    description: '以 AI 识别、专家服务与数据平台，助力中药材等特色产业实现绿色、精准的植保管理。',
    items: ['病虫害智能识别', '专家远程诊断', '菌种与样品服务', '产区数据地图'],
  },
] as const;

export const VALUES = [
  { char: '信', title: '诚信为本', description: '以诚信对待每一位客户、合作伙伴和团队成员，建立长期信任关系。' },
  { char: '新', title: '创新驱动', description: '持续技术创新和模式创新，为客户创造独特价值，引领行业发展。' },
  { char: '协', title: '协作共赢', description: '与客户、合作伙伴建立紧密协作关系，共同成长，实现多方共赢。' },
  { char: '文', title: '文化传承', description: '传承中华优秀传统文化，在现代科技创新中体现文化自信与人文关怀。' },
] as const;

export const FAQS = [
  {
    question: '项目开发周期一般多长？',
    answer:
      '项目周期根据具体需求而定，简单的网站开发通常需要 1—3 个月，复杂的企业级系统可能需要 6—12 个月。我们会在需求分析阶段给出准确的时间估算。',
  },
  {
    question: '项目费用如何计算？',
    answer:
      '项目费用主要根据功能复杂度、技术难度、开发周期等因素综合计算。我们提供透明的报价体系，确保物有所值。',
  },
  {
    question: '是否提供后期维护服务？',
    answer:
      '是的，我们提供全面的后期维护服务，包括系统监控、Bug 修复、功能升级、性能优化等，确保系统稳定运行。',
  },
  {
    question: '如何保证项目质量？',
    answer:
      '我们拥有完善的质量管理体系，包括代码审查、自动化测试、性能测试、安全测试等多个环节，确保交付高质量的产品。',
  },
] as const;

export const COOPERATION_STEPS = [
  {
    title: '需求沟通',
    description: '深入了解您的业务需求，制定初步的项目方案。',
  },
  {
    title: '方案设计',
    description: '根据需求制定详细的技术方案和项目计划。',
  },
  {
    title: '合同签署',
    description: '确认项目细节，签署正式的合作合同。',
  },
  {
    title: '项目实施',
    description: '按照计划进行开发实施，定期汇报进度。',
  },
  {
    title: '交付运维',
    description: '项目交付验收，提供持续的技术支持。',
  },
] as const;

export const TECH_STACK = [
  'TypeScript',
  'React',
  'Astro',
  'Vue',
  'Node.js',
  'Go',
  'Python',
  'PostgreSQL',
  'Redis',
  'Docker',
  'Kubernetes',
  'AI / LLM',
] as const;
