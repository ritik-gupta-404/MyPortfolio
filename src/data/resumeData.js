export const profileData = {
  name: 'Ritik Gupta',
  firstName: 'RITIK',
  lastName: 'GUPTA',
  role: 'Software Development Engineer (Full-Stack)',
  tagline: 'Build & ship end-to-end systems—from hybrid databases to applied AI.',
  location: 'Pune, Maharashtra',
  phone: '+91 6260126621',
  email: 'ritikguap@gmail.com',
  linkedin: 'https://www.linkedin.com/in/ritik-gupta-b5b536260/',
  github: 'https://github.com/ritik-gupta-404?tab=repositories',
  availability: 'OPEN TO SDE / FULL-STACK ROLES',
  summary:
    'Full-stack Software Development Engineer and MCA (AI & Data Science, 9.0+ SGPA) candidate with a build-and-ship mindset and hands-on experience taking features end-to-end from requirements and database design to deployment. Proven track record of building scalable web applications—including a full-stack e-commerce platform using hybrid MySQL and NoSQL (MongoDB) architecture—and converting an internship into a full-time Developer role. Strong foundation in Data Structures, Algorithms, Python, JavaScript, Java, C++, and PHP, with the adaptability to ramp up rapidly across fast-moving e-commerce fulfillment systems.',
  highlights: [
    {
      label: 'MCA SGPA',
      value: '9.0+',
      detail: '2 consecutive semesters • AI & Data Science',
      accent: 'magenta',
    },
    {
      label: 'ML Inference Scale',
      value: '10,000+',
      detail: 'Property records powering live estimates',
      accent: 'cobalt',
    },
    {
      label: 'National Rank',
      value: 'GATE 2025',
      detail: 'Qualified • 2nd Place IBM Ideathon',
      accent: 'emerald',
    },
    {
      label: 'Track Record',
      value: 'Intern → FTE',
      detail: 'Converted internship to full-time Dev',
      accent: 'tangerine',
    },
  ],
};

export const projectsData = [
  {
    id: 'ecommerce-platform',
    index: '01',
    title: 'E-Commerce Web Application',
    shortTitle: 'Hybrid E-Commerce Engine',
    category: 'FULL-STACK & HYBRID DATA',
    accentColor: '#FF2E93',
    accentBg: 'rgba(255, 46, 147, 0.12)',
    orbVariant: 'magenta',
    year: '2026',
    headlineMetric: 'MySQL + MongoDB',
    summary:
      'Multi-feature e-commerce platform with product search, dynamic filtering, cart management, checkout, real-time order tracking, and RBAC admin dashboard.',
    techStack: [
      'Python',
      'JavaScript',
      'React.js',
      'Django REST Framework',
      'MySQL',
      'MongoDB (NoSQL)',
      'JWT',
      'RBAC',
    ],
    highlights: [
      'Owned full-stack design and implementation of a multi-feature e-commerce platform supporting product search, dynamic filtering, cart management, checkout, and real-time order tracking.',
      'Architected a hybrid MySQL and NoSQL (MongoDB) data layer—storing structured transactional records (users, orders, payments) in MySQL and flexible product catalogs and reviews in MongoDB.',
      'Built an admin inventory and order-management dashboard with reusable React components, JWT authentication, and role-based access control (RBAC).',
    ],
    architectureNodes: [
      { layer: 'Client UI', tech: 'React.js + RBAC Admin', detail: 'Dynamic filters, cart state & live order tracker' },
      { layer: 'API & Auth', tech: 'Django REST + JWT', detail: 'Stateless token auth & role-guarded endpoints' },
      { layer: 'Hybrid Persistence', tech: 'MySQL + MongoDB', detail: 'ACID orders/payments in SQL; catalogs/reviews in NoSQL' },
    ],
  },
  {
    id: 'student-attendance',
    index: '02',
    title: 'Student Training & Attendance Management System',
    shortTitle: 'Skilling Ops & Attendance OS',
    category: 'ENTERPRISE WORKFLOW',
    accentColor: '#2563EB',
    accentBg: 'rgba(37, 99, 235, 0.11)',
    orbVariant: 'cobalt',
    year: '2026',
    headlineMetric: 'Normalized SQL + CSV',
    summary:
      'End-to-end full-stack web app replacing manual skilling program tracking with normalized MySQL schemas, server-side pagination, and automated CSV reporting.',
    techStack: [
      'Python',
      'JavaScript',
      'React.js',
      'Django REST Framework',
      'MySQL',
    ],
    highlights: [
      'Built and shipped an end-to-end full-stack web application for skilling programs to replace manual tracking of attendance, assessments, and batch progress.',
      'Designed a normalized MySQL schema and RESTful Django APIs with server-side filtering, pagination, and automated CSV report generation.',
      'Developed responsive React.js dashboards tailored for trainers and administrators, ensuring clean state management and reliable data validation.',
    ],
    architectureNodes: [
      { layer: 'Dashboards', tech: 'React.js Role Views', detail: 'Trainer & admin portals with strict form validation' },
      { layer: 'REST Engine', tech: 'Django REST APIs', detail: 'Server-side filtering, pagination & CSV export' },
      { layer: 'Relational Core', tech: 'Normalized MySQL', detail: 'Batches, attendance logs & assessment schemas' },
    ],
  },
  {
    id: 'rental-price-ai',
    index: '03',
    title: 'AI-Powered Rental Price Prediction Platform',
    shortTitle: 'Rental ML Prediction Studio',
    category: 'APPLIED ML + FULL-STACK',
    accentColor: '#10B981',
    accentBg: 'rgba(16, 185, 129, 0.12)',
    orbVariant: 'emerald',
    year: '2026',
    headlineMetric: '10,000+ Records',
    summary:
      'Production-style full-stack web app exposing Scikit-learn models trained on 10,000+ property records via validated Django REST endpoints and React trend charts.',
    techStack: [
      'Python',
      'JavaScript',
      'React.js',
      'Django REST Framework',
      'MySQL',
      'Scikit-learn',
    ],
    highlights: [
      'Translated a machine learning workflow trained on 10,000+ property records into a production-style full-stack web app delivering instant user-facing estimates.',
      'Exposed trained models through validated Django REST endpoints, persisted inference logs in MySQL, and built interactive React charts for pricing trend analysis.',
    ],
    architectureNodes: [
      { layer: 'Analytics UI', tech: 'React Interactive Charts', detail: 'Instant price estimates & neighborhood trend curves' },
      { layer: 'Model Serving', tech: 'DRF + Scikit-learn', detail: 'Validated inference pipeline with low-latency responses' },
      { layer: 'Telemetry DB', tech: 'MySQL Inference Logs', detail: 'Persisted predictions for audit & trend analytics' },
    ],
  },
];

