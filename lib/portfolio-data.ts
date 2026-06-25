export type Lang = "vi" | "en"

type Localized = Record<Lang, string>

export const profile = {
  name: "Nguyễn Minh Khôi",
  avatar: "/avatar.png",
  email: "khoi.nguyen.dev@gmail.com",
  phone: "+84 90 123 4567",
  location: { vi: "TP. Hồ Chí Minh, Việt Nam", en: "Ho Chi Minh City, Vietnam" } as Localized,
  role: {
    vi: "Kỹ sư Phần mềm Full-Stack",
    en: "Full-Stack Software Engineer",
  } as Localized,
  tagline: {
    vi: "Tôi xây dựng những sản phẩm web nhanh, dễ tiếp cận và đẹp mắt.",
    en: "I build fast, accessible and beautiful web products.",
  } as Localized,
  socials: {
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    twitter: "https://x.com",
  },
}

export const about: Localized[] = [
  {
    vi: "Tôi là một kỹ sư phần mềm đam mê tạo ra các giao diện người dùng mượt mà, dễ tiếp cận, kết hợp giữa thiết kế tinh tế và kỹ thuật vững chắc. Tôi yêu thích công việc nằm ở giao điểm giữa thiết kế và phát triển.",
    en: "I'm a software engineer passionate about crafting smooth, accessible user interfaces that blend thoughtful design with solid engineering. I love work that lives at the intersection of design and development.",
  },
  {
    vi: "Hiện tại tôi làm việc với hệ sinh thái React, Next.js và TypeScript, đồng thời xây dựng các API backend mạnh mẽ với Node.js và PostgreSQL. Tôi luôn đặt trải nghiệm người dùng và hiệu năng lên hàng đầu.",
    en: "Currently I work across the React, Next.js and TypeScript ecosystem, while building robust backend APIs with Node.js and PostgreSQL. I always put user experience and performance first.",
  },
  {
    vi: "Khi không lập trình, tôi thường đọc sách công nghệ, đóng góp cho các dự án mã nguồn mở và chia sẻ kiến thức qua các bài viết kỹ thuật.",
    en: "When I'm not coding, I read tech books, contribute to open-source projects, and share knowledge through technical writing.",
  },
]

export type SkillGroup = {
  category: Localized
  items: string[]
}

export const skills: SkillGroup[] = [
  {
    category: { vi: "Ngôn ngữ", en: "Languages" },
    items: ["TypeScript", "JavaScript", "Python", "Go", "SQL"],
  },
  {
    category: { vi: "Frontend", en: "Frontend" },
    items: ["React", "Next.js", "Tailwind CSS", "Redux", "Vue.js"],
  },
  {
    category: { vi: "Backend", en: "Backend" },
    items: ["Node.js", "Express", "NestJS", "GraphQL", "REST API"],
  },
  {
    category: { vi: "Cơ sở dữ liệu & DevOps", en: "Database & DevOps" },
    items: ["PostgreSQL", "MongoDB", "Redis", "Docker", "AWS", "CI/CD"],
  },
]

export type Project = {
  title: Localized
  description: Localized
  image: string
  tech: string[]
  link: string
  year: string
}

export const projects: Project[] = [
  {
    title: { vi: "Nền tảng Thương mại điện tử", en: "E-commerce Platform" },
    description: {
      vi: "Nền tảng bán hàng đa kênh với giỏ hàng thời gian thực, thanh toán Stripe và bảng điều khiển quản trị. Tối ưu hiệu năng đạt điểm Lighthouse 98+.",
      en: "Omnichannel selling platform with real-time cart, Stripe payments and an admin dashboard. Optimized to a Lighthouse score of 98+.",
    },
    image: "/project-ecommerce.png",
    tech: ["Next.js", "TypeScript", "Stripe", "PostgreSQL"],
    link: "https://github.com",
    year: "2024",
  },
  {
    title: { vi: "Ứng dụng Chat thời gian thực", en: "Real-time Chat App" },
    description: {
      vi: "Ứng dụng nhắn tin tức thời hỗ trợ phòng nhóm, gõ trực tiếp và thông báo đẩy, sử dụng WebSocket để đồng bộ tức thời.",
      en: "Instant messaging app supporting group rooms, live typing and push notifications, using WebSocket for instant sync.",
    },
    image: "/project-chat.png",
    tech: ["React", "Node.js", "Socket.io", "Redis"],
    link: "https://github.com",
    year: "2023",
  },
  {
    title: { vi: "Bảng điều khiển Phân tích", en: "Analytics Dashboard" },
    description: {
      vi: "Bảng điều khiển trực quan hóa dữ liệu với biểu đồ tương tác, lọc nâng cao và xuất báo cáo, xử lý hàng triệu bản ghi mượt mà.",
      en: "Data-visualization dashboard with interactive charts, advanced filtering and report export, handling millions of records smoothly.",
    },
    image: "/project-analytics.png",
    tech: ["Next.js", "Recharts", "Go", "ClickHouse"],
    link: "https://github.com",
    year: "2023",
  },
]

