/* All of the site's text lives here. Edit this file to update the portfolio. */

import registreSocial from "./assets/logos/registre-social.webp";
import pev from "./assets/logos/pev.webp";
import inrsp from "./assets/logos/inrsp.webp";
import anrpts from "./assets/logos/anrpts.webp";
import houwiyeti from "./assets/logos/houwiyeti.webp";

export const EMAIL = "cheikhbeoumar@gmail.com";
export const PHONE = "+222 38461565";
export const LINKEDIN = "https://www.linkedin.com/in/cheikhebeoumar";
export const GITHUB = "https://github.com/CheikhEbeoumar";

/* `short` is the icon label; `job` is the matching entry in EXPERIENCE (0 is the first).
   `tint` is the colour behind the logo; `size` is small (a third of the row), half or wide. */
export const PROJECTS = [
  {
    id: "registry",
    short: "Registry",
    title: "General Social Registry",
    job: 3,
    client: "IBTIKAR Technologies",
    description:
      "A complaints-management platform for government, with REST APIs that exchange data securely with external government systems.",
    tech: ["Python", "Next.js", "React", "MongoDB", "REST API"],
    logo: { src: registreSocial, alt: "Registre Social" },
    tint: "#FFF4B8",
    size: "wide",
  },
  {
    id: "pao",
    short: "PAO / PAA",
    title: "PAO / PAA platform",
    job: 0,
    client: "PEV Mauritania, Expanded Programme on Immunization",
    description:
      "Planning features, analytical dashboards and deployment pipelines for national immunization operations.",
    tech: ["Full-stack", "Dashboards", "Deployment"],
    logo: { src: pev, alt: "PEV, Programme Élargi de Vaccination" },
    tint: "#DDF3D6",
    size: "small",
  },
  {
    id: "yellowfever",
    short: "Yellow Fever",
    title: "Yellow Fever vaccination platform",
    job: 1,
    client: "INRSP, National Institute of Public Health Research",
    description:
      "Vaccination tracking modules, reporting dashboards and user-support workflows.",
    tech: ["Full-stack", "Dashboards", "Public health"],
    logo: { src: inrsp, alt: "INRSP" },
    tint: "#E6F2D9",
    size: "small",
  },
  {
    id: "anrpts",
    short: "ANRPTS",
    title: "ANRPTS website and eVisa",
    job: 2,
    link: { href: "https://anrpts.gov.mr", label: "Visit the website" },
    client: "IBTIKAR Technologies",
    description:
      "The official public portal of Mauritania's population register agency, integrated with the national eVisa platform.",
    tech: ["Web portal", "eVisa", "Integration"],
    logo: { src: anrpts, alt: "Seal of Mauritania, used by ANRPTS" },
    tint: "#FCE3DC",
    size: "wide",
  },
  {
    id: "houwiyeti",
    short: "Houwiyeti",
    title: "Houwiyeti",
    link: { href: "https://play.google.com/store/apps/details?id=com.anrpts.houwiyeti", label: "See it on Google Play" },
    client: "Digital identity and civil registry mobile app",
    description:
      "Contributed to Mauritania's official digital identity and civil registry mobile application ecosystem.",
    tech: ["Mobile", "Digital identity"],
    logo: { src: houwiyeti, alt: "Houwiyeti" },
    tint: "#D6F5E3",
    size: "half",
  },
  {
    id: "clinic",
    short: "Clinic",
    title: "Clinic management system",
    job: 4,
    client: "SMART MS SA",
    description:
      "A full-stack healthcare management application serving more than 100 users a day.",
    tech: ["Python", "Django", "JavaScript", "Bootstrap"],
    tint: "#DDE9FA",
    size: "half",
  },
];

export const TODO_DEMO = "https://incomparable-stroopwafel-46884a.netlify.app/";

export const EXPERIENCE = [
  {
    role: "Software Engineer & IT Project Manager",
    logo: pev,
    company: "PEV Mauritania, Expanded Programme on Immunization",
    period: "Jan 2025 to Mar 2025",
    place: "Nouakchott, contract",
    points: [
      "Directed end-to-end delivery of the PAO/PAA platform: sprint tasks, milestones and coordination with public-health stakeholders.",
      "Built full-stack features supporting national immunization planning.",
      "Designed operational dashboards and automated reports for program monitoring.",
      "Led production deployment, maintenance, user training and technical support.",
    ],
  },
  {
    role: "Software Engineer & IT Project Manager",
    logo: inrsp,
    company: "INRSP, National Institute of Public Health Research",
    period: "Aug 2024 to Jan 2025",
    place: "Nouakchott, contract",
    points: [
      "Managed the Yellow Fever Vaccination Management Platform, aligning deliverables with institutional requirements.",
      "Built and maintained backend and frontend modules and resolved production bugs.",
      "Created dashboards and reporting tools for vaccination tracking and oversight.",
      "Handled deployment, end-user training and post-launch support.",
    ],
  },
  {
    role: "Full-Stack Developer",
    company: "IBTIKAR Technologies",
    period: "Feb 2024 to Jul 2024",
    place: "Remote, part-time",
    points: [
      "Developed and launched the public web portal for ANRPTS, the national population register agency.",
      "Integrated the national eVisa platform into the ANRPTS web infrastructure.",
    ],
  },
  {
    role: "Software Developer",
    company: "IBTIKAR Technologies",
    period: "Feb 2023 to Feb 2024",
    place: "Nouakchott",
    points: [
      "Architected and built a complaints-management system for the General Social Registry to streamline citizen case tracking.",
      "Worked with the engineering team on frontend architecture, UI and features.",
    ],
  },
  {
    role: "Web Developer Intern",
    company: "SMART MS SA",
    period: "Jul 2022 to Aug 2022",
    place: "Nouakchott",
    points: [
      "Developed a clinic-management web application with Django and Bootstrap, supporting 100+ daily active users.",
    ],
  },
];

export const SKILLS = [
  ["Programming", "Python, JavaScript (ES6+), HTML5, CSS3"],
  ["Frontend", "React, Next.js, Bootstrap"],
  ["Backend and APIs", "Django, Django REST Framework, RESTful APIs"],
  ["Databases", "PostgreSQL, MySQL, MongoDB"],
  ["DevOps and tools", "Docker, Linux, Git, Jira, Trello"],
  ["Practices", "Agile/Scrum, mobile development, government systems integration"],
];

export const EDUCATION = [
  {
    title: "MSc in Computer Software Engineering",
    detail: "ITMO University, 2024 to 2026",
    note: "Russian Government Scholarship recipient",
  },
  {
    title: "Bachelor's in IT Development",
    detail: "ISCAE, Mauritania, 2021 to 2023",
  },
];

export const CERTIFICATIONS = [
  { title: "Scrum Fundamentals Certified (SFC)", detail: "SCRUMstudy" },
  { title: "Flexible Management", detail: "ITMO University" },
  { title: "Claude Code 101", detail: "Anthropic" },
];

export const GREETINGS = [
  ["Hello", "en"],
  ["مرحبا", "ar"],
  ["Bonjour", "fr"],
  ["Привет", "ru"],
];

export const LANGUAGES = [
  { title: "Arabic", detail: "Native" },
  { title: "French", detail: "Professional" },
  { title: "English", detail: "Professional" },
  { title: "Russian", detail: "Professional" },
];
