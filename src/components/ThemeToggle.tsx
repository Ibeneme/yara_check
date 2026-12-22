import React, { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";

const ThemeToggle: React.FC = () => {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = mounted && resolvedTheme === "dark";

  return (
    <div
      className="inline-flex items-center p-1 rounded-full bg-secondary border border-border/70"
      role="group"
      aria-label="Theme switcher"
    >
      <button
        type="button"
        onClick={() => setTheme("light")}
        aria-label="Light mode"
        title="Light mode"
        className={`flex items-center justify-center w-7 h-7 rounded-full transition-all duration-200 ${
          !isDark
            ? "bg-gradient-to-tr from-amber-400 to-orange-500 text-white shadow-sm"
            : "text-muted-foreground hover:text-amber-400"
        }`}
      >
        <Sun className="w-3.5 h-3.5" />
      </button>
      <button
        type="button"
        onClick={() => setTheme("dark")}
        aria-label="Dark mode"
        title="Dark mode"
        className={`flex items-center justify-center w-7 h-7 rounded-full transition-all duration-200 ${
          isDark
            ? "bg-gradient-to-tr from-indigo-500 to-fuchsia-500 text-white shadow-sm"
            : "text-muted-foreground hover:text-indigo-500"
        }`}
      >
        <Moon className="w-3.5 h-3.5" />
      </button>
    </div>
  );
};

export default ThemeToggle;
