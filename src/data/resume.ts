import { COURSERA_CERT_URL, RAPIDLY_AI_URL } from '@/config/env';

/** Everything on the site that comes from the CV lives here (CV dated 20 Dec 2026). */

export const PERSON = {
  name: 'Muhammad Sultan Abbas',
  location: 'Islamabad, Pakistan',
  cv: '/Muhammad_Sultan_Abbas_CV.pdf',
  instagram: 'https://www.instagram.com/sultan.3dart/'
};

export interface Job {
  dates: string;
  role: string;
  company: string;
  /** One line on what the job involves. */
  note: string;
}

export const EXPERIENCE: Job[] = [
  { dates: 'Sep 2026 – Present', role: 'Full Stack Mobile App Developer', company: 'Majlis Al Ruwad (MajlisLink)', note: 'Flutter app, API and payments for a B2B marketplace in the UAE.' },
  { dates: 'Aug 2026 – Present', role: 'Full Stack AI Engineer & Developer', company: 'Rapidly.ai', note: 'Marketplace of 31 AI agents, from customer app to agent server.' },
  { dates: 'Jan 2021 – Present', role: 'Freelance 3D Generalist Artist', company: 'Fiverr', note: 'Product models, animations and photoreal renders for clients worldwide.' }
];

export const SKILLS: { group: string; items: string }[] = [
  {
    group: 'AI and machine learning',
    items: 'LangChain, LangGraph, RAG and agentic RAG, ANNs, CNNs, RNNs, NLP, vector databases, LLM evaluation, MCP'
  },
  { group: 'Backend and systems', items: 'Python, FastAPI, REST APIs, Docker, Apache Airflow, Git and GitHub' },
  { group: 'Data', items: 'TensorFlow / Keras, Pandas, NumPy, NLTK, spaCy, Tavily Search API, SQL, MongoDB' },
  { group: 'Frontend and mobile', items: 'React, TypeScript, React Native' },
  {
    group: '3D and creative',
    items: 'Blender (modeling, animation, PBR texturing, lighting, cloth simulation), DaVinci Resolve'
  },
  { group: 'Other', items: 'Java, JavaFX, OOP design, FARM stack, Azure' }
];

export interface Project {
  id: string;
  title: string;
  kind: string;
  when?: string;
  summary: string;
  points: string[];
  stack: string[];
  /** Headline numbers shown beside the title. */
  facts: { value: string; label: string }[];
  link?: { href: string; label: string };
  logo?: { src: string; width: number; height: number };
  screens?: { src: string; alt: string; caption: string }[];
}

