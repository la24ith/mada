"use client";
import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { MoonIcon, SunIcon } from "@/components/ui/Icons";

export function ThemeToggle() {
  const t = useTranslations("nav");
  const [dark, setDark] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.dataset.theme === "dark");
  }, []);

  function toggle() {
    const next = !dark;
    setDark(next);
    document.documentElement.dataset.theme = next ? "dark" : "light";
    try { localStorage.setItem("theme", next ? "dark" : "light"); } catch {}
  }

  return (
    <button type="button" onClick={toggle} aria-label={t("toggleTheme")} aria-pressed={dark}
      className="btn btn-outline !min-h-[40px] !px-3">
      {dark ? <SunIcon /> : <MoonIcon />}
    </button>
  );
}
