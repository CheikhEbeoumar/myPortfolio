import React, { useCallback, useEffect, useRef, useState } from "react";
import { DOCK_APPS, PROJECT_APPS, findApp } from "./apps";
import AppIcon from "./icons";
import Sky, { SKIES } from "./Sky";
import Window from "./Window";
import "./desktop.css";

const TOP_BAR = 44;
const DOCK = 104;
const SIMPLE = { id: "simple", label: "Simple view" };

const measure = () => {
  const mobile = window.innerWidth < 768;
  return {
    mobile,
    w: window.innerWidth,
    h: window.innerHeight - (mobile ? 0 : TOP_BAR + DOCK),
  };
};

const time = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Africa/Nouakchott" });
const date = new Intl.DateTimeFormat("en-GB", { weekday: "long", day: "numeric", month: "long", timeZone: "Africa/Nouakchott" });

const useNow = () => {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 5000);
    return () => clearInterval(timer);
  }, []);
  return now;
};

/* Short start-up screen, once per visit. Any click or key skips it. */
const Boot = ({ onDone }) => {
  useEffect(() => {
    const timer = setTimeout(onDone, 1900);
    window.addEventListener("keydown", onDone);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("keydown", onDone);
    };
  }, [onDone]);

  return (
    <div className="boot absolute inset-0 z-[9999] grid place-items-center bg-ink text-white" onPointerDown={onDone}>
      <div className="w-64">
        <p className="boot-name text-3xl font-bold leading-tight">Cheikh<br />Ebe Oumar</p>
        <div className="mt-6 h-1 overflow-hidden rounded-full bg-white/20">
          <div className="boot-bar h-full rounded-full bg-gold" />
        </div>
      </div>
    </div>
  );
};

const needsBoot = () => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  try {
    if (sessionStorage.getItem("booted")) return false;
    sessionStorage.setItem("booted", "1");
  } catch {
    /* storage is blocked: show the start-up screen every time */
  }
  return true;
};

