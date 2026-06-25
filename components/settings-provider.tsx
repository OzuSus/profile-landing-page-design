"use client"

import { createContext, useContext, useEffect, useState, type ReactNode } from "react"
import type { Lang } from "@/lib/portfolio-data"

type Theme = "light" | "dark"

type SettingsContextValue = {
  theme: Theme
  lang: Lang
  toggleTheme: () => void
  setLang: (lang: Lang) => void
  t: (value: Record<Lang, string>) => string
}

const SettingsContext = createContext<SettingsContextValue | null>(null)

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>("dark")
  const [lang, setLangState] = useState<Lang>("vi")
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const storedTheme = localStorage.getItem("cv-theme") as Theme | null
    const storedLang = localStorage.getItem("cv-lang") as Lang | null
    if (storedTheme) setTheme(storedTheme)
    if (storedLang) setLangState(storedLang)
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) return
    const root = document.documentElement
    root.classList.remove("light", "dark")
    root.classList.add(theme)
    localStorage.setItem("cv-theme", theme)
  }, [theme, mounted])

  useEffect(() => {
    if (!mounted) return
    localStorage.setItem("cv-lang", lang)
    document.documentElement.lang = lang
  }, [lang, mounted])

  const toggleTheme = () => setTheme((prev) => (prev === "dark" ? "light" : "dark"))
  const setLang = (next: Lang) => setLangState(next)
  const t = (value: Record<Lang, string>) => value[lang]

  return (
    <SettingsContext.Provider value={{ theme, lang, toggleTheme, setLang, t }}>
      {children}
    </SettingsContext.Provider>
  )
}

export function useSettings() {
  const ctx = useContext(SettingsContext)
  if (!ctx) throw new Error("useSettings must be used within SettingsProvider")
  return ctx
}
