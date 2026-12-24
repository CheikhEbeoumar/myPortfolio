import React, { useEffect, useMemo, useRef } from "react";

/* Dunes under a sky that follows the hour in Nouakchott. */

//          top        horizon    far        mid        midShade   near       nearShade  front     stars
const NIGHT = ["#071426", "#1F3A56", "#2B3E55", "#26364A", "#18273A", "#1D2B3D", "#111D2D", "#0C1622", 1];
const DAWN = ["#3E6A99", "#F6B98A", "#D79A7C", "#C98864", "#96604E", "#B87552", "#824C3B", "#6B3C30", 0.15];
const DAY = ["#2C7DB4", "#A9D5E2", "#E9C58F", "#E2B070", "#B98046", "#D79C56", "#A66C34", "#8F5A2A", 0];
const SUNSET = ["#3B3E78", "#F58A4B", "#C96F55", "#B85B40", "#7C3638", "#A34A34", "#66292E", "#4C1F28", 0.2];

const TIMELINE = [
  [0, NIGHT], [6, NIGHT], [7.4, DAWN], [9.5, DAY], [16.3, DAY], [18.4, SUNSET], [20, NIGHT], [24, NIGHT],
];

export const SKIES = { live: "Live", dawn: "Dawn", day: "Day", sunset: "Sunset", night: "Night" };
const FIXED_HOUR = { dawn: 7.6, day: 12.5, sunset: 18.3, night: 23 };

const mix = (a, b, t) => {
  if (typeof a === "number") return a + (b - a) * t;
  const channel = (hex, i) => parseInt(hex.slice(1 + i * 2, 3 + i * 2), 16);
  return `rgb(${[0, 1, 2]
    .map((i) => Math.round(channel(a, i) + (channel(b, i) - channel(a, i)) * t))
    .join(",")})`;
};

const paletteAt = (hour) => {
  const i = TIMELINE.findIndex(([h], n) => hour >= h && hour <= TIMELINE[n + 1][0]);
  const [h0, from] = TIMELINE[i];
  const [h1, to] = TIMELINE[i + 1];
  const t = (hour - h0) / (h1 - h0);
  return from.map((value, n) => mix(value, to[n], t));
};

// Fixed pseudo-random star field.
const STARS = Array.from({ length: 90 }, (_, i) => {
  const r = (n) => {
    const v = Math.sin(i * 127.1 + n * 311.7) * 43758.5453;
    return v - Math.floor(v);
  };
  return [r(1) * 1600, r(2) * 520, 0.7 + r(3) * 1.3, r(4) * 5];
});

const Sky = ({ now, sky }) => {
  const ref = useRef(null);
  const hour = FIXED_HOUR[sky] ?? now.getUTCHours() + now.getUTCMinutes() / 60;
  const [top, horizon, far, mid, midShade, near, nearShade, front, stars] = useMemo(
    () => paletteAt(hour),
    [hour]
  );

  // The sun is up from 7 to 19; the moon crosses during the other twelve hours.
  const isDay = hour >= 7 && hour < 19;
  const path = isDay ? (hour - 7) / 12 : ((hour + 5) % 24) / 12;
  const x = 160 + path * 1280;
  const y = 560 - Math.sin(path * Math.PI) * 420;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const move = (e) =>
      ref.current?.style.setProperty("--px", (e.clientX / window.innerWidth - 0.5).toFixed(3));
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  return (
    <svg
      ref={ref}
      aria-hidden="true"
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMax slice"
      className="sky absolute inset-0 h-full w-full"
    >
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="0.72">
          <stop offset="0" stopColor={top} />
          <stop offset="1" stopColor={horizon} />
        </linearGradient>
        <mask id="crescent">
          <circle r="40" fill="#fff" />
          <circle cx="17" cy="-9" r="35" fill="#000" />
        </mask>
      </defs>
      <rect width="1600" height="900" fill="url(#sky)" />
      <g opacity={stars}>
        {STARS.map(([sx, sy, r, delay]) => (
          <circle key={sx} cx={sx} cy={sy} r={r} fill="#fff" className="star" style={{ animationDelay: `-${delay}s` }} />
        ))}
      </g>
      <g transform={`translate(${x} ${y})`}>
        {isDay ? (
          <>
            <circle r="92" fill="#FFE9B0" opacity="0.25" />
            <circle r="52" fill="#FFF1C9" />
          </>
        ) : (
          <circle r="40" fill="#F7E9B5" mask="url(#crescent)" />
        )}
      </g>
      <g className="dune" style={{ "--depth": 6 }}>
        <path fill={far} d="M-80 580C160 520 360 505 560 545S900 605 1120 540 1480 480 1680 535V920H-80Z" />
      </g>
      <g className="dune" style={{ "--depth": 14 }}>
        <path fill={mid} d="M-80 715C150 650 330 575 520 545 640 595 820 690 1010 702 1210 706 1420 645 1680 612V920H-80Z" />
        <path fill={midShade} d="M520 545C640 595 820 690 1010 702 960 760 900 850 860 920H640C660 820 470 740 545 650 575 612 545 572 520 545Z" />
      </g>
      <g className="dune" style={{ "--depth": 26 }}>
        <path fill={near} d="M-80 805C300 815 720 765 1180 612 1300 690 1470 768 1680 788V920H-80Z" />
        <path fill={nearShade} d="M1180 612C1300 690 1470 768 1680 788V920H1090C1200 850 1080 770 1160 700 1190 670 1172 635 1180 612Z" />
      </g>
      <g className="dune" style={{ "--depth": 42 }}>
        <path fill={front} d="M-80 850C220 775 470 792 800 858S1330 905 1680 838V940H-80Z" />
      </g>
    </svg>
  );
};

export default Sky;