export const APPLICATIONS: Project[] = [
  {
    id: 'rapidly',
    title: 'Rapidly.ai',
    logo: { src: '/assets/rapidly-logo.webp', width: 512, height: 512 },
    kind: 'AI agent marketplace',
    when: 'Aug 2026 – Present',
    summary:
      'A full-stack marketplace of AI agents: a Next.js customer app, React admin panel, FastAPI backend, separate agent server and an interactive Three.js playground.',
    points: [
      'Five live agents (support, sales, tutor, content, research) built with LangGraph, streaming replies over WebSockets, with web search and output checks.',
      'AI chats secured with short-lived access tickets, prompt-injection checks, personal-data redaction and per-user token limits.',
      'Stripe payments, deployed to Azure Container Apps and Vercel.'
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'FastAPI', 'LangGraph', 'Three.js', 'Stripe', 'Docker', 'Azure'],
    facts: [
      { value: '31', label: 'agents in the marketplace' },
      { value: '1,400+', label: 'automated tests in GitHub Actions' }
    ],
    link: { href: RAPIDLY_AI_URL, label: 'Visit Rapidly.ai' }
  },
  {
    id: 'majlislink',
    title: 'MajlisLink',
    logo: { src: '/assets/majlislink-logo.webp', width: 396, height: 468 },
    kind: 'B2B service marketplace, UAE',
    when: 'Sep 2026 – Present',
    summary:
      'A mobile marketplace that solves the trust problem between businesses and service providers: buyers pay per milestone, the platform holds the money, and sellers are paid once the work is approved.',
    points: [
      'Cross-platform Flutter app for Android and iOS, covering services, real-time chat, offers, orders and milestone payments.',
      'REST API in Node.js, Express, TypeScript, Prisma and PostgreSQL, plus a React admin panel for account verification and settlement.',
      'Stripe Connect for held payments, refunds and payouts, with duplicate-payment protection and automatic payout retries.',
      'Test environment on AWS (Docker, ECS Fargate, RDS) and automated iOS builds to TestFlight.'
    ],
    stack: ['Flutter', 'Dart', 'BLoC', 'Node.js', 'Express', 'TypeScript', 'PostgreSQL', 'Prisma', 'Socket.IO', 'React', 'Stripe Connect', 'AWS', 'Docker', 'GitHub Actions'],
    facts: []
  },
  {
    id: 'taskit',
    title: 'Taskit',
    logo: { src: '/assets/taskit-logo.webp', width: 512, height: 512 },
    screens: [
      { src: '/assets/taskit-tasks.webp', caption: 'Today at a glance', alt: 'Taskit home screen listing overdue tasks and tasks due today' },
      { src: '/assets/taskit-assistant.webp', caption: 'Ask for a plan', alt: 'Taskit assistant with suggested requests such as Teach me React in 7 days' },
      { src: '/assets/taskit-plan.webp', caption: 'Follow the plan', alt: 'Taskit plan screen charting planned and finished tasks for Data Structures' },
      { src: '/assets/taskit-calendar.webp', caption: 'See the month', alt: 'Taskit calendar for December 2026 with the day’s tasks below' }
    ],
    kind: 'Agentic planner for studying, works offline',
    when: 'Dec 2026',
    summary:
      'A Flutter study planner for Android and web, built in a team of two. It turns a learning goal into daily tasks students can track, even without internet.',
    points: [
      'Saves to the device first with Hive, then syncs both ways with Supabase in the background.',
      'An assistant built with FastAPI, LangGraph, MCP tools and Groq drafts a day-by-day plan and saves it only after the user agrees. It can add data but never edit or delete it.',
      'Sign-in, password reset, profiles and guest access, plus subtasks, reminders, a calendar and progress charts.'
    ],
    stack: ['Flutter', 'Dart', 'Provider', 'GoRouter', 'Hive', 'Supabase', 'FastAPI', 'LangGraph', 'MCP', 'Groq', 'Vercel'],
    facts: [
      { value: '56', label: 'app tests' },
      { value: '39', label: 'server tests' }
    ],
    link: {
      href: 'https://drive.google.com/file/d/1MfzUB8eqe0EpQMgc9slhkaXF2S5xbl90/view?usp=drive_link',
      label: 'Get the Android app'
    }
  },
  {
    id: 'lms',
    title: 'Laboratory Management System',
    kind: 'Desktop application',
    summary: 'A full desktop system for running a laboratory, built on encapsulation, inheritance, polymorphism and abstraction.',
    points: ['Patient management, test catalogue, referral tracking and report generation.'],
    stack: ['Java', 'JavaFX', 'OOP'],
    facts: []
  }
];

export const AGENTS: Project[] = [
  {
    id: 'rapidly',
    title: 'Rapidly.ai agents',
    kind: 'Support, sales, tutor, content and research',
    when: 'Aug 2026 – Present',
    summary: 'Five live agents that people can chat with in the Rapidly.ai marketplace, running on their own agent server.',
    points: [
      'Built with LangGraph, with replies streamed over WebSockets.',
      'Web search for live information, and output checks before users rely on a response.',
      'Chats protected by short-lived access tickets, prompt-injection checks, personal-data redaction and per-user token limits.'
    ],
    stack: ['LangGraph', 'FastAPI', 'WebSockets', 'Docker', 'Azure'],
    facts: [{ value: '5', label: 'live agents' }],
    link: { href: RAPIDLY_AI_URL, label: 'Visit Rapidly.ai' }
  },
  {
    id: 'taskit',
    title: 'Taskit planner',
    kind: 'Agentic planner inside a study app',
    when: 'Dec 2026',
    summary: 'An agent that turns a learning goal into a day-by-day plan and adds it to the student’s tasks.',
    points: [
      'Built with FastAPI, LangGraph, MCP tools and Groq.',
      'Saves a plan only after the user agrees.',
      'Can add data but never edit or delete it.'
    ],
    stack: ['FastAPI', 'LangGraph', 'MCP', 'Groq', 'Vercel'],
    facts: [],
    link: { href: '/applications#taskit', label: 'See the Taskit app' }
  },
  {
    id: 'bookora',
    title: 'Bookora',
    kind: 'AI chatbot behind a React Native book app',
    summary:
      'The full AI backend for a cross-platform book app, with graph-based agent workflows, conditional routing and looping decision logic.',
    points: [
      'Vector-based RAG pipeline that reads books and documents and answers questions with grounded, contextual responses.',
      'Multimodal: processes text as well as illustrations and visual references extracted from documents.',
      'Tavily web search for questions beyond the stored knowledge base.',
      'Connected to the app over a REST API, with user preferences persisted in SQL.'
    ],
    stack: ['Python', 'LangChain', 'LangGraph', 'RAG', 'Vector DB', 'React Native', 'SQL'],
    facts: []
  },
  {
    id: 'research',
    title: 'Agentic Research Agent',
    kind: 'Autonomous research with LLM-based evaluation',
    summary: 'A multi-step research agent that uses LangGraph to run tool-calling loops and manage state across reasoning steps.',
    points: [
      'Fetches and synthesises live information through the Tavily Search API.',
      'An evaluation layer scores the output on relevance, completeness and accuracy, then writes a structured report with an overall rating.'
    ],
    stack: ['Python', 'LangChain', 'LangGraph', 'Tavily'],
    facts: [],
    link: {
      href: 'https://github.com/Sultan-Abbas/RAG/blob/main/Ai_Agent/Researcher_Ai_Agent.ipynb',
      label: 'Read the notebook'
    }
  },
  {
    id: 'email',
    title: 'Email Automation Agents',
    kind: 'Agentic workflows',
    summary:
      'Agents for automated email handling and multi-step task execution, using RAG and agentic RAG for context-aware behaviour.',
    points: [],
    stack: ['Python', 'LangChain', 'LangGraph'],
    facts: []
  }
];