export const experienceData = [
  {
    id: 'magic-bus',
    role: 'AI Trainer (Technical Mentorship & Applied AI)',
    organization: 'Magic Bus India Foundation',
    location: 'Pune',
    period: 'Jun 2026 – Present',
    badge: 'CURRENT',
    accent: '#FF2E93',
    bullets: [
      'Lead hands-on coding labs and technical university workshops (including Symbiosis College), guiding learners from initial problem statements to working software and AI prototypes.',
      'Conduct 1-on-1 code reviews and live debugging across Python and full-stack workflows, reinforcing clean, readable, and maintainable code practices.',
      'Collaborate with cross-functional academic and operations teams to translate program requirements into structured technical curricula, documentation, and outcome reports.',
    ],
  },
  {
    id: 'vautech',
    role: 'Machine Learning Developer',
    organization: 'VAUTech IT Solutions',
    location: 'India',
    period: 'Jan 2026 – Apr 2026',
    badge: 'INTERN → FULL-TIME',
    accent: '#2563EB',
    bullets: [
      'Earned a full-time Developer conversion from a technical internship by consistently shipping reliable, production-ready code on tight timelines.',
      'Engineered and optimized end-to-end data transformation and prediction pipelines using Python, SQL, Pandas, and NumPy, resolving data integrity issues across the stack.',
      'Documented technical workflows, evaluation benchmarks, and codebase processes to support team knowledge sharing and maintainability.',
    ],
  },
];

export const skillCategories = [
  {
    id: 'languages',
    category: 'Programming Languages',
    shortLabel: 'Languages',
    accent: '#FF2E93',
    items: ['Python', 'JavaScript (ES6+)', 'Java', 'C++', 'C', 'PHP', 'SQL'],
  },
  {
    id: 'fullstack',
    category: 'Full-Stack Development',
    shortLabel: 'Full-Stack',
    accent: '#2563EB',
    items: [
      'React.js',
      'Django',
      'Django REST Framework',
      'Node.js',
      'Express.js',
      'REST APIs',
      'HTML5',
      'CSS3',
      'JWT Authentication',
      'Role-Based Access Control (RBAC)',
    ],
  },
  {
    id: 'databases',
    category: 'Databases (SQL & NoSQL)',
    shortLabel: 'Databases',
    accent: '#10B981',
    items: [
      'MySQL (Normalized Schema Design)',
      'Query Optimization',
      'MongoDB (NoSQL)',
      'Hybrid Persistence Architecture',
    ],
  },
  {
    id: 'mobile-cs',
    category: 'Mobile & Core CS',
    shortLabel: 'Core CS & Mobile',
    accent: '#FF5C35',
    items: [
      'Data Structures & Algorithms',
      'Object-Oriented Programming (OOP)',
      'DBMS',
      'Computer Networks',
      'Android',
      'iOS (Foundational)',
    ],
  },
  {
    id: 'tools',
    category: 'Tools & Workflow',
    shortLabel: 'Tools & Workflow',
    accent: '#7C3AED',
    items: [
      'Git',
      'GitHub',
      'VS Code',
      'Postman',
      'Linux (WSL)',
      'Code Documentation',
      'End-to-End Debugging',
    ],
  },
];

export const educationData = [
  {
    degree: 'Master of Computer Applications (MCA) – Artificial Intelligence & Data Science',
    institution: 'D. Y. Patil University, Pune (Ambi)',
    period: '2025 – Pursuing',
    score: '9.0+ SGPA across 2 consecutive semesters',
    accent: '#FF2E93',
  },
  {
    degree: 'Bachelor of Science (B.Sc.) – Computer Science',
    institution: 'Vindhya Institute of Technology & Science',
    period: '2021 – 2024',
    score: 'Aggregate Score: 77%',
    accent: '#2563EB',
  },
];

export const certificationsData = [
  {
    title: 'GATE 2025 – Qualified',
    issuer: 'National Examination',
    tag: 'CORE CS',
    accent: '#FF2E93',
  },
  {
    title: '2nd Place – Ideathon',
    issuer: 'Organized by IBM',
    tag: 'HACKATHON',
    accent: '#2563EB',
  },
  {
    title: 'SAP Certified – SAP Generative AI Developer',
    issuer: 'SAP (Dec 2026 – Dec 2027)',
    tag: 'GEN AI',
    accent: '#10B981',
  },
  {
    title: 'IBM AI Fundamentals – Certified',
    issuer: 'IBM',
    tag: 'AI',
    accent: '#7C3AED',
  },
  {
    title: 'Soft Skills Certification',
    issuer: 'Unnati Foundation',
    tag: 'LEADERSHIP',
    accent: '#FF5C35',
  },
];
