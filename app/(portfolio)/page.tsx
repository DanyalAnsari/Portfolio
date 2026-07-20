import { Suspense } from "react";
import HeroSceneClient from "@/app/(portfolio)/_components/hero-scene-client";
import HeroContent from "./_components/hero-content";
import ScrollReveal from "@/components/shared/scroll-reveal";
import { TextScramble } from "@/components/godui/text-scramble";
import { GsapLineReveal } from "@/components/shared/gsap-line-reveal";
import { BentoGrid } from "@/components/godui/bento-grid";
import { projects } from "@/data/projects";
import ProjectCard from "@/components/project-card";
import { experience } from "@/data/experience";
import { TiltCard } from "@/components/godui/tilt-card";
import TechMarquee from "./_components/tech-marquee";
import { aboutMeta, principles, skills } from "@/data/skills";
import { MotionDiv } from "@/components/shared/motion";
import SpotlightCard from "@/components/shared/spotlight-card";
import { ABOUT_ICONS } from "@/constants";
import { siteData } from "@/data/site";
import { posts } from "@/data/posts";
import { PostRow } from "./_components/post-row";
import ContactSection from "./_components/contact-section";

export default function Portfolio() {
  return (
    <main>
      {/* Hero */}
      <section className="sec-dk relative flex min-h-screen items-center overflow-hidden">
        <Suspense fallback={null}>
          <HeroSceneClient />
        </Suspense>

        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute top-1/4 right-1/3 h-175 w-175 rounded-full bg-white/[0.012] blur-[180px]" />
          <div className="absolute bottom-1/3 left-1/4 h-125 w-125 rounded-full bg-white/[0.008] blur-[140px]" />
        </div>

        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 80% at 50% 50%, transparent 40%, oklch(0 0 0 / 0.7) 100%)",
          }}
        />

        <HeroContent />

        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-linear-to-t from-black to-transparent"
        />
      </section>
      {/* Bento Projects Section */}
      <section
        id="work"
        className="sec-lt grid-bg relative overflow-hidden py-32"
      >
        <div className="absolute top-0 left-1/2 h-px w-225 -translate-x-1/2 bg-linear-to-r from-transparent via-white/6 to-transparent" />

        <div className="mx-auto max-w-6xl px-6 md:px-10">
          <ScrollReveal>
            <div className="mb-20 flex items-end justify-between">
              <div>
                <p className="label-eyebrow mb-4">Selected Work</p>
                <h2 className="text-4xl font-bold tracking-tight md:text-5xl">
                  <TextScramble
                    text="Projects"
                    trigger="in-view"
                    charset="binary"
                  />
                </h2>
              </div>
              <p className="tx-faint hidden max-w-45 text-right text-xs leading-relaxed md:block">
                Real projects, real constraints, real delivery
              </p>
            </div>
          </ScrollReveal>

          <GsapLineReveal axis="x" className="mb-16 h-px bg-border" />

          <BentoGrid columns={2}>
            {projects.map((project, i) => (
              <ScrollReveal
                key={project.title}
                delay={i * 0.08}
                direction={i % 2 === 0 ? "left" : "right"}
              >
                <ProjectCard project={{ ...project, index: i }} />
              </ScrollReveal>
            ))}
          </BentoGrid>
        </div>
      </section>
      {/* Experience Timeline */}

      <section className="sec-dk grid-bg relative overflow-hidden py-32">
        <div className="mx-auto max-w-6xl px-4 md:px-8">
          <ScrollReveal>
            <p className="label-eyebrow mb-4">Experience</p>
            <h2 className="mb-20 text-4xl font-bold tracking-tight md:text-5xl">
              Career
            </h2>
          </ScrollReveal>

          <div className="relative">
            {/* Vertical line */}
            <GsapLineReveal
              axis="y"
              duration={2.4}
              className="absolute top-0 bottom-0 left-0 hidden w-px bg-linear-to-b from-white/90 via-white/30 to-transparent md:block"
            />

            <div className="grid gap-x-16 gap-y-12 md:grid-cols-2">
              {experience.map((job, i) => (
                <ScrollReveal
                  key={job.company}
                  delay={i * 0.1}
                  direction={i % 2 === 0 ? "left" : "right"}
                >
                  <div className="group relative md:pl-10">
                    {/* Timeline dot — left column only */}
                    {i % 2 === 0 && (
                      <div className="bg-dk-bg absolute top-1.5 left-0 hidden h-2 w-2 -translate-x-[calc(50%+0.5px)] rounded-full border border-white/20 transition-all duration-500 group-hover:border-signature group-hover:bg-signature/20 md:block" />
                    )}

                    {/* Current badge */}
                    {job.current && (
                      <span className="badge-live mb-5 inline-flex">
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-current" />
                        Current
                      </span>
                    )}

                    {/* Period */}
                    <p className="mono tx-ghost mb-3 text-[10px] tracking-widest">
                      {job.period}
                    </p>

                    {/* Company */}
                    <h3 className="tx-hi group-hover:tx-lo mb-1 text-xl font-semibold transition-colors duration-500">
                      {job.company}
                    </h3>

                    {/* Role */}
                    <p className="mono tx-faint mb-5 text-[11px]">{job.role}</p>

                    {/* Divider */}
                    <div className="bg-bd-lo mb-5 h-px w-8 transition-all duration-500 group-hover:w-16 group-hover:bg-signature/40" />

                    {/* Description */}
                    <p className="tx-lo text-[13px] leading-[1.88]">
                      {job.description}
                    </p>

                    {/* Tags */}
                    <div className="mt-6 flex flex-wrap gap-1.5">
                      {job.tags.map((tag) => (
                        <span key={tag} className="tag-pill">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>
      {/* Tech Marquee */}
      <TechMarquee />
      {/* About */}
      <section
        id="about"
        className="sec-lt dot-bg relative overflow-hidden py-32"
      >
        <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-black/10 to-transparent" />

        <div className="mx-auto max-w-6xl px-6 md:px-10">
          <div className="grid gap-24 lg:grid-cols-2">
            {/* LEFT */}
            <div>
              <ScrollReveal>
                <p className="label-eyebrow mb-4">About</p>
                <h2 className="tx-hi mb-12 text-4xl font-bold tracking-tight md:text-5xl">
                  <TextScramble text={siteData.about.heading} speed={22} />
                </h2>
              </ScrollReveal>

              <ScrollReveal delay={0.1}>
                <div className="space-y-5">
                  {siteData.about.paragraphs.map((p, i) => (
                    <p
                      key={i}
                      className={
                        i === siteData.about.paragraphs.length - 1
                          ? "tx-faint text-[13px] leading-[1.88]"
                          : "tx-md text-[15px] leading-[1.88]"
                      }
                    >
                      {p}
                    </p>
                  ))}
                </div>
              </ScrollReveal>

              <ScrollReveal delay={0.2}>
                <div className="border-lo mt-14 grid grid-cols-2 gap-8 border-t pt-10">
                  {aboutMeta.map(({ icon, label, value }) => {
                    const Icon = ABOUT_ICONS[icon as keyof typeof ABOUT_ICONS];
                    return (
                      <div key={label} className="flex gap-3">
                        <Icon size={13} className="tx-ghost mt-0.5 shrink-0" />
                        <div>
                          <p className="mono tx-ghost mb-1 text-[9px] tracking-[0.18em] uppercase">
                            {label}
                          </p>
                          <p className="tx-md text-[13px]">{value}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </ScrollReveal>
            </div>

            {/* RIGHT */}
            <div>
              <ScrollReveal direction="right">
                <p className="label-eyebrow mb-10">Proficiency</p>
                <div className="space-y-6">
                  {skills.map((skill, i) => (
                    <ScrollReveal
                      key={skill.name}
                      delay={0.06 * i}
                      direction="none"
                    >
                      <div className="mb-2 flex items-baseline justify-between">
                        <span className="tx-hi text-[13px] font-medium">
                          {skill.name}
                        </span>
                        <span className="mono tx-ghost text-[10px]">
                          {skill.level}
                        </span>
                      </div>
                      <div className="bg-sf-up h-[2px] overflow-hidden rounded-full">
                        <MotionDiv
                          className="h-full rounded-full bg-signature"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{
                            duration: 1.6,
                            delay: 0.15 + i * 0.07,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                        />
                      </div>
                    </ScrollReveal>
                  ))}
                </div>
              </ScrollReveal>

              <ScrollReveal delay={0.3} direction="right" className="mt-16">
                <p className="label-eyebrow mb-8">How I work</p>
                <div className="grid grid-cols-2 gap-3">
                  {principles.map(({ title, body }, i) => (
                    <ScrollReveal
                      key={title}
                      delay={0.32 + i * 0.07}
                      direction="scale"
                    >
                      <SpotlightCard className="card-surface h-full cursor-default">
                        <div className="p-4">
                          <h4 className="tx-hi mb-1.5 text-[13px] font-semibold">
                            {title}
                          </h4>
                          <p className="tx-faint text-[11px] leading-relaxed">
                            {body}
                          </p>
                        </div>
                      </SpotlightCard>
                    </ScrollReveal>
                  ))}
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>
      {/* Post List */}
      <section id="writing" className="sec-dk grid-bg py-32">
        <div className="mx-auto max-w-6xl px-6 md:px-10">
          <ScrollReveal>
            <p className="label-eyebrow mb-4">Writing</p>
            <h2 className="tx-hi mb-20 text-4xl font-bold tracking-tight md:text-5xl">
              Things I think about
            </h2>
          </ScrollReveal>

          <div>
            {posts.map((post, i) => (
              <ScrollReveal key={post.title} delay={i * 0.06}>
                <PostRow post={post} index={i} />
              </ScrollReveal>
            ))}
            <div className="border-lo border-t" />
          </div>
        </div>
      </section>
      {/* Contact Section */}
      <ContactSection />
    </main>
  );
}
