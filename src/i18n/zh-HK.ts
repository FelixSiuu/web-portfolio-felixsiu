import type { Dictionary } from './en'

export const zhHK = {
  metadata: {
    siteTitle: 'Felix Siu',
    siteDescription: '你好，我是 Felix~~~~~~',
    projectsTitle: '項目 | Felix Siu',
    projectsDescription: '精選的前端項目個案，以及實作成果。',
    projectTitle: (name: string) => `${name} | Felix Siu`,
    projectUnavailableTitle: '項目 | Felix Siu',
    projectNotFoundTitle: '找不到項目 | Felix Siu'
  },
  home: {
    eyebrow: '前端工程師作品集',
    title: '為真實產品團隊設計快速、易於維護的網頁體驗。',
    description: '我專注於前端架構、效能，以及跨團隊執行。這個網站展示精選項目、協作方式，以及我交付的成果。',
    viewProjects: '查看項目',
    contact: '聯絡'
  },
  nav: {
    overview: '首頁',
    projects: '項目',
    contact: '聯絡我',
    language: 'Language',
    primary: '主要導覽',
    openMenu: '開啟選單',
    closeMenu: '關閉選單',
    languages: '語言'
  },
  sections: {
    featuredProjects: '精選項目',
    viewMore: '查看更多',
    experienceSnapshot: '經驗一覽',
    skillMatrix: '技能矩陣',
    workingStyle: '工作風格',
    allProjects: '所有項目'
  },
  projects: {
    indexEyebrow: '項目索引',
    indexTitle: '個案研究與產品作品',
    indexDescription: '一系列前端項目，說明背景、實作取捨，以及可量度的成果。',
    caseStudy: '個案研究',
    viewDetails: '查看詳情',
    role: '角色',
    roleEmpty: '前端工程師',
    duration: '時長',
    durationEmpty: '待定',
    challenge: '挑戰',
    challengeEmpty: '挑戰詳情將於下一次內容更新時補上。',
    solution: '解決方案',
    solutionEmpty: '解決方案詳情將於下一次內容更新時補上。',
    impact: '影響',
    projectLinks: '項目連結',
    liveDemo: '線上示範',
    sourceCode: '源碼',
    backToProjects: '返回項目',
    relatedCases: '相關個案',
    unavailableTitle: '項目暫不可用',
    notFoundTitle: '找不到項目',
    coverPlaceholderAlt: '只是一隻貓',
    coverFallbackAlt: '項目封面'
  },
  breadcrumbs: {
    label: '導覽路徑',
    home: '首頁',
    projects: '項目',
    projectUnavailable: '項目暫不可用',
    notFound: '找不到'
  },
  unavailable: {
    about: '關於內容暫時無法提供。',
    featuredProjects: '精選項目暫時無法提供。',
    experience: '經驗資料暫時無法提供。',
    skills: '技能資料暫時無法提供。',
    projects: '項目暫時無法提供。',
    project: '此項目暫時無法提供。',
    relatedProjects: '相關項目暫時無法提供。',
    contact: '聯絡資料暫時無法提供。'
  },
  footer: {
    eyebrow: '一起打造',
    title: '歡迎前端與產品方向的合作',
    description: '如果你正在打造面向用戶的產品，需要一位同時重視程式質素與體驗細節的前端工程師，歡迎聯絡。',
    emailAlt: 'Google 電郵',
    linkedInAlt: 'LinkedIn',
    githubAlt: 'GitHub'
  },
  workingStyle: {
    architectureFirst: {
      title: '架構優先',
      description: '我會先處理結構與資料流，讓功能在需求增長時仍能擴展。'
    },
    performanceByDefault: {
      title: '預設考慮效能',
      description: '由原型到發佈，我會留意渲染成本、載荷大小，以及互動速度。'
    },
    productCollaboration: {
      title: '產品協作',
      description: '我與設計及後端團隊合作時，會清楚說明取捨，並以實作為本溝通。'
    }
  },
  experience: {
    now: '至今'
  },
  contactForm: {
    name: '姓名',
    email: '電郵',
    subject: '主題',
    message: '訊息',
    optional: '選填',
    website: '網站',
    sendingStatus: '正在送出訊息…',
    sendingButton: '送出中…',
    submit: '送出訊息',
    nameRequired: '姓名為必填。',
    nameTooLong: (max: number) => `姓名不可多於 ${max} 個字元。`,
    emailRequired: '電郵為必填。',
    emailInvalid: '請輸入有效的電郵地址。',
    subjectTooLong: (max: number) => `主題不可多於 ${max} 個字元。`,
    messageRequired: '訊息為必填。',
    messageTooShort: (min: number) => `訊息最少需要 ${min} 個字元。`,
    messageTooLong: (max: number) => `訊息不可多於 ${max} 個字元。`,
    sendFailed: '訊息未能送出，請再試一次。',
    sendSuccess: '多謝，你的訊息已送出。',
    rateLimited: '請稍候再送出另一則訊息。',
    rateLimitedSeconds: (seconds: number) => `請等候 ${seconds} 秒再送出另一則訊息。`,
    checkForm: '請檢查表單後再試一次。'
  }
} satisfies Dictionary
