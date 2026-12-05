import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeMonogram,
  filterPublications,
  generatePlainTextCV,
  getPublicationCounts,
  mergePersistedPortfolio,
  moveSection,
  toggleSectionVisibility,
  validateContactForm,
} from './portfolioLogic';
import type { PortfolioData, PublicationItem, SectionConfig } from '../types/portfolio';

const samplePubs: PublicationItem[] = [
  {
    id: 'p1',
    title: 'Algorithmic Epistemology in Digital Archives',
    authors: 'E. Vance, R. Thorne',
    venue: 'Journal of Computational Humanities',
    year: 2025,
    type: 'journal',
    doi: '10.1093/jch/2025.041',
    citations: 42,
    abstract: 'Examines archival indexing across historical manuscripts.',
  },
  {
    id: 'p2',
    title: 'Pedagogical Scaffolding in Undergraduate Seminars',
    authors: 'E. Vance',
    venue: 'International Conference on Higher Education',
    year: 2023,
    type: 'conference',
    citations: 19,
    abstract: 'Empirical evaluation of seminar mentorship frameworks.',
  },
  {
    id: 'p3',
    title: 'Foundations of Institutional Scholarship',
    authors: 'E. Vance',
    venue: 'Oxford Academic Press',
    year: 2024,
    type: 'book',
    citations: 88,
    abstract: 'Monograph on university governance and research ethics.',
  },
];

test('filterPublications filters by type, query, and sorts descending by year', () => {
  const all = filterPublications(samplePubs, { type: 'all', query: '' });
  assert.equal(all.length, 3);
  assert.deepEqual(
    all.map((p) => p.year),
    [2025, 2024, 2023]
  );

  const journals = filterPublications(samplePubs, { type: 'journal', query: '' });
  assert.equal(journals.length, 1);
  assert.equal(journals[0].id, 'p1');

  const queried = filterPublications(samplePubs, { type: 'all', query: 'oxford' });
  assert.equal(queried.length, 1);
  assert.equal(queried[0].id, 'p3');
});

test('getPublicationCounts returns accurate tallies by category', () => {
  const counts = getPublicationCounts(samplePubs);
  assert.equal(counts.all, 3);
  assert.equal(counts.journal, 1);
  assert.equal(counts.conference, 1);
  assert.equal(counts.book, 1);
  assert.equal(counts.article, 0);
});

test('moveSection reorders sections safely and respects bounds', () => {
  const sections: SectionConfig[] = [
    { id: 'about', navLabel: 'About', heading: 'About', enabled: true },
    { id: 'education', navLabel: 'Education', heading: 'Education', enabled: true },
    { id: 'experience', navLabel: 'Experience', heading: 'Experience', enabled: true },
  ];

  const movedUp = moveSection(sections, 'education', 'up');
  assert.deepEqual(
    movedUp.map((s) => s.id),
    ['education', 'about', 'experience']
  );

  const boundaryUp = moveSection(sections, 'about', 'up');
  assert.deepEqual(
    boundaryUp.map((s) => s.id),
    ['about', 'education', 'experience']
  );

  const toggled = toggleSectionVisibility(sections, 'education');
  assert.equal(toggled[1].enabled, false);
});

test('validateContactForm rejects invalid inputs and accepts complete entries', () => {
  const invalid = validateContactForm({
    name: 'A',
    email: 'invalid-email',
    subject: 'Hi',
    message: 'Too short',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.subject);
  assert.ok(invalid.errors.message);

  const valid = validateContactForm({
    name: 'Dr. Samuel Osei',
    email: 'sosei@university.edu',
    institution: 'Westbrook College',
    subject: 'Keynote Invitation for Autumn Symposium',
    message: 'We would be honored to host your keynote address during our annual faculty symposium.',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('computeMonogram strips academic titles cleanly', () => {
  assert.equal(computeMonogram('Dr. Eleanor Vance'), 'EV');
  assert.equal(computeMonogram('Prof. Dr. Nadia Al-Mansoor'), 'NA');
  assert.equal(computeMonogram('Kavita Subramanian'), 'KS');
});

test('generatePlainTextCV includes key academic metadata and publications', () => {
  const minimalData = {
    role: 'professor',
    roleTitle: 'Professor Portfolio',
    fullName: 'Dr. Eleanor Vance',
    monogram: 'EV',
    designation: 'Professor of Digital Humanities',
    department: 'Department of Humanities',
    institution: 'St. Jude University',
    institutionalSubtext: 'Faculty of Arts',
    specialization: 'Archival Computation',
    shortIntro: 'Senior scholar and educator.',
    portraitUrl: '/img.jpg',
    primaryColor: '#142B45',
    accentColor: '#B69A65',
    keyMetrics: [],
    about: {
      biography: ['Two decades of research leadership.'],
      teachingPhilosophy: 'Inquiry-driven pedagogy.',
      mission: 'Advance public scholarship.',
      expertiseAreas: ['Textual Criticism'],
      academicInterests: ['Digital Preservation'],
      highlights: [],
    },
    education: [
      {
        id: 'e1',
        degree: 'Ph.D.',
        specialization: 'Comparative Literature',
        institution: 'Oxford',
        year: '2008',
        achievements: 'Distinction',
      },
    ],
    experience: [
      {
        id: 'x1',
        designation: 'Full Professor',
        institution: 'St. Jude University',
        department: 'Humanities',
        duration: '2018–Present',
        responsibilities: ['Lead doctoral colloquium'],
        leadershipContributions: [],
      },
    ],
    research: { overview: '', domains: [], ongoingFocus: [], projects: [], labContributions: [] },
    publications: samplePubs,
    teaching: {
      methodology: '',
      mentorshipSummary: '',
      courses: [],
      workshopsAndTraining: [],
      curriculumDevelopment: [],
    },
    achievements: [
      {
        id: 'a1',
        title: 'National Teaching Excellence Award',
        category: 'Award',
        issuer: 'Higher Education Council',
        year: '2024',
        description: 'Awarded for curriculum innovation.',
      },
    ],
    leadership: {
      overview: '',
      accreditationContributions: [],
      committees: [],
      strategicInitiatives: [],
    },
    conferences: [],
    gallery: [],
    testimonials: [],
    contact: {
      email: 'e.vance@stjude.edu',
      institutionalAddress: '14 Quadrangle Way',
    },
    sections: [{ id: 'about', navLabel: 'About', heading: 'About', enabled: true }],
  } satisfies PortfolioData;

  const cv = generatePlainTextCV(minimalData);
  assert.match(cv, /DR\. ELEANOR VANCE/);
  assert.match(cv, /Algorithmic Epistemology in Digital Archives/);
  assert.match(cv, /National Teaching Excellence Award/);

  const merged = mergePersistedPortfolio(minimalData, {
    fullName: 'Dr. Clara Vance',
    sections: [],
  });
  assert.equal(merged.fullName, 'Dr. Clara Vance');
  assert.equal(merged.sections.length, 1);
});
