import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";

const ThemeToggle = () => {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const isDark = mounted && resolvedTheme === "dark";
  const option = (active: boolean) =>
    `flex h-9 w-9 items-center justify-center rounded-full transition-colors ${
      active ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
    }`;

  return (
    <div className="inline-flex items-center rounded-full bg-secondary p-1" role="group" aria-label="Theme switcher">
      <button type="button" onClick={() => setTheme("light")} aria-label="Light mode" aria-pressed={!isDark} className={option(!isDark)}>
        <Sun className="h-4 w-4" />
      </button>
      <button type="button" onClick={() => setTheme("dark")} aria-label="Dark mode" aria-pressed={isDark} className={option(isDark)}>
        <Moon className="h-4 w-4" />
      </button>
    </div>
  );
};

export default ThemeToggle;
