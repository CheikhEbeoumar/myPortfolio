import React from "react";
import portrait from "../assets/meee.jpg";

const line = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.4,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

const GLYPHS = {
  experience: ["#F9C52B", "#0D1511", <path key="a" {...line} d="M6 12a2 2 0 0 1 2-2h7l3 4h14a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2Z" />],
  skills: ["#D9EFE4", "#00694B", <path key="a" {...line} d="M8 12h12m8 0h4M8 20h4m8 0h12M8 28h14m8 0h2M24 8v8M16 16v8M26 24v8" />],
  terminal: ["#0D1511", "#7BE0B2", <path key="a" {...line} d="m9 13 7 7-7 7m11 1h11" />],
  mail: ["#00694B", "#fff", <path key="a" {...line} d="M7 11h26v18H7Zm0 1 13 10 13-10" />],
  simple: ["#fff", "#0D1511", <path key="a" {...line} d="M8 8h11v13H8Zm15 0h9v7h-9Zm0 11h9v13h-9ZM8 25h11v7H8Z" />],
  clinic: ["#DDE9FA", "#0D1511", <path key="a" {...line} pathLength="100" className="pulse-line" d="M6 21h7l3-9 6 17 3-8h9" />],
};

/* App tile: a drawn glyph, the portrait, or a project logo on its tint. */
const AppIcon = ({ app, className = "" }) => {
  const box = `block shrink-0 overflow-hidden rounded-[26%] ${className}`;
  if (app.id === "about") return <img src={portrait} alt="" className={`${box} object-cover`} />;
  if (app.project?.logo) {
    return (
      <span className={`${box}`} style={{ background: app.project.tint }}>
        <img src={app.project.logo.src} alt="" className="m-[7%] h-[86%] w-[86%] object-contain" />
      </span>
    );
  }
  const [background, color, glyph] = GLYPHS[app.id];
  return (
    <span className={box} style={{ background, color }}>
      <svg viewBox="0 0 40 40" aria-hidden="true" className="h-full w-full p-[10%]">{glyph}</svg>
    </span>
  );
};

export default AppIcon;
