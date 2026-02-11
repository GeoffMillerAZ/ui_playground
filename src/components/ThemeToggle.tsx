"use client";

import { useTheme } from "./ThemeProvider";
import { Sun, Moon } from "lucide-react";
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className={cn(
        "flex items-center gap-2 px-3 py-2 rounded-xl border transition-all duration-300",
        "bg-slate-100 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 shadow-sm"
      )}
      title="Toggle Theme"
    >
      {theme === "light" ? <Moon className="size-4" /> : <Sun className="size-4" />}
      <span className="text-[10px] font-black uppercase tracking-widest leading-none">
        {theme === "light" ? "Dark" : "Light"}
      </span>
    </button>
  );
}
