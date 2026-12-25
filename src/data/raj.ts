export type SkillGroup = "Languages" | "Frontend" | "Backend" | "Databases" | "Tools" | "Core"

export interface ProjectPackage {
  name: string
  price: string
}

export interface RajProject {
  id: string
  title: string
  category: string
  description: {
    EN: string
    HI: string
  }
  art: "gis" | "resort" | "erp" | "learncode" | "kanban" | "kinetic" | "calc" | "billing"
  image?: string
  year?: string
  role: string
  client?: string
  focus?: string
  status?: {
    EN: string
    HI: string
  }
  features?: string[]
  packages?: ProjectPackage[]
  tags: string[]
  liveUrl?: string
  repoUrl?: string
}

export interface RajExperience {
  years: string
  role: string
  org: string
  details: string[]
}

export interface RajEducation {
  years: string
  degree: string
  detail: string
  school: string
  status?: string
}

export interface RajAchievement {
  period: string
  title: string
  org: string
  badge: string
  points: string[]
  note?: string
}

export interface RajCertification {
  year: string
  title: string
  org: string
  url?: string
  image?: string
}

export interface RajClientMark {
  name: string
  mark: "orbit" | "wave" | "hash" | "stack" | "spark" | "half"
}

export interface RajSocial {
  label: string
  href: string
  handle: string
}

export interface RajPortfolioData {
  name: string
  title: string
  handle: string
  location: string
  locationShort: string
  timeZone: string
  /** Optional: paste your real email address here to enable copy-email & mailto CTA. */
  email: string
  /** Optional: paste your phone number here (displayed in Contact card when set). */
  phone: string
  /** Optional: paste your profile photo URL or path in /public (e.g. "/profile.jpg"). */
  portrait: string
  /** Optional: paste your resume PDF URL or path in /public (e.g. "/Raj_Saini_Resume.pdf"). */
  resumeUrl: string
  portfolioUrl: string
  githubUrl: string
  linkedInUrl: string
  availability: {
    EN: string
    HI: string
  }
  careerObjective: {
    EN: string
    HI: string
  }
  languages: Array<{
    code: "EN" | "HI"
    lang: string
    bio: string
    aboutBullets: string[]
  }>
  skills: Record<SkillGroup, string[]>
  interests: string[]
  experience: RajExperience[]
  education: RajEducation[]
  achievements: RajAchievement[]
  certifications: RajCertification[]
  projects: RajProject[]
  marquee: RajClientMark[]
  socials: RajSocial[]
}

