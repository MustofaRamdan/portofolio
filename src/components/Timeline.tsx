import { Award, Briefcase, GraduationCap, ShieldCheck } from "lucide-react";
import {
  certifications,
  educations,
  experiencesAndAchievements,
} from "@/data/portfolio";
import { MotionReveal } from "./MotionReveal";
import { SpotlightCard } from "./SpotlightCard";

export function Timeline() {
  return (
    <section id="experience" className="py-20 sm:py-24 border-b border-border">
      <MotionReveal>
        <p className="font-mono text-xs uppercase tracking-widest text-text-muted">
          Track Record
        </p>
        <h2 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-text">
          Experience, Education &amp; Achievements
        </h2>
      </MotionReveal>

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
        {/* Left Column: Experience & Achievements */}
        <div className="lg:col-span-7">
          <MotionReveal>
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-text-muted">
              <Briefcase className="h-3.5 w-3.5 text-text" aria-hidden="true" />
              <span>Pengalaman &amp; Prestasi</span>
            </div>
          </MotionReveal>

          <div className="mt-5 relative border-l border-border ml-2 pl-6 space-y-6">
            {experiencesAndAchievements.map((item, idx) => (
              <MotionReveal key={item.title} delay={idx * 0.05}>
                <div className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[29px] top-6 z-20 h-2.5 w-2.5 rounded-full border border-text bg-bg"
                  />
                  <SpotlightCard>
                    <div className="p-5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded border border-border bg-bg px-2 py-0.5 font-mono text-[11px] text-text-muted">
                          {item.badge === "Prestasi" && (
                            <Award
                              className="h-3 w-3 text-text"
                              aria-hidden="true"
                            />
                          )}
                          {item.badge}
                        </span>
                        <time className="font-mono text-xs text-text-muted">
                          {item.period}
                        </time>
                      </div>

                      <h3 className="mt-3 text-base sm:text-lg font-semibold text-text">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 text-sm text-text-muted">
                        {item.org}
                      </p>

                      <ul className="mt-4 space-y-2 border-t border-border pt-4 text-xs sm:text-sm text-text-muted leading-relaxed">
                        {item.highlights.map((bullet) => (
                          <li key={bullet} className="flex gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1 w-1 rounded-full bg-text/70 shrink-0"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </SpotlightCard>
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>

        {/* Right Column: Education & Certifications */}
        <div className="lg:col-span-5 space-y-8">
          <div>
            <MotionReveal>
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-text-muted">
                <GraduationCap
                  className="h-3.5 w-3.5 text-text"
                  aria-hidden="true"
                />
                <span>Pendidikan</span>
              </div>
            </MotionReveal>

            <div className="mt-5 relative border-l border-border ml-2 pl-6 space-y-5">
              {educations.map((edu, idx) => (
                <MotionReveal key={edu.degree} delay={idx * 0.05}>
                  <div className="relative">
                    {idx === 0 ? (
                      <span
                        aria-hidden="true"
                        className="absolute -left-[29px] top-6 z-20 flex h-2.5 w-2.5"
                      >
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-text opacity-60" />
                        <span className="relative inline-flex rounded-full h-2.5 w-2.5 border border-text bg-text" />
                      </span>
                    ) : (
                      <span
                        aria-hidden="true"
                        className="absolute -left-[29px] top-6 z-20 h-2.5 w-2.5 rounded-full border border-text bg-bg"
                      />
                    )}
                    <SpotlightCard>
                      <div className="p-5">
                        <time className="font-mono text-xs text-text-muted">
                          {edu.period}
                        </time>
                        <h3 className="mt-1.5 text-base font-semibold text-text">
                          {edu.degree}
                        </h3>
                        <p className="mt-0.5 text-sm text-text-muted">
                          {edu.school}
                        </p>
                        {edu.note && (
                          <p className="mt-2.5 text-xs text-text-muted leading-relaxed">
                            {edu.note}
                          </p>
                        )}
                      </div>
                    </SpotlightCard>
                  </div>
                </MotionReveal>
              ))}
            </div>
          </div>

          <div>
            <MotionReveal>
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-text-muted">
                <ShieldCheck
                  className="h-3.5 w-3.5 text-text"
                  aria-hidden="true"
                />
                <span>Sertifikasi</span>
              </div>
            </MotionReveal>

            <div className="mt-4 grid grid-cols-1 gap-3">
              {certifications.map((cert, idx) => (
                <MotionReveal key={cert.title} delay={idx * 0.05}>
                  <SpotlightCard>
                    <div className="px-4 py-3.5">
                      <h3 className="text-sm font-medium text-text">
                        {cert.title}
                      </h3>
                      <p className="mt-0.5 font-mono text-xs text-text-muted">
                        {cert.issuer}
                      </p>
                    </div>
                  </SpotlightCard>
                </MotionReveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
