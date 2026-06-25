"use client"

import { Moon, Sun } from "lucide-react"
import { useSettings } from "@/components/settings-provider"
import { cn } from "@/lib/utils"

export function Controls() {
  const { theme, toggleTheme, lang, setLang } = useSettings()

  return (
    <div className="flex items-center gap-3">
      <div className="flex items-center rounded-full border border-border bg-card p-0.5 text-xs font-semibold">
        <button
          type="button"
          onClick={() => setLang("vi")}
          aria-pressed={lang === "vi"}
          className={cn(
            "rounded-full px-2.5 py-1 transition-colors",
            lang === "vi"
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:text-foreground",
          )}
        >
          VI
        </button>
        <button
          type="button"
          onClick={() => setLang("en")}
          aria-pressed={lang === "en"}
          className={cn(
            "rounded-full px-2.5 py-1 transition-colors",
            lang === "en"
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:text-foreground",
          )}
        >
          EN
        </button>
      </div>

      <button
        type="button"
        onClick={toggleTheme}
        aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
        className="flex size-9 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:border-primary hover:text-primary"
      >
        {theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
      </button>
    </div>
  )
}
