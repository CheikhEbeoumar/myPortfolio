import React, { useState } from "react";
import portrait from "../assets/meee.jpg";
import {
  CERTIFICATIONS,
  EDUCATION,
  EMAIL,
  EXPERIENCE,
  GITHUB,
  LANGUAGES,
  LINKEDIN,
  PHONE,
  PROJECTS,
  SKILLS,
} from "../content";
import Terminal from "./Terminal";

const primary = "button bg-green text-white";
const quiet = "button bg-page";

const About = ({ open, mobile }) => (
  <div className={`flex min-h-full gap-7 p-6 ${mobile ? "flex-col" : "items-center"}`}>
    <img
      src={portrait}
      alt="Cheikh Ebe Oumar"
      width="1280"
      height="1280"
      className={`rounded-3xl object-cover ${mobile ? "aspect-square w-full" : "h-64 w-52 shrink-0"}`}
    />
    <div>
      <h1 className="text-4xl font-bold leading-none tracking-tight">Cheikh Ebe Oumar</h1>
      <p className="mt-4 text-lg leading-relaxed text-muted">
        Software engineer and IT project manager. I build web platforms for
        government and public-health institutions in Mauritania.
      </p>
      <p className="mt-3 leading-relaxed text-muted">
        Each icon with a logo is a project I worked on. Open one to see what I did.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <button type="button" className={primary} onClick={() => open("experience")}>See my experience</button>
        <button type="button" className={quiet} onClick={() => open("mail")}>Contact me</button>
      </div>
    </div>
  </div>
);

const Points = ({ job }) => (
  <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-muted">
    {job.points.map((point) => (
      <li key={point}>{point}</li>
    ))}
  </ul>
);

const Project = ({ project }) => {
  const job = EXPERIENCE[project.job];
  return (
    <div>
      <div className="flex items-center gap-5 p-6" style={{ background: project.tint }}>
        {project.logo && (
          <img src={project.logo.src} alt={project.logo.alt} className="window-logo h-24 w-24 shrink-0 object-contain" />
        )}
        <div>
          <h2 className="text-2xl font-bold leading-tight tracking-tight">{project.title}</h2>
          <p className="mt-1 font-semibold text-green">{project.client}</p>
        </div>
      </div>
      <div className="p-6">
        <p className="text-lg leading-relaxed">{project.description}</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {project.tech.map((item) => (
            <li key={item} className="rounded-full bg-page px-3 py-1 text-sm font-semibold">{item}</li>
          ))}
        </ul>
        {job && (
          <>
            <h3 className="mt-7 text-lg font-bold">What I did</h3>
            <p className="text-muted">{job.role}, {job.period}</p>
            <Points job={job} />
          </>
        )}
        {project.link && (
          <a href={project.link.href} target="_blank" rel="noreferrer" className={`${primary} mt-7`}>
            {project.link.label}
          </a>
        )}
      </div>
    </div>
  );
};

const Experience = ({ mobile }) => {
  const [selected, setSelected] = useState(mobile ? -1 : 0);
  const job = EXPERIENCE[selected];

  const list = (
    <ul className={mobile ? "p-3" : "w-64 shrink-0 overflow-y-auto border-r border-ink/10 bg-page/60 p-3"}>
      {EXPERIENCE.map((item, i) => (
        <li key={item.period}>
          <button
            type="button"
            aria-pressed={selected === i}
            onClick={() => setSelected(i)}
            className={`w-full rounded-xl px-3 py-2.5 text-left ${selected === i ? "bg-green text-white" : "hover:bg-ink/5"}`}
          >
            <span className="block font-bold">{item.company.split(",")[0]}</span>
            <span className="block text-sm">{item.period}</span>
          </button>
        </li>
      ))}
    </ul>
  );
  if (mobile && !job) return list;

  return (
    <div className="flex h-full">
      {!mobile && list}
      <div key={selected} className="swap min-w-0 grow overflow-y-auto p-6">
        {mobile && (
          <button type="button" onClick={() => setSelected(-1)} className="mb-5 font-semibold text-green underline underline-offset-4">
            All jobs
          </button>
        )}
        {job.logo && <img src={job.logo} alt="" className="mb-4 h-16 w-16 object-contain" />}
        <h2 className="text-2xl font-bold leading-tight tracking-tight">{job.role}</h2>
        <p className="mt-1 font-semibold text-green">{job.company}</p>
        <p className="mt-1 text-muted">{job.period}, {job.place}</p>
        <Points job={job} />
      </div>
    </div>
  );
};

const Facts = ({ heading, items }) => (
  <section>
    <h2 className="text-lg font-bold">{heading}</h2>
    <ul className="mt-2 space-y-2">
      {items.map((item) => (
        <li key={item.title}>
          <p className="font-semibold">{item.title}</p>
          <p className="text-muted">{item.detail}</p>
          {item.note && <p className="text-muted">{item.note}</p>}
        </li>
      ))}
    </ul>
  </section>
);

