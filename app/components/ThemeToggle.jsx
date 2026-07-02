"use client";

import { useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "theme";

function getSystemTheme() {
  if (typeof window === "undefined") return "light";
  return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function applyTheme(mode) {
  const next = mode || "auto";
  document.documentElement.dataset.theme = next;
  document.documentElement.dataset.resolvedTheme = next === "auto" ? getSystemTheme() : next;
}

export default function ThemeToggle() {
  const options = useMemo(
    () => [
      { key: "auto", label: "Авто" },
      { key: "light", label: "Светлая" },
      { key: "dark", label: "Тёмная" }
    ],
    []
  );

  const [mode, setMode] = useState("auto");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY) || "auto";
      setMode(saved);
      applyTheme(saved);
    } catch {
      setMode("auto");
      applyTheme("auto");
    }

    const mql = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
    const onChange = () => {
      const current = document.documentElement.dataset.theme || "auto";
      if (current === "auto") applyTheme("auto");
    };

    if (mql && typeof mql.addEventListener === "function") mql.addEventListener("change", onChange);
    else if (mql && typeof mql.addListener === "function") mql.addListener(onChange);

    return () => {
      if (mql && typeof mql.removeEventListener === "function") mql.removeEventListener("change", onChange);
      else if (mql && typeof mql.removeListener === "function") mql.removeListener(onChange);
    };
  }, []);

  function set(nextMode) {
    setMode(nextMode);
    try {
      localStorage.setItem(STORAGE_KEY, nextMode);
    } catch {}
    applyTheme(nextMode);
  }

  return (
    <div className="themebar" role="group" aria-label="Тема">
      {options.map((o) => (
        <button
          key={o.key}
          type="button"
          className={`themebar__btn ${mode === o.key ? "themebar__btn--active" : ""}`}
          onClick={() => set(o.key)}
          aria-pressed={mode === o.key}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

