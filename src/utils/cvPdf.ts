import { jsPDF } from 'jspdf';
import type { PortfolioData } from '../types/portfolio';

export function getCvPdfFilename(fullName: string): string {
  const slug = fullName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return `${slug || 'academic'}-curriculum-vitae.pdf`;
}

export function buildCvPdf(data: PortfolioData): jsPDF {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'pt',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const marginX = 48;
  const contentWidth = pageWidth - marginX * 2;
  const bottomLimit = pageHeight - 52;
  let y = 52;

  const ensureSpace = (needed: number) => {
    if (y + needed > bottomLimit) {
      doc.addPage();
      y = 52;
    }
  };

  const addSectionHeading = (title: string) => {
    ensureSpace(34);
    y += 10;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(72, 39, 53); // #482735 Oxford Burgundy
    doc.text(title.toUpperCase(), marginX, y);
    y += 5;
    doc.setDrawColor(196, 163, 106); // #C4A36A Champagne Gold
    doc.setLineWidth(0.8);
    doc.line(marginX, y, pageWidth - marginX, y);
    y += 14;
  };

  const addWrappedParagraph = (
    text: string,
    opts?: { font?: 'helvetica' | 'times'; style?: 'normal' | 'bold' | 'italic'; size?: number; color?: [number, number, number]; indent?: number; lineHeight?: number }
  ) => {
    const font = opts?.font ?? 'helvetica';
    const style = opts?.style ?? 'normal';
    const size = opts?.size ?? 10;
    const color = opts?.color ?? [52, 44, 48]; // #342C30 Ink Charcoal
    const indent = opts?.indent ?? 0;
    const lineHeight = opts?.lineHeight ?? size * 1.42;

    doc.setFont(font, style);
    doc.setFontSize(size);
    doc.setTextColor(color[0], color[1], color[2]);

    const lines = doc.splitTextToSize(text, contentWidth - indent) as string[];
    for (const line of lines) {
      ensureSpace(lineHeight);
      doc.text(line, marginX + indent, y);
      y += lineHeight;
    }
  };

  // Document Header
  doc.setFont('times', 'bold');
  doc.setFontSize(22);
  doc.setTextColor(72, 39, 53); // #482735 Oxford Burgundy
  doc.text(data.fullName, marginX, y);
  y += 20;

  doc.setFont('times', 'italic');
  doc.setFontSize(12);
  doc.setTextColor(196, 163, 106); // #C4A36A Champagne Gold
  const designationLines = doc.splitTextToSize(data.designation, contentWidth) as string[];
  for (const line of designationLines) {
    doc.text(line, marginX, y);
    y += 15;
  }

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(52, 44, 48); // #342C30 Ink Charcoal
  doc.text(`${data.department} · ${data.institution}`, marginX, y);
  y += 13;

  const contactMeta = [
    data.contact.email,
    data.contact.phone,
    data.contact.institutionalAddress,
  ]
    .filter(Boolean)
    .join(' · ');
  addWrappedParagraph(contactMeta, { size: 8.5, color: [129, 116, 122], lineHeight: 12 });

  y += 4;
  doc.setDrawColor(72, 39, 53);
  doc.setLineWidth(1.4);
  doc.line(marginX, y, pageWidth - marginX, y);
  y += 14;

  // Academic Profile
  addSectionHeading('Academic Profile');
  addWrappedParagraph(data.shortIntro, { size: 10, lineHeight: 14 });
  y += 4;
  if (data.about.biography[0]) {
    addWrappedParagraph(data.about.biography[0], { size: 9.5, lineHeight: 13.5 });
  }

  // Education
  if (data.education.length > 0) {
    addSectionHeading('Education & Qualifications');
    for (const edu of data.education) {
      ensureSpace(36);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10);
      doc.setTextColor(72, 39, 53);
      doc.text(`${edu.degree} — ${edu.institution}`, marginX, y);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      doc.setTextColor(196, 163, 106);
      doc.text(edu.year, pageWidth - marginX, y, { align: 'right' });
      y += 13;

      addWrappedParagraph(
        `Specialization: ${edu.specialization}${edu.achievements ? ` · ${edu.achievements}` : ''}`,
        { size: 9, color: [129, 116, 122], indent: 8, lineHeight: 12.5 }
      );
      y += 4;
    }
  }

  // Experience
  if (data.experience.length > 0) {
    addSectionHeading('Academic & Professional Appointments');
    for (const exp of data.experience) {
      ensureSpace(40);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10);
      doc.setTextColor(72, 39, 53);
      doc.text(`${exp.designation}`, marginX, y);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      doc.setTextColor(196, 163, 106);
      doc.text(exp.duration, pageWidth - marginX, y, { align: 'right' });
      y += 13;

      addWrappedParagraph(`${exp.department}, ${exp.institution}`, {
        style: 'italic',
        size: 9,
        color: [129, 116, 122],
        lineHeight: 12.5,
      });

      for (const resp of exp.responsibilities) {
        addWrappedParagraph(`• ${resp}`, { size: 9, indent: 10, lineHeight: 12.5 });
      }
      y += 5;
    }
  }

  // Research Projects
  if (data.research.projects.length > 0) {
    addSectionHeading('Research Projects & Funded Inquiries');
    for (const proj of data.research.projects) {
      ensureSpace(34);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.5);
      doc.setTextColor(72, 39, 53);
      const titleLines = doc.splitTextToSize(proj.title, contentWidth - 85) as string[];
      doc.text(titleLines[0], marginX, y);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.5);
      doc.setTextColor(196, 163, 106);
      doc.text(proj.period, pageWidth - marginX, y, { align: 'right' });
      y += 12.5;
      for (let i = 1; i < titleLines.length; i++) {
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(9.5);
        doc.setTextColor(72, 39, 53);
        doc.text(titleLines[i], marginX, y);
        y += 12.5;
      }
      addWrappedParagraph(`${proj.role} · ${proj.fundingOrBody} — ${proj.summary}`, {
        size: 8.8,
        indent: 8,
        lineHeight: 12,
      });
      y += 4;
    }
  }

  // Selected Publications
  if (data.publications.length > 0) {
    addSectionHeading('Selected Publications');
    data.publications.forEach((pub, idx) => {
      const citation = `${idx + 1}. ${pub.authors} (${pub.year}). "${pub.title}." ${pub.venue}.${pub.doi ? ` DOI: ${pub.doi}` : ''}`;
      addWrappedParagraph(citation, { size: 9, indent: 6, lineHeight: 12.5 });
      y += 3;
    });
  }

  // Honors & Awards
  if (data.achievements.length > 0) {
    addSectionHeading('Honors, Fellowships & Awards');
    for (const ach of data.achievements) {
      ensureSpace(26);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.5);
      doc.setTextColor(72, 39, 53);
      doc.text(`${ach.title} — ${ach.issuer}`, marginX, y);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      doc.setTextColor(196, 163, 106);
      doc.text(ach.year, pageWidth - marginX, y, { align: 'right' });
      y += 12.5;
      addWrappedParagraph(ach.description, { size: 8.8, indent: 8, color: [129, 116, 122], lineHeight: 12 });
      y += 3;
    }
  }

  return doc;
}

export function downloadCvPdf(data: PortfolioData): string {
  const doc = buildCvPdf(data);
  const filename = getCvPdfFilename(data.fullName);
  doc.save(filename);
  return filename;
}
