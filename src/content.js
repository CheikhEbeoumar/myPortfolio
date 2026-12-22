/* All of the site's text lives here. Edit this file to update the portfolio. */

export const EMAIL = "cheikhbeoumar@gmail.com";
export const PHONE = "+222 38461565";
export const LINKEDIN = "https://www.linkedin.com/in/cheikhebeoumar";
export const GITHUB = "https://github.com/CheikhEbeoumar";

/*
 * `pattern` describes the project's line rosette (see Rosette.jsx).
 * Each band is [radius, amplitude, waves, envelope waves].
 */
export const PROJECTS = [
  {
    title: "General Social Registry",
    client: "IBTIKAR Technologies",
    description:
      "A complaints-management platform for government, with REST APIs that exchange data securely with external government systems.",
    tech: ["Python", "Next.js", "React", "MongoDB", "REST API"],
    pattern: [[0.72, 0.24, 12, 6], [0.34, 0.16, 8, 4]],
  },
  {
    title: "PAO / PAA platform",
    client: "PEV Mauritania, Expanded Programme on Immunization",
    description:
      "Planning features, analytical dashboards and deployment pipelines for national immunization operations.",
    tech: ["Full-stack", "Dashboards", "Deployment"],
    pattern: [[0.62, 0.34, 5, 10], [0.24, 0.12, 10, 5]],
  },
  {
    title: "Yellow Fever vaccination platform",
    client: "INRSP, National Institute of Public Health Research",
    description:
      "Vaccination tracking modules, reporting dashboards and user-support workflows.",
    tech: ["Full-stack", "Dashboards", "Public health"],
    pattern: [[0.78, 0.18, 24, 8], [0.46, 0.2, 8, 8], [0.18, 0.08, 6, 3]],
  },
  {
    title: "ANRPTS website and eVisa",
    client: "IBTIKAR Technologies",
    description:
      "The official public portal of Mauritania's population register agency, integrated with the national eVisa platform.",
    tech: ["Web portal", "eVisa", "Integration"],
    pattern: [[0.56, 0.4, 3, 9], [0.56, 0.18, 18, 9]],
  },
  {
    title: "Houwiyeti",
    client: "Digital identity and civil registry mobile app",
    description:
      "Contributed to Mauritania's official digital identity and civil registry mobile application ecosystem.",
    tech: ["Mobile", "Digital identity"],
    pattern: [[0.82, 0.13, 30, 5], [0.6, 0.13, 20, 5], [0.38, 0.13, 10, 5]],
  },
  {
    title: "Clinic management system",
    client: "SMART MS SA",
    description:
      "A full-stack healthcare management application serving more than 100 users a day.",
    tech: ["Python", "Django", "JavaScript", "Bootstrap"],
    pattern: [[0.66, 0.3, 4, 8], [0.28, 0.18, 4, 2]],
  },
];

export const TODO_DEMO = "https://incomparable-stroopwafel-46884a.netlify.app/";

export const EXPERIENCE = [
  {
    role: "Software Engineer & IT Project Manager",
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

export const LANGUAGES = [
  { title: "Arabic", detail: "Native" },
  { title: "French", detail: "Professional" },
  { title: "English", detail: "Professional" },
  { title: "Russian", detail: "Professional" },
];
