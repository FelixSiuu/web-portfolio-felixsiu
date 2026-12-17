import type { Dictionary } from './en'

export const zhCN = {
  metadata: {
    siteTitle: 'Felix Siu',
    siteDescription: '你好，我是 Felix~~~~~~',
    projectsTitle: '项目 | Felix Siu',
    projectsDescription: '精选的前端项目案例，以及实现成果。',
    projectTitle: (name: string) => `${name} | Felix Siu`,
    projectUnavailableTitle: '项目 | Felix Siu',
    projectNotFoundTitle: '未找到项目 | Felix Siu'
  },
  home: {
    eyebrow: '前端工程师作品集',
    title: '为真实产品团队设计快速、易于维护的网页体验。',
    description: '我专注于前端架构、性能，以及跨团队执行。这个网站展示精选项目、协作方式，以及我交付的成果。',
    viewProjects: '查看项目',
    contact: '联系'
  },
  nav: {
    overview: '首页',
    projects: '项目',
    contact: '联系我',
    language: 'Language',
    primary: '主导航',
    openMenu: '打开菜单',
    closeMenu: '关闭菜单',
    languages: '语言'
  },
  sections: {
    featuredProjects: '精选项目',
    viewMore: '查看更多',
    experienceSnapshot: '经历一览',
    skillMatrix: '技能矩阵',
    workingStyle: '工作风格',
    allProjects: '所有项目'
  },
  projects: {
    indexEyebrow: '项目索引',
    indexTitle: '案例研究与产品作品',
    indexDescription: '一系列前端项目，说明背景、实现取舍，以及可衡量的成果。',
    caseStudy: '案例研究',
    viewDetails: '查看详情',
    role: '角色',
    roleEmpty: '前端工程师',
    duration: '时长',
    durationEmpty: '待定',
    challenge: '挑战',
    challengeEmpty: '挑战详情将在下一次内容更新时补充。',
    solution: '解决方案',
    solutionEmpty: '解决方案详情将在下一次内容更新时补充。',
    impact: '影响',
    projectLinks: '项目链接',
    liveDemo: '在线演示',
    sourceCode: '源代码',
    backToProjects: '返回项目',
    relatedCases: '相关案例',
    unavailableTitle: '项目暂不可用',
    notFoundTitle: '未找到项目',
    coverPlaceholderAlt: '只是一只猫',
    coverFallbackAlt: '项目封面'
  },
  breadcrumbs: {
    label: '面包屑',
    home: '首页',
    projects: '项目',
    projectUnavailable: '项目暂不可用',
    notFound: '未找到'
  },
  unavailable: {
    about: '关于内容暂时无法提供。',
    featuredProjects: '精选项目暂时无法提供。',
    experience: '经历数据暂时无法提供。',
    skills: '技能数据暂时无法提供。',
    projects: '项目暂时无法提供。',
    project: '此项目暂时无法提供。',
    relatedProjects: '相关项目暂时无法提供。',
    contact: '联系方式暂时无法提供。'
  },
  footer: {
    eyebrow: '一起打造',
    title: '欢迎前端与产品方向的合作',
    description: '如果你正在打造面向用户的产品，需要一位同时重视代码质量与体验细节的前端工程师，欢迎联系。',
    emailAlt: 'Google 邮箱',
    linkedInAlt: 'LinkedIn',
    githubAlt: 'GitHub'
  },
  workingStyle: {
    architectureFirst: {
      title: '架构优先',
      description: '我会先处理结构与数据流，让功能在需求增长时仍能扩展。'
    },
    performanceByDefault: {
      title: '默认考虑性能',
      description: '从原型到发布，我会关注渲染成本、载荷大小，以及交互速度。'
    },
    productCollaboration: {
      title: '产品协作',
      description: '我与设计及后端团队合作时，会清楚说明取舍，并以实现为本沟通。'
    }
  },
  experience: {
    now: '至今'
  },
  contactForm: {
    name: '姓名',
    email: '邮箱',
    subject: '主题',
    message: '留言',
    optional: '选填',
    website: '网站',
    sendingStatus: '正在发送留言…',
    sendingButton: '发送中…',
    submit: '发送留言',
    nameRequired: '姓名为必填项。',
    nameTooLong: (max: number) => `姓名不能超过 ${max} 个字符。`,
    emailRequired: '邮箱为必填项。',
    emailInvalid: '请输入有效的邮箱地址。',
    subjectTooLong: (max: number) => `主题不能超过 ${max} 个字符。`,
    messageRequired: '留言为必填项。',
    messageTooShort: (min: number) => `留言至少需要 ${min} 个字符。`,
    messageTooLong: (max: number) => `留言不能超过 ${max} 个字符。`,
    sendFailed: '留言未能发送，请再试一次。',
    sendSuccess: '谢谢，你的留言已发送。',
    rateLimited: '请稍候再发送下一条留言。',
    rateLimitedSeconds: (seconds: number) => `请等待 ${seconds} 秒后再发送下一条留言。`,
    checkForm: '请检查表单后再试一次。'
  }
} satisfies Dictionary
