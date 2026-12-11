import type { Blog } from "./types";

export const dummyBlog: Blog[] = [
  {
    title: "Getting Started with React and TypeScript",
    slug: "getting-started-with-react-and-typescript",
    seo: {
      title: "React and TypeScript Beginner Guide",
      description:
        "Learn how to build modern applications using React and TypeScript.",
    },
    excerpt:
      "A beginner-friendly guide to building scalable frontend applications with React and TypeScript.",
    content:
      "<h2>Introduction</h2><p>React and TypeScript are powerful tools for building modern web applications. TypeScript adds static typing to JavaScript, making applications easier to maintain.</p><h2>Getting Started</h2><p>Create a new React application and start defining your components with TypeScript.</p>",
    thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee",
    category: "Frontend Development",
    tag: ["React", "TypeScript", "JavaScript"],
    user_id: "user-001",
    status: "published",
    created_at: "2026-12-01T09:00:00.000Z",
    updated_at: "2026-12-01T09:00:00.000Z",
  },
  {
    title: "Understanding Next.js App Router",
    slug: "understanding-nextjs-app-router",
    seo: {
      title: "Next.js App Router Complete Guide",
      description:
        "Explore Next.js App Router and learn how to build modern React applications.",
    },
    excerpt:
      "Discover the Next.js App Router architecture, layouts, pages, and server components.",
    content:
      "<h2>What is App Router?</h2><p>Next.js App Router introduces a new approach to routing using the app directory.</p><h2>Layouts and Pages</h2><p>Layouts allow you to share UI between multiple pages while maintaining application structure.</p>",
    thumbnail: "https://images.unsplash.com/photo-1618477388954-7852f32655ec",
    category: "Frontend Development",
    tag: ["Next.js", "React", "Web Development"],
    user_id: "user-002",
    status: "published",
    created_at: "2026-12-02T10:00:00.000Z",
    updated_at: "2026-12-02T10:00:00.000Z",
  },
  {
    title: "Mastering JavaScript Async and Await",
    slug: "mastering-javascript-async-await",
    seo: {
      title: "JavaScript Async Await Explained",
      description:
        "Understand asynchronous JavaScript using promises, async, and await.",
    },
    excerpt:
      "Learn how asynchronous JavaScript works and how to write cleaner asynchronous code.",
    content:
      "<h2>Understanding Asynchronous JavaScript</h2><p>JavaScript supports asynchronous operations through promises, callbacks, and async functions.</p><h2>Using Async Await</h2><p>Async and await provide a cleaner syntax for handling promises.</p>",
    thumbnail: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",
    category: "JavaScript",
    tag: ["JavaScript", "Async", "Programming"],
    user_id: "user-001",
    status: "published",
    created_at: "2026-12-03T08:30:00.000Z",
    updated_at: "2026-12-03T08:30:00.000Z",
  },
  {
    title: "A Practical Guide to REST API Design",
    slug: "practical-guide-rest-api-design",
    seo: {
      title: "REST API Design Best Practices",
      description:
        "Learn REST API design principles and best practices for backend development.",
    },
    excerpt:
      "Build consistent, scalable, and maintainable REST APIs using industry best practices.",
    content:
      "<h2>Introduction to REST</h2><p>REST is an architectural style for designing network-based applications.</p><h2>Best Practices</h2><p>Use resource-based URLs, appropriate HTTP methods, and consistent response structures.</p>",
    thumbnail: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31",
    category: "Backend Development",
    tag: ["REST API", "Backend", "Architecture"],
    user_id: "user-003",
    status: "published",
    created_at: "2026-12-03T11:00:00.000Z",
    updated_at: "2026-12-04T09:00:00.000Z",
  },
  {
    title: "Introduction to System Design",
    slug: "introduction-to-system-design",
    seo: {
      title: "System Design for Software Engineers",
      description:
        "Understand the fundamentals of designing scalable software systems.",
    },
    excerpt:
      "Explore the fundamentals of system design, scalability, availability, and reliability.",
    content:
      "<h2>What is System Design?</h2><p>System design describes how different components work together to solve a problem.</p><h2>Key Concepts</h2><p>Scalability, reliability, availability, and maintainability are essential concepts.</p>",
    thumbnail: "https://images.unsplash.com/photo-1451187580459-43490279c0fa",
    category: "Software Architecture",
    tag: ["System Design", "Scalability", "Architecture"],
    user_id: "user-002",
    status: "published",
    created_at: "2026-12-04T08:00:00.000Z",
    updated_at: "2026-12-04T08:00:00.000Z",
  },
  {
    title: "CSS Flexbox vs CSS Grid",
    slug: "css-flexbox-vs-css-grid",
    seo: {
      title: "CSS Flexbox vs Grid: Which Should You Use?",
      description:
        "Compare CSS Flexbox and Grid to choose the right layout system.",
    },
    excerpt:
      "Understand the differences between Flexbox and Grid and when to use each one.",
    content:
      "<h2>Flexbox</h2><p>Flexbox is designed for one-dimensional layouts.</p><h2>CSS Grid</h2><p>Grid is designed for two-dimensional layouts involving rows and columns.</p>",
    thumbnail: "https://images.unsplash.com/photo-1507721999472-8ed4421c4af2",
    category: "Frontend Development",
    tag: ["CSS", "Flexbox", "Grid"],
    user_id: "user-004",
    status: "published",
    created_at: "2026-12-04T12:00:00.000Z",
    updated_at: "2026-12-04T12:00:00.000Z",
  },
  {
    title: "Building Scalable Applications with Node.js",
    slug: "building-scalable-applications-nodejs",
    seo: {
      title: "Building Scalable Node.js Applications",
      description:
        "Learn techniques for building scalable backend applications with Node.js.",
    },
    excerpt:
      "Discover architecture patterns and performance techniques for Node.js applications.",
    content:
      "<h2>Node.js Architecture</h2><p>Node.js provides an event-driven architecture suitable for building scalable applications.</p><h2>Performance</h2><p>Use caching, asynchronous processing, and horizontal scaling to improve performance.</p>",
    thumbnail: "https://images.unsplash.com/photo-1627398242454-45a1465c2479",
    category: "Backend Development",
    tag: ["Node.js", "Backend", "Performance"],
    user_id: "user-003",
    status: "published",
    created_at: "2026-12-05T09:00:00.000Z",
    updated_at: "2026-12-05T09:00:00.000Z",
  },
  {
    title: "Understanding Docker for Developers",
    slug: "understanding-docker-for-developers",
    seo: {
      title: "Docker Tutorial for Software Developers",
      description:
        "Learn Docker fundamentals and containerization for modern development.",
    },
    excerpt:
      "Get started with Docker and understand how containers simplify application deployment.",
    content:
      "<h2>What is Docker?</h2><p>Docker is a platform for packaging applications and their dependencies into containers.</p><h2>Why Use Docker?</h2><p>Containers provide consistent environments across development and production.</p>",
    thumbnail: "https://images.unsplash.com/photo-1605745341112-85968b19335b",
    category: "DevOps",
    tag: ["Docker", "DevOps", "Containers"],
    user_id: "user-005",
    status: "published",
    created_at: "2026-12-05T10:00:00.000Z",
    updated_at: "2026-12-05T10:00:00.000Z",
  },
  {
    title: "Introduction to GraphQL",
    slug: "introduction-to-graphql",
    seo: {
      title: "GraphQL Tutorial for Beginners",
      description: "Learn GraphQL fundamentals and how to build flexible APIs.",
    },
    excerpt:
      "Explore GraphQL queries, mutations, schemas, and how they compare with REST APIs.",
    content:
      "<h2>What is GraphQL?</h2><p>GraphQL is a query language for APIs that allows clients to request specific data.</p><h2>Queries and Mutations</h2><p>Queries retrieve data, while mutations modify data.</p>",
    thumbnail: "https://images.unsplash.com/photo-1555066931-4365d14bab8c",
    category: "Backend Development",
    tag: ["GraphQL", "API", "Backend"],
    user_id: "user-001",
    status: "published",
    created_at: "2026-12-05T13:00:00.000Z",
    updated_at: "2026-12-05T13:00:00.000Z",
  },
  {
    title: "Web Performance Optimization Techniques",
    slug: "web-performance-optimization-techniques",
    seo: {
      title: "Web Performance Optimization Guide",
      description:
        "Improve website speed and user experience with practical optimization techniques.",
    },
    excerpt:
      "Learn how to improve website performance through image optimization, caching, and code splitting.",
    content:
      "<h2>Why Performance Matters</h2><p>Website performance directly impacts user experience and conversion rates.</p><h2>Optimization Techniques</h2><p>Optimize images, reduce JavaScript bundles, and implement caching.</p>",
    thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f",
    category: "Web Performance",
    tag: ["Performance", "SEO", "Optimization"],
    user_id: "user-004",
    status: "published",
    created_at: "2026-12-06T08:00:00.000Z",
    updated_at: "2026-12-06T08:00:00.000Z",
  },
  {
    title: "Getting Started with Tailwind CSS",
    slug: "getting-started-with-tailwind-css",
    seo: {
      title: "Tailwind CSS Beginner Guide",
      description:
        "Learn how to build responsive interfaces using Tailwind CSS.",
    },
    excerpt:
      "Discover utility-first CSS and build beautiful responsive interfaces faster.",
    content:
      "<h2>Introduction</h2><p>Tailwind CSS is a utility-first CSS framework that helps developers build interfaces efficiently.</p><h2>Responsive Design</h2><p>Use responsive utility classes to create layouts for different screen sizes.</p>",
    thumbnail: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8",
    category: "Frontend Development",
    tag: ["Tailwind CSS", "CSS", "UI"],
    user_id: "user-002",
    status: "published",
    created_at: "2026-12-06T09:00:00.000Z",
    updated_at: "2026-12-06T09:00:00.000Z",
  },
  {
    title: "Database Indexing Explained",
    slug: "database-indexing-explained",
    seo: {
      title: "Database Indexing and Query Optimization",
      description:
        "Understand database indexes and how they improve query performance.",
    },
    excerpt: "Learn how database indexes work and how to optimize SQL queries.",
    content:
      "<h2>What is an Index?</h2><p>A database index helps retrieve records faster without scanning every row.</p><h2>Index Strategies</h2><p>Choose indexes based on query patterns and avoid unnecessary indexes.</p>",
    thumbnail: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d",
    category: "Database",
    tag: ["Database", "SQL", "Performance"],
    user_id: "user-003",
    status: "published",
    created_at: "2026-12-06T10:00:00.000Z",
    updated_at: "2026-12-06T10:00:00.000Z",
  },
  {
    title: "Understanding Microservices Architecture",
    slug: "understanding-microservices-architecture",
    seo: {
      title: "Microservices Architecture Explained",
      description:
        "Learn the fundamentals of microservices and distributed systems.",
    },
    excerpt:
      "Explore microservices architecture, service communication, and distributed system challenges.",
    content:
      "<h2>Introduction</h2><p>Microservices divide applications into smaller independent services.</p><h2>Communication</h2><p>Services communicate using HTTP APIs, messaging systems, or event streaming.</p>",
    thumbnail: "https://images.unsplash.com/photo-1518770660439-4636190af475",
    category: "Software Architecture",
    tag: ["Microservices", "Architecture", "Distributed Systems"],
    user_id: "user-005",
    status: "published",
    created_at: "2026-12-06T11:00:00.000Z",
    updated_at: "2026-12-06T11:00:00.000Z",
  },
  {
    title: "Authentication and Authorization in Web Apps",
    slug: "authentication-authorization-web-apps",
    seo: {
      title: "Web Authentication and Authorization Guide",
      description:
        "Understand authentication, authorization, JWT, and secure web applications.",
    },
    excerpt:
      "Learn the difference between authentication and authorization and how to implement them.",
    content:
      "<h2>Authentication</h2><p>Authentication verifies the identity of a user.</p><h2>Authorization</h2><p>Authorization determines which resources a user can access.</p>",
    thumbnail: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb",
    category: "Web Security",
    tag: ["Authentication", "JWT", "Security"],
    user_id: "user-001",
    status: "published",
    created_at: "2026-12-06T12:00:00.000Z",
    updated_at: "2026-12-06T12:00:00.000Z",
  },
  {
    title: "Introduction to Redis Caching",
    slug: "introduction-to-redis-caching",
    seo: {
      title: "Redis Caching Tutorial for Developers",
      description:
        "Learn how Redis caching improves application performance and scalability.",
    },
    excerpt:
      "Discover Redis fundamentals and how to use caching to reduce database workloads.",
    content:
      "<h2>What is Redis?</h2><p>Redis is an in-memory data store commonly used for caching.</p><h2>Caching Strategies</h2><p>Use cache-aside, write-through, and appropriate expiration policies.</p>",
    thumbnail: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31",
    category: "Backend Development",
    tag: ["Redis", "Caching", "Performance"],
    user_id: "user-003",
    status: "published",
    created_at: "2026-12-07T08:00:00.000Z",
    updated_at: "2026-12-07T08:00:00.000Z",
  },
  {
    title: "How to Write Clean and Maintainable Code",
    slug: "how-to-write-clean-maintainable-code",
    seo: {
      title: "Clean Code Principles for Developers",
      description:
        "Learn practical clean code principles for writing maintainable software.",
    },
    excerpt:
      "Improve code quality by applying naming conventions, separation of concerns, and simple design.",
    content:
      "<h2>Clean Code Principles</h2><p>Clean code should be readable, understandable, and easy to modify.</p><h2>Best Practices</h2><p>Use meaningful names, small functions, and clear abstractions.</p>",
    thumbnail: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4",
    category: "Software Engineering",
    tag: ["Clean Code", "Best Practices", "Programming"],
    user_id: "user-002",
    status: "published",
    created_at: "2026-12-07T09:00:00.000Z",
    updated_at: "2026-12-07T09:00:00.000Z",
  },
  {
    title: "Introduction to Git and GitHub",
    slug: "introduction-to-git-and-github",
    seo: {
      title: "Git and GitHub Guide for Beginners",
      description: "Learn version control fundamentals using Git and GitHub.",
    },
    excerpt:
      "Understand Git workflows, branches, commits, and collaboration using GitHub.",
    content:
      "<h2>What is Git?</h2><p>Git is a distributed version control system.</p><h2>Working with GitHub</h2><p>GitHub provides collaboration features such as pull requests and code reviews.</p>",
    thumbnail: "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb",
    category: "Developer Tools",
    tag: ["Git", "GitHub", "Version Control"],
    user_id: "user-004",
    status: "published",
    created_at: "2026-12-07T10:00:00.000Z",
    updated_at: "2026-12-07T10:00:00.000Z",
  },
  {
    title: "Understanding Event-Driven Architecture",
    slug: "understanding-event-driven-architecture",
    seo: {
      title: "Event-Driven Architecture Explained",
      description:
        "Learn event-driven architecture and asynchronous communication patterns.",
    },
    excerpt:
      "Explore events, producers, consumers, and message brokers in distributed systems.",
    content:
      "<h2>Event-Driven Systems</h2><p>Event-driven architecture allows services to communicate through events.</p><h2>Benefits</h2><p>This architecture enables loose coupling and asynchronous processing.</p>",
    thumbnail: "https://images.unsplash.com/photo-1451187580459-43490279c0fa",
    category: "Software Architecture",
    tag: ["Event Driven", "Messaging", "Architecture"],
    user_id: "user-005",
    status: "published",
    created_at: "2026-12-07T11:00:00.000Z",
    updated_at: "2026-12-07T11:00:00.000Z",
  },
  {
    title: "Building Accessible Web Applications",
    slug: "building-accessible-web-applications",
    seo: {
      title: "Web Accessibility Best Practices",
      description:
        "Learn WCAG fundamentals and build accessible web applications.",
    },
    excerpt:
      "Discover accessibility principles that make websites usable for everyone.",
    content:
      "<h2>Why Accessibility Matters</h2><p>Accessible websites provide better experiences for users with different abilities.</p><h2>Accessibility Practices</h2><p>Use semantic HTML, keyboard navigation, and appropriate ARIA attributes.</p>",
    thumbnail: "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
    category: "Frontend Development",
    tag: ["Accessibility", "WCAG", "HTML"],
    user_id: "user-004",
    status: "published",
    created_at: "2026-12-07T12:00:00.000Z",
    updated_at: "2026-12-07T12:00:00.000Z",
  },
  {
    title: "Introduction to CI/CD Pipelines",
    slug: "introduction-to-cicd-pipelines",
    seo: {
      title: "CI/CD Pipeline Guide for Developers",
      description:
        "Learn continuous integration and continuous delivery fundamentals.",
    },
    excerpt:
      "Understand how CI/CD pipelines automate testing, building, and application deployment.",
    content:
      "<h2>What is CI/CD?</h2><p>CI/CD automates software integration and delivery workflows.</p><h2>Pipeline Stages</h2><p>Typical stages include testing, building, and deploying applications.</p>",
    thumbnail: "https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9",
    category: "DevOps",
    tag: ["CI/CD", "DevOps", "Automation"],
    user_id: "user-005",
    status: "published",
    created_at: "2026-12-07T13:00:00.000Z",
    updated_at: "2026-12-07T13:00:00.000Z",
  },
];
