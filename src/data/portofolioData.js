import studeo from "../assets/images/studeo_video.webp";
import kaunto from "../assets/images/kaunto_transaksi.webp";
import myecommerse from "../assets/images/myecommerse_dashboard.webp";
import telegaring from "../assets/telegaring.webp";
import kaunto1 from "../assets/images/kaunto_login.webp";
import kaunto2 from "../assets/images/kaunto_transaksi.webp";
import kaunto3 from "../assets/images/kaunto_dashboard.webp";
import kaunto4 from "../assets/images/kaunto_histori_transaksi.webp";
import kaunto5 from "../assets/images/kaunto_struk.webp";
import kaunto6 from "../assets/images/kaunto_tambah_barang.webp";
import kaunto7 from "../assets/images/kaunto_produk.webp";
import studeo1 from "../assets/images/studeo_login.webp";
import studeo2 from "../assets/images/studeo_video.webp";
import studeo3 from "../assets/images/stueo_dashboard.webp";
import studeo4 from "../assets/images/studeo_roomchat.webp";
import studeo5 from "../assets/images/studeo_skejul.webp";
import studeo6 from "../assets/images/studeo_todo.webp";
import studeo7 from "../assets/images/studeo_create_subject.webp";
import studeo8 from "../assets/images/studeo_create_room.webp";
import myeccomerse1 from "../assets/images/myecommerse_login.webp";
import myeccomerse2 from "../assets/images/myecommerse_dashboard.webp";
import myeccomerse3 from "../assets/images/myecommerse_produk.webp";
import myeccomerse4 from "../assets/images/myecommerse_wishlist.webp";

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
    previews: [
      studeo1,
      studeo2,
      studeo3,
      studeo4,
      studeo5,
      studeo6,
      studeo7,
      studeo8,
    ],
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
    keyFeatures: [
      "Web Conference: Conducts multi-user video and audio online meetings using LiveKit.",
      "Audio Streaming & Transcription: Captures participant audio during online meetings and transcribes it into text using Groq.",
      "Meeting Minutes & Summary: Automatically generates meeting notes and summaries after sessions conclude using the DeepSeek AI model and OpenAI SDK.",
      "Real-time Live Chat: Sends real-time messages among room members via WebSocket.",
      "Public & Private Rooms: Supports creating public rooms and invite-only private rooms.",
      ,
      "To-Do List: Manages task lists within each room.",
      "Notification Scheduler: Sets timed notifications to alert room members.",
      "Room Invitations: Invites users to join specific rooms.",
      "User Authentication: Supports user registration and login.",
    ],
    responsibilities: [
      "Lead a project team of 2–3 developers.",
      "Developed frontend pages for login, registration, dashboard, room, live chat, to-do list, scheduler, and room invitations using ReactJS, Tailwind, and DaisyUI.",
      "Built RESTful APIs for CRUD operations across users, rooms, live chat, to-do lists, and notification schedules using ExpressJS, Mongoloquent ORM, and Zod.",
      "Implemented WebSockets to transmit real-time data to the frontend.",
      "Engineered an audio streaming pipeline from LiveKit to transcribe audio into text and process AI-generated meeting summaries using LiveKit RTC Node, Groq, and OpenAI SDK.",
    ],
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
    previews: [myeccomerse1, myeccomerse2, myeccomerse3, myeccomerse4],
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
    keyFeatures: [
      "Product Catalog: Displays products using React Infinite Scroll.",
      "Product Details: Implements dynamic NextJS slugs and SEO optimization via NextJS Metadata and Open Graph, displaying descriptions, prices, tags, and product images.",
      "Wishlist: Saves selected products for users.",
      "User Authentication: Supports user login and registration.",
    ],
    responsibilities: [
      "Developed RESTful APIs for product, wishlist, and user CRUD operations using NextJS Server, dynamic slugs, Zod validation, and MongoDB.",
      "Built the homepage, product catalog, wishlist, login, and registration pages using Tailwind and DaisyUI.",
      "Implemented JWT authentication and password encryption using jsonwebtoken and bcryptjs.",
      "Utilized browser cookies for secure access token storage.",
      "Deployed the application to Vercel using the Vercel CLI.",
    ],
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
    previews: [telegaring],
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
    keyFeatures: [
      " Feed Dashboard: Displays user posts in a scrollable feed.",
      "Post Creation: Allows users to create posts with images, comments, and tags.",
      "Likes & Comments: Enables users to like, view like counts, and comment on posts.",
      "Follow System: Allows users to follow other accounts.",
      "User Authentication: Supports login, registration, and logout.",
    ],
    responsibilities: [
      "Developed GraphQL schemas, defining user and post types along with their respective queries and mutations.",
      "Implemented Redis caching (set and invalidate) on post schemas to optimize application performance.",
      "Built mobile UI screens for Login, Register, Home, Profile, Create Post, and User Details.",
      "Implemented JWT authentication using expo-secure-store.",
      "Deployed the application via EAS CLI and configured eas.json to build APK files for Android devices.",
    ],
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
    previews: [kaunto1, kaunto2, kaunto3, kaunto4, kaunto5, kaunto6, kaunto7],
    tags: ["NextJS", "JavaScript", "TailwindCSS", "Jspdf", "Xlsx"],
    frontendTech: "NextJS, JavaScript, TailwindCSS, , jsPDF, XLSX",
    backendTech: "NextJS, PostgreSQL, Supabase",
    deployment: "Vercel",
    keyFeatures: [
      "Product Management: Full CRUD operations for products and stock levels.",
      "Discount Management: Configures time-bound product discounts with CRUD support and Excel/PDF export options.",
      "Sales Transactions: Processes sales transactions, calculates totals, and prints PDF receipts.",
      "Sales Reports & History: Filters transaction records by day, month, or year with Excel and PDF export capabilities.",
      "Inventory Reports: Tracks incoming and outgoing stock history tied to sales and restocks, exportable to Excel and PDF.",
      'User Management: Role-based access control for "Admin" and "Cashier" roles with full CRUD operations.',
    ],
    responsibilities: [
      "Integrated the application with Supabase as the database and utilized the Supabase SDK for SQL operations.",
      "Built RESTful APIs with request validation for all CRUD operations.",
      "Developed middleware for user authentication and role-based authorization.",
      "Designed and built responsive UI pages for every feature using TailwindCSS.",
      "Modularized UI pages into reusable components utilizing React Hooks, Context Provider, Fetch API, and Date API.",
    ],
    repoUrl: "https://github.com/Bantas93/kaunto-app",
    demoUrl: "https://kaunto-app.vercel.app",
  },
];