const SkyMenu = ({ now, sky, setSky }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return;
    const close = (e) => (e.key === "Escape" || (e.type === "pointerdown" && !ref.current.contains(e.target))) && setOpen(false);
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", close);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="rounded-full px-3 py-1.5 hover:bg-white/15">
        Nouakchott <span className="font-bold tabular-nums">{time.format(now)}</span>
      </button>
      {open && (
        <div className="menu absolute right-0 top-11 w-56 rounded-2xl bg-white p-2 text-ink shadow-2xl">
          <p className="px-3 pb-1 pt-2 text-muted">{date.format(now)}</p>
          <p className="px-3 pb-1 pt-2 font-bold">Sky</p>
          {Object.entries(SKIES).map(([id, label]) => (
            <button
              key={id}
              type="button"
              aria-pressed={sky === id}
              onClick={() => setSky(id)}
              className={`block w-full rounded-xl px-3 py-2 text-left ${sky === id ? "bg-green text-white" : "hover:bg-page"}`}
            >
              {id === "live" ? "Follow Nouakchott time" : label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

const Desktop = ({ onSimple }) => {
  const now = useNow();
  const [screen, setScreen] = useState(measure);
  const [booting, setBooting] = useState(needsBoot);
  const [sky, setSky] = useState("live");
  const [wins, setWins] = useState([]);
  const top = useRef(1);
  const { mobile } = screen;

  const visible = wins.filter((w) => !w.hidden);
  const focusedId = visible.reduce((best, w) => (!best || w.z > best.z ? w : best), null)?.id;

  const patch = useCallback((id, change) => {
    setWins((all) => all.map((w) => (w.id === id ? { ...w, ...change } : w)));
  }, []);

  const raise = useCallback((id) => {
    setWins((all) => {
      const highest = Math.max(...all.map((w) => w.z));
      const mine = all.find((w) => w.id === id);
      if (!mine || (mine.z === highest && !mine.hidden)) return all;
      const z = ++top.current;
      return all.map((w) => (w.id === id ? { ...w, z, hidden: false } : w));
    });
  }, []);

  const open = useCallback((id, place) => {
    const { w: sw, h: sh } = measure();
    setWins((all) => {
      const z = ++top.current;
      if (all.some((w) => w.id === id)) {
        return all.map((w) => (w.id === id ? { ...w, z, hidden: false } : w));
      }
      const size = findApp(id).size;
      const w = Math.min(size[0], sw - 32);
      const h = Math.min(size[1], sh - 24);
      // Cascade new windows so they never land exactly on each other.
      const step = (all.length % 5) * 30 - 40;
      const x = Math.min(sw - w - 12, Math.max(12, (sw - w) / 2 + 60 + step));
      const y = Math.min(sh - h - 8, Math.max(8, (sh - h) / 2 + step));
      return [...all, { id, z, w, h, x, y, ...place }];
    });
  }, []);

  const close = useCallback((id) => {
    setWins((all) => all.filter((w) => w.id !== id));
    const icon = [...document.querySelectorAll(`[data-icon="${id}"]`)].find((el) => el.offsetParent);
    icon?.closest("button")?.focus({ preventScroll: true });
  }, []);

  // Welcome windows, once the start-up screen is gone. Phones start on the home screen.
  const welcomed = useRef(false);
  useEffect(() => {
    if (booting || welcomed.current) return;
    welcomed.current = true;
    const { mobile: small, w, h } = measure();
    if (small) return;
    const roomy = w >= 1200 && h >= 660;
    // Leave room for one column of project icons, or two on short screens.
    const icons = h < 620 ? 250 : 140;
    const x = Math.max(icons, (w - 660) / 2 - (roomy ? 150 : 0));
    // On large screens the terminal peeks out below, with its first lines readable.
    if (roomy) open("terminal", { x: x + 330, y: 366, h: Math.min(360, h - 374) });
    setTimeout(() => open("about", { x: Math.min(w - 672, x), y: 24 }), 160);
  }, [booting, open]);

  useEffect(() => {
    const update = () => {
      const next = measure();
      setScreen(next);
      setWins((all) =>
        all.map((w) => ({
          ...w,
          w: Math.min(w.w, Math.max(320, next.w - 24)),
          h: Math.min(w.h, Math.max(240, next.h - 16)),
          x: Math.max(0, Math.min(w.x, next.w - Math.min(w.w, next.w - 24))),
          y: Math.max(0, Math.min(w.y, next.h - Math.min(w.h, next.h - 16))),
        }))
      );
    };
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const endBoot = useCallback(() => setBooting(false), []);

  const dockClick = (id) => {
    if (id === "simple") onSimple();
    else if (id === focusedId && !mobile) patch(id, { hidden: true });
    else open(id);
  };

  const extra = wins.map((w) => findApp(w.id)).filter((app) => !DOCK_APPS.includes(app));
  const dockItem = (app) => (
    <button key={app.id} type="button" onClick={() => dockClick(app.id)} className="dock-item flex w-[4.6rem] flex-col items-center gap-1 rounded-2xl pb-1 pt-1.5">
      <span data-icon={app.id} className="icon relative">
        <AppIcon app={app} className="h-12 w-12" />
      </span>
      <span className="max-w-full truncate text-xs font-semibold">{app.label}</span>
      <span className={`h-1 rounded-full bg-gold transition-all duration-300 ${wins.some((w) => w.id === app.id) ? "w-4" : "w-0"}`} />
    </button>
  );
  const desktopIcon = (app, i) => (
    <li key={app.id} className="arrive" style={{ "--i": i }}>
      <button type="button" onClick={() => open(app.id)} className="desktop-item flex w-full flex-col items-center gap-1.5 rounded-2xl py-1.5 md:px-1.5">
        <span data-icon={app.id} className="icon">
          <AppIcon app={app} className="h-14 w-14 shadow-lg" />
        </span>
        <span className="icon-label max-w-full truncate rounded-full px-1.5 py-0.5 text-[0.7rem] font-semibold text-white md:px-2 md:text-xs">{app.label}</span>
      </button>
    </li>
  );

  const windows = wins.map((win) => {
    const app = findApp(win.id);
    return (
      <Window
        key={win.id}
        app={app}
        win={win}
        mobile={mobile}
        bounds={screen}
        focused={win.id === focusedId}
        onFocus={() => raise(win.id)}
        onClose={() => close(win.id)}
        onMinimize={() => patch(win.id, { hidden: true })}
        onChange={(change) => patch(win.id, change)}
      >
        {app.render({ open, setSky, onSimple, mobile, focused: win.id === focusedId })}
      </Window>
    );
  });

  if (booting) {
    return (
      <div className="fixed inset-0 overflow-hidden bg-ink">
        <Boot onDone={endBoot} />
      </div>
    );
  }

  return (
    <div className="desktop fixed inset-0 overflow-hidden bg-ink">
      <Sky now={now} sky={sky} />

      {mobile ? (
        <main className="absolute inset-0 flex flex-col">
          <div className="grow overflow-y-auto bg-gradient-to-b from-ink/60 to-transparent px-5 pb-4 pt-10 text-white">
            <div className="home-clock">
              <p className="text-7xl font-bold leading-none tabular-nums tracking-tight">{time.format(now)}</p>
              <p className="mt-2 text-lg font-medium">{date.format(now)}, Nouakchott</p>
              <p className="mt-5 text-2xl font-bold leading-tight">Cheikh Ebe Oumar</p>
              <p className="text-lg">Software engineer and IT project manager</p>
            </div>
            <ul className="mt-8 grid grid-cols-4 gap-x-1 gap-y-4">
              {[...PROJECT_APPS, findApp("skills")].map(desktopIcon)}
            </ul>
          </div>
          <nav aria-label="Apps" className="dock mx-3 mb-3 flex justify-around rounded-3xl px-1 py-2 text-white">
            {["about", "experience", "terminal", "mail"].map(findApp).concat(SIMPLE).map((app) => dockItem(app))}
          </nav>
          {windows}
        </main>
      ) : (
        <>
          <header className="absolute inset-x-0 top-0 z-[5000] flex items-center justify-between bg-ink/80 px-3 text-sm font-medium text-white" style={{ height: TOP_BAR }}>
            <button type="button" onClick={() => open("about")} className="rounded-full px-3 py-1.5 font-bold hover:bg-white/15">
              Cheikh Ebe Oumar
            </button>
            <div className="flex items-center gap-1">
              <button type="button" onClick={onSimple} className="rounded-full px-3 py-1.5 hover:bg-white/15">Simple view</button>
              <SkyMenu now={now} sky={sky} setSky={setSky} />
            </div>
          </header>
          <main className="absolute inset-x-0" style={{ top: TOP_BAR, bottom: DOCK }}>
            <ul aria-label="Projects" className="absolute bottom-0 left-4 top-4 flex flex-col flex-wrap content-start gap-1">
              {PROJECT_APPS.map((app, i) => (
                <React.Fragment key={app.id}>{desktopIcon(app, i)}</React.Fragment>
              ))}
            </ul>
            {windows}
          </main>
          <nav aria-label="Apps" className="dock absolute bottom-3 left-1/2 z-[5000] flex -translate-x-1/2 gap-1 rounded-3xl px-2 py-1 text-white">
            {DOCK_APPS.map(dockItem)}
            {extra.length > 0 && <span className="my-3 w-px bg-white/30" />}
            {extra.map(dockItem)}
          </nav>
        </>
      )}
    </div>
  );
};

export default Desktop;
