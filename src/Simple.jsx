import React, { useEffect, useRef, useState } from "react";
import portrait from "./assets/meee.jpg";
import {
  CERTIFICATIONS,
  EDUCATION,
  EMAIL,
  EXPERIENCE,
  GITHUB,
  GREETINGS,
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

const reducedMotion = () =>
  Boolean(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches);

/* True once the element has been on screen. */
const useSeen = () => {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setSeen(true);
      observer.disconnect();
    });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return [ref, seen];
};

/* A tile. `order` staggers tiles that arrive together. */
const Card = ({ as: Tag = "div", order = 0, className = "", style, children }) => {
  const [ref, seen] = useSeen();
  return (
    <Tag
      ref={ref}
      className={`card ${seen ? "is-in" : ""} ${className}`}
      style={{ "--i": order, ...style }}
    >
      {children}
    </Tag>
  );
};

/* ------------------------------------------------------------------ */

const Nav = () => {
  const links = useRef([]);
  const [active, setActive] = useState(-1);
  const [mark, setMark] = useState({ x: 0, width: 0 });

  useEffect(() => {
    const update = () => {
      let current = -1;
      SECTIONS.forEach(([id], i) => {
        const top = document.getElementById(id).getBoundingClientRect().top;
        if (top < window.innerHeight * 0.4) current = i;
      });
      const page = document.documentElement;
      if (window.scrollY > 0 && window.scrollY + window.innerHeight >= page.scrollHeight - 4) {
        current = SECTIONS.length - 1;
      }
      setActive(current);
      const link = links.current[current];
      if (link) setMark({ x: link.offsetLeft, width: link.offsetWidth });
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
    <nav
      aria-label="Main"
      className="fixed left-1/2 top-4 z-50 flex -translate-x-1/2 rounded-full bg-white p-1.5 shadow-[0_8px_30px_-10px_rgba(13,21,17,0.3)]"
    >
      <span
        aria-hidden="true"
        className="nav-mark"
        style={{
          width: mark.width,
          transform: `translateX(${mark.x}px)`,
          opacity: active < 0 ? 0 : 1,
        }}
      />
      {SECTIONS.map(([id, label], i) => (
        <a
          key={id}
          ref={(el) => (links.current[i] = el)}
          href={`#${id}`}
          aria-current={active === i ? "true" : undefined}
          className={`nav-link relative rounded-full px-3.5 py-2 text-sm font-semibold sm:px-5 ${
            active === i ? "text-white" : "text-ink"
          }`}
        >
          {label}
        </a>
      ))}
    </nav>
  );
};

/* ------------------------------------------------------------------ */

const Clock = () => {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Nouakchott is on GMT all year.
  const h = now.getUTCHours();
  const m = now.getUTCMinutes();
  const s = now.getUTCSeconds();
  const hand = (angle, length, width, color) => (
    <line
      x1="50" y1="50" x2="50" y2={50 - length}
      stroke={color} strokeWidth={width} strokeLinecap="round"
      transform={`rotate(${angle} 50 50)`}
    />
  );

  return (
    <div className="flex h-full items-center justify-between gap-4">
      <div>
        <p className="text-muted">Nouakchott, Mauritania</p>
        <p className="mt-2 text-4xl font-bold tabular-nums tracking-tight">
          {String(h).padStart(2, "0")}:{String(m).padStart(2, "0")}
        </p>
      </div>
      <svg viewBox="0 0 100 100" className="w-24 shrink-0" aria-hidden="true">
        <circle cx="50" cy="50" r="48" fill="#EFF2F0" />
        {hand((h % 12) * 30 + m / 2, 24, 6, "#0D1511")}
        {hand(m * 6 + s / 10, 35, 4, "#0D1511")}
        {hand(s * 6, 38, 2, "#00694B")}
        <circle cx="50" cy="50" r="4" fill="#00694B" />
      </svg>
    </div>
  );
};

const Greeting = () => {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (reducedMotion()) return;
    const timer = setInterval(() => setI((n) => (n + 1) % GREETINGS.length), 2600);
    return () => clearInterval(timer);
  }, []);

  const [word, lang] = GREETINGS[i];
  return (
    <div className="flex h-full flex-col justify-between gap-4">
      <p className="text-white/90">I speak four languages</p>
      <p aria-hidden="true" className="overflow-hidden py-1 text-4xl font-bold">
        <span key={word} lang={lang} className="greeting block">
          {word}
        </span>
      </p>
    </div>
  );
};

const CountUp = ({ to }) => {
  const [ref, seen] = useSeen();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!seen) return;
    if (reducedMotion()) {
      setValue(to);
      return;
    }
    let frame;
    const begin = performance.now() + 350;
    const step = (now) => {
      const t = Math.min(1, Math.max(0, (now - begin) / 1400));
      setValue(Math.round(to * (1 - Math.pow(1 - t, 3))));
      if (t < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [seen, to]);

  return (
    <span ref={ref}>
      <span className="sr-only">{to}</span>
      <span aria-hidden="true" className="tabular-nums">{value}</span>
    </span>
  );
};

