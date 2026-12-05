import React from 'react';
import { motion } from 'motion/react';
import type { PortfolioData } from '../types/portfolio';
import { EDITORIAL_EASE, EditorialReveal } from './EditorialMotion';
import { SectionHeader } from './SectionHeader';

interface SectionProps {
  data: PortfolioData;
  indexNumber: string;
  heading: string;
}

export const AchievementsSection: React.FC<SectionProps> = ({ data, indexNumber, heading }) => {
  return (
    <section id="achievements" className="py-16 lg:py-24 bg-white border-b border-[#E9E9E5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          indexLabel={indexNumber}
          eyebrow="Achievements & Awards"
          title={heading}
          subtitle="Academic distinctions, national fellowships, institutional commendations, and certifications."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.achievements.map((item, idx) => (
            <EditorialReveal key={item.id} delay={idx * 0.06}>
              <article className="h-full border border-[#E9E9E5] bg-[#F8F6F1]/40 p-6 sm:p-7 flex flex-col justify-between transition-all duration-200 hover:border-[#B69A65] hover:-translate-y-0.5 hover:shadow-sm">
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs font-medium text-[#244B70]">
                    <span className="uppercase tracking-wider">{item.category}</span>
                    <span className="font-mono text-[#B69A65] tabular-nums">{item.year}</span>
                  </div>
                  <h3 className="mt-3 font-serif text-xl font-semibold text-[#142B45] leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs font-medium text-[#244B70]">{item.issuer}</p>
                  <p className="mt-4 text-sm text-[#30343B] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </article>
            </EditorialReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export const LeadershipSection: React.FC<SectionProps> = ({ data, indexNumber, heading }) => {
  return (
    <section
      id="leadership"
      className="py-16 lg:py-24 text-[#F8F6F1] border-b border-[#244B70]/40"
      style={{ backgroundColor: data.primaryColor }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
          className="mb-12 max-w-3xl"
        >
          <div className="flex items-center gap-3 text-xs tracking-[0.14em] uppercase text-[#B69A65] font-medium mb-3">
            <span className="font-mono tabular-nums">{indexNumber}</span>
            <span aria-hidden="true" className="text-[#F8F6F1]/30">/</span>
            <span>Leadership & Administration</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#F8F6F1] leading-tight tracking-tight">
            {heading}
          </h2>
          <p className="mt-4 text-base text-[#F8F6F1]/80 leading-relaxed">
            {data.leadership.overview}
          </p>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1, ease: EDITORIAL_EASE }}
            className="mt-6 h-px w-16 bg-[#B69A65] origin-left"
            aria-hidden="true"
          />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Accreditation & NAAC/NBA Contributions */}
          <EditorialReveal className="lg:col-span-5 bg-white/[0.06] border border-[#F8F6F1]/15 p-6 sm:p-8">
            <h3 className="font-serif text-xl font-semibold text-[#F8F6F1] mb-4">
              Accreditation & Quality Assurance
            </h3>
            {data.leadership.accreditationContributions.length > 0 ? (
              <ul className="space-y-3.5">
                {data.leadership.accreditationContributions.map((item, idx) => (
                  <li key={idx} className="text-sm text-[#F8F6F1]/90 leading-relaxed flex items-start gap-3">
                    <span className="font-mono text-xs text-[#B69A65] pt-0.5 tabular-nums">
                      0{idx + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-[#F8F6F1]/75">
                Departmental coordination and peer mentorship initiatives.
              </p>
            )}
          </EditorialReveal>

          {/* Committees & Strategic Initiatives */}
          <EditorialReveal delay={0.08} className="lg:col-span-7 space-y-6">
            {data.leadership.committees.length > 0 && (
              <div className="bg-white/[0.04] border border-[#F8F6F1]/15 p-6 sm:p-8">
                <h3 className="font-serif text-xl font-semibold text-[#F8F6F1] mb-4">
                  Academic Committees & Governance Bodies
                </h3>
                <div className="divide-y divide-[#F8F6F1]/15">
                  {data.leadership.committees.map((com) => (
                    <div
                      key={com.id}
                      className="py-3.5 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1"
                    >
                      <div>
                        <span className="text-sm font-semibold text-[#F8F6F1]">{com.role}</span>
                        <span className="mx-2 text-[#B69A65]" aria-hidden="true">·</span>
                        <span className="text-sm text-[#F8F6F1]/85">{com.body}</span>
                      </div>
                      <span className="font-mono text-xs text-[#B69A65] tabular-nums shrink-0">
                        {com.period}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {data.leadership.strategicInitiatives.length > 0 && (
              <div
                className={`grid grid-cols-1 gap-4 ${
                  data.leadership.strategicInitiatives.length > 1 ? 'sm:grid-cols-2' : ''
                }`}
              >
                {data.leadership.strategicInitiatives.map((init) => (
                  <div
                    key={init.id}
                    className="bg-white/[0.04] border border-[#F8F6F1]/15 p-6 transition-colors duration-200 hover:border-[#B69A65]/60"
                  >
                    <span className="font-mono text-xs text-[#B69A65] tabular-nums">
                      {init.year}
                    </span>
                    <h4 className="mt-2 font-serif text-lg font-semibold text-[#F8F6F1]">
                      {init.title}
                    </h4>
                    <p className="mt-2 text-sm text-[#F8F6F1]/80 leading-relaxed">
                      {init.outcome}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </EditorialReveal>
        </div>
      </div>
    </section>
  );
};

export const ConferencesSection: React.FC<SectionProps> = ({ data, indexNumber, heading }) => {
  return (
    <section id="conferences" className="py-16 lg:py-24 bg-[#F8F6F1] border-b border-[#E9E9E5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          indexLabel={indexNumber}
          eyebrow="Conferences, Workshops & Events"
          title={heading}
          subtitle="International symposia, keynote lectures, faculty development programs, and collaborations."
        />

        <EditorialReveal>
          <div className="bg-white border border-[#E9E9E5] divide-y divide-[#E9E9E5]">
            {data.conferences.map((item) => (
              <div
                key={item.id}
                className="p-6 sm:px-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4 hover:bg-[#F8F6F1]/50 transition-colors duration-200"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-[#244B70]">
                    <span className="uppercase tracking-wider">{item.type}</span>
                    <span aria-hidden="true" className="text-[#B69A65]">·</span>
                    <span>{item.eventRole}</span>
                    <span aria-hidden="true" className="text-[#B69A65]">·</span>
                    <span className="text-[#30343B]/75">{item.location}</span>
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-[#142B45]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#30343B]/80">{item.organizer}</p>
                </div>

                <div className="font-mono text-sm font-medium text-[#142B45] tabular-nums shrink-0">
                  {item.year}
                </div>
              </div>
            ))}
          </div>
        </EditorialReveal>
      </div>
    </section>
  );
};
