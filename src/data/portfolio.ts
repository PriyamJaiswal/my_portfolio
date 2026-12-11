export type ProjectDiagramId =
  | "upi-mesh"
  | "outreach-cli"
  | "stripe-orders"
  | "microservices"
  | "blog-api"
  | "midas-kafka";

export interface ProjectItem {
  id: ProjectDiagramId;
  index: string;
  repoName: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  tech: string[];
  metrics: { label: string; value: string }[];
  githubUrl: string;
  stars?: number;
  forks?: number;
  language: string;
}

export interface SkillCategory {
  id: string;
  name: string;
  shortLabel: string;
  summary: string;
  items: string[];
}

export interface JourneyItem {
  id: string;
  period: string;
  type: "Experience" | "Simulation" | "Education" | "Event";
  title: string;
  organization: string;
  location: string;
  details: string[];
  tags: string[];
}

export interface AchievementItem {
  id: string;
  metric: string;
  title: string;
  description: string;
  tag: string;
  href?: string;
  linkLabel?: string;
}

export const PROFILE = {
  name: "Priyam Jaiswal",
  primaryRole: "Software Developer",
  secondaryRoles: [
    "Full Stack Developer",
    "Backend Developer",
    "Java Full Stack Developer",
    "Java Developer",
  ],
  location: "Pan India (open to relocation and remote)",
  email: "priyamj608@gmail.com",
  github: "https://github.com/PriyamJaiswal",
  githubHandle: "PriyamJaiswal",
  linkedin: "https://www.linkedin.com/in/priyamjaiswal608/",
  leetcode: "https://leetcode.com/u/PriyamJaiswal/",
  resumePath: "/priyam-jResume.pdf",
  summary:
    "Full-Stack Developer with hands-on internship and project experience building production-grade REST APIs, event-driven microservices, and AI-integrated applications using Java, Spring Boot, Node.js, React, Redis, and Apache Kafka. Designed scalable distributed systems with Spring Cloud, Eureka, API Gateway, JWT, PostgreSQL, and MongoDB, containerized with Docker. Familiar with LLM fundamentals, OpenAI/Gemini APIs, RAG pipelines, and Agentic AI workflows.",
  coreCS: [
    "DSA (Java)",
    "Multithreading & Locks",
    "Socket Programming",
    "OOP",
    "DBMS",
    "Operating Systems",
    "Computer Networks",
  ],
} as const;

