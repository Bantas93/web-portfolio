import studeo from "../assets/studeo-login.webp";
import kaunto from "../assets/kaunto-login.webp";
import myecommerse from "../assets/my-eccomerse.webp";
import telegaring from "../assets/telegaring.webp";

export const techStacks = [
  { name: "React | NextJS", category: "Frontend" },
  { name: "Tailwind CSS | DaisyUI", category: "Styling" },
  { name: "JavaScript | TypeScript", category: "Language" },
  { name: "Express | Node.js", category: "Backend" },
  { name: "PostgreeSQL | MySQL | MongoDB", category: "Database" },
  { name: "Github", category: "Version Control" },
  {
    name: "Firebase Hosting | AWS EC2 | Cloudflare | Vercel",
    category: "Hosting",
  },
  { name: "Git | VS Code", category: "Tools" },
];
export const projects = [
  {
    date: "2026",
    name: "Studeo",
    role: "Lead and Full-stack Developer",
    image: studeo,
    description:
      "An application designed to facilitate learning and lectures through online discussions and meetings powered by AI insights. Developed as the final certification project at Hacktiv8.",
    tags: [
      "Vite",
      "DaisyUI",
      "NodeJS",
      "TypeScript",
      "ExpressJS",
      "SocketIO",
      "MongoDB",
      "OpenAI",
    ],
    frontendTech: "TypeScript, Vite, ReactJS, TailwindCSS, DaisyUI",
    backendTech:
      "NodeJS, TypeScript, ExpressJS, SocketIO, Mongoloquent ORM, MongoDB, Zod, OpenAI",
    deployment:
      "Firebase Hosting (frontend), Cloudflare, AWS EC2 (backend), PM2",
    repoUrl: "https://github.com/Bantas93/studeo-app",
    demoUrl: "https://studeo-app-39abe.web.app",
  },
  {
    date: "",
    name: "My Ecommerce App",
    role: "Full-stack Developer",
    description:
      "An e-commerce web application built with NextJS and TypeScript, featuring SEO optimization and infinite scroll implementation.",
    image: myecommerse,
    tags: [
      "NextJS",
      "TypeScript",
      "React Infinity Scroll",
      "TailwindCSS",
      "DaisyUI",
      "MongoDB",
    ],
    frontendTech:
      "NextJS, TypeScript, React Infinity Scroll, TailwindCSS, DaisyUI",
    backendTech: "MongoDB, Zod",
    deployment: "Vercel",
    repoUrl: "https://github.com/Bantas93/my-ecommerse",
    demoUrl: "https://my-ecommerce-gc2.vercel.app",
  },
  {
    date: "",
    name: "Social-Media-App",
    role: "Full-stack Mobile Developer",
    description:
      "An Android-based mobile social media application developed using React Native and Expo.",
    image: telegaring,
    tags: [
      "React Native",
      "Javascript",
      "Apollo Client",
      "GraphQL",
      "Apollo Server",
      "MongoDB",
      "Redis",
      "Expo",
      "AWS EC2",
      "PM2",
    ],
    frontendTech: "React Native Expo, Javascript, Apollo Client",
    backendTech: "JavaScript, GraphQL, Apollo Server, MongoDB, Redis",
    deployment: "Expo (Frontend), AWS EC2 (Backend), PM2",
    repoUrl: "https://github.com/Bantas93/my-social-media",
    demoUrl:
      "https://expo.dev/accounts/bantas/projects/app/builds/890eafee-0084-4ce7-8bef-ab76e58b9cfe",
  },
  {
    date: "2025",
    name: "Kaunto",
    role: "Full-stack Mobile Developer",
    description:
      "A web-based Point of Sale (POS) cashier application designed to streamline transaction calculations and inventory management.",
    image: kaunto,
    tags: ["NextJS", "JavaScript", "TailwindCSS", "Jspdf", "Xlsx"],
    frontendTech: "NextJS, JavaScript, TailwindCSS, , jsPDF, XLSX",
    backendTech: "NextJS, PostgreSQL, Supabase",
    deployment: "Vercel",
    repoUrl: "https://github.com/Bantas93/kaunto-app",
    demoUrl: "https://kaunto-app.vercel.app",
  },
];