export const MODELS: Project[] = [
  {
    id: 'heart',
    title: 'Heart Disease Detection',
    kind: 'Full-stack ML deployment, FARM stack',
    summary:
      'Benchmarked three classifiers and deployed the Random Forest as a production web app: FastAPI backend, React frontend, containerised with Docker.',
    points: [
      'Logistic Regression 85.4%, KNN 74.6%, Random Forest 98.5%.',
      '0.99 F1, 1.00 precision and 0.98 recall, with zero false positives on the Disease class. The Healthy class reached 0.97 precision and 1.00 recall.'
    ],
    stack: ['Python', 'scikit-learn', 'FastAPI', 'React', 'Docker', 'Pandas', 'NumPy'],
    facts: [{ value: '98.54%', label: 'accuracy' }]
  },
  {
    id: 'weather',
    title: 'Weather Pipeline and Temperature Prediction',
    kind: 'ETL and regression, deployed',
    summary:
      'A fetching script collected 1,000 weather records into a structured database, which became the training set for a deployed temperature model.',
    points: [
      'Temporal features from timestamps and one-hot encoding with a sklearn ColumnTransformer.',
      'R² of 0.686 for Lasso, 0.959 for Linear Regression and 0.996 for Random Forest, tuned with GridSearchCV.',
      'Model and preprocessor serialised with pickle, served by a FastAPI backend and React frontend in Docker.'
    ],
    stack: ['Python', 'Apache Airflow', 'scikit-learn', 'FastAPI', 'React', 'Docker', 'Pandas', 'NumPy', 'SQL', 'MongoDB'],
    facts: [{ value: '0.996', label: 'R² on temperature' }],
    link: { href: 'https://github.com/Sultan-Abbas/ApacheAirflow-ETLP-', label: 'View the code' }
  },
  {
    id: 'spam',
    title: 'SMS Spam Detection',
    kind: 'NLP classification',
    summary:
      'A full NLP pipeline on the UCI SMS Spam Collection: tokenisation, stopword removal, Porter stemming, WordNet lemmatisation and regex cleaning.',
    points: ['Benchmarked Logistic Regression, Multinomial Naive Bayes and SVC on 2,500 bag-of-words features.'],
    stack: ['Python', 'NLTK', 'scikit-learn', 'Pandas'],
    facts: [{ value: '5,572', label: 'messages' }]
  },
  {
    id: 'churn',
    title: 'Customer Churn Analysis',
    kind: 'Recurrent neural network',
    summary: 'An RNN trained on sequential customer behaviour, using temporal dependencies to outperform baseline classifiers.',
    points: [],
    stack: ['Python', 'TensorFlow / Keras', 'Pandas'],
    facts: [],
    link: {
      href: 'https://drive.google.com/drive/folders/1wZDEPSqcGeUIpbnYXlGStx03hYck2lBn?usp=drive_link',
      label: 'Open the project folder'
    }
  },
  {
    id: 'salary',
    title: 'Salary Estimation',
    kind: 'Regression with a neural network',
    summary:
      'An ANN that predicts salary from experience, education and role, with feature engineering and hyperparameter tuning, evaluated on MAE, RMSE and R².',
    points: [],
    stack: ['Python', 'TensorFlow / Keras', 'Pandas', 'NumPy'],
    facts: [],
    link: {
      href: 'https://drive.google.com/drive/folders/1HK471Jq8JjXf0QNohFgZkuEEWFT5MUoZ?usp=drive_link',
      label: 'Open the project folder'
    }
  }
];

export const CERTIFICATE = {
  title: 'IBM RAG and Agentic AI',
  meta: 'Professional Certificate, Aug 2026',
  body: 'Ten courses from IBM via Coursera on RAG, agentic and multimodal AI: prompt design, function calling, LangChain orchestration, and collaborative agents with memory and feedback loops in CrewAI and LangGraph.',
  href: COURSERA_CERT_URL
};
