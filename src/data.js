export const profile = {
  name: 'Gokul Sabari K',
  role: 'Full Stack Software Engineer',
  tagline:
    'I build backend services and APIs that stay up — then put a clean React front end on top of them.',
  location: 'Chennai · Hyderabad · Bangalore',
  email: 'gokulsabari.k@gmail.com',
  phone: '+91 86678 34261',
  resumeFile: 'Gokul_Sabari_K_Resume.pdf',
}

export const impactMetrics = [
  { value: '4+', unit: 'yrs', label: 'Production engineering' },
  { value: '99.9', unit: '%', label: 'Service uptime (EKS)' },
  { value: '10K+', unit: '', label: 'SKUs tracked live' },
  { value: '85', unit: '%', label: 'Test coverage shipped' },
]

export const stack = [
  {
    group: 'Backend',
    items: ['Node.js', 'Express.js', 'Python', 'FastAPI', 'REST APIs', 'GraphQL', 'Microservices', 'JWT', 'OAuth'],
  },
  {
    group: 'Frontend',
    items: ['React.js', 'Next.js', 'Redux', 'TypeScript', 'JavaScript (ES6+)', 'Material UI', 'Tailwind CSS'],
  },
  {
    group: 'Cloud & DevOps',
    items: ['AWS EC2', 'AWS S3', 'AWS EKS', 'Docker', 'Kubernetes', 'GitHub Actions', 'Jenkins', 'CI/CD'],
  },
  {
    group: 'Databases',
    items: ['PostgreSQL', 'MySQL', 'MongoDB', 'SQL Server', 'ClickHouse', 'Firebase', 'Prisma', 'Sequelize'],
  },
  {
    group: 'Testing & QA',
    items: ['Jest', 'React Testing Library', 'pytest', 'Postman', 'Swagger'],
  },
]

export const experience = [
  {
    role: 'Software Engineer — React.js & Node.js',
    company: 'Pukal Technologies',
    location: 'Madurai',
    period: 'Sep 2024 — Present',
    current: true,
    bullets: [
      'Built backend services and REST APIs (Node.js, Express.js) for a real-time ERP inventory system handling 10,000+ SKUs at 99.5% uptime.',
      'Designed reusable React.js + TypeScript component libraries for ERP modules, cutting manual data entry by 40%.',
      'Integrated Razorpay, PayPal, and UPI into a microservices architecture processing 5,000+ monthly transactions with JWT auth.',
      'Automated bank reconciliation via API integrations, cutting manual effort by 50%.',
      'Wrote Jest unit/integration suites at 85% coverage for critical components.',
      'Containerized services with Docker, ran Kubernetes on AWS EKS — cut deploy time 40%, held 99.9% uptime in production.',
      'Migrated the codebase from JavaScript to TypeScript, cutting runtime exceptions by 30%.',
      'Reviewed code and mentored 3 junior engineers, lifting team delivery velocity by 20%.',
    ],
  },
  {
    role: 'Software Engineer — React.js + Node.js',
    company: 'V3 Analytics Pvt. Ltd.',
    location: 'Madurai',
    period: 'Jan 2024 — Sep 2024',
    bullets: [
      'Built front-end components and Node.js/TypeScript backend services for enterprise printing workflows processing 10,000+ cards/minute at 99.5% accuracy.',
      'Automated client workflows end-to-end with REST APIs and Express.js, cutting turnaround time by 90%.',
      'Migrated a legacy codebase to TypeScript, lowering production defects by 15%.',
      'Configured Kubernetes auto-scaling to absorb 3x traffic spikes with zero downtime; Jest coverage at 80%+.',
    ],
  },
  {
    role: 'Junior Software Engineer — Full Stack',
    company: 'Geons Logix Pvt. Ltd.',
    location: 'Madurai',
    period: 'May 2023 — Jan 2024',
    bullets: [
      'Delivered an HRMS platform (React.js, TypeScript, Node.js, SQL Server) for 500+ employees, with Redux managing multi-level approval workflows.',
      'Built Attendance, Leave, and Payroll modules; integrated PLC systems with barcode printers, cutting dispatch errors by 75%.',
      'Built SCADA dashboards saving 200+ manual hours a year; containerized microservices with Docker and ran Kubernetes clusters.',
    ],
  },
  {
    role: 'Software Developer Intern',
    company: 'Azure Soft Tech Solutions',
    location: 'Madurai',
    period: 'Aug 2022 — Feb 2023',
    bullets: [
      'Built user-facing features for a ticket booking platform serving 10,000+ daily users, improving page load speed by 20%.',
      'Refactored legacy code and added Jest testing, cutting production incidents by 15%; led containerization of legacy services.',
    ],
  },
]

export const projects = [
  {
    title: 'ERP Data Migration Tool',
    description:
      'Python + Pandas pipeline that migrated 50,000+ legacy inventory, customer, and vendor records from Excel/CSV into production MySQL — with field-level validation and zero data-integrity errors.',
    tags: ['Python', 'Pandas', 'MySQL', 'ETL'],
  },
  {
    title: 'PLC Integration & IoT Dashboard',
    description:
      'Node.js APIs streaming real-time manufacturing telemetry into a React dashboard backed by ClickHouse, handling 10M+ data points a day. Containerized on Docker, orchestrated on AWS EKS.',
    tags: ['Node.js', 'React', 'ClickHouse', 'AWS EKS', 'Docker'],
  },
  {
    title: 'HRMS Platform (End-to-End)',
    description:
      'Full-stack HRMS (React, TypeScript, Node.js, Express, Redux) that cut manual HR overhead by 35%, with Kubernetes auto-scaling and biometric + payroll API integrations.',
    tags: ['React', 'TypeScript', 'Node.js', 'Kubernetes'],
  },
  {
    title: 'Agri E-Commerce Marketplace',
    description:
      'REST API layer (Node.js, TypeScript, MongoDB/Mongoose) for an agriculture marketplace, with Jest test automation guarding payment integrity across every transaction.',
    tags: ['Node.js', 'TypeScript', 'MongoDB', 'Jest'],
  },
]

export const education = {
  degree: 'B.E., Electrical & Electronics Engineering',
  school: 'Thiagarajar College of Engineering, Madurai',
  detail: 'GPA 7.5 / 10 · May 2020',
}

export const certifications = [
  'Programming Foundations with JavaScript, HTML, and CSS — Duke University',
  'Crash Course on Python — Google',
  'Automate Tasks and Processes with Jira',
  'Exploratory Data Analysis with Seaborn',
]
