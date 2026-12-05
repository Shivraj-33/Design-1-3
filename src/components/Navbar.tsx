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
    <header className="sticky top-0 z-40 bg-[#F8F6F1]/95 backdrop-blur-sm border-b border-[#E9E9E5] no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#top"
          className="flex items-center gap-3 whitespace-nowrap shrink-0 group"
          aria-label={`${fullName} home`}
        >
          <span
            className="w-8 h-8 flex items-center justify-center text-xs font-serif font-semibold tracking-wider text-[#F8F6F1] border border-[#B69A65]/50 transition-transform duration-200 group-hover:scale-105"
            style={{ backgroundColor: primaryColor }}
          >
            {monogram}
          </span>
          <span className="font-serif text-lg font-semibold text-[#142B45] tracking-tight group-hover:text-[#244B70] transition-colors">
            {fullName}
          </span>
        </a>

        {/* Zone 2: Primary Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#30343B]"
        >
          {displayNav.map((section) => {
            const isActive = activeSection === section.id;
            return (
              <a
                key={section.id}
                href={`#${section.id}`}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors ${
                  isActive
                    ? 'text-[#142B45] font-semibold'
                    : 'text-[#30343B]/80 hover:text-[#142B45]'
                }`}
              >
                {section.navLabel}
                {isActive && (
                  <motion.span
                    layoutId="activeNavUnderline"
                    aria-hidden="true"
                    transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                    className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#B69A65]"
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
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold tracking-wide text-[#F8F6F1] transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer hover:opacity-90 active:scale-[0.98]"
            style={{ backgroundColor: primaryColor }}
          >
            <FileText className="w-3.5 h-3.5" aria-hidden="true" />
            <span>View CV</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 border border-[#E9E9E5] bg-white text-[#142B45] hover:bg-[#F8F6F1] cursor-pointer"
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
            className="lg:hidden border-t border-[#E9E9E5] bg-white px-4 py-5 space-y-4"
          >
            <nav aria-label="Mobile navigation" className="grid grid-cols-2 gap-2">
              <a
                href="#top"
                onClick={handleLinkClick}
                className="px-3 py-2.5 text-sm font-medium text-[#142B45] hover:bg-[#F8F6F1] border border-transparent hover:border-[#E9E9E5]"
              >
                Home
              </a>
              {enabledSections.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  onClick={handleLinkClick}
                  className={`px-3 py-2.5 text-sm font-medium hover:bg-[#F8F6F1] border ${
                    activeSection === section.id
                      ? 'text-[#142B45] border-[#B69A65] bg-[#F8F6F1]'
                      : 'text-[#30343B] border-transparent'
                  }`}
                >
                  {section.navLabel}
                </a>
              ))}
            </nav>

            <div className="pt-3 border-t border-[#E9E9E5]">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onDownloadCv();
                }}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#F8F6F1] cursor-pointer"
                style={{ backgroundColor: primaryColor }}
              >
                <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                <span>View CV</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
