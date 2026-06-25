"use client"

import Image from "next/image"
import { useEffect, useState } from "react"
import { Mail, MapPin } from "lucide-react"
import { GithubIcon, LinkedinIcon, TwitterIcon } from "@/components/cv/brand-icons"
import { useSettings } from "@/components/settings-provider"
import { profile, ui } from "@/lib/portfolio-data"
import { Controls } from "@/components/cv/controls"
import { cn } from "@/lib/utils"

const navItems = ["about", "skills", "experience", "projects", "certificates", "education"] as const

export function Sidebar() {
  const { t } = useSettings()
  const [active, setActive] = useState<string>("about")

  useEffect(() => {
    const sections = navItems
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id)
        }
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const handleClick = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  return (
    <header className="flex flex-col lg:sticky lg:top-0 lg:max-h-screen lg:w-[42%] lg:py-24 lg:pr-8">
      <div className="flex flex-col gap-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="relative size-16 shrink-0 overflow-hidden rounded-2xl ring-2 ring-primary/40">
              <Image
                src={profile.avatar || "/placeholder.svg"}
                alt={profile.name}
                fill
                sizes="64px"
                className="object-cover"
                priority
              />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-balance">{profile.name}</h1>
              <p className="mt-1 text-sm font-medium text-primary">{t(profile.role)}</p>
            </div>
          </div>
        </div>

        <p className="max-w-sm text-pretty leading-relaxed text-muted-foreground">{t(profile.tagline)}</p>

        <div className="flex flex-col gap-1.5 text-sm text-muted-foreground">
          <span className="flex items-center gap-2">
            <MapPin className="size-4 text-primary" /> {t(profile.location)}
          </span>
          <a href={`mailto:${profile.email}`} className="flex items-center gap-2 transition-colors hover:text-primary">
            <Mail className="size-4 text-primary" /> {profile.email}
          </a>
        </div>

        <Controls />
      </div>

      <nav className="mt-12 hidden lg:block" aria-label="In-page navigation">
        <ul className="flex flex-col gap-3">
          {navItems.map((id) => (
            <li key={id}>
              <button
                type="button"
                onClick={() => handleClick(id)}
                className="group flex items-center gap-3"
              >
                <span
                  className={cn(
                    "h-px transition-all",
                    active === id ? "w-12 bg-primary" : "w-6 bg-muted-foreground/40 group-hover:w-10 group-hover:bg-foreground",
                  )}
                />
                <span
                  className={cn(
                    "text-xs font-bold uppercase tracking-widest transition-colors",
                    active === id ? "text-primary" : "text-muted-foreground group-hover:text-foreground",
                  )}
                >
                  {t(ui.nav[id])}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mt-10 flex items-center gap-4">
        <a
          href={profile.socials.github}
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
          className="text-muted-foreground transition-colors hover:text-primary"
        >
          <GithubIcon className="size-5" />
        </a>
        <a
          href={profile.socials.linkedin}
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
          className="text-muted-foreground transition-colors hover:text-primary"
        >
          <LinkedinIcon className="size-5" />
        </a>
        <a
          href={profile.socials.twitter}
          target="_blank"
          rel="noreferrer"
          aria-label="X / Twitter"
          className="text-muted-foreground transition-colors hover:text-primary"
        >
          <TwitterIcon className="size-5" />
        </a>
      </div>
    </header>
  )
}
