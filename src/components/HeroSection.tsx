import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight, ExternalLink, FileText, User } from 'lucide-react';
import type { PortfolioData } from '../types/portfolio';
import { EDITORIAL_EASE } from './EditorialMotion';
import { TiltCard3D } from './TiltCard3D';
import { CountUpNumber } from './CountUpNumber';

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
    <div id="top">
      {/* Hero Section: Warm Ivory Editorial Canvas */}
      <section className="bg-[#F6F1E9] text-[#342C30] border-b border-[#E3D9D0] relative overflow-hidden">
        {/* Subtle decorative champagne ambient gradient */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[380px] bg-[#C4A36A]/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 lg:pt-16 lg:pb-16 relative z-10">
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
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-semibold tracking-[0.14em] uppercase text-[#C4A36A]">
                  <span>{data.institution}</span>
                  <span aria-hidden="true" className="text-[#81747A]/40">·</span>
                  <span className="text-[#81747A]">{data.department}</span>
                </div>

                <h1
                  className="mt-3 font-serif font-bold text-[#482735] tracking-tight leading-[1.08]"
                  style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)' }}
                >
                  {data.fullName}
                </h1>

                <p className="mt-2.5 font-serif italic text-xl sm:text-2xl text-[#482735]/90">
                  {data.designation}
                </p>

                <p className="mt-1.5 text-xs sm:text-sm text-[#81747A]">
                  {data.institutionalSubtext}
                </p>

                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.5, delay: 0.12, ease: EDITORIAL_EASE }}
                  className="mt-5 h-px w-24 bg-[#C4A36A] origin-left"
                  aria-hidden="true"
                />

                <p className="mt-5 text-base sm:text-[17px] text-[#342C30] leading-relaxed max-w-2xl">
                  {data.shortIntro}
                </p>

                <div className="mt-4 text-sm text-[#342C30]">
                  <span className="font-semibold text-[#482735]">Academic Specialization: </span>
                  <span className="text-[#81747A] font-medium">{data.specialization}</span>
                </div>
              </div>

              <div className="pt-6 border-t border-[#E3D9D0] space-y-4">
                {/* Primary & Secondary Actions */}
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href="#about"
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#FFFCF7] bg-[#482735] hover:bg-[#2D1924] transition-all duration-200 whitespace-nowrap shrink-0 hover:-translate-y-0.5 active:translate-y-0 shadow-lg shadow-[#482735]/15"
                  >
                    <span>Explore Profile</span>
                    <ArrowDownRight className="w-4 h-4 text-[#C4A36A]" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={onDownloadCv}
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#482735] bg-[#FFFCF7] border border-[#482735] hover:bg-[#F6F1E9] hover:border-[#2D1924] transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer hover:-translate-y-0.5 active:translate-y-0 shadow-sm"
                  >
                    <FileText className="w-4 h-4 text-[#C4A36A]" aria-hidden="true" />
                    <span>View CV</span>
                  </button>
                </div>

                {/* Scholarly Profile Links */}
                {profileLinks.length > 0 && (
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-medium text-[#81747A]">
                    <span className="text-[#81747A]/75">Academic Profiles:</span>
                    {profileLinks.map((link, idx) => (
                      <React.Fragment key={link.label}>
                        {idx > 0 && (
                          <span aria-hidden="true" className="text-[#E3D9D0]">·</span>
                        )}
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 hover:text-[#482735] hover:underline underline-offset-4 transition-colors"
                        >
                          <span>{link.label}</span>
                          <ExternalLink className="w-3 h-3 opacity-60" aria-hidden="true" />
                        </a>
                      </React.Fragment>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>

            {/* Right Editorial Portrait Container with Ivory Frame */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08, ease: EDITORIAL_EASE }}
              className="lg:col-span-5 flex flex-col"
            >
              <TiltCard3D intensity={5} className="w-full max-w-[420px] mx-auto lg:ml-auto">
                <div className="group relative w-full bg-[#FFFCF7] border border-[#E3D9D0] p-3 flex flex-col shadow-xl">
                  <div className="relative w-full aspect-[4/5] max-h-[460px] overflow-hidden bg-[#F6F1E9] border border-[#E3D9D0]/50">
                    {!imgError && data.portraitUrl ? (
                      <img
                        src={data.portraitUrl}
                        alt={`${data.fullName}, ${data.designation}`}
                        referrerPolicy="no-referrer"
                        onError={() => setImgError(true)}
                        className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <div
                        className="w-full h-full min-h-[340px] flex flex-col items-center justify-center p-8 text-center text-[#482735]"
                        style={{ backgroundColor: '#F6F1E9' }}
                      >
                        <User className="w-12 h-12 mb-3 text-[#C4A36A]" aria-hidden="true" />
                        <p className="font-serif text-2xl font-bold">{data.fullName}</p>
                        <p className="mt-1 text-xs uppercase tracking-widest text-[#81747A]">
                          {data.institution}
                        </p>
                      </div>
                    )}
                  </div>
                  <div className="pt-3 pb-1 px-1 flex items-center justify-between gap-4 text-xs text-[#81747A]">
                    <span className="font-serif italic truncate text-[#482735] font-medium">
                      {data.fullName} — {data.roleTitle}
                    </span>
                    <span className="font-mono text-[11px] text-[#C4A36A] shrink-0 font-bold">
                      {data.monogram}
                    </span>
                  </div>
                </div>
              </TiltCard3D>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Feature Section: Academic Metrics Strip on Black Cherry */}
      <section className="bg-[#2D1924] text-[#FFFCF7] border-b border-[#482735] py-10 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {data.keyMetrics.map((metric, idx) => (
              <TiltCard3D key={metric.label} intensity={4}>
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: 0.08 + idx * 0.05, ease: EDITORIAL_EASE }}
                  className="h-full p-5 sm:p-6 bg-[#3B202C]/70 border border-[#482735] hover:border-[#C4A36A]/60 transition-all duration-300 shadow-lg group"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C4A36A]">
                    {metric.label}
                  </p>
                  <p className="mt-2 font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#FFFCF7] tracking-tight">
                    <CountUpNumber value={metric.value} delay={0.12 + idx * 0.1} />
                  </p>
                  <p className="mt-1.5 text-xs text-[#B88C96] leading-relaxed">{metric.detail}</p>
                </motion.div>
              </TiltCard3D>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