const Intro = ({ onDesktop }) => (
  <section id="home" className="grid gap-3 sm:gap-4 md:grid-cols-6">
    <Card className="flex flex-col justify-between gap-10 md:col-span-4 md:min-h-[25rem] sm:!p-10">
      <h1 className="text-[2.6rem] font-bold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
        Cheikh
        <br />
        Ebe Oumar
      </h1>
      <div>
        <p className="max-w-[34rem] text-lg leading-relaxed text-muted sm:text-xl">
          Software engineer and IT project manager. I build web platforms for
          government and public-health institutions in Mauritania.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a href="#work" className="button bg-green text-white">See my work</a>
          <a href="#contact" className="button bg-page">Contact me</a>
          <button type="button" onClick={onDesktop} className="button bg-page">
            Open the desktop
          </button>
        </div>
      </div>
    </Card>
    <Card order={1} className="aspect-square !p-0 md:col-span-2 md:aspect-auto">
      <img
        src={portrait}
        alt="Cheikh Ebe Oumar"
        width="1280"
        height="1280"
        className="portrait absolute inset-0 h-full w-full object-cover"
      />
    </Card>
    <Card order={2} className="lifts md:col-span-2">
      <Clock />
    </Card>
    <Card order={3} className="lifts !bg-green text-white md:col-span-2">
      <Greeting />
    </Card>
    <Card order={4} className="lifts !bg-gold md:col-span-2">
      <div className="flex h-full flex-col justify-between gap-4">
        <p>Daily users on the clinic system I built</p>
        <p className="py-1 text-4xl font-bold tracking-tight">
          <CountUp to={100} />+
        </p>
      </div>
    </Card>
  </section>
);

/* ------------------------------------------------------------------ */

const SPAN = { small: "md:col-span-2", half: "md:col-span-3", wide: "md:col-span-4" };

const Work = () => (
  <section id="work">
    <h2 className="heading">Work</h2>
    <ul className="grid gap-3 sm:gap-4 md:grid-cols-6">
      {PROJECTS.map((project, i) => (
        <Card
          as="li"
          key={project.title}
          order={i % 2}
          className={`project lifts flex flex-col justify-between gap-10 md:min-h-[21rem] ${
            SPAN[project.size]
          } ${project.size === "wide" ? "md:flex-row-reverse" : ""}`}
          style={{ "--tint": project.tint }}
        >
          <div
            className={`relative h-24 w-24 shrink-0 ${
              project.size === "wide" ? "md:h-44 md:w-44" : ""
            }`}
          >
            <span className="flood" />
            {project.logo ? (
              <img
                src={project.logo.src}
                alt={project.logo.alt}
                className="logo relative h-full w-full object-contain p-2"
              />
            ) : (
              <svg viewBox="0 0 96 96" aria-hidden="true" className="relative h-full w-full">
                <path
                  d="M16 50h16l7-20 14 38 8-18h19"
                  pathLength="100"
                  className="pulse-line"
                  fill="none" stroke="#0D1511" strokeWidth="5"
                  strokeLinecap="round" strokeLinejoin="round"
                />
              </svg>
            )}
          </div>
          <div className="relative mt-auto">
            <h3 className="text-2xl font-bold leading-tight tracking-tight">{project.title}</h3>
            <p className="mt-1 font-semibold text-green">{project.client}</p>
            <p className="mt-3 max-w-[34rem] leading-relaxed text-muted">{project.description}</p>
            <p className="mt-3 text-sm font-medium">{project.tech.join(", ")}</p>
          </div>
        </Card>
      ))}
    </ul>
    <p className="mt-5 px-1 text-muted">
      I also built a small to-do app in React.{" "}
      <a
        href={TODO_DEMO}
        target="_blank"
        rel="noreferrer"
        className="font-semibold text-green underline underline-offset-4"
      >
        Open the to-do app
      </a>
    </p>
  </section>
);

/* ------------------------------------------------------------------ */

