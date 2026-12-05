import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { ArrowUp } from 'lucide-react';
import { ROLE_PRESETS } from './data/presets';
import type { SectionConfig, SectionId } from './types/portfolio';
import { EDITORIAL_EASE, ReadingProgressBar } from './components/EditorialMotion';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import {
  AboutSection,
  EducationSection,
  ExperienceSection,
} from './components/BioAndTimelineSections';
import {
  PublicationsSection,
  ResearchSection,
  TeachingSection,
} from './components/ScholarshipSections';
import {
  AchievementsSection,
  ConferencesSection,
  LeadershipSection,
} from './components/GovernanceAndEventsSections';
import {
  ContactSection,
  Footer,
  GallerySection,
  TestimonialsSection,
} from './components/CommunityAndContactSections';
import { CvModal } from './components/CvModal';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('top');
  const [cvModalOpen, setCvModalOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  const currentData = ROLE_PRESETS.professor;

  useEffect(() => {
    document.title = `${currentData.fullName} — ${currentData.roleTitle}`;
  }, [currentData.fullName, currentData.roleTitle]);

  const enabledSectionIds = useMemo(
    () => currentData.sections.filter((s) => s.enabled).map((s) => s.id),
    [currentData.sections]
  );

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 520);
      if (window.scrollY < 160) {
        setActiveSection('top');
        return;
      }

      const offset = 130;
      let current = enabledSectionIds[0] || 'top';
      for (const id of enabledSectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= offset) {
            current = id;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [enabledSectionIds]);

  const handleOpenCvPreview = () => {
    setCvModalOpen(true);
  };

  const renderSection = (section: SectionConfig, visibleIndex: number) => {
    const indexNumber = String(visibleIndex + 1).padStart(2, '0');
    const commonProps = {
      data: currentData,
      indexNumber,
      heading: section.heading,
    };

    let sectionContent: React.ReactNode = null;
    switch (section.id as SectionId) {
      case 'about':
        sectionContent = <AboutSection {...commonProps} />;
        break;
      case 'education':
        sectionContent = <EducationSection {...commonProps} />;
        break;
      case 'experience':
        sectionContent = <ExperienceSection {...commonProps} />;
        break;
      case 'research':
        sectionContent = <ResearchSection {...commonProps} />;
        break;
      case 'publications':
        sectionContent = <PublicationsSection {...commonProps} />;
        break;
      case 'teaching':
        sectionContent = <TeachingSection {...commonProps} />;
        break;
      case 'achievements':
        sectionContent = <AchievementsSection {...commonProps} />;
        break;
      case 'leadership':
        sectionContent = <LeadershipSection {...commonProps} />;
        break;
      case 'conferences':
        sectionContent = <ConferencesSection {...commonProps} />;
        break;
      case 'gallery':
        sectionContent = <GallerySection {...commonProps} />;
        break;
      case 'testimonials':
        sectionContent = <TestimonialsSection {...commonProps} />;
        break;
      case 'contact':
        sectionContent = <ContactSection {...commonProps} />;
        break;
      default:
        return null;
    }

    return (
      <motion.div
        key={section.id}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.05 }}
        transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
      >
        {sectionContent}
      </motion.div>
    );
  };

  const enabledSections = currentData.sections.filter((s) => s.enabled);

  return (
    <MotionConfig reducedMotion="user">
      <div
        className="min-h-screen flex flex-col bg-[#F6F1E9] text-[#342C30]"
        style={
          {
            '--brand-primary': currentData.primaryColor,
            '--brand-accent': currentData.accentColor,
          } as React.CSSProperties
        }
      >
        <ReadingProgressBar />

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#482735] focus:text-[#FFFCF7] focus:border focus:border-[#C4A36A] focus:text-xs"
        >
          Skip to main content
        </a>

        <Navbar
          monogram={currentData.monogram}
          fullName={currentData.fullName}
          sections={currentData.sections}
          activeSection={activeSection}
          primaryColor={currentData.primaryColor}
          onDownloadCv={handleOpenCvPreview}
        />

        <main id="main-content" className="flex-1 no-print">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
          >
            <HeroSection
              data={currentData}
              onDownloadCv={handleOpenCvPreview}
            />
          </motion.div>

          {enabledSections.map((section, idx) => renderSection(section, idx))}
        </main>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
        >
          <Footer data={currentData} onDownloadCv={handleOpenCvPreview} />
        </motion.div>

        {/* Animated Back-to-Top Control */}
        <AnimatePresence>
          {showBackToTop && (
            <motion.button
              type="button"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Scroll back to top"
              className="fixed bottom-5 right-5 z-30 w-10 h-10 flex items-center justify-center bg-[#482735] text-[#FFFCF7] border border-[#5A3243] shadow-lg hover:border-[#C4A36A] hover:text-[#C4A36A] transition-all cursor-pointer no-print"
            >
              <ArrowUp className="w-4 h-4" aria-hidden="true" />
            </motion.button>
          )}
        </AnimatePresence>

        <CvModal
          isOpen={cvModalOpen}
          data={currentData}
          onClose={() => setCvModalOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
