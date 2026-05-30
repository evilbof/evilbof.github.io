export const siteConfig = {
  name: '您的名字',
  email: 'hello@yourname.com',
  tagline:
    '我是一名专注于构建卓越数字体验的 AI 产品专业人士。目前，我致力于开发智能的、以用户为中心的 AI 解决方案和数字人平台，以弥合复杂技术与直观设计之间的差距。',
  typewriterPhrases: ['AI Products.', 'Digital Humans.', 'AIGC Tools.'],
  resumeFileName: 'resume.pdf',
}

export const navLinks = [
  { id: 'home', label: '首页', prefix: '01.' },
  { id: 'about', label: '关于', prefix: '02.' },
  { id: 'experience', label: '经历', prefix: '03.' },
  { id: 'projects', label: '项目', prefix: '04.' },
  { id: 'contact', label: '联系', prefix: '05.' },
]

export const skills = [
  'JavaScript (ES6+)',
  'TypeScript',
  'React / Next.js',
  'Python',
  'Node.js',
  'TensorFlow',
]

export const experiences = [
  {
    id: 1,
    period: '2021 — 至今',
    role: '高级 AI 产品设计师',
    company: 'TechNova Core',
    bullets: [
      '主导生成式 AI 界面设计，通过直观的空间布局将用户留存率提高了 45%。',
      '构建了一个利用 Web3 美学原则和动态极简主义的设计系统。',
    ],
    align: 'left',
  },
  {
    id: 2,
    period: '2018 — 2021',
    role: 'UX/UI 工程师',
    company: 'DataSphere Analytics',
    bullets: [
      '开发了用于企业级数据集的复杂仪表板可视化，专注于性能和清晰度。',
      '将旧版界面过渡到现代 React 组件，提高了辅助功能以符合 WCAG AA 标准。',
    ],
    align: 'right',
  },
]

export const projects = [
  {
    id: 'neural-mesh',
    featured: true,
    span: 'md:col-span-8',
    minHeight: 'min-h-[400px]',
    label: '特色项目',
    title: '神经网格生成器',
    description:
      '一个基于 Web 的工具，用于使用神经网络创建复杂的生成式网格渐变。旨在允许设计师将高保真 WebGL 纹理直接导出到 React 组件中。具有实时渲染和通过动态界面进行参数调整的功能。',
    tags: ['React', 'Three.js', 'TensorFlow.js', 'WebGL'],
    links: { github: '#', external: '#' },
    layout: 'bottom',
  },
  {
    id: 'vault',
    featured: false,
    span: 'md:col-span-4',
    minHeight: '',
    label: null,
    title: '去中心化金库',
    description:
      '一个用于数字资产的安全的多重签名钱包界面。专注于排版层次结构，以清晰的格式呈现复杂的加密状态。',
    tags: ['Solidity', 'Next.js', 'Ethers.js'],
    links: { external: '#' },
    layout: 'card',
  },
  {
    id: 'quantum-ui',
    featured: false,
    span: 'md:col-span-4',
    minHeight: '',
    label: null,
    title: '量子 UI 库',
    description:
      '一个实现"动态极简主义"设计语言的开源组件库。具有高级玻璃拟态和磁性交互实用程序。',
    tags: ['TypeScript', 'Tailwind CSS', 'Framer Motion'],
    links: { github: '#', external: '#' },
    layout: 'card',
  },
  {
    id: 'orbital',
    featured: true,
    span: 'md:col-span-8',
    minHeight: 'min-h-[300px]',
    label: '概念设计',
    title: '轨道分析',
    description:
      '一个用于跟踪轨道卫星遥测的推测性仪表板。用空间径向图替换传统图表，以实时可视化轨道衰减和碰撞概率。',
    tags: ['D3.js', 'Vue 3', 'WebSockets'],
    links: {},
    layout: 'side',
  },
]

export const socialLinks = [
  { label: 'LinkedIn', href: '#' },
  { label: 'GitHub', href: '#' },
  { label: 'Twitter', href: '#' },
]
