type DictionaryValue<T> = T extends (...args: infer Args) => infer Return
  ? Return extends string
    ? (...args: Args) => string
    : T
  : T extends object
    ? { [K in keyof T]: DictionaryValue<T[K]> }
    : T extends string
      ? string
      : T

export const en = {
  metadata: {
    siteTitle: 'Felix Siu',
    siteDescription: 'Hi, This is Felix~~~~~~',
    projectsTitle: 'Projects | Felix Siu',
    projectsDescription: 'Selected frontend project case studies and implementation outcomes.',
    projectTitle: (name: string) => `${name} | Felix Siu`,
    projectUnavailableTitle: 'Project | Felix Siu',
    projectNotFoundTitle: 'Project Not Found | Felix Siu'
  },
  home: {
    eyebrow: 'Frontend Engineer Portfolio',
    title: 'Designing fast, maintainable web experiences for real product teams.',
    description: 'I focus on frontend architecture, performance, and cross-team execution. This site highlights selected project work, collaboration style, and the outcomes I delivered.',
    viewProjects: 'View Projects',
    contact: 'Contact'
  },
  nav: {
    overview: 'Overview',
    projects: 'Projects',
    contact: 'Contact',
    language: 'Language',
    primary: 'Primary',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    languages: 'Languages'
  },
  sections: {
    featuredProjects: 'Featured Projects',
    viewMore: 'View more',
    experienceSnapshot: 'Experience Snapshot',
    skillMatrix: 'Skill Matrix',
    workingStyle: 'Working Style',
    allProjects: 'All Projects'
  },
  projects: {
    indexEyebrow: 'Project Index',
    indexTitle: 'Case Studies and Product Work',
    indexDescription: 'A collection of frontend projects with context, implementation choices, and measurable outcomes.',
    caseStudy: 'Case Study',
    viewDetails: 'View details',
    role: 'Role',
    roleEmpty: 'Frontend Engineer',
    duration: 'Duration',
    durationEmpty: 'TBD',
    challenge: 'Challenge',
    challengeEmpty: 'Challenge details will be added in the next content iteration.',
    solution: 'Solution',
    solutionEmpty: 'Solution details will be added in the next content iteration.',
    impact: 'Impact',
    projectLinks: 'Project Links',
    liveDemo: 'Live Demo',
    sourceCode: 'Source Code',
    backToProjects: 'Back to Projects',
    relatedCases: 'Related Cases',
    unavailableTitle: 'Project unavailable',
    notFoundTitle: 'Project not found',
    coverPlaceholderAlt: 'Just a Cat',
    coverFallbackAlt: 'Project cover'
  },
  breadcrumbs: {
    label: 'Breadcrumb',
    home: 'Home',
    projects: 'Projects',
    projectUnavailable: 'Project unavailable',
    notFound: 'Not found'
  },
  unavailable: {
    about: 'About text is temporarily unavailable.',
    featuredProjects: 'Featured projects are temporarily unavailable.',
    experience: 'Experience data is temporarily unavailable.',
    skills: 'Skill data is temporarily unavailable.',
    projects: 'Projects are temporarily unavailable.',
    project: 'This project is temporarily unavailable.',
    relatedProjects: 'Related projects are temporarily unavailable.',
    contact: 'Contact details are temporarily unavailable.'
  },
  footer: {
    eyebrow: "Let's Build",
    title: 'Open to Frontend and Product-Focused Collaboration',
    description: 'If you are building user-facing products and need a frontend engineer who cares about both code quality and experience details, feel free to reach out.',
    emailAlt: 'google email',
    linkedInAlt: 'LinkedIn',
    githubAlt: 'GitHub'
  },
  workingStyle: {
    architectureFirst: {
      title: 'Architecture First',
      description: 'I prioritize structure and data flow early so features stay scalable under growing requirements.'
    },
    performanceByDefault: {
      title: 'Performance by Default',
      description: 'I watch rendering cost, payload size, and user interaction speed from prototype to release.'
    },
    productCollaboration: {
      title: 'Product Collaboration',
      description: 'I work with design and backend teams through clear trade-offs and implementation-focused communication.'
    }
  },
  experience: {
    now: 'Now'
  },
  contactForm: {
    name: 'Name',
    email: 'Email',
    subject: 'Subject',
    message: 'Message',
    optional: 'Optional',
    website: 'Website',
    sendingStatus: 'Sending your message…',
    sendingButton: 'Sending…',
    submit: 'Send message',
    nameRequired: 'Name is required.',
    nameTooLong: (max: number) => `Name must be ${max} characters or fewer.`,
    emailRequired: 'Email is required.',
    emailInvalid: 'Enter a valid email address.',
    subjectTooLong: (max: number) => `Subject must be ${max} characters or fewer.`,
    messageRequired: 'Message is required.',
    messageTooShort: (min: number) => `Message must be at least ${min} characters.`,
    messageTooLong: (max: number) => `Message must be ${max} characters or fewer.`,
    sendFailed: 'The message could not be sent. Please try again.',
    sendSuccess: 'Thanks, your message was sent.',
    rateLimited: 'Please wait before sending another message.',
    rateLimitedSeconds: (seconds: number) => `Please wait ${seconds} seconds before sending another message.`,
    checkForm: 'Please check the form and try again.'
  }
}

export type Dictionary = DictionaryValue<typeof en>
