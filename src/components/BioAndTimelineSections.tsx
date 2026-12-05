import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import type { PortfolioData } from '../types/portfolio';
import { EDITORIAL_EASE, EditorialReveal } from './EditorialMotion';
import { SectionHeader } from './SectionHeader';
import { TiltCard3D } from './TiltCard3D';

interface SectionProps {
  data: PortfolioData;
  indexNumber: string;
  heading: string;
}


export const AboutSection: React.FC<SectionProps> = ({ data, indexNumber, heading }) => {
  return (
    <section id="about" className="py-16 lg:py-24 bg-[#FFFCF7] border-b border-[#E3D9D0] text-[#342C30]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          indexLabel={indexNumber}
          eyebrow="About Me"
          title={heading}
          theme="light"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* Biography & Philosophy (7 cols) */}
          <EditorialReveal className="lg:col-span-7 space-y-6">
            <div className="space-y-5 max-w-prose">
              {data.about.biography.map((paragraph, idx) => (
                <p
                  key={idx}
                  className={`text-base text-[#342C30] leading-[1.8] ${
                    idx === 0
                      ? 'first-letter:font-serif first-letter:text-5xl first-letter:font-bold first-letter:text-[#482735] first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none'
                      : ''
                  }`}
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Teaching Philosophy Pull Quote */}
            <blockquote className="my-8 py-6 border-y border-[#E3D9D0]">
              <p className="text-xs uppercase tracking-[0.14em] text-[#C4A36A] font-semibold mb-3">
                Teaching Philosophy
              </p>
              <p className="font-serif italic text-xl sm:text-2xl text-[#482735] leading-relaxed">
                “{data.about.teachingPhilosophy}”
              </p>
            </blockquote>

            <div className="bg-[#F6F1E9] border border-[#E3D9D0] p-6 sm:p-7 transition-all duration-300 hover:border-[#C4A36A]/70 shadow-sm">
              <h3 className="font-serif text-lg font-bold text-[#482735]">
                Professional Mission
              </h3>
              <p className="mt-2 text-sm sm:text-base text-[#342C30] leading-relaxed">
                {data.about.mission}
              </p>
            </div>
          </EditorialReveal>

          {/* Expertise, Interests & Highlights (5 cols) */}
          <EditorialReveal delay={0.08} className="lg:col-span-5 space-y-8">
            <div className="border-t-2 border-[#482735] pt-5">
              <h3 className="font-serif text-lg font-bold text-[#482735] mb-4">
                Areas of Expertise
              </h3>
              <ul className="divide-y divide-[#E3D9D0]">
                {data.about.expertiseAreas.map((area) => (
                  <li key={area} className="py-2.5 text-sm text-[#342C30] flex items-baseline gap-3">
                    <span className="font-mono text-xs text-[#C4A36A] font-bold" aria-hidden="true">
                      —
                    </span>
                    <span className="text-[#342C30] font-medium">{area}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-[#E3D9D0] pt-5">
              <h3 className="font-serif text-lg font-bold text-[#482735] mb-3">
                Academic Interests
              </h3>
              <p className="text-sm text-[#342C30] leading-relaxed">
                {data.about.academicInterests.map((interest, idx) => (
                  <React.Fragment key={interest}>
                    {idx > 0 && <span className="mx-2 text-[#C4A36A]" aria-hidden="true">·</span>}
                    <span>{interest}</span>
                  </React.Fragment>
                ))}
              </p>
            </div>

            <div className="border-t border-[#E3D9D0] pt-5">
              <h3 className="font-serif text-lg font-bold text-[#482735] mb-4">
                Selected Academic Highlights
              </h3>
              <ul className="space-y-3">
                {data.about.highlights.map((highlight, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-[#342C30] leading-relaxed">
                    <span className="font-mono text-xs text-[#C4A36A] pt-0.5 tabular-nums shrink-0 font-bold">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          </EditorialReveal>
        </div>
      </div>
    </section>
  );
};

export const EducationSection: React.FC<SectionProps> = ({ data, indexNumber, heading }) => {
  return (
    <section id="education" className="py-16 lg:py-24 bg-[#F6F1E9] border-b border-[#E3D9D0] text-[#342C30]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          indexLabel={indexNumber}
          eyebrow="Academic Journey"
          title={heading}
          subtitle="Degrees, doctoral training, and professional academic credentials."
          theme="light"
        />

        <div className="relative pl-6 sm:pl-10 space-y-8">
          {/* Vertical hairline spine in Burgundy */}
          <div
            className="absolute left-2 sm:left-3.5 top-2 bottom-2 w-px bg-[#482735]/40"
            aria-hidden="true"
          />

          {data.education.map((edu, idx) => (
            <EditorialReveal key={edu.id} delay={idx * 0.06}>
              <TiltCard3D intensity={4}>
                <article className="relative bg-[#FFFCF7] border border-[#E3D9D0] p-6 sm:p-8 transition-all duration-300 hover:border-[#C4A36A]/85 shadow-sm">
                  {/* Timeline architectural node bullet */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-[28px] sm:-left-[42px] top-8 w-3.5 h-3.5 bg-[#FFFCF7] border-2 border-[#C4A36A]"
                  />

                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2">
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#482735]">
                      {edu.degree}
                    </h3>
                    <span className="font-mono text-sm font-bold text-[#C4A36A] tabular-nums shrink-0">
                      {edu.year}
                    </span>
                  </div>

                  <div className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm font-medium">
                    <span className="text-[#482735]">{edu.institution}</span>
                    <span aria-hidden="true" className="text-[#E3D9D0]">·</span>
                    <span className="text-[#81747A]">
                      Specialization: {edu.specialization}
                    </span>
                  </div>

                  {edu.achievements && (
                    <p className="mt-4 text-sm text-[#342C30] leading-relaxed">
                      {edu.achievements}
                    </p>
                  )}

                  {edu.certifications && edu.certifications.length > 0 && (
                    <div className="mt-4 pt-4 border-t border-[#E3D9D0] text-xs text-[#81747A]">
                      <span className="font-semibold text-[#482735] uppercase tracking-wider mr-2">
                        Certifications:
                      </span>
                      {edu.certifications.map((cert, cIdx) => (
                        <React.Fragment key={cert}>
                          {cIdx > 0 && <span className="mx-2 text-[#E3D9D0]" aria-hidden="true">·</span>}
                          <span className="text-[#342C30]">{cert}</span>
                        </React.Fragment>
                      ))}
                    </div>
                  )}
                </article>
              </TiltCard3D>
            </EditorialReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export const ExperienceSection: React.FC<SectionProps> = ({ data, indexNumber, heading }) => {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    if (data.experience[0]) {
      initial[data.experience[0].id] = true;
    }
    return initial;
  });

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="experience" className="py-16 lg:py-24 bg-[#FFFCF7] border-b border-[#E3D9D0] text-[#342C30]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          indexLabel={indexNumber}
          eyebrow="Career Progression"
          title={heading}
          subtitle="Academic appointments, institutional leadership roles, and faculty contributions."
          theme="light"
        />

        <div className="space-y-6">
          {data.experience.map((exp, idx) => {
            const isExpanded = Boolean(expandedIds[exp.id]);
            return (
              <EditorialReveal key={exp.id} delay={idx * 0.05}>
                <TiltCard3D intensity={4}>
                  <motion.article
                    className="border border-[#E3D9D0] bg-[#F6F1E9] hover:border-[#C4A36A]/85 transition-all duration-300 shadow-sm"
                  >
                    <div className="p-6 sm:p-8">
                      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                        <div>
                          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs uppercase tracking-[0.12em] font-semibold">
                            <span className="text-[#482735]">{exp.institution}</span>
                            <span aria-hidden="true" className="text-[#E3D9D0]">·</span>
                            <span className="text-[#81747A]">{exp.department}</span>
                            {exp.current && (
                              <>
                                <span aria-hidden="true" className="text-[#E3D9D0]">·</span>
                                <span className="text-[#C4A36A] font-bold">Current Appointment</span>
                              </>
                            )}
                          </div>

                          <h3 className="mt-2 font-serif text-xl sm:text-2xl font-bold text-[#482735]">
                            {exp.designation}
                          </h3>
                        </div>

                        <div className="flex items-center gap-4 shrink-0">
                          <span className="font-mono text-sm text-[#C4A36A] tabular-nums font-bold">
                            {exp.duration}
                          </span>
                          <button
                            type="button"
                            onClick={() => toggleExpand(exp.id)}
                            aria-expanded={isExpanded}
                            aria-label={`${isExpanded ? 'Collapse' : 'Expand'} details for ${exp.designation}`}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#482735] bg-[#FFFCF7] border border-[#482735]/40 hover:bg-[#F6F1E9] hover:border-[#482735] transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-xs"
                          >
                            <span>{isExpanded ? 'Hide Details' : 'View Responsibilities'}</span>
                            {isExpanded ? (
                              <ChevronUp className="w-3.5 h-3.5 text-[#C4A36A]" aria-hidden="true" />
                            ) : (
                              <ChevronDown className="w-3.5 h-3.5 text-[#C4A36A]" aria-hidden="true" />
                            )}
                          </button>
                        </div>
                      </div>

                      <AnimatePresence initial={false}>
                        {isExpanded && (
                          <motion.div
                            initial={{ opacity: 0, y: -6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
                            className="mt-6 pt-6 border-t border-[#E3D9D0] bg-[#FFFCF7] p-5 sm:p-6 grid grid-cols-1 md:grid-cols-2 gap-8"
                          >
                            <div>
                              <h4 className="text-xs uppercase tracking-[0.12em] font-bold text-[#482735] mb-3">
                                Academic & Operational Responsibilities
                              </h4>
                              <ul className="space-y-2.5">
                                {exp.responsibilities.map((item, rIdx) => (
                                  <li key={rIdx} className="text-sm text-[#342C30] leading-relaxed flex items-start gap-2.5">
                                    <span className="text-[#C4A36A] font-mono text-xs pt-0.5 font-bold" aria-hidden="true">
                                      —
                                    </span>
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            {exp.leadershipContributions.length > 0 && (
                              <div>
                                <h4 className="text-xs uppercase tracking-[0.12em] font-bold text-[#482735] mb-3">
                                  Leadership Contributions
                                </h4>
                                <ul className="space-y-2.5">
                                  {exp.leadershipContributions.map((item, lIdx) => (
                                    <li key={lIdx} className="text-sm text-[#342C30] leading-relaxed flex items-start gap-2.5">
                                      <span className="text-[#C4A36A] font-mono text-xs pt-0.5 font-bold" aria-hidden="true">
                                        +
                                      </span>
                                      <span>{item}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </motion.article>
                </TiltCard3D>
              </EditorialReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

