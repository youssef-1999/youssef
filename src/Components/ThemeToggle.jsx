import { Moon, Sun } from "lucide-react";

// The theme lives in the "dark" class on <html> (set first by public/theme.js), so CSS alone
// picks the icon and the prerendered HTML is the same in both modes.
function toggleTheme() {
  const dark = document.documentElement.classList.toggle("dark");
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", dark ? "#0b0b12" : "#f8f8fc");
  try {
    localStorage.setItem("theme", dark ? "dark" : "light");
  } catch {
    // Storage is blocked: the choice still applies until the page is reloaded
  }
}

export default function ThemeToggle({ className = "" }) {
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Switch between light and dark mode"
      title="Switch between light and dark mode"
      className={`grid h-11 w-11 cursor-pointer place-items-center rounded-full text-soft transition
                  hover:bg-overlay/10 hover:text-strong ${className}`}
    >
      <Sun size={18} className="hidden dark:block" />
      <Moon size={18} className="dark:hidden" />
    </button>
  );
}
