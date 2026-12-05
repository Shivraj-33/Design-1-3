import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowUp,
  CheckCircle2,
  ExternalLink,
  Image as ImageIcon,
  Mail,
  MapPin,
  Phone,
  Send,
  X,
} from 'lucide-react';
import type { GalleryItem, PortfolioData } from '../types/portfolio';
import { validateContactForm, type ContactFormInput } from '../utils/portfolioLogic';
import { EDITORIAL_EASE, EditorialReveal } from './EditorialMotion';
import { SectionHeader } from './SectionHeader';

interface SectionProps {
  data: PortfolioData;
  indexNumber: string;
  heading: string;
}

export const GallerySection: React.FC<SectionProps> = ({ data, indexNumber, heading }) => {
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!selectedItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedItem]);

  return (
    <section id="gallery" className="py-16 lg:py-24 bg-white border-b border-[#E9E9E5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          indexLabel={indexNumber}
          eyebrow="Gallery & Media"
          title={heading}
          subtitle="Photographs from academic lectures, symposia, award convocations, and institutional assemblies."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {data.gallery.map((item, idx) => {
            const hasFailed = failedImages[item.id];
            return (
              <EditorialReveal key={item.id} delay={idx * 0.06}>
                <figure className="h-full bg-[#F8F6F1] border border-[#E9E9E5] flex flex-col transition-all duration-200 hover:border-[#B69A65] hover:-translate-y-0.5 hover:shadow-sm">
                  <button
                    type="button"
                    onClick={() => setSelectedItem(item)}
                    className="group relative aspect-[4/3] w-full overflow-hidden bg-[#142B45] text-left cursor-pointer"
                    aria-label={`View photograph: ${item.title}`}
                  >
                    {!hasFailed ? (
                      <img
                        src={item.imageUrl}
                        alt={`${item.title} — ${item.location}`}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                        }
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-[#F8F6F1]">
                        <ImageIcon className="w-8 h-8 text-[#B69A65] mb-2" aria-hidden="true" />
                        <span className="font-serif text-base">{item.title}</span>
                      </div>
                    )}
                  </button>

                  <figcaption className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs text-[#244B70] font-medium">
                        <span>{item.category}</span>
                        <span className="font-mono text-[#B69A65] tabular-nums">{item.year}</span>
                      </div>
                      <h3 className="mt-2 font-serif text-lg font-semibold text-[#142B45]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-xs text-[#30343B]/85 leading-relaxed">
                        {item.caption}
                      </p>
                    </div>
                    <p className="mt-3 pt-3 border-t border-[#E9E9E5] text-[11px] text-[#30343B]/70 font-serif italic">
                      {item.location}
                    </p>
                  </figcaption>
                </figure>
              </EditorialReveal>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="lightbox-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-[#142B45]/92 backdrop-blur-[2px] flex items-center justify-center p-4 sm:p-8"
            onClick={() => setSelectedItem(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 12 }}
              transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
              className="bg-white max-w-4xl w-full border border-[#E9E9E5] overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-[#E9E9E5]">
                <div>
                  <p className="text-xs text-[#244B70] uppercase tracking-wider font-medium">
                    {selectedItem.category} · {selectedItem.year}
                  </p>
                  <h3 id="lightbox-title" className="font-serif text-xl font-semibold text-[#142B45]">
                    {selectedItem.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedItem(null)}
                  aria-label="Close photograph viewer"
                  className="w-10 h-10 flex items-center justify-center border border-[#E9E9E5] text-[#142B45] hover:bg-[#F8F6F1] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="bg-[#142B45] max-h-[65vh] overflow-hidden flex items-center justify-center">
                <img
                  src={selectedItem.imageUrl}
                  alt={selectedItem.title}
                  referrerPolicy="no-referrer"
                  className="w-full max-h-[65vh] object-contain"
                />
              </div>
              <div className="px-6 py-4 bg-[#F8F6F1] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-sm text-[#30343B]">
                <p>{selectedItem.caption}</p>
                <span className="font-serif italic text-xs text-[#244B70] shrink-0">
                  {selectedItem.location}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export const TestimonialsSection: React.FC<SectionProps> = ({ data, indexNumber, heading }) => {
  return (
    <section id="testimonials" className="py-16 lg:py-24 bg-[#F8F6F1] border-b border-[#E9E9E5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          indexLabel={indexNumber}
          eyebrow="Testimonials"
          title={heading}
          subtitle="Perspectives from research scholars, faculty colleagues, academic collaborators, and students."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.testimonials.map((item, idx) => (
            <EditorialReveal key={item.id} delay={idx * 0.06}>
              <article className="h-full bg-white border border-[#E9E9E5] p-6 sm:p-8 flex flex-col justify-between transition-all duration-200 hover:border-[#B69A65] hover:-translate-y-0.5 hover:shadow-sm">
                <div>
                  <p className="text-xs uppercase tracking-[0.12em] font-medium text-[#244B70]">
                    {item.category}
                  </p>
                  <blockquote className="mt-4 font-serif italic text-base sm:text-lg text-[#142B45] leading-relaxed">
                    “{item.quote}”
                  </blockquote>
                </div>

                <div className="mt-6 pt-4 border-t border-[#E9E9E5]">
                  <p className="text-sm font-semibold text-[#142B45]">{item.author}</p>
                  <p className="text-xs text-[#30343B]/80 mt-0.5">{item.role}</p>
                  <p className="text-xs text-[#244B70] mt-0.5">{item.affiliation}</p>
                </div>
              </article>
            </EditorialReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export const ContactSection: React.FC<SectionProps> = ({ data, indexNumber, heading }) => {
  const [form, setForm] = useState<ContactFormInput>({
    name: '',
    email: '',
    institution: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormInput, string>>>({});
  const [submittedRecord, setSubmittedRecord] = useState<ContactFormInput | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateContactForm(form);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }
    setErrors({});
    setSubmittedRecord(form);
    setForm({ name: '', email: '', institution: '', subject: '', message: '' });
  };

  const scholarlyLinks = [
    data.contact.linkedin && { label: 'LinkedIn', href: data.contact.linkedin },
    data.contact.googleScholar && { label: 'Google Scholar', href: data.contact.googleScholar },
    data.contact.orcid && { label: 'ORCID', href: data.contact.orcid },
    data.contact.researchGate && { label: 'ResearchGate', href: data.contact.researchGate },
  ].filter(Boolean) as { label: string; href: string }[];

  return (
    <section id="contact" className="py-16 lg:py-24 bg-white border-b border-[#E9E9E5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          indexLabel={indexNumber}
          eyebrow="Contact & Correspondence"
          title={heading}
          subtitle="Inquiries regarding academic collaborations, keynote invitations, doctoral supervision, and institutional governance."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Contact Metadata */}
          <EditorialReveal className="lg:col-span-5 space-y-6">
            <div className="bg-[#F8F6F1] border border-[#E9E9E5] p-6 sm:p-8 space-y-6">
              <div>
                <h3 className="font-serif text-xl font-semibold text-[#142B45]">
                  Institutional Office
                </h3>
                <p className="mt-1 text-xs text-[#244B70]">
                  {data.institution} · {data.department}
                </p>
              </div>

              <dl className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#B69A65] mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-[#244B70] font-semibold">
                      Official Email
                    </dt>
                    <dd className="mt-0.5">
                      <a
                        href={`mailto:${data.contact.email}`}
                        className="text-[#142B45] font-medium hover:underline underline-offset-4"
                      >
                        {data.contact.email}
                      </a>
                    </dd>
                  </div>
                </div>

                {data.contact.phone && (
                  <div className="flex items-start gap-3">
                    <Phone className="w-4 h-4 text-[#B69A65] mt-1 shrink-0" aria-hidden="true" />
                    <div>
                      <dt className="text-xs uppercase tracking-wider text-[#244B70] font-semibold">
                        Office Telephone
                      </dt>
                      <dd className="mt-0.5 font-mono text-xs sm:text-sm text-[#30343B]">
                        {data.contact.phone}
                      </dd>
                    </div>
                  </div>
                )}

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#B69A65] mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-[#244B70] font-semibold">
                      Institutional Address
                    </dt>
                    <dd className="mt-0.5 text-[#30343B] leading-relaxed">
                      {data.contact.institutionalAddress}
                    </dd>
                  </div>
                </div>
              </dl>

              {data.contact.officeHours && (
                <div className="pt-4 border-t border-[#E9E9E5] text-xs text-[#30343B]/85">
                  <span className="font-semibold text-[#142B45]">Office Hours: </span>
                  <span>{data.contact.officeHours}</span>
                </div>
              )}

              {scholarlyLinks.length > 0 && (
                <div className="pt-4 border-t border-[#E9E9E5]">
                  <p className="text-xs uppercase tracking-wider text-[#244B70] font-semibold mb-2.5">
                    Scholarly & Professional Networks
                  </p>
                  <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs font-medium">
                    {scholarlyLinks.map((link) => (
                      <a
                        key={link.label}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[#142B45] hover:text-[#244B70] hover:underline underline-offset-4"
                      >
                        <span>{link.label}</span>
                        <ExternalLink className="w-3 h-3 opacity-70" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </EditorialReveal>

          {/* Right Contact Form */}
          <EditorialReveal delay={0.08} className="lg:col-span-7">
            <div className="bg-white border border-[#E9E9E5] p-6 sm:p-8">
              <h3 className="font-serif text-xl font-semibold text-[#142B45]">
                Send an Academic Inquiry
              </h3>
              <p className="mt-1 text-sm text-[#30343B]/75">
                All fields marked with an asterisk are required.
              </p>

              {submittedRecord ? (
                <motion.div
                  role="status"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                  className="mt-6 bg-[#F8F6F1] border border-[#B69A65] p-6 space-y-3"
                >
                  <div className="flex items-center gap-2.5 text-[#142B45]">
                    <CheckCircle2 className="w-5 h-5 text-[#244B70]" aria-hidden="true" />
                    <h4 className="font-serif text-lg font-semibold">
                      Inquiry Prepared for {data.fullName}
                    </h4>
                  </div>
                  <p className="text-sm text-[#30343B] leading-relaxed">
                    Thank you, <span className="font-semibold">{submittedRecord.name}</span>. Your message regarding{' '}
                    <span className="italic">“{submittedRecord.subject}”</span> has been recorded for{' '}
                    <span className="font-mono text-xs">{data.contact.email}</span>.
                  </p>
                  <div className="pt-2 flex flex-wrap gap-3">
                    <a
                      href={`mailto:${data.contact.email}?subject=${encodeURIComponent(
                        submittedRecord.subject
                      )}&body=${encodeURIComponent(submittedRecord.message)}`}
                      className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#F8F6F1] bg-[#142B45] hover:opacity-90"
                    >
                      <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Open in Email Client</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmittedRecord(null)}
                      className="px-4 py-2 text-xs font-medium text-[#142B45] border border-[#E9E9E5] bg-white hover:border-[#142B45] cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-semibold text-[#142B45] uppercase tracking-wider mb-1.5">
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Dr. Samuel Osei"
                        className="w-full px-3.5 py-2.5 text-sm bg-[#F8F6F1] border border-[#E9E9E5] text-[#142B45] focus:bg-white focus:border-[#244B70] transition-colors"
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs text-red-700" role="alert">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-semibold text-[#142B45] uppercase tracking-wider mb-1.5">
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="s.osei@university.edu"
                        className="w-full px-3.5 py-2.5 text-sm bg-[#F8F6F1] border border-[#E9E9E5] text-[#142B45] focus:bg-white focus:border-[#244B70] transition-colors"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-red-700" role="alert">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-institution" className="block text-xs font-semibold text-[#142B45] uppercase tracking-wider mb-1.5">
                        Institution / Organization
                      </label>
                      <input
                        id="contact-institution"
                        type="text"
                        value={form.institution}
                        onChange={(e) => setForm({ ...form, institution: e.target.value })}
                        placeholder="Optional affiliation"
                        className="w-full px-3.5 py-2.5 text-sm bg-[#F8F6F1] border border-[#E9E9E5] text-[#142B45] focus:bg-white focus:border-[#244B70] transition-colors"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-subject" className="block text-xs font-semibold text-[#142B45] uppercase tracking-wider mb-1.5">
                        Subject *
                      </label>
                      <input
                        id="contact-subject"
                        type="text"
                        required
                        value={form.subject}
                        onChange={(e) => setForm({ ...form, subject: e.target.value })}
                        placeholder="Keynote Invitation / Research Inquiry"
                        className="w-full px-3.5 py-2.5 text-sm bg-[#F8F6F1] border border-[#E9E9E5] text-[#142B45] focus:bg-white focus:border-[#244B70] transition-colors"
                      />
                      {errors.subject && (
                        <p className="mt-1 text-xs text-red-700" role="alert">
                          {errors.subject}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-semibold text-[#142B45] uppercase tracking-wider mb-1.5">
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Please share details regarding your academic inquiry, dates, or collaboration proposal..."
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F8F6F1] border border-[#E9E9E5] text-[#142B45] focus:bg-white focus:border-[#244B70] transition-colors"
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs text-red-700" role="alert">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#F8F6F1] transition-all duration-200 hover:opacity-90 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
                      style={{ backgroundColor: data.primaryColor }}
                    >
                      <Send className="w-4 h-4" aria-hidden="true" />
                      <span>Submit Inquiry</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </EditorialReveal>
        </div>
      </div>
    </section>
  );
};

interface FooterProps {
  data: PortfolioData;
  onDownloadCv: () => void;
}

export const Footer: React.FC<FooterProps> = ({ data, onDownloadCv }) => {
  const enabledSections = data.sections.filter((s) => s.enabled).slice(0, 8);
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      className="text-[#F8F6F1] py-14 no-print"
      style={{ backgroundColor: data.primaryColor }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#F8F6F1]/15">
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 flex items-center justify-center text-xs font-serif font-semibold border border-[#B69A65] text-[#B69A65]">
                {data.monogram}
              </span>
              <span className="font-serif text-xl font-semibold">{data.fullName}</span>
            </div>
            <p className="text-sm text-[#F8F6F1]/85">{data.designation}</p>
            <p className="text-xs text-[#F8F6F1]/70">
              {data.department} · {data.institution}
            </p>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs uppercase tracking-[0.14em] text-[#B69A65] font-semibold mb-4">
              Quick Navigation
            </h3>
            <ul className="grid grid-cols-2 gap-y-2 gap-x-4 text-sm text-[#F8F6F1]/85">
              <li>
                <a href="#top" className="hover:text-[#B69A65] transition-colors">
                  Home
                </a>
              </li>
              {enabledSections.map((sec) => (
                <li key={sec.id}>
                  <a href={`#${sec.id}`} className="hover:text-[#B69A65] transition-colors">
                    {sec.navLabel}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 flex flex-col justify-between items-start md:items-end gap-4">
            <button
              type="button"
              onClick={onDownloadCv}
              className="px-4 py-2 text-xs font-semibold border border-[#B69A65] text-[#F8F6F1] hover:bg-[#B69A65] hover:text-[#142B45] transition-colors cursor-pointer"
            >
              View Curriculum Vitae
            </button>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex items-center gap-1.5 text-xs text-[#B69A65] hover:text-[#F8F6F1] transition-colors cursor-pointer"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="pt-6 flex flex-col md:flex-row md:items-center md:justify-between gap-3 text-xs text-[#F8F6F1]/70">
          <p>
            © {currentYear} {data.fullName}. (Sample Portfolio Template). All illustrative content.
          </p>
          <p>
            Designed By{' '}
            <a
              href="https://dypcoeiincubationcentre.com/index.html"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#B69A65] font-medium underline underline-offset-4 hover:text-[#F8F6F1] transition-colors"
            >
              Incubation center
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};