export const GITHUB_SUMMARY = {
  contributionsLastYear: 942,
  publicRepos: 28,
  stars: 3,
  periodLabel: "Dec – Nov (Last 12 Months)",
} as const;

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "languages",
    name: "Languages",
    shortLabel: "LANG",
    summary: "Strongly typed systems, backend services, and expressive scripting.",
    items: ["Java", "JavaScript", "TypeScript", "SQL", "Python"],
  },
  {
    id: "backend",
    name: "Backend & ORMs",
    shortLabel: "BACK",
    summary: "High-throughput REST APIs, Spring ecosystem, and real-time streams.",
    items: [
      "Spring Boot",
      "Spring MVC",
      "Spring Security",
      "Spring Cloud",
      "JPA / Hibernate",
      "Apache Kafka",
      "Node.js",
      "Express.js",
      "Mongoose",
      "Socket.IO",
    ],
  },
  {
    id: "architecture",
    name: "Architecture & Patterns",
    shortLabel: "ARCH",
    summary: "Distributed fault tolerance, caching, and low-latency optimization.",
    items: [
      "Microservices",
      "API Gateway",
      "Eureka",
      "Resilience4j",
      "Event-Driven",
      "Redis Cache-Aside",
      "N+1 Query Optimization",
      "Idempotency",
      "Stripe Payments",
    ],
  },
  {
    id: "ai-llm",
    name: "AI & LLM",
    shortLabel: "AI",
    summary: "Retrieval pipelines, structured prompting, and agentic execution.",
    items: [
      "LLM Fundamentals",
      "Prompt Engineering",
      "RAG",
      "OpenAI API",
      "Gemini API",
      "Spring AI",
      "Agentic AI",
    ],
  },
  {
    id: "databases",
    name: "Databases & Cache",
    shortLabel: "DATA",
    summary: "Relational integrity, document stores, and in-memory caching.",
    items: ["PostgreSQL", "MySQL", "MongoDB", "MongoDB Atlas", "Redis", "H2"],
  },
  {
    id: "auth",
    name: "Security & Crypto",
    shortLabel: "SEC",
    summary: "Stateless verification, hybrid payload encryption, and access control.",
    items: [
      "JWT",
      "Role-Based Authorization",
      "Stateless Sessions",
      "RSA-2048",
      "AES-256-GCM",
      "Java File I/O",
    ],
  },
  {
    id: "frontend",
    name: "Frontend",
    shortLabel: "UI",
    summary: "Responsive client interfaces with predictable state management.",
    items: ["React.js", "Redux Toolkit", "React Router", "Tailwind CSS"],
  },
  {
    id: "devops",
    name: "Testing, DevOps & Core CS",
    shortLabel: "OPS",
    summary: "Automated integration testing, containers, CI/CD, and CS internals.",
    items: [
      "JUnit 5",
      "Mockito",
      "Testcontainers",
      "Docker",
      "GitHub Actions",
      "Maven",
      "Gradle",
      "Linux",
      "Git",
      "Render",
      "Postman",
      "Multithreading",
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "upi-mesh",
    index: "01",
    repoName: "UPI-Offline-Mesh",
    title: "UPI Offline Mesh",
    subtitle: "Zero-Connectivity Payment Infrastructure",
    description:
      "A Spring Boot backend simulating offline peer-to-peer UPI payments routed through an untrusted, gossip-based mesh of intermediary devices with double-spend-resistant settlement.",
    highlights: [
      "Implemented hybrid RSA-2048 + AES-256-GCM encryption so intermediary devices can neither read nor tamper with payloads; tampering is detected before decryption",
      "Solved concurrent duplicate-settlement using atomic compare-and-set idempotency on the ciphertext hash",
      "Verified exactly-once settlement under contention with multithreaded JUnit tests",
    ],
    tech: [
      "Java 17",
      "Spring Boot",
      "RSA-2048",
      "AES-256-GCM",
      "Concurrency",
      "Spring Data JPA",
    ],
    metrics: [
      { label: "Encryption", value: "RSA + AES-GCM" },
      { label: "Settlement", value: "Atomic CAS" },
      { label: "Guarantee", value: "Exactly-Once" },
    ],
    githubUrl: "https://github.com/PriyamJaiswal/UPI-Offline-Mesh",
    language: "Java",
  },
  {
    id: "outreach-cli",
    index: "02",
    repoName: "Automated_cold-outreach-cli",
    title: "Automated Cold-Outreach CLI",
    subtitle: "Multi-API Lead Discovery & Outreach",
    description:
      "A 4-stage Node.js & TypeScript automation CLI that discovers lead emails from company domains and orchestrates verified cold outreach campaigns.",
    highlights: [
      "4-stage pipeline chaining Ocean.io, Prospeo, Eazyreach, and Brevo SMTP/API into one seamless data flow",
      "Token authentication, dynamic pagination, and fail-safes to handle API rate limits gracefully",
      "Interactive CLI data-verification checkpoint summarizing metrics before campaign transmission",
    ],
    tech: ["Node.js", "TypeScript", "Express.js", "REST APIs", "Brevo SMTP"],
    metrics: [
      { label: "Pipeline Stages", value: "4 APIs" },
      { label: "Reliability", value: "Rate-Limit Guard" },
      { label: "Safety Gate", value: "Pre-Send Audit" },
    ],
    githubUrl: "https://github.com/PriyamJaiswal/Automated_cold-outreach-cli",
    language: "JavaScript / TS",
  },
  {
    id: "stripe-orders",
    index: "03",
    repoName: "E-commerce-Orders-API-with-Stripe-Payments",
    title: "E-Commerce Orders API",
    subtitle: "Stripe Payment Gateway Integration",
    description:
      "A Spring Boot backend application integrating Stripe payment workflows to handle secure online checkout, order lifecycle state, and payment verification.",
    highlights: [
      "Clean REST API design separating order creation, payment intent orchestration, and fulfillment transitions",
      "Secure Stripe payment gateway integration with server-side amount verification and status reconciliation",
      "Built with layered Spring Boot architecture, DTO validation, and structured error handling",
    ],
    tech: ["Java", "Spring Boot", "Stripe API", "REST APIs", "Spring Data JPA"],
    metrics: [
      { label: "Payments", value: "Stripe Gateway" },
      { label: "GitHub Stars", value: "3 Stars" },
      { label: "Architecture", value: "Layered REST" },
    ],
    githubUrl:
      "https://github.com/PriyamJaiswal/E-commerce-Orders-API-with-Stripe-Payments",
    stars: 3,
    language: "Java",
  },
  {
    id: "microservices",
    index: "04",
    repoName: "enterprise-microservices-system",
    title: "Enterprise Microservices System",
    subtitle: "Cloud-Native Distributed Backend",
    description:
      "Cloud-native backend with 6 independently deployable services coordinated via Netflix Eureka, Spring Cloud Gateway, and Config Server.",
    highlights: [
      "6 independently deployable services wired through Netflix Eureka discovery, Spring Cloud Gateway, and centralized Config Server",
      "Resilience4j circuit breakers configured with failure-rate thresholds and deterministic fallback endpoints",
      "Custom common-lib Maven module standardising exception handling across all 6 services, reducing boilerplate by 40%",
    ],
    tech: [
      "Java 21",
      "Spring Boot",
      "Spring Cloud",
      "Eureka",
      "API Gateway",
      "JWT",
      "PostgreSQL",
    ],
    metrics: [
      { label: "Deployable Units", value: "6 Services" },
      { label: "Code Reduction", value: "40% Less Boilerplate" },
      { label: "Community", value: "3 Stars · 2 Forks" },
    ],
    githubUrl: "https://github.com/PriyamJaiswal/enterprise-microservices-system",
    stars: 3,
    forks: 2,
    language: "Java",
  },
  {
    id: "blog-api",
    index: "05",
    repoName: "Blog-Platform-API",
    title: "Blog Platform API",
    subtitle: "High-Throughput Caching & Query Tuning",
    description:
      "RESTful blog platform (posts, comments, likes, pagination) engineered with JWT ownership checks, N+1 query elimination, and Redis cache-aside.",
    highlights: [
      "Resolved an N+1 query bottleneck using batched aggregate queries and eager-fetch joins, cutting response time from 5.4s to 469ms (~11.5x) across 90 benchmarked requests",
      "Implemented Redis cache-aside with TTL expiry and write invalidation, lowering average latency to 209ms",
      "JWT authentication, role-based ownership checks, tested with JUnit 5, Mockito & Testcontainers; deployed via Docker",
    ],
    tech: [
      "Java 21",
      "Spring Boot",
      "PostgreSQL",
      "Redis",
      "JWT",
      "Docker",
      "Testcontainers",
    ],
    metrics: [
      { label: "Latency Cut", value: "5.4s → 209ms" },
      { label: "N+1 Speedup", value: "~11.5x Faster" },
      { label: "Test Stack", value: "JUnit 5 + Docker" },
    ],
    githubUrl: "https://github.com/PriyamJaiswal/Blog-Platform-API",
    language: "Java",
  },
  {
    id: "midas-kafka",
    index: "06",
    repoName: "Real-Time-Financial-Transaction-Processor",
    title: "Real-Time Financial Transaction Processor",
    subtitle: "Kafka Event-Driven Ledger Engine",
    description:
      "High-performance asynchronous transaction processing engine built with Spring Boot and Apache Kafka featuring balance reconciliation and tamper-evident audit logs.",
    highlights: [
      "Async Kafka-driven microservice processing financial transactions in real time with validation and balance checks",
      "Atomic debit/credit execution via @Transactional paired with external rewards-API integration",
      "Tamper-evident audit records verified by 5 integration test suites using Spring Kafka Test and Testcontainers",
    ],
    tech: [
      "Java 17",
      "Spring Boot",
      "Apache Kafka",
      "Spring Data JPA",
      "Testcontainers",
    ],
    metrics: [
      { label: "Verification", value: "5 Test Suites" },
      { label: "Consistency", value: "Atomic @Transactional" },
      { label: "Messaging", value: "Async Kafka" },
    ],
    githubUrl:
      "https://github.com/PriyamJaiswal/Real-Time-Financial-Transaction-Processor",
    language: "Java",
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "leetcode-100",
    metric: "100+",
    title: "DSA Problems Solved on LeetCode",
    description:
      "Consistent algorithmic problem-solving across arrays, trees, graphs, dynamic programming, and concurrency in Java.",
    tag: "Algorithms & Data Structures",
    href: PROFILE.leetcode,
    linkLabel: "View LeetCode Profile",
  },
  {
    id: "api-latency",
    metric: "5.4s → 209ms",
    title: "Blog Platform API Latency Optimization",
    description:
      "Diagnosed and resolved an N+1 query bottleneck (5.4s → 469ms, ~11.5x faster across 90 benchmarked requests) and added Redis cache-aside with TTL & write invalidation (469ms → 209ms).",
    tag: "Performance Engineering",
    href: "https://github.com/PriyamJaiswal/Blog-Platform-API",
    linkLabel: "Inspect Repository",
  },
  {
    id: "github-942",
    metric: "942",
    title: "GitHub Contributions in the Last Year",
    description:
      "Sustained engineering cadence across 28 public repositories spanning distributed Java systems, Node.js CLIs, cryptography, and backend APIs.",
    tag: "Open Source & Velocity",
    href: PROFILE.github,
    linkLabel: "Explore GitHub",
  },
  {
    id: "exactly-once",
    metric: "RSA + CAS",
    title: "Double-Spend-Resistant Offline UPI Mesh",
    description:
      "Engineered hybrid RSA-2048 + AES-256-GCM payload protection with atomic compare-and-set idempotency verified under multithreaded JUnit contention.",
    tag: "Concurrency & Security",
    href: "https://github.com/PriyamJaiswal/UPI-Offline-Mesh",
    linkLabel: "View Architecture",
  },
];

