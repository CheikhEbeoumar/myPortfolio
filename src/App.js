import React, { useEffect, useRef, useState } from "react";
import portrait from "./assets/meee.jpg";
import Rosette from "./Rosette";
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
  TODO_DEMO,
} from "./content";

const SECTIONS = [
  ["work", "Work"],
  ["experience", "Experience"],
  ["skills", "Skills"],
  ["contact", "Contact"],
];

const HERO_PATTERN = [
  [0.81, 0.18, 18, 6],
  [0.68, 0.13, 12, 6],
];
const HERO_COLORS = ["rgba(245,184,0,0.8)", "rgba(255,255,255,0.5)"];
const WORK_COLORS = [
  "rgba(0,82,59,0.75)",
  "rgba(208,28,31,0.7)",
  "rgba(199,143,0,0.9)",
];

const wrap = "mx-auto w-full max-w-[76rem] px-5 sm:px-8";

/* Index of the last element whose top has passed `line` (share of the viewport). */
const useReached = (refs, line) => {
  const [reached, setReached] = useState(-1);

  useEffect(() => {
    const update = () => {
      let last = -1;
      refs.current.forEach((el, i) => {
        if (el && el.getBoundingClientRect().top < window.innerHeight * line) last = i;
      });
      setReached(last);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [refs, line]);

  return reached;
};

/* Section title that widens, along the font's width axis, when it comes into view. */
const Title = ({ children }) => {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setSeen(true),
      { rootMargin: "0px 0px -15% 0px" }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <h2 ref={ref} className={`title ${seen ? "is-wide" : ""}`}>
      {children}
    </h2>
  );
};

/* ------------------------------------------------------------------ */

const Header = () => {
  const [open, setOpen] = useState(false);
  const sections = useRef([]);
  useEffect(() => {
    sections.current = SECTIONS.map(([id]) => document.getElementById(id));
  }, []);
  const active = useReached(sections, 0.4);

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-green text-white">
      <div className={`${wrap} flex h-16 items-center justify-between`}>
        <a href="#home" className="text-lg font-bold" onClick={() => setOpen(false)}>
          Cheikh Ebe Oumar
        </a>

        <nav aria-label="Main" className="hidden gap-8 md:flex">
          {SECTIONS.map(([id, label], i) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === i ? "true" : undefined}
              className="nav-link py-1 font-medium"
            >
              {label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
          className="-mr-3 px-3 py-2 font-bold md:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Mobile"
        className={`mobile-menu bg-green md:hidden ${open ? "is-open" : ""}`}
      >
        <div className={`${wrap} flex flex-col pb-6`}>
          {SECTIONS.map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={() => setOpen(false)}
              className="border-t border-white/25 py-4 text-2xl font-bold"
            >
              {label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
};

const Hero = () => (
  <section id="home" className="overflow-hidden bg-green pt-16 text-white">
    <div
      className={`${wrap} grid items-center gap-12 py-12 lg:min-h-[calc(100vh-4rem)] lg:grid-cols-[1.1fr_1fr] lg:gap-4`}
    >
      <div className="relative z-10">
        <h1 className="hero-name">
          <span>Cheikh</span>
          <span>Ebe Oumar</span>
        </h1>
        <p className="mt-8 max-w-[34rem] text-xl leading-relaxed">
          I'm a software engineer and IT project manager. I design, build and
          deploy web platforms for government and public-health institutions in
          Mauritania.
        </p>
        <div className="mt-9 flex flex-wrap gap-4">
          <a href="#work" className="button border-2 border-gold bg-gold text-ink">
            See my work
          </a>
          <a href="#contact" className="button border-2 border-white text-white">
            Contact me
          </a>
        </div>
      </div>

      <div className="relative mx-auto w-full max-w-[26rem] sm:max-w-[32rem] lg:-mr-10 lg:max-w-none">
        <Rosette pattern={HERO_PATTERN} colors={HERO_COLORS} interactive />
        <img
          src={portrait}
          alt="Cheikh Ebe Oumar"
          width="1280"
          height="1280"
          className="portrait absolute left-1/4 top-1/4 h-1/2 w-1/2 rounded-full object-cover"
        />
      </div>
    </div>
  </section>
);

const Work = () => {
  const items = useRef([]);
  const active = Math.max(0, useReached(items, 0.5));

  return (
    <section id="work" className="bg-paper py-20 sm:py-28">
      <div className={wrap}>
        <Title>Work</Title>
        <p className="mt-5 max-w-[38rem] text-xl leading-relaxed">
          Six platforms for public agencies and healthcare. I gave each one its
          own line pattern, in the style of those printed on visas and ID cards.
        </p>

        <div className="mt-12 grid lg:grid-cols-[1fr_1.15fr] lg:gap-20">
          <div className="hidden lg:block">
            <div className="sticky top-[calc(50vh-14rem)]">
              <Rosette pattern={PROJECTS[active].pattern} colors={WORK_COLORS} />
              {PROJECTS.map(
                ({ title, logo }, i) =>
                  logo && (
                    <img
                      key={title}
                      src={logo.src}
                      alt={active === i ? logo.alt : ""}
                      className={`project-logo ${active === i ? "is-shown" : ""}`}
                    />
                  )
              )}
            </div>
          </div>

          <ol>
            {PROJECTS.map((project, i) => (
              <li
                key={project.title}
                ref={(el) => (items.current[i] = el)}
                className={`project border-t-2 border-ink py-10 lg:flex lg:min-h-[46vh] lg:flex-col lg:justify-center ${
                  active === i ? "is-active" : ""
                }`}
              >
                <div className="relative mb-6 w-52 lg:hidden">
                  <Rosette pattern={project.pattern} colors={WORK_COLORS} />
                  {project.logo && (
                    <img
                      src={project.logo.src}
                      alt={project.logo.alt}
                      className="project-logo is-shown"
                    />
                  )}
                </div>
                <h3 className="project-title">{project.title}</h3>
                <p className="mt-2 font-bold text-green">{project.client}</p>
                <p className="mt-4 max-w-[36rem] text-lg leading-relaxed">
                  {project.description}
                </p>
                <p className="mt-4 text-ink/75">{project.tech.join(", ")}</p>
              </li>
            ))}
          </ol>
        </div>

        <p className="border-t-2 border-ink pt-8 text-lg">
          I also built a small to-do app in React.{" "}
          <a href={TODO_DEMO} target="_blank" rel="noreferrer" className="text-link">
            Open the to-do app
          </a>
        </p>
      </div>
    </section>
  );
};

const Experience = () => {
  const items = useRef([]);
  const list = useRef(null);
  const reached = useReached(items, 0.65);

  // The timeline is inked in as the reader scrolls down it.
  useEffect(() => {
    const update = () => {
      const box = list.current.getBoundingClientRect();
      const progress = (window.innerHeight * 0.65 - box.top) / box.height;
      list.current.style.setProperty(
        "--progress",
        Math.min(1, Math.max(0, progress)).toFixed(4)
      );
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <section id="experience" className="bg-gold py-20 sm:py-28">
      <div className={wrap}>
        <Title>Experience</Title>
        <ol ref={list} className="timeline mt-14">
          {EXPERIENCE.map((job, i) => (
            <li
              key={job.period}
              ref={(el) => (items.current[i] = el)}
              className={`timeline-item ${i <= reached ? "is-reached" : ""}`}
            >
              <div>
                <p className="text-lg font-bold">{job.period}</p>
                <p>{job.place}</p>
              </div>
              <div>
                <h3 className="text-2xl font-extrabold leading-tight sm:text-3xl">
                  {job.role}
                </h3>
                <p className="mt-1 text-lg font-bold">{job.company}</p>
                <ul className="mt-4 max-w-[42rem] list-disc space-y-2 pl-5 text-lg leading-relaxed">
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

const Facts = ({ heading, items }) => (
  <div>
    <h3 className="text-2xl font-extrabold">{heading}</h3>
    <ul className="mt-5 space-y-5">
      {items.map((item) => (
        <li key={item.title}>
          <p className="text-lg font-bold">{item.title}</p>
          <p>{item.detail}</p>
          {item.note && <p>{item.note}</p>}
        </li>
      ))}
    </ul>
  </div>
);

const Skills = () => (
  <section id="skills" className="bg-white py-20 sm:py-28">
    <div className={wrap}>
      <Title>Skills</Title>
      <dl className="mt-12 border-b-2 border-ink">
        {SKILLS.map(([group, items]) => (
          <div
            key={group}
            className="grid gap-1 border-t-2 border-ink py-5 md:grid-cols-[16rem_1fr] md:gap-8"
          >
            <dt className="text-lg font-bold text-green">{group}</dt>
            <dd className="text-xl font-medium sm:text-2xl">{items}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-16 grid gap-12 md:grid-cols-3">
        <Facts heading="Education" items={EDUCATION} />
        <Facts heading="Certifications" items={CERTIFICATIONS} />
        <Facts heading="Languages" items={LANGUAGES} />
      </div>
    </div>
  </section>
);

const EMPTY_FORM = { name: "", email: "", message: "" };

const Contact = () => {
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

  const field = "field mt-2 w-full bg-white px-4 py-3 text-lg text-ink";

  return (
    <section id="contact" className="bg-green py-20 text-white sm:py-28">
      <div className={wrap}>
        <Title>Contact</Title>
        <div className="mt-12 grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <a
              href={`mailto:${EMAIL}`}
              className="text-link break-all text-xl font-bold sm:text-3xl"
            >
              {EMAIL}
            </a>
            <div className="mt-5">
              <button
                type="button"
                onClick={copyEmail}
                className={`button copy ${copied ? "is-copied" : ""}`}
              >
                <span aria-live="polite">{copied ? "Email copied" : "Copy email"}</span>
              </button>
            </div>
            <p className="mt-10 text-xl">
              <a href={`tel:${PHONE.replace(/\s/g, "")}`} className="text-link">
                {PHONE}
              </a>
            </p>
            <p className="mt-3 text-xl">Nouakchott, Mauritania</p>
            <p className="mt-8 flex gap-8 text-xl font-bold">
              <a href={LINKEDIN} target="_blank" rel="noreferrer" className="text-link">
                LinkedIn
              </a>
              <a href={GITHUB} target="_blank" rel="noreferrer" className="text-link">
                GitHub
              </a>
            </p>
          </div>

          <form onSubmit={submit} className="space-y-6">
            <label className="block font-bold">
              Your name
              <input name="name" autoComplete="name" required value={form.name} onChange={change} className={field} />
            </label>
            <label className="block font-bold">
              Your email
              <input type="email" name="email" autoComplete="email" required value={form.email} onChange={change} className={field} />
            </label>
            <label className="block font-bold">
              Message
              <textarea name="message" rows="5" required value={form.message} onChange={change} className={`${field} resize-y`} />
            </label>
            <button
              type="submit"
              disabled={status === "sending"}
              className="button bg-gold text-ink disabled:opacity-70"
            >
              {status === "sending" ? "Sending message" : "Send message"}
            </button>
            <p role="status" className="min-h-[1.75rem] text-lg font-bold">
              {status === "sent" && "Message sent. I'll reply by email."}
              {status === "failed" &&
                `The message wasn't sent. Try again, or write to ${EMAIL}.`}
            </p>
          </form>
        </div>
        <p className="mt-16 border-t border-white/30 pt-6">
          © {new Date().getFullYear()} Cheikh Ebe Oumar
        </p>
      </div>
    </section>
  );
};

const App = () => (
  <>
    <Header />
    <main>
      <Hero />
      <Work />
      <Experience />
      <Skills />
      <Contact />
    </main>
  </>
);

export default App;
