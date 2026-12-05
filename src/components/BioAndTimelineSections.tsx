import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import type { PortfolioData } from '../types/portfolio';
import { EDITORIAL_EASE, EditorialReveal } from './EditorialMotion';
import { SectionHeader } from './SectionHeader';

interface SectionProps {
  data: PortfolioData;
  indexNumber: string;
  heading: string;
}

export const AboutSection: React.FC<SectionProps> = ({ data, indexNumber, heading }) => {
  return (
    <section id="about" className="py-16 lg:py-24 bg-white border-b border-[#E9E9E5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          indexLabel={indexNumber}
          eyebrow="About Me"
          title={heading}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* Biography & Philosophy (7 cols) */}
          <EditorialReveal className="lg:col-span-7 space-y-6">
            <div className="space-y-5 max-w-prose">
              {data.about.biography.map((paragraph, idx) => (
                <p
                  key={idx}
                  className={`text-base text-[#30343B] leading-[1.8] ${
                    idx === 0
                      ? 'first-letter:font-serif first-letter:text-5xl first-letter:font-semibold first-letter:text-[#142B45] first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none'
                      : ''
                  }`}
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Teaching Philosophy Pull Quote */}
            <blockquote className="my-8 py-6 border-y border-[#E9E9E5]">
              <p className="text-xs uppercase tracking-[0.14em] text-[#244B70] font-semibold mb-3">
                Teaching Philosophy
              </p>
              <p className="font-serif italic text-xl sm:text-2xl text-[#142B45] leading-relaxed">
                “{data.about.teachingPhilosophy}”
              </p>
            </blockquote>

            <div className="bg-[#F8F6F1] border border-[#E9E9E5] p-6 transition-colors duration-200 hover:border-[#B69A65]">
              <h3 className="font-serif text-lg font-semibold text-[#142B45]">
                Professional Mission
              </h3>
              <p className="mt-2 text-sm sm:text-base text-[#30343B] leading-relaxed">
                {data.about.mission}
              </p>
            </div>
          </EditorialReveal>

          {/* Expertise, Interests & Highlights (5 cols) */}
          <EditorialReveal delay={0.08} className="lg:col-span-5 space-y-8">
            <div className="border-t border-[#142B45] pt-5">
              <h3 className="font-serif text-lg font-semibold text-[#142B45] mb-4">
                Areas of Expertise
              </h3>
              <ul className="divide-y divide-[#E9E9E5]">
                {data.about.expertiseAreas.map((area) => (
                  <li key={area} className="py-2.5 text-sm text-[#30343B] flex items-baseline gap-3">
                    <span className="font-mono text-xs text-[#B69A65]" aria-hidden="true">
                      —
                    </span>
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-[#E9E9E5] pt-5">
              <h3 className="font-serif text-lg font-semibold text-[#142B45] mb-3">
                Academic Interests
              </h3>
              <p className="text-sm text-[#30343B]/90 leading-relaxed">
                {data.about.academicInterests.map((interest, idx) => (
                  <React.Fragment key={interest}>
                    {idx > 0 && <span className="mx-2 text-[#B69A65]" aria-hidden="true">·</span>}
                    <span>{interest}</span>
                  </React.Fragment>
                ))}
              </p>
            </div>

            <div className="border-t border-[#E9E9E5] pt-5">
              <h3 className="font-serif text-lg font-semibold text-[#142B45] mb-4">
                Selected Academic Highlights
              </h3>
              <ul className="space-y-3">
                {data.about.highlights.map((highlight, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-[#30343B] leading-relaxed">
                    <span className="font-mono text-xs text-[#B69A65] pt-0.5 tabular-nums shrink-0">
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
    <section id="education" className="py-16 lg:py-24 bg-[#F8F6F1] border-b border-[#E9E9E5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          indexLabel={indexNumber}
          eyebrow="Academic Journey"
          title={heading}
          subtitle="Degrees, doctoral training, and professional academic credentials."
        />

        <div className="relative pl-6 sm:pl-10 space-y-8">
          {/* Vertical hairline spine */}
          <div
            className="absolute left-2 sm:left-3.5 top-2 bottom-2 w-px bg-[#E9E9E5]"
            aria-hidden="true"
          />

          {data.education.map((edu, idx) => (
            <EditorialReveal key={edu.id} delay={idx * 0.06}>
              <article className="relative bg-white border border-[#E9E9E5] p-6 sm:p-8 transition-all duration-200 hover:border-[#B69A65] hover:-translate-y-0.5 hover:shadow-sm">
                {/* Timeline architectural node */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[22px] sm:-left-[34px] top-8 w-3 h-3 bg-[#F8F6F1] border-2 border-[#B69A65]"
                />

                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2">
                  <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#142B45]">
                    {edu.degree}
                  </h3>
                  <span className="font-mono text-sm font-medium text-[#244B70] tabular-nums shrink-0">
                    {edu.year}
                  </span>
                </div>

                <div className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-[#244B70] font-medium">
                  <span>{edu.institution}</span>
                  <span aria-hidden="true" className="text-[#B69A65]">·</span>
                  <span className="text-[#30343B]/80 font-normal">
                    Specialization: {edu.specialization}
                  </span>
                </div>

                {edu.achievements && (
                  <p className="mt-4 text-sm text-[#30343B] leading-relaxed">
                    {edu.achievements}
                  </p>
                )}

                {edu.certifications && edu.certifications.length > 0 && (
                  <div className="mt-4 pt-4 border-t border-[#E9E9E5] text-xs text-[#30343B]/80">
                    <span className="font-semibold text-[#142B45] uppercase tracking-wider mr-2">
                      Certifications:
                    </span>
                    {edu.certifications.map((cert, cIdx) => (
                      <React.Fragment key={cert}>
                        {cIdx > 0 && <span className="mx-2 text-[#B69A65]" aria-hidden="true">·</span>}
                        <span>{cert}</span>
                      </React.Fragment>
                    ))}
                  </div>
                )}
              </article>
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
    <section id="experience" className="py-16 lg:py-24 bg-white border-b border-[#E9E9E5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          indexLabel={indexNumber}
          eyebrow="Career Progression"
          title={heading}
          subtitle="Academic appointments, institutional leadership roles, and faculty contributions."
        />

        <div className="space-y-6">
          {data.experience.map((exp, idx) => {
            const isExpanded = Boolean(expandedIds[exp.id]);
            return (
              <EditorialReveal key={exp.id} delay={idx * 0.05}>
                <article className="border border-[#E9E9E5] bg-[#F8F6F1]/40 transition-all duration-200 hover:border-[#244B70]/45 hover:bg-[#F8F6F1]/70">
                  <div className="p-6 sm:p-8">
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs uppercase tracking-[0.12em] text-[#244B70] font-semibold">
                          <span>{exp.institution}</span>
                          <span aria-hidden="true" className="text-[#B69A65]">·</span>
                          <span>{exp.department}</span>
                          {exp.current && (
                            <>
                              <span aria-hidden="true" className="text-[#B69A65]">·</span>
                              <span className="text-[#142B45]">Current Appointment</span>
                            </>
                          )}
                        </div>

                        <h3 className="mt-2 font-serif text-xl sm:text-2xl font-semibold text-[#142B45]">
                          {exp.designation}
                        </h3>
                      </div>

                      <div className="flex items-center gap-4 shrink-0">
                        <span className="font-mono text-sm text-[#30343B] tabular-nums">
                          {exp.duration}
                        </span>
                        <button
                          type="button"
                          onClick={() => toggleExpand(exp.id)}
                          aria-expanded={isExpanded}
                          aria-label={`${isExpanded ? 'Collapse' : 'Expand'} details for ${exp.designation}`}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#142B45] bg-white border border-[#E9E9E5] hover:border-[#142B45] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <span>{isExpanded ? 'Hide Details' : 'View Responsibilities'}</span>
                          {isExpanded ? (
                            <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                          ) : (
                            <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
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
                          className="mt-6 pt-6 border-t border-[#E9E9E5] grid grid-cols-1 md:grid-cols-2 gap-8"
                        >
                          <div>
                            <h4 className="text-xs uppercase tracking-[0.12em] font-semibold text-[#244B70] mb-3">
                              Academic & Operational Responsibilities
                            </h4>
                            <ul className="space-y-2.5">
                              {exp.responsibilities.map((item, rIdx) => (
                                <li key={rIdx} className="text-sm text-[#30343B] leading-relaxed flex items-start gap-2.5">
                                  <span className="text-[#B69A65] font-mono text-xs pt-0.5" aria-hidden="true">
                                    —
                                  </span>
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {exp.leadershipContributions.length > 0 && (
                            <div>
                              <h4 className="text-xs uppercase tracking-[0.12em] font-semibold text-[#244B70] mb-3">
                                Leadership Contributions
                              </h4>
                              <ul className="space-y-2.5">
                                {exp.leadershipContributions.map((item, lIdx) => (
                                  <li key={lIdx} className="text-sm text-[#30343B] leading-relaxed flex items-start gap-2.5">
                                    <span className="text-[#142B45] font-mono text-xs pt-0.5" aria-hidden="true">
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
                </article>
              </EditorialReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