const Skills = ({ mobile }) => (
  <div className="p-6">
    <dl className="space-y-5">
      {SKILLS.map(([group, items]) => (
        <div key={group}>
          <dt className="text-muted">{group}</dt>
          <dd className="mt-1.5 flex flex-wrap gap-2">
            {items.split(", ").map((item) => (
              <span key={item} className="rounded-full bg-mint px-3 py-1 font-semibold">{item}</span>
            ))}
          </dd>
        </div>
      ))}
    </dl>
    <div className={`mt-8 grid gap-7 border-t border-ink/10 pt-6 ${mobile ? "" : "grid-cols-3"}`}>
      <Facts heading="Education" items={EDUCATION} />
      <Facts heading="Certifications" items={CERTIFICATIONS} />
      <Facts heading="Languages" items={LANGUAGES} />
    </div>
  </div>
);

const EMPTY_FORM = { name: "", email: "", message: "" };

const Mail = () => {
  const [form, setForm] = useState(EMPTY_FORM);
  const [status, setStatus] = useState("idle");
  const [copied, setCopied] = useState(false);
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const submit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const response = await fetch("https://formspree.io/f/mvgqvvlj", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...form, _replyto: form.email }),
      });
      if (!response.ok) throw new Error();
      setForm(EMPTY_FORM);
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  };

  const row = "flex items-baseline gap-3 border-b border-ink/10 px-6 py-3 focus-within:bg-mint/40";
  const input = "min-w-0 grow bg-transparent outline-none";

  return (
    <div className="flex min-h-full flex-col">
      <form onSubmit={submit} className="flex grow flex-col">
        <div className={row}>
          <span className="w-6 shrink-0 text-muted">To</span>
          <span className="min-w-0 grow break-all text-sm font-semibold sm:text-base">{EMAIL}</span>
          <button type="button" onClick={copyEmail} className="shrink-0 font-semibold text-green underline underline-offset-4">
            <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
          </button>
        </div>
        <label className={row}>
          <span className="w-24 shrink-0 text-muted">Your name</span>
          <input name="name" autoComplete="name" required value={form.name} onChange={change} className={input} />
        </label>
        <label className={row}>
          <span className="w-24 shrink-0 text-muted">Your email</span>
          <input type="email" name="email" autoComplete="email" required value={form.email} onChange={change} className={input} />
        </label>
        <textarea
          name="message"
          aria-label="Message"
          placeholder="Write your message"
          required
          value={form.message}
          onChange={change}
          className="min-h-[9rem] w-full grow resize-none bg-transparent px-6 py-4 outline-none placeholder:text-muted focus:bg-mint/40"
        />
        <div className="flex flex-wrap items-center gap-4 px-6 py-4">
          <button type="submit" disabled={status === "sending"} className={`${primary} disabled:opacity-70`}>
            {status === "sending" ? "Sending message" : "Send message"}
          </button>
          <p role="status" className="font-semibold empty:hidden">
            {status === "sent" && "Message sent. I'll reply by email."}
            {status === "failed" && "The message wasn't sent. Try again, or copy my address."}
          </p>
        </div>
      </form>
      <p className="flex flex-wrap gap-x-6 gap-y-2 bg-page px-6 py-4 font-semibold">
        <a href={`tel:${PHONE.replace(/\s/g, "")}`} className="hover:underline">{PHONE}</a>
        <a href={LINKEDIN} target="_blank" rel="noreferrer" className="hover:underline">LinkedIn</a>
        <a href={GITHUB} target="_blank" rel="noreferrer" className="hover:underline">GitHub</a>
      </p>
    </div>
  );
};

/* Every app: its icon label, window title, preferred size and content. */
export const PROJECT_APPS = PROJECTS.map((project) => ({
  id: project.id,
  label: project.short,
  title: project.title,
  size: [580, 520],
  project,
  render: () => <Project project={project} />,
}));

export const DOCK_APPS = [
  { id: "about", label: "About", title: "About me", size: [660, 370], render: (p) => <About {...p} /> },
  { id: "experience", label: "Experience", title: "Experience", size: [820, 500], render: (p) => <Experience {...p} /> },
  { id: "skills", label: "Skills", title: "Skills and training", size: [720, 560], render: (p) => <Skills {...p} /> },
  { id: "terminal", label: "Terminal", title: "Terminal", size: [600, 360], dark: true, render: (p) => <Terminal {...p} /> },
  { id: "mail", label: "Mail", title: "New message", size: [560, 520], render: () => <Mail /> },
];

export const APPS = [...DOCK_APPS, ...PROJECT_APPS];
export const findApp = (id) => APPS.find((app) => app.id === id);