export const RAJ_DATA: RajPortfolioData = {
  name: "Raj Saini",
  title: "Web Developer",
  handle: "@raj-saini001",
  location: "Pipliya Mandi, Madhya Pradesh, India",
  locationShort: "Pipliya Mandi, MP · IN",
  timeZone: "Asia/Kolkata",

  // TODO: Replace with your real contact assets when ready
  email: "",
  phone: "",
  portrait: "",
  resumeUrl: "",

  portfolioUrl: "https://raj-saini-devfolio.vercel.app/",
  githubUrl: "https://github.com/raj-saini001",
  linkedInUrl: "https://www.linkedin.com/in/raj-saini-166236326/",

  availability: {
    EN: "Open to internships & full-stack roles — 2026",
    HI: "इंटर्नशिप और फुल-स्टैक रोल्स के लिए उपलब्ध — 2026",
  },

  careerObjective: {
    EN: "To grow as a skilled Full Stack Web Developer by building modern, scalable and user-friendly applications while applying problem-solving abilities to real-world software.",
    HI: "आधुनिक, स्केलेबल और यूज़र-फ्रेंडली वेब एप्लिकेशन बनाकर एक कुशल फुल-स्टैक वेब डेवलपर के रूप में आगे बढ़ना और वास्तविक दुनिया की समस्याओं को हल करना।",
  },

  languages: [
    {
      code: "EN",
      lang: "en",
      bio: "Computer Science (AI) student at Mandsaur University building responsive, practical full-stack web apps. From freelance client systems to AI-powered tools, I turn real-world ideas into clean digital products.",
      aboutBullets: [
        "B.Tech CSE specializing in Artificial Intelligence (2024–2028).",
        "Full Stack Web Development with responsive UI design & API integration.",
        "Built real-world freelance websites and internal admin systems.",
        "Active in open-source collaboration via Git and GitHub (GSSoC).",
      ],
    },
    {
      code: "HI",
      lang: "hi",
      bio: "मंदसौर यूनिवर्सिटी से कंप्यूटर साइंस (AI) का छात्र, जो रिस्पॉन्सिव और व्यावहारिक फुल-स्टैक वेब ऐप्स बनाता है। फ्रीलांस क्लाइंट प्रोजेक्ट्स से लेकर AI टूल्स तक, मैं रियल-वर्ल्ड आइडियाज़ को साफ़ डिजिटल प्रोडक्ट्स में बदलता हूँ।",
      aboutBullets: [
        "आर्टिफिशियल इंटेलिजेंस स्पेशलाइज़ेशन के साथ B.Tech CSE (2024–2028)।",
        "रिस्पॉन्सिव UI डिज़ाइन और API इंटीग्रेशन के साथ फुल-स्टैक वेब डेवलपमेंट।",
        "असली बिज़नेस क्लाइंट्स के लिए वेबसाइट और इंटरनल ERP सिस्टम बनाए।",
        "Git व GitHub आधारित ओपन-सोर्स योगदान (GSSoC) का अनुभव।",
      ],
    },
  ],

  skills: {
    Languages: ["C", "Python", "JavaScript", "TypeScript"],
    Frontend: ["HTML5", "CSS3", "React.js", "Next.js", "Tailwind CSS", "Vite", "GSAP", "Responsive UI"],
    Backend: ["Node.js", "Express.js", "REST APIs", "Supabase"],
    Databases: ["MySQL", "MongoDB"],
    Tools: ["Git", "GitHub", "VS Code", "Postman", "Vercel", "Antigravity IDE", "Leaflet", "jsPDF"],
    Core: ["OOP", "DSA", "API Integration", "Debugging", "Problem Solving"],
  },

  interests: [
    "Full Stack Web Development",
    "Frontend Development",
    "Backend Development",
    "Artificial Intelligence",
    "Machine Learning",
    "Open Source",
    "Database Management",
    "Real-World Apps",
  ],

  experience: [
    {
      years: "Jul–Aug 2026",
      role: "Frontend Dev Intern",
      org: "Syntexhub",
      details: [
        "Worked on frontend development tasks across live web interfaces.",
        "Developed and improved responsive UI components and layouts.",
        "Practiced modern frontend development workflows.",
      ],
    },
    {
      years: "Jul 2026",
      role: "Freelance Full Stack",
      org: "Vijay Shree Resort",
      details: [
        "Built an internal resort administration & staff management ERP.",
        "Integrated Supabase database with role-based access control (RBAC).",
        "Implemented business settings, currency & invoice ID configuration.",
      ],
    },
    {
      years: "Jun 2026",
      role: "Freelance Web Dev",
      org: "Vijay Shree Resort",
      details: [
        "Designed and built a business website showcasing resort facilities.",
        "Added rooms, halls, garden, parking & package pricing sections.",
        "Implemented responsive navigation and customer enquiry workflow.",
      ],
    },
    {
      years: "Aug–Sep 2025",
      role: "Frontend Dev Intern",
      org: "Cognify Tech",
      details: [
        "Worked on frontend development activities and interface builds.",
        "Improved practical HTML, CSS, JavaScript & responsive design skills.",
        "Delivered assigned web development tasks on schedule.",
      ],
    },
  ],

  education: [
    {
      years: "2024 — 2028",
      degree: "B.Tech in CSE (AI)",
      detail: "CGPA: 7.2 · Currently Pursuing",
      school: "Mandsaur University",
    },
    {
      years: "2024",
      degree: "Higher Secondary (12th)",
      detail: "PCM · 73.6%",
      school: "Govt. Boys HSS, Pipliya Mandi",
    },
    {
      years: "2022",
      degree: "High School (10th)",
      detail: "80%",
      school: "Sharda Education Academy",
    },
  ],

  achievements: [
    {
      period: "Jan–Jun 2025",
      title: "Google Cloud Arcade 2025",
      org: "Google Cloud",
      badge: "Trooper Tier",
      points: [
        "Earned 40 Google Cloud Arcade points.",
        "Achieved the second milestone with bonus points.",
        "Awarded official Google Cloud Arcade swag.",
      ],
      note: "Special acknowledgement to Yugali Mohite Ma'am for her guidance and support.",
    },
    {
      period: "May 2026",
      title: "GirlScript Summer of Code",
      org: "GirlScript Foundation",
      badge: "Open Source",
      points: [
        "Participated in open-source development activities.",
        "Contributed via GitHub-based collaborative workflows.",
        "Strengthened version control and real-world coding skills.",
      ],
    },
  ],

  certifications: [
    { year: "2026", title: "Networking Basics", org: "Cisco" },
    { year: "2025", title: "Introduction to Generative AI", org: "Coursera" },
    { year: "2025", title: "Java OOPJ", org: "ThriveUP × MU" },
    { year: "Jun 2025", title: "Git & GitHub: The Practical Guide", org: "Udemy" },
    { year: "2024", title: "Python Foundation", org: "Infosys" },
    { year: "2024", title: "Basics of Python", org: "Infosys" },
  ],

  projects: [
    {
      id: "bhoomishield",
      title: "BhoomiShield AI",
      category: "AI / ML · Hackathon",
      art: "gis",
      role: "Full Stack & AI Developer",
      focus: "Land record verification & risk assessment",
      description: {
        EN: "AI-powered land record verification and GIS risk assessment platform detecting title chain breaks and generating legal PDF reports.",
        HI: "AI-आधारित भूमि रिकॉर्ड सत्यापन और GIS रिस्क असेसमेंट प्लेटफॉर्म जो टाइटल चेन ब्रेक्स पहचानता है और PDF कानूनी रिपोर्ट बनाता है।",
      },
      features: [
        "AI-based land risk assessment & document analysis",
        "Title chain break detection & land unit normalization",
        "Interactive GIS maps with Leaflet & approximate polygons",
        "Dynamic risk indicators & jsPDF legal report generation",
      ],
      tags: ["React", "TypeScript", "Python", "AI/ML", "Leaflet", "jsPDF"],
    },
    {
      id: "vijay-shree-web",
      title: "Vijay Shree Complex & Resort",
      category: "Freelance · Client",
      art: "resort",
      year: "Jun 2026",
      role: "Freelance Web Developer",
      client: "Vijay Shree Complex & Resort",
      focus: "Digital presence & customer enquiries",
      description: {
        EN: "Responsive business website showcasing resort rooms, banquet & guest halls, garden, parking, pricing packages and enquiries.",
        HI: "रिसॉर्ट के कमरों, गेस्ट हॉल, बैंक्वेट हॉल, गार्डन, पार्किंग और पैकेज प्राइसिंग को दर्शाने वाली रिस्पॉन्सिव बिज़नेस वेबसाइट।",
      },
      features: [
        "Hero, About & responsive mobile navigation",
        "Rooms, two guest halls, banquet hall, garden & parking",
        "Clear package & pricing breakdown",
        "Customer enquiry form for quick bookings",
      ],
      packages: [
        { name: "Building Package", price: "₹11,000" },
        { name: "Garden Package", price: "₹11,000" },
        { name: "Premium Package", price: "₹31,000" },
      ],
      tags: ["React", "JavaScript", "CSS", "Responsive Design"],
    },
    {
      id: "resort-erp",
      title: "Resort Staff Management ERP",
      category: "Freelance · Full Stack",
      art: "erp",
      year: "Jul 2026",
      role: "Full Stack Web Developer",
      client: "Vijay Shree Complex & Resort",
      focus: "Centralized internal administration",
      description: {
        EN: "Internal resort admin and staff management ERP built with Supabase, role-based access control and invoice configuration.",
        HI: "Supabase और रोल-बेस्ड एक्सेस कंट्रोल के साथ बना इंटरनल रिसॉर्ट एडमिन और स्टाफ मैनेजमेंट ERP सिस्टम।",
      },
      features: [
        "Admin dashboard & staff management workflows",
        "Supabase database integration & RBAC security",
        "Business settings: hotel name & currency configuration",
        "Custom Invoice ID configuration",
      ],
      tags: ["React", "Supabase", "RBAC", "Full Stack"],
    },
    {
      id: "learn-code",
      title: "Learn Code Platform",
      category: "Web Dev · Learning",
      art: "learncode",
      role: "Web Developer",
      status: {
        EN: "Feature details & live link pending confirmation",
        HI: "फीचर विवरण और लाइव लिंक अपडेट होने बाकी हैं",
      },
      description: {
        EN: "Web-based coding and learning platform focused on delivering a structured, interactive digital learning experience.",
        HI: "संरचित और इंटरैक्टिव डिजिटल लर्निंग अनुभव प्रदान करने के लिए बनाया गया वेब-आधारित कोडिंग लर्निंग प्लेटफॉर्म।",
      },
      tags: ["Next.js", "React", "JavaScript", "Tailwind CSS"],
    },
    {
      id: "employee-ms",
      title: "Employee Management System",
      category: "Web Dev · Management",
      art: "kanban",
      role: "Frontend Developer",
      description: {
        EN: "Task-driven employee management dashboard to organize staff records, assign tasks and track completion status.",
        HI: "कर्मचारियों का रिकॉर्ड रखने, टास्क असाइन करने और प्रोग्रेस ट्रैक करने के लिए एडमिन डैशबोर्ड।",
      },
      features: [
        "Admin dashboard & employee management",
        "Task assignment & employee task tracking",
        "Clean, responsive task management interface",
      ],
      tags: ["React", "Vite", "Tailwind CSS"],
    },
    {
      id: "cyberfiction",
      title: "Cyberfiction Website Clone",
      category: "Frontend · Animation",
      art: "kinetic",
      role: "Frontend Developer",
      description: {
        EN: "Interactive frontend recreation featuring kinetic scroll-driven animations, visual polish and modern web motion.",
        HI: "आधुनिक एनिमेशन, इंटरैक्टिव UI और स्मूथ वेब मोशन के साथ बनाया गया विज़ुअल वेबसाइट क्लोन।",
      },
      features: [
        "GSAP-powered animations & interactive transitions",
        "Visual design implementation & smooth frontend UI",
      ],
      tags: ["HTML", "CSS", "JavaScript", "GSAP"],
    },
    {
      id: "billing-app",
      title: "Billing Management App",
      category: "Web Dev",
      art: "billing",
      role: "Web Developer",
      description: {
        EN: "Fast billing utility handling customer details, product quantities, automatic GST calculation and Enter-key navigation.",
        HI: "कस्टमर विवरण, प्रोडक्ट क्वांटिटी, GST कैलकुलेशन और कीबोर्ड Enter शॉर्टकट वाली तेज़ बिलिंग ऐप।",
      },
      features: [
        "Customer, product & quantity management",
        "Automatic GST & bill total calculation",
        "Keyboard-based Enter workflow for rapid entry",
      ],
      tags: ["JavaScript", "Web Development", "GST"],
    },
    {
      id: "calculator",
      title: "Calculator Application",
      category: "Frontend",
      art: "calc",
      role: "Frontend Developer",
      description: {
        EN: "Clean web-based calculator built for accurate everyday arithmetic with a crisp, tactile button interface.",
        HI: "बेसिक मैथमैटिकल ऑपरेशंस के लिए साफ़ और इंटरैक्टिव वेब कैलकुलेटर।",
      },
      features: [
        "Responsive calculator button layout",
        "Core mathematical operations & instant evaluation",
      ],
      tags: ["HTML", "CSS", "JavaScript"],
    },
  ],

  marquee: [
    { name: "Google Cloud", mark: "orbit" },
    { name: "Vijay Shree", mark: "wave" },
    { name: "GSSoC", mark: "spark" },
    { name: "Syntexhub", mark: "hash" },
    { name: "Cognify Tech", mark: "stack" },
    { name: "Cisco", mark: "half" },
    { name: "Infosys", mark: "orbit" },
    { name: "Mandsaur Univ", mark: "stack" },
  ],

  socials: [
    {
      label: "GitHub",
      href: "https://github.com/raj-saini001",
      handle: "raj-saini001",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/raj-saini-166236326/",
      handle: "in/raj-saini-166236326",
    },
    {
      label: "Devfolio",
      href: "https://raj-saini-devfolio.vercel.app/",
      handle: "raj-saini-devfolio.vercel.app",
    },
  ],
}
