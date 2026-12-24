import React, { useEffect, useLayoutEffect, useRef } from "react";
import AppIcon from "./icons";

const EASE = "cubic-bezier(0.2, 0.9, 0.25, 1)";
const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Transform that places a window exactly over the icon it belongs to. */
const overIcon = (element, id) => {
  const icon = [...document.querySelectorAll(`[data-icon="${id}"]`)].find((el) => el.offsetParent);
  const from = element.getBoundingClientRect();
  const to = icon?.getBoundingClientRect();
  if (!to) return { transform: "scale(0.9)", opacity: 0 };
  const x = to.left + to.width / 2 - (from.left + from.width / 2);
  const y = to.top + to.height / 2 - (from.top + from.height / 2);
  return { transform: `translate(${x}px, ${y}px) scale(${to.width / from.width}, ${to.height / from.height})`, opacity: 0 };
};

const Window = ({ app, win, focused, mobile, bounds, onFocus, onClose, onMinimize, onChange, children }) => {
  const ref = useRef(null);
  const drag = useRef(null);
  const { x, y, w, h, z, max, hidden } = win;

  // Grow out of the icon when opened or restored.
  useLayoutEffect(() => {
    if (hidden) return;
    if (!reduced()) {
      ref.current.animate([overIcon(ref.current, app.id), { transform: "none", opacity: 1 }], { duration: 420, easing: EASE });
    }
  }, [hidden, app.id]);

  useEffect(() => {
    const el = ref.current;
    if (focused && !el.contains(document.activeElement)) el.focus({ preventScroll: true });
  }, [focused]);

  // Shrink back into the icon, then really close or hide.
  const leave = (done) => {
    if (reduced()) return done();
    const animation = ref.current.animate([{ transform: "none", opacity: 1 }, overIcon(ref.current, app.id)], {
      duration: 260, easing: "cubic-bezier(0.5, 0, 0.8, 0.4)", fill: "forwards",
    });
    animation.onfinish = () => {
      done();
      requestAnimationFrame(() => animation.cancel());
    };
  };

  // Dragging and resizing write straight to the element; state is saved on release.
  const begin = (kind) => (e) => {
    if (mobile || max || e.button !== 0 || e.target.closest("button")) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { kind, startX: e.clientX, startY: e.clientY, next: { x, y, w, h } };
  };
  const move = (e) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.startX;
    const dy = e.clientY - d.startY;
    const style = ref.current.style;
    if (d.kind === "move") {
      d.next.x = Math.min(bounds.w - 80, Math.max(80 - w, x + dx));
      d.next.y = Math.min(bounds.h - 48, Math.max(0, y + dy));
      style.left = `${d.next.x}px`;
      style.top = `${d.next.y}px`;
    } else {
      d.next.w = Math.min(bounds.w - x, Math.max(380, w + dx));
      d.next.h = Math.min(bounds.h - y, Math.max(260, h + dy));
      style.width = `${d.next.w}px`;
      style.height = `${d.next.h}px`;
    }
  };
  const finish = () => {
    if (!drag.current) return;
    onChange(drag.current.next);
    drag.current = null;
  };

  const frame = mobile || max
    ? { left: 0, top: 0, width: "100%", height: "100%" }
    : { left: x, top: y, width: w, height: h };
  const control = "window-control grid h-9 w-9 place-items-center rounded-full";
  const glyph = { viewBox: "0 0 16 16", className: "w-3.5", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", "aria-hidden": true };

  return (
    <section
      ref={ref}
      role="dialog"
      aria-label={app.title}
      tabIndex={-1}
      onPointerDownCapture={onFocus}
      onFocusCapture={onFocus}
      onKeyDown={(e) => e.key === "Escape" && leave(onClose)}
      style={{ ...frame, zIndex: z, display: hidden ? "none" : undefined }}
      className={`window absolute flex flex-col overflow-hidden outline-none ${app.dark ? "is-dark" : ""} ${
        focused ? "is-focused" : ""
      } ${mobile ? "" : max ? "rounded-none" : "rounded-2xl"}`}
    >
      <header
        onPointerDown={begin("move")}
        onPointerMove={move}
        onPointerUp={finish}
        onPointerCancel={finish}
        onDoubleClick={(e) => !mobile && !e.target.closest("button") && onChange({ max: !max })}
        className={`window-bar flex h-12 shrink-0 select-none items-center gap-3 pl-3 pr-1.5 ${mobile || max ? "" : "touch-none"}`}
      >
        <AppIcon app={app} className="h-7 w-7" />
        <p className="min-w-0 grow truncate font-semibold">{app.title}</p>
        {!mobile && (
          <>
            <button type="button" aria-label="Minimize" onClick={() => leave(onMinimize)} className={control}>
              <svg {...glyph}><path d="M3 12h10" /></svg>
            </button>
            <button type="button" aria-label={max ? "Restore size" : "Maximize"} onClick={() => onChange({ max: !max })} className={control}>
              <svg {...glyph}><path d={max ? "M3 6h7v7H3Zm3-3h7v7" : "M3 3h10v10H3Z"} strokeLinejoin="round" /></svg>
            </button>
          </>
        )}
        <button type="button" aria-label="Close" onClick={() => leave(onClose)} className={`${control} is-close`}>
          <svg {...glyph}><path d="m3.5 3.5 9 9m0-9-9 9" /></svg>
        </button>
      </header>
      <div className="min-h-0 grow overflow-y-auto">{children}</div>
      {!mobile && !max && (
        <span
          aria-hidden="true"
          onPointerDown={begin("size")}
          onPointerMove={move}
          onPointerUp={finish}
          onPointerCancel={finish}
          className="absolute bottom-0 right-0 h-5 w-5 cursor-nwse-resize touch-none"
        />
      )}
    </section>
  );
};

export default Window;
