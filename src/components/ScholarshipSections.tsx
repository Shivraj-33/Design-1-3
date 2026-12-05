import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown, ChevronUp, ExternalLink, Search } from 'lucide-react';
import type { PortfolioData, PublicationType } from '../types/portfolio';
import { filterPublications, getPublicationCounts } from '../utils/portfolioLogic';
import { EDITORIAL_EASE, EditorialReveal } from './EditorialMotion';
import { SectionHeader } from './SectionHeader';
import { CountUpNumber } from './CountUpNumber';
import { TiltCard3D } from './TiltCard3D';

interface SectionProps {
  data: PortfolioData;
  indexNumber: string;
  heading: string;
}

export const ResearchSection: React.FC<SectionProps> = ({ data, indexNumber, heading }) => {
  return (
    <section id="research" className="py-16 lg:py-24 bg-[#482735] border-b border-[#2D1924] text-[#FFFCF7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          indexLabel={indexNumber}
          eyebrow="Research & Specialization"
          title={heading}
          subtitle={data.research.overview}
          theme="dark"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left: Domains & Ongoing Focus */}
          <EditorialReveal className="lg:col-span-5 space-y-8">
            <div className="bg-[#2D1924] border border-[#5A3243] p-6 sm:p-7 shadow-sm">
              <h3 className="font-serif text-lg font-semibold text-[#FFFCF7] mb-4">
                Primary Research Domains
              </h3>
              <ul className="divide-y divide-[#5A3243]">
                {data.research.domains.map((domain, idx) => (
                  <li key={domain} className="py-3 flex items-baseline gap-3 text-sm text-[#F6F1E9]">
                    <span className="font-mono text-xs text-[#C4A36A] tabular-nums font-semibold">
                      0{idx + 1}
                    </span>
                    <span className="font-medium text-[#FFFCF7]">{domain}</span>
                  </li>
                ))}
              </ul>
            </div>

            {data.research.ongoingFocus.length > 0 && (
              <div className="bg-[#2D1924] border border-[#5A3243] p-6 sm:p-7 shadow-sm">
                <h3 className="font-serif text-lg font-semibold text-[#FFFCF7] mb-3">
                  Ongoing Inquiries
                </h3>
                <ul className="space-y-3">
                  {data.research.ongoingFocus.map((item, idx) => (
                    <li key={idx} className="text-sm text-[#F6F1E9] leading-relaxed flex items-start gap-2.5">
                      <span className="text-[#C4A36A] font-mono text-xs pt-0.5" aria-hidden="true">
                        —
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {data.research.labContributions.length > 0 && (
              <div className="border-t border-[#5A3243] pt-5">
                <h3 className="font-serif text-lg font-semibold text-[#FFFCF7] mb-3">
                  Laboratory & Institutional Infrastructure
                </h3>
                <ul className="space-y-2.5">
                  {data.research.labContributions.map((item, idx) => (
                    <li key={idx} className="text-sm text-[#E3D9D0] leading-relaxed">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </EditorialReveal>

          {/* Right: Research Projects */}
          <div className="lg:col-span-7 space-y-5">
            <h3 className="text-xs uppercase tracking-[0.14em] font-semibold text-[#C4A36A]">
              Funded Research Projects & Initiatives
            </h3>

            {data.research.projects.length > 0 ? (
              data.research.projects.map((project, idx) => (
                <EditorialReveal key={project.id} delay={idx * 0.06}>
                  <TiltCard3D intensity={4}>
                    <article className="bg-[#2D1924] border border-[#5A3243] p-6 sm:p-8 transition-all duration-300 hover:border-[#C4A36A] shadow-sm">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#E3D9D0] font-medium">
                        <span className="text-[#C4A36A]">
                          {project.role} · {project.fundingOrBody}
                        </span>
                        <span className="font-mono text-[#E3D9D0] tabular-nums">
                          {project.period}
                        </span>
                      </div>

                      <h4 className="mt-2 font-serif text-xl font-semibold text-[#FFFCF7]">
                        {project.title}
                      </h4>

                      <p className="mt-3 text-sm text-[#F6F1E9]/90 leading-relaxed">
                        {project.summary}
                      </p>
                    </article>
                  </TiltCard3D>
                </EditorialReveal>
              ))
            ) : (
              <div className="bg-[#2D1924] border border-[#5A3243] p-8 text-sm text-[#E3D9D0]">
                Institutional research initiatives are documented in the Governance and Publications sections.
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

const PUB_TYPE_LABELS: { id: PublicationType | 'all'; label: string }[] = [
  { id: 'all', label: 'All Works' },
  { id: 'journal', label: 'Journal Articles' },
  { id: 'book', label: 'Books & Chapters' },
  { id: 'conference', label: 'Conference Papers' },
  { id: 'article', label: 'Policy & Articles' },
];

export const PublicationsSection: React.FC<SectionProps> = ({ data, indexNumber, heading }) => {
  const [selectedType, setSelectedType] = useState<PublicationType | 'all'>('all');
  const [query, setQuery] = useState('');
  const [expandedPubs, setExpandedPubs] = useState<Record<string, boolean>>({});

  const counts = useMemo(() => getPublicationCounts(data.publications), [data.publications]);
  const filtered = useMemo(
    () => filterPublications(data.publications, { type: selectedType, query }),
    [data.publications, selectedType, query]
  );

  const toggleAbstract = (id: string) => {
    setExpandedPubs((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="publications" className="py-16 lg:py-24 bg-[#F6F1E9] border-b border-[#E3D9D0] text-[#342C30]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          indexLabel={indexNumber}
          eyebrow="Publications & Research Papers"
          title={heading}
          subtitle="Peer-reviewed journals, monographs, conference proceedings, and educational essays."
          theme="light"
        />

        {/* Filter Bar + Search */}
        <div className="mb-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pb-6 border-b border-[#E3D9D0]">
          <div
            role="tablist"
            aria-label="Filter publications by category"
            className="flex flex-wrap items-center gap-1.5 bg-[#FFFCF7] p-1.5 border border-[#E3D9D0] shadow-sm"
          >
            {PUB_TYPE_LABELS.map((tab) => {
              const isSelected = selectedType === tab.id;
              const count = counts[tab.id];
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setSelectedType(tab.id)}
                  className={`relative px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                    isSelected
                      ? 'text-[#FFFCF7] font-semibold'
                      : 'text-[#81747A] hover:text-[#342C30] hover:bg-[#F6F1E9]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="pubFilterTab"
                      transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
                      className="absolute inset-0 bg-[#482735]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">
                    {tab.label} ({count})
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-80">
            <label htmlFor="publication-search" className="sr-only">
              Search publications by title, venue, or keyword
            </label>
            <Search
              className="w-4 h-4 text-[#C4A36A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="publication-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search title, venue, or year..."
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-[#FFFCF7] border border-[#E3D9D0] text-[#342C30] placeholder:text-[#81747A]/70 focus:bg-white focus:border-[#482735] outline-none transition-colors shadow-sm"
            />
          </div>
        </div>

        {/* Publications List */}
        {filtered.length > 0 ? (
          <div className="space-y-4">
            {filtered.map((pub, idx) => {
              const isExpanded = Boolean(expandedPubs[pub.id]);
              return (
                <EditorialReveal key={pub.id} delay={idx * 0.04}>
                  <TiltCard3D intensity={3}>
                    <motion.article
                      layout="position"
                      transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                      className="py-6 sm:py-7 px-5 sm:px-6 bg-[#FFFCF7] border border-[#E3D9D0] hover:border-[#C4A36A] transition-all duration-300 shadow-sm"
                    >
                      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                        <div className="space-y-2 max-w-4xl">
                          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#81747A] font-medium">
                            <span className="font-mono tabular-nums text-[#C4A36A] font-semibold">
                              {pub.year}
                            </span>
                            <span aria-hidden="true" className="text-[#E3D9D0]">·</span>
                            <span className="uppercase tracking-wider text-[#482735] font-semibold">{pub.type}</span>
                            <span aria-hidden="true" className="text-[#E3D9D0]">·</span>
                            <span className="text-[#81747A]">{pub.venue}</span>
                            {pub.volumeIssue && (
                              <>
                                <span aria-hidden="true" className="text-[#E3D9D0]">·</span>
                                <span className="text-[#81747A]/80">{pub.volumeIssue}</span>
                              </>
                            )}
                          </div>

                          <h3 className="font-serif text-xl font-semibold text-[#482735] leading-snug">
                            {pub.title}
                          </h3>

                          <p className="text-sm text-[#342C30]">{pub.authors}</p>
                        </div>

                        <div className="flex items-center gap-3 shrink-0">
                          {typeof pub.citations === 'number' && (
                            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-mono font-medium text-[#482735] bg-[#C4A36A]/15 border border-[#C4A36A]/35">
                              <CountUpNumber value={pub.citations} duration={1.2} delay={0.05 * idx} />
                              <span>citations</span>
                            </div>
                          )}

                          <button
                            type="button"
                            onClick={() => toggleAbstract(pub.id)}
                            aria-expanded={isExpanded}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#482735] bg-[#F6F1E9] border border-[#E3D9D0] hover:border-[#C4A36A] hover:text-[#2D1924] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            <span>{isExpanded ? 'Hide Abstract' : 'Abstract & DOI'}</span>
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
                            className="mt-4 pt-4 border-t border-[#E3D9D0] bg-[#F6F1E9] p-5 space-y-3"
                          >
                            <p className="text-sm text-[#342C30] leading-relaxed">
                              {pub.abstract}
                            </p>
                            <div className="flex flex-wrap items-center gap-4 text-xs">
                              {pub.doi && (
                                <span className="font-mono text-[#81747A]">
                                  DOI: <span className="text-[#482735] font-semibold">{pub.doi}</span>
                                </span>
                              )}
                              {pub.url && (
                                <a
                                  href={pub.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 font-semibold text-[#482735] hover:text-[#2D1924] hover:underline underline-offset-4"
                                >
                                  <span>View Publisher Record</span>
                                  <ExternalLink className="w-3 h-3 text-[#C4A36A]" aria-hidden="true" />
                                </a>
                              )}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.article>
                  </TiltCard3D>
                </EditorialReveal>
              );
            })}
          </div>
        ) : (
          <div className="py-12 px-6 bg-[#FFFCF7] border border-[#E3D9D0] text-center shadow-sm">
            <p className="font-serif text-lg text-[#342C30]">
              No publications match your current filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedType('all');
                setQuery('');
              }}
              className="mt-4 px-4 py-2 text-xs font-semibold text-[#FFFCF7] bg-[#482735] hover:bg-[#2D1924] cursor-pointer transition-colors"
            >
              Reset Publication Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export const TeachingSection: React.FC<SectionProps> = ({ data, indexNumber, heading }) => {
  return (
    <section id="teaching" className="py-16 lg:py-24 bg-[#FFFCF7] border-b border-[#E3D9D0] text-[#342C30]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          indexLabel={indexNumber}
          eyebrow="Teaching & Mentorship"
          title={heading}
          subtitle={data.teaching.methodology}
          theme="light"
        />

        {/* Courses Handled */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.teaching.courses.map((course, idx) => (
            <EditorialReveal key={course.id} delay={idx * 0.06}>
              <TiltCard3D intensity={4}>
                <article className="h-full bg-[#F6F1E9] border border-[#E3D9D0] p-6 flex flex-col justify-between transition-all duration-300 hover:border-[#C4A36A] shadow-sm">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs font-medium text-[#81747A]">
                      <span className="font-mono text-[#C4A36A] font-semibold">{course.code}</span>
                      <span>{course.level}</span>
                    </div>
                    <h3 className="mt-3 font-serif text-xl font-semibold text-[#482735]">
                      {course.title}
                    </h3>
                    <p className="mt-3 text-sm text-[#342C30] leading-relaxed">
                      {course.summary}
                    </p>
                  </div>
                </article>
              </TiltCard3D>
            </EditorialReveal>
          ))}
        </div>

        {/* Mentorship, Workshops & Curriculum Development */}
        <EditorialReveal delay={0.1}>
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6 bg-[#F6F1E9] border border-[#E3D9D0] divide-y lg:divide-y-0 lg:divide-x divide-[#E3D9D0]">
            <div className="p-6 sm:p-7">
              <h3 className="font-serif text-lg font-semibold text-[#482735]">
                Student Mentorship
              </h3>
              <p className="mt-3 text-sm text-[#342C30] leading-relaxed">
                {data.teaching.mentorshipSummary}
              </p>
            </div>

            <div className="p-6 sm:p-7">
              <h3 className="font-serif text-lg font-semibold text-[#482735]">
                Workshops & Training
              </h3>
              <ul className="mt-3 space-y-2">
                {data.teaching.workshopsAndTraining.map((item, idx) => (
                  <li key={idx} className="text-sm text-[#342C30] leading-relaxed flex items-start gap-2">
                    <span className="text-[#C4A36A] font-mono text-xs pt-0.5" aria-hidden="true">—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6 sm:p-7">
              <h3 className="font-serif text-lg font-semibold text-[#482735]">
                Curriculum Development
              </h3>
              <ul className="mt-3 space-y-2">
                {data.teaching.curriculumDevelopment.map((item, idx) => (
                  <li key={idx} className="text-sm text-[#342C30] leading-relaxed flex items-start gap-2">
                    <span className="text-[#C4A36A] font-mono text-xs pt-0.5" aria-hidden="true">—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </EditorialReveal>
      </div>
    </section>
  );
};


