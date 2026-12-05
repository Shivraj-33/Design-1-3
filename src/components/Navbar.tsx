import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { FileText, Menu, X } from 'lucide-react';
import type { SectionConfig } from '../types/portfolio';
import { EDITORIAL_EASE } from './EditorialMotion';

interface NavbarProps {
  monogram: string;
  fullName: string;
  sections: SectionConfig[];
  activeSection: string;
  primaryColor: string;
  onDownloadCv: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  monogram,
  fullName,
  sections,
  activeSection,
  primaryColor,
  onDownloadCv,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const enabledSections = sections.filter((s) => s.enabled);
  const topNavSections = enabledSections.slice(0, 6);
  const hasContact = enabledSections.some((s) => s.id === 'contact');
  const displayNav =
    hasContact && !topNavSections.some((s) => s.id === 'contact')
      ? [...topNavSections.slice(0, 5), enabledSections.find((s) => s.id === 'contact')!]
      : topNavSections;

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F6F1E9]/95 backdrop-blur-md border-b border-[#E3D9D0] text-[#342C30] no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#top"
          className="flex items-center gap-3 whitespace-nowrap shrink-0 group"
          aria-label={`${fullName} home`}
        >
          <span
            className="w-8 h-8 flex items-center justify-center text-xs font-serif font-bold tracking-wider text-[#FFFCF7] bg-[#482735] border border-[#C4A36A]/60 transition-transform duration-200 group-hover:scale-105"
          >
            {monogram}
          </span>
          <span className="font-serif text-lg font-semibold text-[#482735] tracking-tight group-hover:text-[#2D1924] transition-colors">
            {fullName}
          </span>
        </a>

        {/* Zone 2: Primary Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#81747A]"
        >
          {displayNav.map((section) => {
            const isActive = activeSection === section.id;
            return (
              <a
                key={section.id}
                href={`#${section.id}`}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors ${
                  isActive
                    ? 'text-[#482735] font-semibold'
                    : 'text-[#81747A] hover:text-[#482735]'
                }`}
              >
                {section.navLabel}
                {isActive && (
                  <motion.span
                    layoutId="activeNavUnderline"
                    aria-hidden="true"
                    transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                    className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#C4A36A]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action (+ mobile menu trigger on small screens) */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onDownloadCv}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold tracking-wide text-[#FFFCF7] bg-[#482735] hover:bg-[#2D1924] transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer hover:-translate-y-0.5 active:translate-y-0 shadow-md shadow-[#482735]/15"
          >
            <FileText className="w-3.5 h-3.5 text-[#C4A36A]" aria-hidden="true" />
            <span>View CV</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 border border-[#E3D9D0] bg-[#FFFCF7] text-[#482735] hover:bg-[#F6F1E9] cursor-pointer transition-colors"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
            className="lg:hidden border-t border-[#E3D9D0] bg-[#FFFCF7] px-4 py-5 space-y-4"
          >
            <nav aria-label="Mobile navigation" className="grid grid-cols-2 gap-2">
              <a
                href="#top"
                onClick={handleLinkClick}
                className="px-3 py-2.5 text-sm font-medium text-[#342C30] hover:bg-[#F6F1E9] border border-transparent hover:border-[#E3D9D0] transition-colors"
              >
                Home
              </a>
              {enabledSections.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  onClick={handleLinkClick}
                  className={`px-3 py-2.5 text-sm font-medium transition-colors border ${
                    activeSection === section.id
                      ? 'text-[#482735] border-[#C4A36A] bg-[#F6F1E9] font-semibold'
                      : 'text-[#81747A] border-transparent hover:bg-[#F6F1E9] hover:text-[#342C30]'
                  }`}
                >
                  {section.navLabel}
                </a>
              ))}
            </nav>

            <div className="pt-3 border-t border-[#E3D9D0]">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onDownloadCv();
                }}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#FFFCF7] bg-[#482735] hover:bg-[#2D1924] cursor-pointer transition-colors"
              >
                <FileText className="w-3.5 h-3.5 text-[#C4A36A]" aria-hidden="true" />
                <span>View CV</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
