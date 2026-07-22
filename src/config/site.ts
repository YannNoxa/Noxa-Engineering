export const siteConfig = {
  name: "Noxa Engineering",

  title: "Noxa Engineering — Développeur Full-Stack",

  description:
    "Portfolio de développement web full-stack présentant des applications modernes conçues avec React, Next.js, Angular, Spring Boot et TypeScript.",

  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    "http://localhost:3000",

  author: {
    name: "Yann",
  },

  links: {
    github: "https://github.com/YannNoxa",
    linkedin: "https://www.linkedin.com/in/yann-massoro/",
  },

  keywords: [
    "Développeur full-stack",
    "Développeur JavaScript",
    "Développeur TypeScript",
    "React",
    "Next.js",
    "Angular",
    "Spring Boot",
    "Node.js",
    "Portfolio développeur",
  ],
} as const;