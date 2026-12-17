import allegionDarkLogo from "../images/work/allegion-dark.svg";
import allegionLightLogo from "../images/work/allegion.svg";
import dmiLogo from "../images/work/dmi.png";
import purdueWorkLogo from "../images/work/purdue.svg";

import gatechLogo from "../images/education/gatech.svg";
import purdueCrestLogo from "../images/education/purdue_logo.png";
import dpsLogo from "../images/education/dps.png";

import {
  FaAward,
  FaBrain,
  FaBoxOpen,
  FaCheckCircle,
  FaCloud,
  FaCode,
  FaDatabase,
  FaEnvelope,
  FaGithub,
  FaGlobe,
  FaLanguage,
  FaLinkedinIn,
  FaServer,
} from "react-icons/fa";
import { GoTools } from "react-icons/go";
import { MdPerson, MdSchool, MdWork } from "react-icons/md";

export const profile = {
  name: "Devansh Panirwala",
  nickname: "Dave",
  role: "Senior Software Engineer",
  email: "devanshpanirwala@gmail.com",
  tagline: [
    "Senior Software Engineer at Allegion",
    "M.S. in Computer Science, Georgia Tech",
    "AWS Certified Developer",
  ],
};

export const sections = [
  { id: "about-me", title: "About Me", icon: MdPerson },
  { id: "work", title: "Work", icon: MdWork },
  { id: "education", title: "Education", icon: MdSchool },
  { id: "skills", title: "Skills", icon: GoTools },
  { id: "languages", title: "Languages", icon: FaLanguage },
  { id: "philanthropy", title: "Philanthropy", icon: FaBoxOpen },
];

export const socialLinks = [
  {
    title: "GitHub",
    icon: FaGithub,
    link: "https://github.com/devansh1305",
    bgClass:
      "bg-neutral-800 hover:bg-neutral-700 dark:bg-neutral-700 dark:hover:bg-neutral-600",
  },
  {
    title: "LinkedIn",
    icon: FaLinkedinIn,
    link: "https://www.linkedin.com/in/devanshpanirwala",
    bgClass: "bg-[#0A66C2] hover:bg-[#004182]",
  },
  {
    title: "Email",
    icon: FaEnvelope,
    link: "mailto:devanshpanirwala@gmail.com",
    bgClass: "bg-teal-600 hover:bg-teal-700",
  },
];

export const aboutMeParagraphs = [
  "Hello there!",
  "I'm Devansh Panirwala (feel free to call me Dave), a Senior Software Engineer at Allegion, an AWS Certified Developer, and a Master of Science in Computer Science graduate from Georgia Tech (after earning my B.S. in Computer Science at Purdue University).",
  "What drives me most in software engineering is designing resilient, scalable systems—from cloud-native microservices, DevOps pipelines, and IoT integrations to modern AI capabilities like LLM orchestration and autonomous agent workflows. Across manufacturing, healthcare, insurance, and university research, I enjoy working across the full stack while gravitating toward backend architecture, performance optimization, and security.",
  "What I love about software development is how layers of abstraction bring diverse technologies and people from all walks of life together toward a shared goal. I got into computer science to build practical, innovative solutions that genuinely improve people's lives.",
  "Outside of work, I enjoy exchanging ideas with people from different backgrounds about current global challenges and how emerging technologies can help solve them. I also love cooking—it's my favorite way to unwind, and I still find it funny how closely following a good recipe resembles architecting clean software.",
  "Feel free to reach out at devanshpanirwala@gmail.com if you'd like to connect or collaborate!",
];

