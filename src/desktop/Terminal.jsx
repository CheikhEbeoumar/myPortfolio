import React, { useEffect, useRef, useState } from "react";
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

const NAMES = ["about", "experience", "skills", "mail", ...PROJECTS.map((p) => p.id)];
const SKY_NAMES = ["live", "dawn", "day", "sunset", "night"];

const HELP = [
  "about         who I am",
  "projects      list my projects",
  "open NAME     open a window, e.g. open houwiyeti",
  "experience    my jobs",
  "skills        what I work with",
  "education     degrees and certifications",
  "languages     what I speak",
  "contact       how to reach me",
  "sky NAME      change the sky: live, dawn, day, sunset, night",
  "simple        switch to the one-page version",
  "clear         empty this window",
];
const COMMANDS = HELP.map((line) => line.split(" ")[0]).concat("help");

const Terminal = ({ open, setSky, onSimple, focused, mobile }) => {
  const [lines, setLines] = useState([
    { text: "Welcome. Try one of these:" },
    { text: "  projects" },
    { text: "  open houwiyeti" },
    { text: "  sky night" },
    { text: "Type help for the full list." },
  ]);
  const [value, setValue] = useState("");
  const [history, setHistory] = useState([]);
  const [cursor, setCursor] = useState(0);
  const input = useRef(null);
  const end = useRef(null);

  useEffect(() => {
    if (focused && !mobile) input.current.focus({ preventScroll: true });
  }, [focused, mobile]);
  useEffect(() => {
    const box = end.current.parentElement;
    box.scrollTop = box.scrollHeight;
  }, [lines]);

  const run = (raw) => {
    const [command = "", ...rest] = raw.trim().toLowerCase().split(/\s+/);
    const arg = rest.join("").replace(/[^a-z]/g, "");
    switch (command) {
      case "":
        return [];
      case "help":
        return HELP;
      case "about":
      case "whoami":
        return ["Cheikh Ebe Oumar", "Software engineer and IT project manager, Nouakchott, Mauritania"];
      case "projects":
      case "ls":
        return [...PROJECTS.map((p) => `${p.id.padEnd(13)} ${p.title}`), "", "Open one with: open NAME"];
      case "open": {
        const id = arg && NAMES.find((name) => name.startsWith(arg));
        if (!id) return [`Nothing called "${rest.join(" ")}". Try: ${NAMES.join(", ")}`];
        setTimeout(() => open(id), 150);
        return [`Opening ${id}`];
      }
      case "experience":
        return EXPERIENCE.flatMap((j) => [j.period, `  ${j.role}, ${j.company.split(",")[0]}`]);
      case "skills":
        return SKILLS.flatMap(([group, items]) => [group, `  ${items}`]);
      case "education":
        return [...EDUCATION, ...CERTIFICATIONS].flatMap((e) => [e.title, `  ${e.detail}`]);
      case "languages":
        return LANGUAGES.map((l) => `${l.title.padEnd(9)} ${l.detail}`);
      case "contact":
        return [EMAIL, PHONE, LINKEDIN, GITHUB];
      case "sky":
        if (!SKY_NAMES.includes(arg)) return [`Choose one of: ${SKY_NAMES.join(", ")}`];
        setSky(arg);
        return [arg === "live" ? "The sky follows the time in Nouakchott again" : `Sky set to ${arg}`];
      case "simple":
        setTimeout(onSimple, 300);
        return ["Switching to the one-page version"];
      default:
        return [`I don't know "${command}". Type help for the list.`];
    }
  };

  const submit = (e) => {
    e.preventDefault();
    const next = value.trim() ? [...history, value] : history;
    setHistory(next);
    setCursor(next.length);
    setValue("");
    if (value.trim().toLowerCase() === "clear") return setLines([]);
    const output = run(value).map((text) => ({ text }));
    setLines((old) => [...old, { text: value, typed: true }, ...output]);
  };

  const keys = (e) => {
    if (e.key === "ArrowUp" || e.key === "ArrowDown") {
      e.preventDefault();
      const to = Math.min(history.length, Math.max(0, cursor + (e.key === "ArrowUp" ? -1 : 1)));
      setCursor(to);
      setValue(history[to] ?? "");
    } else if (e.key === "Tab" && !e.shiftKey && value.trim()) {
      const parts = value.toLowerCase().split(" ");
      const pool = parts.length > 1 ? (parts[0] === "sky" ? SKY_NAMES : NAMES) : COMMANDS;
      const match = pool.find((name) => name.startsWith(parts[parts.length - 1]));
      if (match) {
        e.preventDefault();
        setValue([...parts.slice(0, -1), match].join(" "));
      }
    }
  };

  return (
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions
    <div
      className="terminal h-full overflow-y-auto p-5"
      onClick={() => !window.getSelection().toString() && input.current.focus()}
    >
      <div role="log" aria-label="Terminal output">
        {lines.map((line, i) => (
          <p key={i} className={line.typed ? "text-white" : ""}>
            {line.typed && <span className="prompt">$ </span>}
            {line.text || "\u00a0"}
          </p>
        ))}
      </div>
      <form onSubmit={submit} className="flex gap-2 text-white">
        <span className="prompt" aria-hidden="true">$</span>
        <input
          ref={input}
          aria-label="Type a command"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={keys}
          autoCapitalize="off"
          autoComplete="off"
          autoCorrect="off"
          spellCheck="false"
          className="min-w-0 grow bg-transparent outline-none"
        />
      </form>
      <span ref={end} />
    </div>
  );
};

export default Terminal;
