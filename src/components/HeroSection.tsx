import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight, ExternalLink, FileText, User } from 'lucide-react';
import type { PortfolioData } from '../types/portfolio';
import { EDITORIAL_EASE } from './EditorialMotion';

interface HeroSectionProps {
  data: PortfolioData;
  onDownloadCv: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  data,
  onDownloadCv,
}) => {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [data.portraitUrl]);

  const profileLinks = [
    data.contact.googleScholar && { label: 'Google Scholar', href: data.contact.googleScholar },
    data.contact.orcid && { label: 'ORCID', href: data.contact.orcid },
    data.contact.researchGate && { label: 'ResearchGate', href: data.contact.researchGate },
    data.contact.linkedin && { label: 'LinkedIn', href: data.contact.linkedin },
  ].filter(Boolean) as { label: string; href: string }[];

  return (
    <section id="top" className="bg-[#F8F6F1] border-b border-[#E9E9E5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-10 lg:pt-12 lg:pb-12">
        {/* Two-column editorial split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Typographic Column */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
            className="lg:col-span-7 flex flex-col justify-center space-y-6"
          >
            <div>
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium tracking-[0.12em] uppercase text-[#244B70]">
                <span>{data.institution}</span>
                <span aria-hidden="true" className="text-[#B69A65]">·</span>
                <span>{data.department}</span>
              </div>

              <h1
                className="mt-3 font-serif font-semibold text-[#142B45] tracking-tight leading-[1.08]"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)' }}
              >
                {data.fullName}
              </h1>

              <p className="mt-2.5 font-serif italic text-xl sm:text-2xl text-[#244B70]">
                {data.designation}
              </p>

              <p className="mt-1.5 text-xs sm:text-sm text-[#30343B]/75">
                {data.institutionalSubtext}
              </p>

              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.5, delay: 0.12, ease: EDITORIAL_EASE }}
                className="mt-5 h-px w-20 bg-[#B69A65] origin-left"
                aria-hidden="true"
              />

              <p className="mt-5 text-base sm:text-[17px] text-[#30343B] leading-relaxed max-w-2xl">
                {data.shortIntro}
              </p>

              <div className="mt-4 text-sm text-[#30343B]/90">
                <span className="font-semibold text-[#142B45]">Academic Specialization: </span>
                <span>{data.specialization}</span>
              </div>
            </div>

            <div className="pt-5 border-t border-[#E9E9E5] space-y-4">
              {/* Primary & Secondary Actions */}
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#about"
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#F8F6F1] transition-all duration-200 whitespace-nowrap shrink-0 hover:opacity-90 hover:-translate-y-0.5 active:translate-y-0"
                  style={{ backgroundColor: data.primaryColor }}
                >
                  <span>Explore Profile</span>
                  <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={onDownloadCv}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#142B45] bg-white border border-[#142B45]/25 hover:border-[#142B45] transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer hover:-translate-y-0.5 active:translate-y-0"
                >
                  <FileText className="w-4 h-4" aria-hidden="true" />
                  <span>View CV</span>
                </button>
              </div>

              {/* Scholarly Profile Links (unboxed clean text with separators) */}
              {profileLinks.length > 0 && (
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-medium text-[#244B70]">
                  <span className="text-[#30343B]/65">Academic Profiles:</span>
                  {profileLinks.map((link, idx) => (
                    <React.Fragment key={link.label}>
                      {idx > 0 && (
                        <span aria-hidden="true" className="text-[#E9E9E5]">·</span>
                      )}
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 hover:text-[#142B45] hover:underline underline-offset-4 transition-colors"
                      >
                        <span>{link.label}</span>
                        <ExternalLink className="w-3 h-3 opacity-70" aria-hidden="true" />
                      </a>
                    </React.Fragment>
                  ))}
                </div>
              )}
            </div>
          </motion.div>

          {/* Right Editorial Portrait Container */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: EDITORIAL_EASE }}
            className="lg:col-span-5 flex flex-col"
          >
            <div className="group relative w-full max-w-[420px] mx-auto lg:ml-auto bg-white border border-[#E9E9E5] p-3 flex flex-col transition-shadow duration-300 hover:shadow-md">
              <div className="relative w-full aspect-[4/5] max-h-[460px] overflow-hidden bg-[#E9E9E5]">
                {!imgError && data.portraitUrl ? (
                  <img
                    src={data.portraitUrl}
                    alt={`${data.fullName}, ${data.designation}`}
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                ) : (
                  <div
                    className="w-full h-full min-h-[340px] flex flex-col items-center justify-center p-8 text-center text-[#F8F6F1]"
                    style={{ backgroundColor: data.primaryColor }}
                  >
                    <User className="w-12 h-12 mb-3 text-[#B69A65]" aria-hidden="true" />
                    <p className="font-serif text-2xl font-semibold">{data.fullName}</p>
                    <p className="mt-1 text-xs uppercase tracking-widest opacity-80">
                      {data.institution}
                    </p>
                  </div>
                )}
              </div>
              <div className="pt-3 pb-1 px-1 flex items-center justify-between gap-4 text-xs text-[#30343B]/75">
                <span className="font-serif italic truncate">
                  {data.fullName} — {data.roleTitle}
                </span>
                <span className="font-mono text-[11px] text-[#B69A65] shrink-0">
                  {data.monogram}
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Academic Credentials & Metrics Strip */}
        <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 bg-white border border-[#E9E9E5] divide-y sm:divide-y-0 sm:divide-x divide-[#E9E9E5]">
          {data.keyMetrics.map((metric, idx) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.1 + idx * 0.05, ease: EDITORIAL_EASE }}
              className="p-4 sm:p-5 hover:bg-[#F8F6F1]/50 transition-colors"
            >
              <p className="text-xs font-medium uppercase tracking-[0.1em] text-[#244B70]">
                {metric.label}
              </p>
              <p className="mt-1.5 font-serif text-2xl sm:text-3xl font-semibold text-[#142B45] tabular-nums">
                {metric.value}
              </p>
              <p className="mt-1 text-xs text-[#30343B]/75">{metric.detail}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