export type Certificate = {
  name: Localized
  issuer: string
  year: string
}

export const certificates: Certificate[] = [
  {
    name: { vi: "Kiến trúc sư Giải pháp AWS", en: "AWS Solutions Architect" },
    issuer: "Amazon Web Services",
    year: "2024",
  },
  {
    name: { vi: "Nhà phát triển Chuyên nghiệp Google Cloud", en: "Google Cloud Professional Developer" },
    issuer: "Google Cloud",
    year: "2023",
  },
  {
    name: { vi: "Chứng chỉ Meta Front-End Developer", en: "Meta Front-End Developer" },
    issuer: "Meta / Coursera",
    year: "2022",
  },
  {
    name: { vi: "Quản trị viên Kubernetes (CKA)", en: "Certified Kubernetes Administrator (CKA)" },
    issuer: "The Linux Foundation",
    year: "2023",
  },
]

export type Education = {
  school: Localized
  degree: Localized
  period: string
  description: Localized
}

export const education: Education[] = [
  {
    school: { vi: "Đại học Bách Khoa TP.HCM", en: "Ho Chi Minh City University of Technology" },
    degree: { vi: "Kỹ sư Khoa học Máy tính", en: "B.Eng. in Computer Science" },
    period: "2017 — 2021",
    description: {
      vi: "Tốt nghiệp loại Giỏi, GPA 3.6/4.0. Chuyên ngành Công nghệ phần mềm, đồ án tốt nghiệp về hệ thống gợi ý.",
      en: "Graduated with Distinction, GPA 3.6/4.0. Major in Software Engineering, thesis on recommendation systems.",
    },
  },
  {
    school: { vi: "FPT Software Academy", en: "FPT Software Academy" },
    degree: { vi: "Chương trình Đào tạo Kỹ sư Cao cấp", en: "Advanced Engineer Training Program" },
    period: "2021 — 2022",
    description: {
      vi: "Đào tạo chuyên sâu về kiến trúc microservices, điện toán đám mây và quy trình Agile/Scrum.",
      en: "Intensive training in microservices architecture, cloud computing and Agile/Scrum processes.",
    },
  },
]

export const experience = [
  {
    period: { vi: "2023 — Hiện tại", en: "2023 — Present" } as Localized,
    role: { vi: "Kỹ sư Phần mềm Senior", en: "Senior Software Engineer" } as Localized,
    company: "TechViet Solutions",
    description: {
      vi: "Dẫn dắt phát triển các sản phẩm web quy mô lớn, xây dựng hệ thống design system và cố vấn cho các kỹ sư junior.",
      en: "Lead development of large-scale web products, build the design system and mentor junior engineers.",
    } as Localized,
    tech: ["Next.js", "TypeScript", "AWS", "GraphQL"],
  },
  {
    period: { vi: "2021 — 2023", en: "2021 — 2023" } as Localized,
    role: { vi: "Kỹ sư Full-Stack", en: "Full-Stack Engineer" } as Localized,
    company: "VNG Corporation",
    description: {
      vi: "Phát triển và bảo trì các tính năng cốt lõi cho nền tảng có hàng triệu người dùng, tối ưu hiệu năng và độ tin cậy.",
      en: "Developed and maintained core features for a platform with millions of users, optimizing performance and reliability.",
    } as Localized,
    tech: ["React", "Node.js", "PostgreSQL", "Docker"],
  },
]

export const ui = {
  nav: {
    about: { vi: "Giới thiệu", en: "About" },
    skills: { vi: "Kỹ năng", en: "Skills" },
    experience: { vi: "Kinh nghiệm", en: "Experience" },
    projects: { vi: "Dự án", en: "Projects" },
    certificates: { vi: "Chứng chỉ", en: "Certificates" },
    education: { vi: "Học vấn", en: "Education" },
  } as Record<string, Localized>,
  sections: {
    about: { vi: "Về bản thân", en: "About Me" },
    skills: { vi: "Kỹ năng", en: "Skills" },
    experience: { vi: "Kinh nghiệm", en: "Experience" },
    projects: { vi: "Dự án", en: "Projects" },
    certificates: { vi: "Chứng chỉ", en: "Certificates" },
    education: { vi: "Học vấn", en: "Education" },
  } as Record<string, Localized>,
  contact: { vi: "Liên hệ", en: "Contact" } as Localized,
  downloadCv: { vi: "Tải CV", en: "Download CV" } as Localized,
}