export interface EducationModule {
  code: string;
  title: string;
  focus: string;
  topics: string[];
}

export const EDUCATION_DATA = {
  degree: "Bachelor of Technology (B.Tech) — Information Technology",
  shortDegree: "B.Tech in Information Technology",
  university: "Veer Bahadur Singh Purvanchal University",
  location: "Jaunpur, Uttar Pradesh, India",
  period: "2023 – 2027",
  cgpa: "7.6",
  summary:
    "Undergraduate engineering curriculum focused on algorithmic problem-solving in Java, systems programming, database internals, computer networks, and distributed backend engineering.",
  modules: [
    {
      code: "CS-101",
      title: "Data Structures & Algorithms (Java)",
      focus: "100+ LeetCode problems solved across trees, graphs, DP, and concurrency.",
      topics: ["Arrays & Hashing", "Trees & Graphs", "Dynamic Programming", "Greedy & Sliding Window"],
    },
    {
      code: "CS-201",
      title: "Object-Oriented & Concurrent Java",
      focus: "Applied multithreading, synchronization, locks, and socket programming.",
      topics: ["OOP Principles", "Multithreading & Locks", "Java File I/O", "Socket Programming"],
    },
    {
      code: "CS-301",
      title: "Database Management Systems (DBMS)",
      focus: "Relational modeling, indexing, ACID transactions, and N+1 query elimination.",
      topics: ["SQL & Normalization", "ACID & @Transactional", "Query Tuning (N+1)", "PostgreSQL & MySQL"],
    },
    {
      code: "CS-401",
      title: "Operating Systems & Computer Networks",
      focus: "Process scheduling, memory management, TCP/IP, HTTP, and REST internals.",
      topics: ["Process & Threading", "Memory & Concurrency", "TCP/IP & Sockets", "HTTP & Stateless Auth"],
    },
  ] as EducationModule[],
};

