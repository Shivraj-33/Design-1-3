import type {
  PortfolioData,
  PublicationItem,
  PublicationType,
  SectionConfig,
  SectionId,
} from '../types/portfolio';

export interface PublicationFilterOptions {
  type: PublicationType | 'all';
  query: string;
  year?: number | 'all';
}

export function filterPublications(
  publications: PublicationItem[],
  options: PublicationFilterOptions
): PublicationItem[] {
  const normalizedQuery = options.query.trim().toLowerCase();

  return publications
    .filter((pub) => {
      if (options.type !== 'all' && pub.type !== options.type) {
        return false;
      }
      if (options.year && options.year !== 'all' && pub.year !== options.year) {
        return false;
      }
      if (!normalizedQuery) {
        return true;
      }
      const haystack = `${pub.title} ${pub.authors} ${pub.venue} ${pub.abstract} ${pub.year}`.toLowerCase();
      return haystack.includes(normalizedQuery);
    })
    .sort((a, b) => b.year - a.year);
}

export function getPublicationCounts(publications: PublicationItem[]): Record<PublicationType | 'all', number> {
  const counts: Record<PublicationType | 'all', number> = {
    all: publications.length,
    journal: 0,
    conference: 0,
    book: 0,
    article: 0,
  };

  for (const pub of publications) {
    counts[pub.type] = (counts[pub.type] || 0) + 1;
  }

  return counts;
}

export function moveSection(
  sections: SectionConfig[],
  id: SectionId,
  direction: 'up' | 'down'
): SectionConfig[] {
  const index = sections.findIndex((s) => s.id === id);
  if (index === -1) return sections;

  const targetIndex = direction === 'up' ? index - 1 : index + 1;
  if (targetIndex < 0 || targetIndex >= sections.length) return sections;

  const updated = [...sections];
  const [moved] = updated.splice(index, 1);
  updated.splice(targetIndex, 0, moved);
  return updated;
}

export function toggleSectionVisibility(
  sections: SectionConfig[],
  id: SectionId
): SectionConfig[] {
  return sections.map((section) =>
    section.id === id ? { ...section, enabled: !section.enabled } : section
  );
}

export interface ContactFormInput {
  name: string;
  email: string;
  institution?: string;
  subject: string;
  message: string;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ContactFormInput, string>>;
}

export function validateContactForm(input: ContactFormInput): ContactValidationResult {
  const errors: Partial<Record<keyof ContactFormInput, string>> = {};
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!input.name.trim() || input.name.trim().length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }
  if (!input.email.trim() || !emailPattern.test(input.email.trim())) {
    errors.email = 'Please enter a valid institutional or personal email address.';
  }
  if (!input.subject.trim() || input.subject.trim().length < 3) {
    errors.subject = 'Please specify a brief subject for your inquiry.';
  }
  if (!input.message.trim() || input.message.trim().length < 15) {
    errors.message = 'Please include a message of at least 15 characters.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function generatePlainTextCV(data: PortfolioData): string {
  const lines: string[] = [];

  lines.push(data.fullName.toUpperCase());
  lines.push(`${data.designation} | ${data.department}`);
  lines.push(`${data.institution}`);
  lines.push(`Email: ${data.contact.email}${data.contact.phone ? ` | Phone: ${data.contact.phone}` : ''}`);
  lines.push(`Address: ${data.contact.institutionalAddress}`);
  if (data.contact.orcid) lines.push(`ORCID: ${data.contact.orcid}`);
  lines.push('');
  lines.push('ACADEMIC PROFILE');
  lines.push('----------------------------------------');
  lines.push(data.shortIntro);
  lines.push(...data.about.biography);
  lines.push('');

  lines.push('EDUCATION');
  lines.push('----------------------------------------');
  for (const edu of data.education) {
    lines.push(`${edu.year} — ${edu.degree} (${edu.specialization}), ${edu.institution}`);
    if (edu.achievements) lines.push(`  Honors: ${edu.achievements}`);
  }
  lines.push('');

  lines.push('ACADEMIC & PROFESSIONAL EXPERIENCE');
  lines.push('----------------------------------------');
  for (const exp of data.experience) {
    lines.push(`${exp.duration} — ${exp.designation}, ${exp.department}, ${exp.institution}`);
    for (const resp of exp.responsibilities) {
      lines.push(`  • ${resp}`);
    }
  }
  lines.push('');

  if (data.publications.length > 0) {
    lines.push('SELECTED PUBLICATIONS');
    lines.push('----------------------------------------');
    for (const pub of data.publications) {
      lines.push(`• ${pub.authors} (${pub.year}). "${pub.title}." ${pub.venue}.${pub.doi ? ` DOI: ${pub.doi}` : ''}`);
    }
    lines.push('');
  }

  if (data.achievements.length > 0) {
    lines.push('HONORS & RECOGNITIONS');
    lines.push('----------------------------------------');
    for (const ach of data.achievements) {
      lines.push(`• ${ach.year} — ${ach.title} (${ach.issuer})`);
    }
  }

  return lines.join('\n');
}

export function computeMonogram(fullName: string): string {
  const cleaned = fullName
    .replace(/^(Dr\.|Prof\.|Mr\.|Ms\.|Mrs\.)\s+/gi, '')
    .replace(/^(Dr\.|Prof\.)\s+/gi, '')
    .trim();
  const parts = cleaned.split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'AP';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function mergePersistedPortfolio(
  preset: PortfolioData,
  savedPartial: Partial<PortfolioData> | null
): PortfolioData {
  if (!savedPartial || typeof savedPartial !== 'object') {
    return preset;
  }

  const savedSections = Array.isArray(savedPartial.sections)
    ? savedPartial.sections
    : preset.sections;

  const knownIds = new Set(savedSections.map((s) => s.id));
  const mergedSections = [
    ...savedSections.filter((s) => preset.sections.some((ps) => ps.id === s.id)),
    ...preset.sections.filter((ps) => !knownIds.has(ps.id)),
  ];

  return {
    ...preset,
    ...savedPartial,
    about: {
      ...preset.about,
      ...(savedPartial.about ?? {}),
    },
    research: {
      ...preset.research,
      ...(savedPartial.research ?? {}),
    },
    teaching: {
      ...preset.teaching,
      ...(savedPartial.teaching ?? {}),
    },
    leadership: {
      ...preset.leadership,
      ...(savedPartial.leadership ?? {}),
    },
    contact: {
      ...preset.contact,
      ...(savedPartial.contact ?? {}),
    },
    sections: mergedSections,
  };
}