const Experience = () => {
  const [open, setOpen] = useState(0);

  return (
    <section id="experience">
      <h2 className="heading">Experience</h2>
      <ol className="space-y-3 sm:space-y-4">
        {EXPERIENCE.map((job, i) => {
          const isOpen = open === i;
          return (
            <Card as="li" key={job.period} className="!p-0">
              <h3>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`job-${i}`}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  className="flex w-full items-center gap-4 rounded-[1.75rem] p-5 text-left focus-visible:-outline-offset-4 sm:gap-6 sm:p-6"
                >
                  <span className="hidden h-14 w-14 shrink-0 place-items-center rounded-full bg-page text-xl font-bold sm:grid">
                    {job.logo ? (
                      <img src={job.logo} alt="" className="h-full w-full object-contain p-1" />
                    ) : (
                      job.company[0]
                    )}
                  </span>
                  <span className="grow">
                    <span className="block text-lg font-bold leading-snug sm:text-xl">{job.role}</span>
                    <span className="mt-0.5 block text-muted">{job.company}</span>
                    <span className="mt-1 block text-sm font-medium lg:hidden">{job.period}</span>
                  </span>
                  <span className="hidden shrink-0 text-right font-medium lg:block">{job.period}</span>
                  <span
                    aria-hidden="true"
                    className={`plus grid h-10 w-10 shrink-0 place-items-center rounded-full ${
                      isOpen ? "is-open bg-mint" : "bg-page"
                    }`}
                  >
                    <svg viewBox="0 0 16 16" className="w-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <path d="M8 2v12M2 8h12" />
                    </svg>
                  </span>
                </button>
              </h3>
              <div id={`job-${i}`} className={`fold ${isOpen ? "is-open" : ""}`}>
                <div className="overflow-hidden">
                  <div className="px-5 pb-7 sm:pl-[6.5rem] sm:pr-20">
                    <p className="font-semibold text-green">{job.place}</p>
                    <ul className="mt-3 max-w-[44rem] list-disc space-y-2 pl-5 leading-relaxed text-muted">
                      {job.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </Card>
          );
        })}
      </ol>
    </section>
  );
};

/* ------------------------------------------------------------------ */

const Facts = ({ heading, items, order }) => (
  <Card order={order} className="lifts !bg-mint">
    <h3 className="text-xl font-bold">{heading}</h3>
    <ul className="mt-4 space-y-3">
      {items.map((item) => (
        <li key={item.title}>
          <p className="font-semibold">{item.title}</p>
          <p>{item.detail}</p>
          {item.note && <p>{item.note}</p>}
        </li>
      ))}
    </ul>
  </Card>
);

const Skills = () => (
  <section id="skills">
    <h2 className="heading">Skills</h2>
    <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
      {SKILLS.map(([group, items], i) => (
        <Card key={group} order={i % 3} className="lifts">
          <h3 className="text-muted">{group}</h3>
          <p className="mt-2 text-xl font-semibold leading-snug">{items}</p>
        </Card>
      ))}
    </div>
    <div className="mt-3 grid gap-3 sm:mt-4 sm:gap-4 md:grid-cols-3">
      <Facts heading="Education" items={EDUCATION} order={0} />
      <Facts heading="Certifications" items={CERTIFICATIONS} order={1} />
      <Facts heading="Languages" items={LANGUAGES} order={2} />
    </div>
  </section>
);

/* ------------------------------------------------------------------ */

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

  const social = "button bg-white/20 hover:bg-white/30";

  return (
    <section id="contact">
      <h2 className="heading">Contact</h2>
      <div className="grid gap-3 sm:gap-4 lg:grid-cols-2">
        <Card className="flex flex-col justify-between gap-12 !bg-green text-white sm:!p-10">
          <div>
            <a href={`mailto:${EMAIL}`} className="break-all text-xl font-bold hover:underline sm:text-3xl">
              {EMAIL}
            </a>
            <p className="mt-3 text-lg">
              <a href={`tel:${PHONE.replace(/\s/g, "")}`} className="hover:underline">{PHONE}</a>
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={copyEmail}
              className={`button text-ink ${copied ? "bg-gold" : "bg-white"}`}
            >
              <span aria-live="polite">{copied ? "Email copied" : "Copy email"}</span>
            </button>
            <a href={LINKEDIN} target="_blank" rel="noreferrer" className={social}>LinkedIn</a>
            <a href={GITHUB} target="_blank" rel="noreferrer" className={social}>GitHub</a>
          </div>
        </Card>

        <Card order={1} className="sm:!p-10">
          <form onSubmit={submit} className="space-y-4">
            <label className="block font-semibold">
              Your name
              <input name="name" autoComplete="name" required value={form.name} onChange={change} className="field" />
            </label>
            <label className="block font-semibold">
              Your email
              <input type="email" name="email" autoComplete="email" required value={form.email} onChange={change} className="field" />
            </label>
            <label className="block font-semibold">
              Message
              <textarea name="message" rows="4" required value={form.message} onChange={change} className="field resize-y" />
            </label>
            <button type="submit" disabled={status === "sending"} className="button bg-green text-white disabled:opacity-70">
              {status === "sending" ? "Sending message" : "Send message"}
            </button>
            <p role="status" className="font-semibold empty:hidden">
              {status === "sent" && "Message sent. I'll reply by email."}
              {status === "failed" && `The message wasn't sent. Try again, or write to ${EMAIL}.`}
            </p>
          </form>
        </Card>
      </div>
    </section>
  );
};

const Simple = ({ onDesktop }) => (
  <>
    <Nav />
    <main className="mx-auto max-w-[70rem] px-3 pt-20 sm:px-6 sm:pt-24">
      <Intro onDesktop={onDesktop} />
      <Work />
      <Experience />
      <Skills />
      <Contact />
    </main>
    <footer className="mx-auto max-w-[70rem] px-4 py-10 text-muted sm:px-7">
      © {new Date().getFullYear()} Cheikh Ebe Oumar
    </footer>
  </>
);

export default Simple;
