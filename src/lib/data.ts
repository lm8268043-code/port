export const portfolioData = {
  personal: {
    name: "Bhumika Tewari",
    title: "Full-Stack Developer | AI & Data Engineer | Cybersecurity Enthusiast",
    tagline: "Building intelligent, secure, and scalable digital solutions.",
    email: "bhumikatewariit@gmail.com",
    phone: "+91 8420399560",
    location: "Kolkata, India",
    linkedin: "https://linkedin.com/in/bhumika-tewari", // Placeholder as actual link wasn't provided, assuming standard format or will need update
    github: "https://github.com/bhumika-tewari", // Placeholder
  },
  about: {
    summary: "I am a passionate technologist with a diverse background in Full-Stack Development, Artificial Intelligence, and Data Engineering. Currently pursuing my B.Tech in Information Technology, I combine robust engineering principles with cutting-edge AI technologies to build impactful solutions. My experience ranges from developing precision agriculture systems to securing networks in cybersecurity roles.",
    highlights: [
      "Expertise in Modern Web Stack (Next.js, React, Node.js)",
      "Strong background in AI/ML & LLM integrations",
      "Experience with Cloud Infrastructure & DevOps",
      "Proven track record in Hackathons and Technical Leadership"
    ]
  },
  skills: {
    languages: ["Python", "JavaScript", "TypeScript", "C", "C++", "Java", "SQL"],
    web: ["React.js", "Next.js", "Node.js", "Express.js", "MERN Stack", "REST APIs", "JWT", "WebSockets"],
    ai_ml: ["LangChain", "Transformers", "RAG", "TensorFlow", "Scikit-learn", "Llama", "GPT-4", "Gemini", "Prompt Engineering"],
    data: ["ETL Pipelines", "PostgreSQL", "MongoDB", "Supabase", "Power BI", "Tableau", "Airflow", "Pandas", "NumPy"],
    cloud_devops: ["AWS (Lambda, Glue, Redshift, EC2)", "Docker", "Kubernetes", "Git", "GitHub Actions", "CI/CD"],
    tools: ["Flask", "FastAPI", "Redis", "Prisma", "Streamlit", "Tailwind CSS", "Clerk", "n8n", "Figma"]
  },
  projects: [
    {
      title: "AI-Driven Precision Agriculture System",
      description: "An end-to-end Machine Learning pipeline for disease detection and market forecasting to assist farmers. Features CNN-based image analysis and predictive modeling.",
      tech: ["Python", "Scikit-learn", "TensorFlow", "Flask", "FastAPI", "SQL", "NoSQL"],
      link: "#",
      featured: true
    },
    {
      title: "Next-Gen Classroom Automation",
      description: "Comprehensive educational platform featuring plagiarism detection, AI-text analysis, and role-based dashboards for students and teachers.",
      tech: ["FastAPI", "LangChain", "Next.js", "TypeScript", "PostgreSQL", "Redis"],
      link: "#",
      featured: true
    },
    {
      title: "Automated ETL Data Pipeline",
      description: "Scalable data engineering solution using AWS services to process and visualize large datasets for actionable insights.",
      tech: ["Python", "AWS Lambda", "AWS Glue", "AWS Redshift", "Power BI", "Parquet"],
      link: "#",
      featured: true
    }
  ],
  experience: [
    {
      company: "Wipro",
      role: "Cybersecurity Intern",
      period: "Jan 2026 – Present",
      description: "Working on network security protocols, vulnerability assessment, and security auditing for enterprise systems.",
      type: "Internship"
    },
    {
      company: "Stealth Startup",
      role: "MERN Stack & AI Engineer (Teaching Assistant)",
      period: "Nov 2025 – Dec 2025",
      description: "Assisted in developing full-stack applications and mentoring students in AI/ML concepts and web development technologies.",
      type: "Contract"
    },
    {
      company: "Bihar Innovation",
      role: "SDE Intern",
      period: "Feb 2025 – Oct 2025",
      description: "Contributed to the development of software solutions, optimizing code performance and participating in the full software development lifecycle.",
      type: "Internship"
    }
  ],
  education: [
    {
      institution: "RCC Institute of Information Technology",
      degree: "Bachelor of Technology in Information Technology",
      period: "Aug 2024 – Present",
      location: "Kolkata, India"
    }
  ],
  certifications: [
    "AWS Solutions Architect Associate",
    "Oracle AI Foundations",
    "IBM AI Product Management",
    "Google Cloud GenAI + Responsible AI",
    "Machine Learning Crash Course (Google)",
    "Google Analytics 4 (GA4)",
    "Advanced Data Analytics",
    "SQL & Cybersecurity Fundamentals",
    "CS50 (Harvard)"
  ]
};