export const workExperience = [
  {
    id: "allegion",
    company: "Allegion",
    role: "Senior Software Engineer – Robotic Process Automation (RPA) & Digital Twin",
    period: "Jul 2023 – Present",
    location: "Indianapolis, Indiana, US",
    specialization:
      "Azure, .NET Core (C#), React, Node.js, Python, LLM Orchestration, Autonomous Agents, TCP/IP, MQTT, InfluxDB, DevOps & CI/CD",
    logoLight: allegionLightLogo,
    logoDark: allegionDarkLogo,
    logoAlt: "Allegion logo",
    logoClassName: "h-7 w-auto object-contain",
    highlights: [
      "Engineered scalable manufacturing solutions using Azure, .NET Core (C#), and React with LLM orchestration and autonomous agent systems.",
      "Built and deployed Node.js microservices for ERP integration alongside CI/CD pipelines and automated NUnit test suites to improve SLA compliance.",
      "Refactored legacy ORMs and Python APIs with TCP/IP and MQTT to stream IoT events into InfluxDB, while leading architecture design and mentoring engineers.",
    ],
  },
  {
    id: "dmi",
    company: "DMI (Digital Mobile Innovation, LLC)",
    role: "Software Engineer II – Computational Modeling & Simulation, Insurance",
    period: "Jun 2021 – Jul 2023",
    location: "Indianapolis, Indiana, US",
    specialization:
      "React, Redux, TypeScript, Node.js, AWS, Gatsby, DynamoDB, Elasticsearch, PySpark",
    logoLight: dmiLogo,
    logoDark: dmiLogo,
    logoAlt: "DMI logo",
    logoClassName: "h-8 w-8 object-contain",
    highlights: [
      "Partnered with MVP Health Care and Eli Lilly to build cross-platform full-stack React and AWS applications serving over 500,000 monthly active users.",
      "Built Node.js microservices on AWS, responsive analytics dashboards, PySpark ETL Glue jobs, and DynamoDB/Elasticsearch search capabilities.",
    ],
  },
  {
    id: "purdue-ura",
    company: "Purdue University",
    role: "Undergraduate Research Assistant",
    period: "May 2020 – May 2021",
    location: "West Lafayette, Indiana, US",
    specialization:
      "Python, Django, Docker, AWS CDK, Ethereum, PyTorch (1D-CNN, LSTM), Differential Privacy",
    logoLight: purdueWorkLogo,
    logoDark: purdueWorkLogo,
    logoAlt: "Purdue University logo",
    logoClassName: "h-7 w-auto object-contain",
    highlights: [
      "Developed privacy-focused telemetry tools with differential privacy in Python and deployed Dockerized Django APIs and smart contract listeners via AWS CDK.",
      "Architected a decentralized data-sharing proof-of-concept on a private Ethereum testnet and validated PyTorch 1D-CNN and LSTM models for malware classification.",
    ],
  },
  {
    id: "itap-informatics",
    company: "ITaP Informatics, Purdue University",
    role: "Software Engineer",
    period: "May 2018 – Aug 2020",
    location: "West Lafayette, Indiana, US",
    specialization:
      "React, ASP.NET, C#, MVC, PostgreSQL, SQL/LINQ, LinkedIn API",
    logoLight: purdueWorkLogo,
    logoDark: purdueWorkLogo,
    logoAlt: "Purdue University ITaP Informatics logo",
    logoClassName: "h-7 w-auto object-contain",
    highlights: [
      "Reworked LinkedIn API integrations, caching, and backend endpoints to improve application performance by 65%.",
      "Built React UI views and ASP.NET C# MVC endpoints backed by PostgreSQL and SQL/LINQ ORM queries.",
    ],
  },
  {
    id: "purdue-uta",
    company: "Purdue University",
    role: "Undergraduate Teaching Assistant – CS 252 (Systems Programming)",
    period: "Jan 2019 – May 2019",
    location: "West Lafayette, Indiana, US",
    specialization: "C++, Bash, GDB, JavaScript, HTML, CSS",
    logoLight: purdueWorkLogo,
    logoDark: purdueWorkLogo,
    logoAlt: "Purdue University logo",
    logoClassName: "h-7 w-auto object-contain",
    highlights: [
      "Mentored students on systems programming projects including custom Unix shells, Bash scripting, and memory allocation libraries.",
    ],
  },
];

export const education = [
  {
    id: "gatech",
    school: "Georgia Institute of Technology",
    degree: "Master of Science in Computer Science",
    period: "2022 – 2026",
    location: "Atlanta, Georgia, US",
    logo: gatechLogo,
    logoAlt: "Georgia Tech logo",
    logoClassName: "h-8 w-auto object-contain",
  },
  {
    id: "purdue",
    school: "Purdue University",
    degree: "Bachelor of Science in Computer Science",
    period: "2017 – 2021",
    location: "West Lafayette, Indiana, US",
    logo: purdueCrestLogo,
    logoAlt: "Purdue University crest",
    logoClassName: "h-9 w-9 object-contain",
  },
  {
    id: "dps-doha",
    school: "Delhi Public School, Doha, Qatar",
    degree: "High School, CBSE",
    period: "2007 – 2017",
    location: "Doha, Qatar",
    logo: dpsLogo,
    logoAlt: "Delhi Public School Doha logo",
    logoClassName: "h-9 w-9 object-contain rounded-full bg-white p-0.5",
  },
];

export const certifications = [
  {
    id: "aws-dev",
    title: "AWS Certified Developer",
    issuer: "Amazon Web Services",
    icon: FaAward,
  },
];

export const skills = [
  {
    id: "languages-code",
    name: "Programming Languages",
    tech: "C#, Python, TypeScript, JavaScript, C, C++, Java, SQL",
    icon: FaCode,
  },
  {
    id: "frontend",
    name: "Frontend & Web",
    tech: "React, Redux, Blazor, HTML5, CSS3, Tailwind CSS",
    icon: FaGlobe,
  },
  {
    id: "backend",
    name: "Backend & APIs",
    tech: "ASP.NET Core, Node.js, Django, Spring Boot, REST, TCP/IP, MQTT",
    icon: FaServer,
  },
  {
    id: "cloud-devops",
    name: "Cloud & DevOps",
    tech: "AWS, Microsoft Azure, Docker, Kubernetes, CI/CD, AWS CDK",
    icon: FaCloud,
  },
  {
    id: "databases",
    name: "Databases & Search",
    tech: "PostgreSQL, MySQL, DynamoDB, MongoDB, InfluxDB, Elasticsearch",
    icon: FaDatabase,
  },
  {
    id: "ai-ml",
    name: "AI, ML & Data Engineering",
    tech: "LLM Orchestration, Autonomous Agents, PyTorch, PySpark, Scikit-Learn",
    icon: FaBrain,
  },
  {
    id: "testing-standards",
    name: "Testing & Healthcare Standards",
    tech: "NUnit, Automated Testing, FHIR HL7, CMS",
    icon: FaCheckCircle,
  },
];

export const spokenLanguages = [
  {
    id: "english",
    language: "English",
    text: "I'm fluent in English.",
    translation: "",
  },
  {
    id: "gujarati",
    language: "Gujarati",
    text: "ગુજરાતી મારી માતૃભાષા છે",
    translation: "Gujarati is my native language.",
  },
  {
    id: "hindi",
    language: "Hindi",
    text: "मैं हिंदी में भी धाराप्रवाह हूँ",
    translation: "I am fluent in Hindi as well.",
  },
];

export const philanthropy = [
  {
    id: "boiler-out",
    title: "Boiler Out Volunteer Program",
    description:
      "Volunteered in and around the Lafayette area for over two years, supporting local community initiatives.",
  },
];
