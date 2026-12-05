import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Download, X } from 'lucide-react';
import type { PortfolioData } from '../types/portfolio';
import { downloadCvPdf } from '../utils/cvPdf';

interface CvModalProps {
  isOpen: boolean;
  data: PortfolioData;
  onClose: () => void;
}

export const CvModal: React.FC<CvModalProps> = ({
  isOpen,
  data,
  onClose,
}) => {
  const [localSavedFile, setLocalSavedFile] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setLocalSavedFile(null);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  const handleDownloadPdf = () => {
    const filename = downloadCvPdf(data);
    setLocalSavedFile(filename);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cv-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 bg-[#2D1924]/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto print-only-cv"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.985 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="bg-[#FFFCF7] w-full max-w-4xl max-h-[90vh] flex flex-col border border-[#E3D9D0] shadow-2xl print-only-cv"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Toolbar */}
            <div className="px-6 py-4 bg-[#482735] border-b border-[#2D1924] text-[#FFFCF7] flex flex-wrap items-center justify-between gap-4 no-print">
              <div>
                <p className="text-xs uppercase tracking-[0.14em] text-[#C4A36A] font-semibold">
                  Curriculum Vitae · Preview
                </p>
                <h2 id="cv-modal-title" className="font-serif text-lg font-semibold text-[#FFFCF7]">
                  {data.fullName}
                </h2>
                {localSavedFile && (
                  <p className="text-[11px] text-[#C4A36A] mt-0.5" role="status">
                    Downloaded: <span className="font-mono">{localSavedFile}</span>
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleDownloadPdf}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#2D1924] bg-[#C4A36A] hover:bg-[#D4B37A] transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Download PDF</span>
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close Curriculum Vitae"
                  className="w-9 h-9 flex items-center justify-center border border-[#5A3243] bg-[#2D1924] text-[#FFFCF7] hover:bg-[#3D212E] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Printable Document Body */}
            <div className="p-8 sm:p-10 overflow-y-auto space-y-8 text-[#342C30]">
              <header className="border-b-2 border-[#482735] pb-5">
                <h1 className="font-serif text-3xl font-bold text-[#482735]">{data.fullName}</h1>
                <p className="mt-1 font-serif italic text-lg text-[#C4A36A]">{data.designation}</p>
                <p className="mt-1 text-sm text-[#342C30]">
                  {data.department} · {data.institution}
                </p>
                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#81747A]">
                  <span>{data.contact.email}</span>
                  {data.contact.phone && <span>· {data.contact.phone}</span>}
                  <span>· {data.contact.institutionalAddress}</span>
                </div>
              </header>

              <section>
                <h3 className="text-xs uppercase tracking-[0.14em] font-semibold text-[#482735] border-b border-[#E3D9D0] pb-1.5 mb-3">
                  Academic Profile
                </h3>
                <p className="text-sm leading-relaxed">{data.shortIntro}</p>
              </section>

              <section>
                <h3 className="text-xs uppercase tracking-[0.14em] font-semibold text-[#482735] border-b border-[#E3D9D0] pb-1.5 mb-3">
                  Education
                </h3>
                <div className="space-y-3">
                  {data.education.map((edu) => (
                    <div key={edu.id} className="flex flex-col sm:flex-row sm:justify-between gap-1 text-sm">
                      <div>
                        <span className="font-semibold text-[#482735]">{edu.degree}</span>
                        <span> — {edu.institution}</span>
                        <p className="text-xs text-[#81747A]">
                          Specialization: {edu.specialization} · {edu.achievements}
                        </p>
                      </div>
                      <span className="font-mono text-xs text-[#C4A36A] tabular-nums shrink-0 font-semibold">
                        {edu.year}
                      </span>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h3 className="text-xs uppercase tracking-[0.14em] font-semibold text-[#482735] border-b border-[#E3D9D0] pb-1.5 mb-3">
                  Academic Appointments
                </h3>
                <div className="space-y-4">
                  {data.experience.map((exp) => (
                    <div key={exp.id} className="text-sm">
                      <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                        <span className="font-semibold text-[#482735]">
                          {exp.designation}, {exp.institution}
                        </span>
                        <span className="font-mono text-xs text-[#C4A36A] tabular-nums shrink-0 font-semibold">
                          {exp.duration}
                        </span>
                      </div>
                      <ul className="mt-1.5 space-y-1 text-xs text-[#342C30]/90 list-disc list-inside">
                        {exp.responsibilities.map((r, i) => (
                          <li key={i}>{r}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>

              {data.publications.length > 0 && (
                <section>
                  <h3 className="text-xs uppercase tracking-[0.14em] font-semibold text-[#482735] border-b border-[#E3D9D0] pb-1.5 mb-3">
                    Selected Publications
                  </h3>
                  <ol className="space-y-2.5 text-xs leading-relaxed list-decimal list-inside">
                    {data.publications.map((pub) => (
                      <li key={pub.id}>
                        <span className="font-semibold text-[#482735]">{pub.authors}</span> ({pub.year}).{' '}
                        “{pub.title}.” <span className="italic">{pub.venue}</span>.
                        {pub.doi && <span className="font-mono text-[#C4A36A]"> DOI: {pub.doi}</span>}
                      </li>
                    ))}
                  </ol>
                </section>
              )}

              {data.achievements.length > 0 && (
                <section>
                  <h3 className="text-xs uppercase tracking-[0.14em] font-semibold text-[#482735] border-b border-[#E3D9D0] pb-1.5 mb-3">
                    Honors & Fellowships
                  </h3>
                  <ul className="space-y-1.5 text-xs">
                    {data.achievements.map((ach) => (
                      <li key={ach.id} className="flex justify-between gap-4">
                        <span>
                          <strong className="text-[#482735]">{ach.title}</strong> — {ach.issuer}
                        </span>
                        <span className="font-mono text-[#C4A36A] tabular-nums shrink-0 font-semibold">{ach.year}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