export const JOURNEY_ITEMS: JourneyItem[] = [
  {
    id: "cognifyz-intern",
    period: "Jun 2026 – Jul 2026",
    type: "Experience",
    title: "Java Development Intern",
    organization: "Cognifyz IT Solutions Pvt. Ltd.",
    location: "Remote",
    details: [
      "Built multi-threaded Java applications utilizing synchronization and locks alongside a socket-based client-server chat application.",
      "Developed a currency converter powered by live exchange-rate APIs & JSON parsing, and a file encryption/decryption utility using Java File I/O.",
    ],
    tags: ["Java", "Multithreading", "Locks", "Socket Programming", "Java File I/O"],
  },
  {
    id: "elizble-intern",
    period: "Mar 2026 – Jun 2026",
    type: "Experience",
    title: "Backend Intern (Part-time)",
    organization: "Elizble",
    location: "Remote, India",
    details: [
      "Built and integrated REST APIs with Node.js, Express.js, MongoDB, and Mongoose, including end-to-end authentication flows.",
      "Shipped production-ready backend modules focused on scalability, clean modular architecture, and low-latency data workflows.",
    ],
    tags: ["Node.js", "Express.js", "MongoDB", "Mongoose", "REST APIs", "Auth"],
  },
  {
    id: "forage-jpmorgan",
    period: "Nov 2025",
    type: "Simulation",
    title: "Software Engineering Job Simulation",
    organization: "JPMorgan Chase & Co. (Forage)",
    location: "Virtual",
    details: [
      "Built event-driven transaction ingestion pipelines using Apache Kafka and Spring Boot.",
      "Configured H2 relational persistence and integrated external REST APIs with transactional consistency.",
    ],
    tags: ["Apache Kafka", "H2 Database", "REST API Integration", "Spring Boot"],
  },
  {
    id: "bhu-conclave",
    period: "Sep 2025",
    type: "Event",
    title: "Bharat Innovation Conclave",
    organization: "Banaras Hindu University (BHU)",
    location: "Varanasi, India",
    details: [
      "Attended national-level innovation sessions focused on applied software engineering, scalable systems, and emerging technology.",
    ],
    tags: ["Innovation", "System Design", "Networking"],
  },
  {
    id: "codeverse-25",
    period: "Aug 2025",
    type: "Event",
    title: "CodeVerse '25 — Attendee & Volunteer",
    organization: "IEEE Student Branch UNSIET",
    location: "Jaunpur, India",
    details: [
      "Attended and volunteered in organizing technical coding challenges and developer community operations.",
    ],
    tags: ["IEEE", "Volunteering", "Community"],
  },
  {
    id: "gdg-bbd",
    period: "Mar 2025",
    type: "Event",
    title: "Google Solutions Challenge Workshop '25",
    organization: "GDG BBD",
    location: "Lucknow, India",
    details: [
      "Participated in hands-on architecture workshops centered on cloud tooling, AI APIs, and rapid prototyping.",
    ],
    tags: ["GDG", "Cloud & AI", "Prototyping"],
  },
];

export interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

/**
 * Generates a realistic 52-week (364-day) fallback heatmap calibrated to the user's
 * verified 942 contributions across Dec -> Nov (matching the uploaded GitHub activity profile).
 */
export function buildFallbackContributionWeeks(): {
  total: number;
  weeks: ContributionDay[][];
  months: { label: string; colIndex: number }[];
} {
  const monthNames = [
    "Dec",
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
  ];

  // Deterministic pseudo-random helper matching the observed activity surges (Apr-May, Jul, Sep-Oct)
  const hash = (w: number, d: number) => {
    const v = Math.sin((w * 7 + d + 1) * 19.37) * 43758.5453;
    return v - Math.floor(v);
  };

  const rawCounts: number[][] = [];
  let sum = 0;

  for (let w = 0; w < 52; w++) {
    const weekCounts: number[] = [];
    // Activity boosts matching uploaded screenshot (Apr-May, Jul, Sep-Nov)
    const boost =
      (w >= 18 && w <= 26) || (w >= 30 && w <= 33) || (w >= 39 && w <= 49)
        ? 1.75
        : w <= 8
          ? 0.65
          : 1.05;

    for (let d = 0; d < 7; d++) {
      const r = hash(w, d);
      let count = 0;
      if (r * boost > 0.45) {
        count = Math.max(1, Math.round((r * boost - 0.35) * 6.4));
      }
      weekCounts.push(count);
      sum += count;
    }
    rawCounts.push(weekCounts);
  }

  // Adjust exact delta so total equals 942
  let diff = 942 - sum;
  let idx = 0;
  while (diff !== 0 && idx < 500) {
    const w = (40 + idx) % 52;
    const d = (idx * 3) % 7;
    if (diff > 0) {
      rawCounts[w][d] += 1;
      diff -= 1;
    } else if (rawCounts[w][d] > 1) {
      rawCounts[w][d] -= 1;
      diff += 1;
    }
    idx++;
  }

  const startDate = new Date("2025-12-07T00:00:00Z");
  const weeks: ContributionDay[][] = rawCounts.map((week, w) =>
    week.map((count, d) => {
      const date = new Date(startDate);
      date.setUTCDate(startDate.getUTCDate() + w * 7 + d);
      const level: 0 | 1 | 2 | 3 | 4 =
        count === 0 ? 0 : count <= 2 ? 1 : count <= 4 ? 2 : count <= 7 ? 3 : 4;
      return {
        date: date.toISOString().slice(0, 10),
        count,
        level,
      };
    })
  );

  const months = monthNames.map((label, i) => ({
    label,
    colIndex: Math.min(48, Math.round((i / 12) * 52)),
  }));

  return { total: 942, weeks, months };
}
