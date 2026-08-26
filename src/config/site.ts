export const siteConfig = {
  name: "Raju Kumar Pandey",
  title: "Raju Kumar Pandey — Java Backend Engineer | Spring Boot & Android",
  description:
    "Java Backend Engineer specializing in Spring Boot, secure REST APIs, enterprise systems, RabbitMQ, MySQL, and Android development.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://raju-kumar-pandey-portfolio.vercel.app",
  ogImage: "/og/og-image.svg",
  locale: "en_IN",
  links: {
    email: "mailto:pandeyraju071@gmail.com",
    phone: "tel:+917762942646",
    github:
      process.env.NEXT_PUBLIC_GITHUB_URL ?? "https://github.com/Pandeyraju07",
    linkedin:
      process.env.NEXT_PUBLIC_LINKEDIN_URL ??
      "https://www.linkedin.com/in/raju-kumar-pandey/",
    leetcode:
      process.env.NEXT_PUBLIC_LEETCODE_URL ??
      "https://leetcode.com/u/pandeyraju071",
    resume: "/resume/Raju_Kumar_Pandey_Resume.pdf",
  },
  githubUsername: process.env.NEXT_PUBLIC_GITHUB_USERNAME ?? "Pandeyraju07",
  creator: {
    name: "Raju Kumar Pandey",
    email: "pandeyraju071@gmail.com",
    phone: "+91-7762942646",
    role: "Java Backend Engineer — Spring Boot • Distributed Systems • Android",
    location: "Noida, Uttar Pradesh, India",
  },
} as const;

export type SiteConfig = typeof siteConfig;
