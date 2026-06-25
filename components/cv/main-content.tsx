"use client"

import Image from "next/image"
import { ArrowUpRight, Award, GraduationCap, Briefcase } from "lucide-react"
import { useSettings } from "@/components/settings-provider"
import {
  about,
  certificates,
  education,
  experience,
  projects,
  skills,
  ui,
} from "@/lib/portfolio-data"

function SectionHeading({ id, label }: { id: string; label: string }) {
  return (
    <h2 className="mb-8 text-sm font-bold uppercase tracking-widest text-primary">
      <span className="text-muted-foreground/50">#</span> {label}
    </h2>
  )
}

export function MainContent() {
  const { t } = useSettings()

  return (
    <main className="flex flex-col gap-24 pt-12 lg:w-[58%] lg:py-24 lg:pl-12">
      {/* About */}
      <section id="about" className="scroll-mt-16">
        <SectionHeading id="about" label={t(ui.sections.about)} />
        <div className="flex flex-col gap-4 leading-relaxed text-muted-foreground">
          {about.map((p, i) => (
            <p key={i} className="text-pretty">
              {t(p)}
            </p>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="scroll-mt-16">
        <SectionHeading id="skills" label={t(ui.sections.skills)} />
        <div className="grid gap-4 sm:grid-cols-2">
          {skills.map((group, i) => (
            <div key={i} className="rounded-2xl border border-border bg-card p-5">
              <h3 className="mb-3 text-sm font-semibold text-foreground">{t(group.category)}</h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="scroll-mt-16">
        <SectionHeading id="experience" label={t(ui.sections.experience)} />
        <ol className="flex flex-col gap-4">
          {experience.map((job, i) => (
            <li
              key={i}
              className="group grid gap-2 rounded-2xl border border-transparent p-4 transition-colors hover:border-border hover:bg-card sm:grid-cols-[140px_1fr]"
            >
              <p className="pt-0.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                {t(job.period)}
              </p>
              <div>
                <h3 className="flex items-center gap-2 font-semibold text-foreground">
                  <Briefcase className="size-4 text-primary" />
                  {t(job.role)} · {job.company}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{t(job.description)}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {job.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-accent px-2.5 py-0.5 text-xs font-medium text-accent-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Projects */}
      <section id="projects" className="scroll-mt-16">
        <SectionHeading id="projects" label={t(ui.sections.projects)} />
        <div className="flex flex-col gap-5">
          {projects.map((project, i) => (
            <a
              key={i}
              href={project.link}
              target="_blank"
              rel="noreferrer"
              className="group grid gap-4 overflow-hidden rounded-2xl border border-border bg-card p-4 transition-colors hover:border-primary/50 sm:grid-cols-[200px_1fr]"
            >
              <div className="relative aspect-video overflow-hidden rounded-xl border border-border">
                <Image
                  src={project.image || "/placeholder.svg"}
                  alt={t(project.title)}
                  fill
                  sizes="(max-width: 640px) 100vw, 200px"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="flex items-center gap-1.5 font-semibold text-foreground transition-colors group-hover:text-primary">
                    {t(project.title)}
                    <ArrowUpRight className="size-4 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </h3>
                  <span className="text-xs font-semibold text-muted-foreground">{project.year}</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t(project.description)}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-accent px-2.5 py-0.5 text-xs font-medium text-accent-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Certificates */}
      <section id="certificates" className="scroll-mt-16">
        <SectionHeading id="certificates" label={t(ui.sections.certificates)} />
        <div className="grid gap-4 sm:grid-cols-2">
          {certificates.map((cert, i) => (
            <div
              key={i}
              className="flex items-start gap-3 rounded-2xl border border-border bg-card p-4"
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                <Award className="size-5" />
              </span>
              <div>
                <h3 className="text-sm font-semibold text-foreground text-balance">{t(cert.name)}</h3>
                <p className="mt-1 text-xs text-muted-foreground">
                  {cert.issuer} · {cert.year}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Education */}
      <section id="education" className="scroll-mt-16">
        <SectionHeading id="education" label={t(ui.sections.education)} />
        <ol className="flex flex-col gap-4">
          {education.map((edu, i) => (
            <li key={i} className="flex items-start gap-3 rounded-2xl border border-border bg-card p-5">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                <GraduationCap className="size-5" />
              </span>
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-semibold text-foreground">{t(edu.school)}</h3>
                  <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    {edu.period}
                  </span>
                </div>
                <p className="mt-1 text-sm font-medium text-primary">{t(edu.degree)}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t(edu.description)}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <footer className="border-t border-border pt-8 text-sm text-muted-foreground">
        © {new Date().getFullYear()} {""}
        <span className="font-medium text-foreground">Nguyễn Minh Khôi</span>. Built with Next.js & Tailwind CSS.
      </footer>
    </main>
  )
}
