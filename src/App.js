import React, { useEffect, useState } from "react";
import Desktop from "./desktop/Desktop";
import Simple from "./Simple";

/* The desktop is the default. /?view=simple, and old links such as /#work, open the one-page version. */
const readView = () =>
  new URLSearchParams(window.location.search).get("view") === "simple" ||
  /^#(work|experience|skills|contact)$/.test(window.location.hash)
    ? "simple"
    : "desktop";

const App = () => {
  const [view, setView] = useState(readView);

  useEffect(() => {
    const onPop = () => setView(readView());
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const go = (next) => {
    window.history.pushState(null, "", next === "simple" ? "/?view=simple" : "/");
    window.scrollTo(0, 0);
    setView(next);
  };

  return view === "simple" ? (
    <Simple onDesktop={() => go("desktop")} />
  ) : (
    <Desktop onSimple={() => go("simple")} />
  );
};

export default App;
