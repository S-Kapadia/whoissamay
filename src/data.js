export const profile = {
  name: 'Samay Kapadia',
  school: 'Management Engineering, University of Waterloo',
  tagline:
    'I build ML systems and the software around them, from data pipelines to the apps people actually use.',
  links: {
    github: 'https://github.com/S-Kapadia',
    linkedin: 'https://linkedin.com/in/samay-kapadia-/',
    email: 'mailto:s2kapadi@uwaterloo.ca',
  },
  resume: '/resume.pdf',
}

export const experience = [
  {
    id: 'rogers',
    org: 'Rogers Communications',
    role: 'AI/ML Software Engineer Intern',
    period: 'Sep 2026 – Dec 2026',
    location: 'Toronto, ON',
    bullets: [
      'Led development of an anomaly detection and root-cause analysis app on Azure, used by 10+ mobile network engineers',
      'Built a PySpark pipeline on Databricks aggregating 1M+ network measurements weekly from 3 data providers',
      'Built a transformer model forecasting 4 network KPIs across ~15,000 H3 cells, detecting degradations 92% faster',
      'Built a LangGraph RAG agent that investigates anomalies across 6 data sources, cutting manual investigation time by 44%',
    ],
  },
  {
    id: 'uw-blueprint',
    org: 'UW Blueprint',
    role: 'Software Developer',
    period: 'Sep 2026 – Present',
    location: 'Waterloo, ON',
    bullets: [
      'Architecting a configurable volunteer management platform with 5 developers, to be adapted for 3 nonprofits',
      'Own end-to-end auth with Supabase Auth and Next.js, including Google OAuth and admin-approved onboarding',
      'Building CRM, reporting and events admin modules in React, TypeScript and Tailwind from Figma designs',
    ],
  },
  {
    id: 'ats',
    org: 'ATS Corporation',
    role: 'Supply Chain Intern',
    period: 'Jan 2026 – Apr 2026',
    location: 'Cambridge, ON',
    bullets: [
      'Analyzed supplier KPIs in Power BI and presented recommendations to senior management, improving supplier quality by 26% and cutting lead times by 1 to 3 weeks',
    ],
  },
]

export const projects = [
  {
    id: 'clothing-recommender',
    name: 'AI Clothing Recommender',
    status: 'live',
    tags: ['Python', 'FastAPI', 'React', 'TypeScript', 'PostgreSQL', 'LightGBM', 'FAISS'],
    link: 'https://github.com/S-Kapadia/Ai-Clothing-Recommendation',
    bullets: [
      'Fit and style-aware recommender across 5 brands',
      'Two-stage ranking with FAISS retrieval and LightGBM LambdaRank, plus a probabilistic fit model',
      'Dockerized with GitHub Actions CI/CD, deployed to Vercel and Hugging Face Spaces',
    ],
  },
  {
    id: 'belonging-loop',
    name: 'Belonging Loop',
    status: 'live',
    tags: ['TypeScript', 'React', 'Express', 'SQLite'],
    link: null,
    bullets: [
      'Event registration and publishing CRM built for KW Habilitation at UW Impactathon',
      'Accessible picture-based interface with text-to-speech narration',
    ],
  },
  {
    id: 'stock-forecaster',
    name: 'Stock Market Forecaster',
    status: 'live',
    tags: ['Python', 'PyTorch', 'Scikit-learn', 'Flask'],
    link: 'https://github.com/S-Kapadia/Stock-Market-Forecaster',
    bullets: [
      'Flask API serving cached PyTorch LSTM predictions',
      'Walk-forward backtesting across 20+ years of S&P 500 data',
      'Feature engineering raised classifier precision from 51.8% to 54.2%',
    ],
  },
  {
    id: 'something-new',
    name: 'Something new',
    status: 'wip',
    teaser: "A private project I'm building. Details soon.",
  },
]

export const skills = [
  {
    group: 'Languages',
    items: ['Python', 'TypeScript', 'JavaScript', 'Java', 'C++', 'SQL', 'R'],
  },
  {
    group: 'Frameworks',
    items: ['React', 'Next.js', 'FastAPI', 'Flask', 'Tailwind', 'LangChain', 'PySpark', 'PyTorch'],
  },
  {
    group: 'Tools',
    items: ['Azure', 'Databricks', 'GCP', 'AWS', 'Docker', 'GitHub Actions', 'Supabase'],
  },
]
