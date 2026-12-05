import type { AcademicRole, PortfolioData, SectionConfig } from '../types/portfolio';

export const PORTRAIT_OPTIONS = [
  {
    label: 'Professor Portrait (Library)',
    url: '/src/assets/images/portrait_professor_female_1796464372993.jpg',
  },
  {
    label: 'Principal / Dean Portrait (Study)',
    url: '/src/assets/images/portrait_educator_male_1796464373933.jpg',
  },
  {
    label: 'HOD / Faculty Portrait (Atrium)',
    url: '/src/assets/images/portrait_hod_scientist_1796464375503.jpg',
  },
];

const GALLERY_IMAGES = {
  keynote: '/src/assets/images/gallery_convocation_keynote_1796464374656.jpg',
  symposium: '/src/assets/images/gallery_research_symposium_1796464375006.jpg',
  ceremony: '/src/assets/images/gallery_award_ceremony_1796464374574.jpg',
};

const defaultSectionsForRole = (role: AcademicRole): SectionConfig[] => {
  switch (role) {
    case 'teacher':
      return [
        { id: 'about', navLabel: 'About', heading: 'Academic Biography & Philosophy', enabled: true },
        { id: 'teaching', navLabel: 'Teaching', heading: 'Pedagogy, Courses & Mentorship', enabled: true },
        { id: 'education', navLabel: 'Education', heading: 'Academic Journey & Qualifications', enabled: true },
        { id: 'experience', navLabel: 'Experience', heading: 'Teaching & Institutional Experience', enabled: true },
        { id: 'achievements', navLabel: 'Achievements', heading: 'Honors, Fellowships & Awards', enabled: true },
        { id: 'conferences', navLabel: 'Workshops', heading: 'Workshops, Seminars & Outreach', enabled: true },
        { id: 'research', navLabel: 'Research', heading: 'Curriculum & Classroom Inquiry', enabled: false },
        { id: 'publications', navLabel: 'Publications', heading: 'Educational Articles & Guides', enabled: true },
        { id: 'leadership', navLabel: 'Leadership', heading: 'Academic Coordination', enabled: false },
        { id: 'gallery', navLabel: 'Gallery', heading: 'Academic Moments & Seminars', enabled: true },
        { id: 'testimonials', navLabel: 'Testimonials', heading: 'Endorsements & Student Voices', enabled: true },
        { id: 'contact', navLabel: 'Contact', heading: 'Academic Correspondence', enabled: true },
      ];
    case 'hod':
      return [
        { id: 'about', navLabel: 'About', heading: 'Academic Profile & Vision', enabled: true },
        { id: 'leadership', navLabel: 'Leadership', heading: 'Departmental Governance & Accreditation', enabled: true },
        { id: 'experience', navLabel: 'Experience', heading: 'Academic & Administrative Tenure', enabled: true },
        { id: 'research', navLabel: 'Research', heading: 'Research Domains & Laboratories', enabled: true },
        { id: 'publications', navLabel: 'Publications', heading: 'Peer-Reviewed Publications & Monographs', enabled: true },
        { id: 'education', navLabel: 'Education', heading: 'Academic Qualifications', enabled: true },
        { id: 'teaching', navLabel: 'Teaching', heading: 'Curriculum Design & Mentorship', enabled: true },
        { id: 'achievements', navLabel: 'Achievements', heading: 'Awards & Institutional Milestones', enabled: true },
        { id: 'conferences', navLabel: 'Conferences', heading: 'Symposia, FDPs & Collaborations', enabled: true },
        { id: 'gallery', navLabel: 'Gallery', heading: 'Convocations & Seminars', enabled: true },
        { id: 'testimonials', navLabel: 'Testimonials', heading: 'Faculty & Scholar Reflections', enabled: true },
        { id: 'contact', navLabel: 'Contact', heading: 'Departmental Office & Contact', enabled: true },
      ];
    case 'principal':
      return [
        { id: 'about', navLabel: 'About', heading: 'Principal’s Message & Philosophy', enabled: true },
        { id: 'leadership', navLabel: 'Governance', heading: 'Institutional Leadership & Accreditation', enabled: true },
        { id: 'experience', navLabel: 'Experience', heading: 'Executive & Academic Appointments', enabled: true },
        { id: 'achievements', navLabel: 'Achievements', heading: 'Institutional Honors & Recognition', enabled: true },
        { id: 'education', navLabel: 'Education', heading: 'Academic Credentials', enabled: true },
        { id: 'conferences', navLabel: 'Conferences', heading: 'Keynote Addresses & Policy Forums', enabled: true },
        { id: 'teaching', navLabel: 'Mentorship', heading: 'Faculty Development & Academic Culture', enabled: true },
        { id: 'publications', navLabel: 'Publications', heading: 'Policy Papers & Educational Essays', enabled: true },
        { id: 'research', navLabel: 'Research', heading: 'Educational Quality Initiatives', enabled: false },
        { id: 'gallery', navLabel: 'Gallery', heading: 'Campus Ceremonies & Addresses', enabled: true },
        { id: 'testimonials', navLabel: 'Testimonials', heading: 'Board, Faculty & Alumni Voices', enabled: true },
        { id: 'contact', navLabel: 'Contact', heading: 'Office of the Principal', enabled: true },
      ];
    case 'dean':
      return [
        { id: 'about', navLabel: 'About', heading: 'Dean’s Mandate & Scholarship', enabled: true },
        { id: 'leadership', navLabel: 'Leadership', heading: 'Academic Strategy & Global Initiatives', enabled: true },
        { id: 'research', navLabel: 'Research', heading: 'Interdisciplinary Centers & Grants', enabled: true },
        { id: 'experience', navLabel: 'Experience', heading: 'Executive & Academic Trajectory', enabled: true },
        { id: 'publications', navLabel: 'Publications', heading: 'Monographs & Journal Literature', enabled: true },
        { id: 'education', navLabel: 'Education', heading: 'Academic Lineage', enabled: true },
        { id: 'achievements', navLabel: 'Achievements', heading: 'National & International Honors', enabled: true },
        { id: 'teaching', navLabel: 'Teaching', heading: 'Doctoral Supervision & Seminars', enabled: true },
        { id: 'conferences', navLabel: 'Conferences', heading: 'International Forums & Lectures', enabled: true },
        { id: 'gallery', navLabel: 'Gallery', heading: 'Institutional Milestones', enabled: true },
        { id: 'testimonials', navLabel: 'Testimonials', heading: 'Colleague & Partner Perspectives', enabled: true },
        { id: 'contact', navLabel: 'Contact', heading: 'Office of the Dean', enabled: true },
      ];
    case 'professor':
    default:
      return [
        { id: 'about', navLabel: 'About', heading: 'Scholarly Biography & Philosophy', enabled: true },
        { id: 'education', navLabel: 'Education', heading: 'Academic Journey & Degrees', enabled: true },
        { id: 'experience', navLabel: 'Experience', heading: 'Academic Appointments', enabled: true },
        { id: 'research', navLabel: 'Research', heading: 'Research Domains & Funded Inquiries', enabled: true },
        { id: 'publications', navLabel: 'Publications', heading: 'Selected Publications & Papers', enabled: true },
        { id: 'teaching', navLabel: 'Teaching', heading: 'Courses, Pedagogy & Mentorship', enabled: true },
        { id: 'achievements', navLabel: 'Achievements', heading: 'Academic Honors & Fellowships', enabled: true },
        { id: 'leadership', navLabel: 'Leadership', heading: 'Senate & Editorial Governance', enabled: true },
        { id: 'conferences', navLabel: 'Conferences', heading: 'Keynotes, Seminars & Collaborations', enabled: true },
        { id: 'gallery', navLabel: 'Gallery', heading: 'Academic Life & Symposia', enabled: true },
        { id: 'testimonials', navLabel: 'Testimonials', heading: 'Scholars & Colleagues', enabled: true },
        { id: 'contact', navLabel: 'Contact', heading: 'Academic Correspondence', enabled: true },
      ];
  }
};

export const ROLE_PRESETS: Record<AcademicRole, PortfolioData> = {
  professor: {
    role: 'professor',
    roleTitle: 'Professor Portfolio',
    fullName: 'Dr. Eleanor Vance',
    monogram: 'EV',
    designation: 'Professor of Computational Linguistics & Archival Studies',
    department: 'Department of Humanities & Digital Inquiry',
    institution: 'St. Jude’s University, Cambridge',
    institutionalSubtext: 'Fellow of Pembroke Hall · Faculty Senate Member',
    specialization: 'Historical Corpus Linguistics, Manuscript Preservation & Ethical AI Pedagogy',
    shortIntro:
      'For nearly two decades, Dr. Eleanor Vance has bridged philological scholarship with computational textual analysis, mentoring doctoral scholars and directing cross-institutional archival research.',
    portraitUrl: '/src/assets/images/portrait_professor_female_1796464372993.jpg',
    primaryColor: '#482735',
    accentColor: '#C4A36A',
    keyMetrics: [
      { label: 'Academic Tenure', value: '18 Years', detail: 'University teaching & chair appointments' },
      { label: 'Peer-Reviewed Works', value: '64', detail: 'Monographs, journals & proceedings' },
      { label: 'Doctoral Scholars', value: '22', detail: 'Ph.D. & M.Phil. theses supervised' },
      { label: 'Research Citations', value: '3,420+', detail: 'Indexed across Humanities & Computing' },
    ],
    about: {
      biography: [
        'Dr. Eleanor Vance serves as Chair of Computational Linguistics & Archival Studies at St. Jude’s University, where she directs the Centre for Textual Epistemology. Her scholarship investigates how probabilistic language models and historical paleography inform one another without eroding interpretive nuance.',
        'Prior to her appointment in Cambridge, she held visiting fellowships in Heidelberg and Toronto, leading international digitization consortia across twelve European manuscript libraries. She regularly advises national research councils on humanities infrastructure and open archival standards.',
      ],
      teachingPhilosophy:
        'A seminar room should function as a shared scriptorium—where primary sources are questioned rigorously, methodological assumptions are tested in daylight, and every student learns to argue with both precision and intellectual generosity.',
      mission:
        'To preserve fragile intellectual heritage through transparent computational tools while cultivating humane, ethically grounded scholarship across generations.',
      expertiseAreas: [
        'Historical Corpus Linguistics',
        'Digital Paleography & TEI Standards',
        'Epistemology of Language Models',
        'Graduate Research Methodology',
      ],
      academicInterests: [
        'Early Modern Marginalia',
        'Low-Resource Language Preservation',
        'Academic Peer Review Reform',
        'Interdisciplinary Humanities Curriculum',
      ],
      highlights: [
        'Principal Investigator on three multi-year national research council grants totaling £1.8M.',
        'Editor-in-Chief, Cambridge Review of Digital Philology (2021–Present).',
        'Recipient of the Chancellor’s Medal for Distinguished Doctoral Mentorship.',
      ],
    },
    education: [
      {
        id: 'edu-prof-1',
        degree: 'Ph.D. in Computational Philology',
        specialization: 'Statistical Stylometry & Medieval Latin Manuscripts',
        institution: 'University of Oxford',
        year: '2008',
        achievements: 'Awarded the Vice-Chancellor’s Thesis Commendation; published as revised monograph.',
        certifications: ['Postgraduate Certificate in Higher Education (PGCHE)', 'TEI XML Archival Fellow'],
      },
      {
        id: 'edu-prof-2',
        degree: 'M.Phil. in Linguistics (Distinction)',
        specialization: 'Syntax & Historical Semantics',
        institution: 'University of Edinburgh',
        year: '2004',
        achievements: 'First Rank in Cohort; Sir William Jones Graduate Bursary.',
      },
      {
        id: 'edu-prof-3',
        degree: 'B.A. (Hons.) in English & Classics',
        specialization: 'Comparative Literature',
        institution: 'Trinity College Dublin',
        year: '2002',
        achievements: 'Foundation Scholar; Gold Medal in Classical Rhetoric.',
      },
    ],
    experience: [
      {
        id: 'exp-prof-1',
        designation: 'Professor & Chair of Archival Studies',
        institution: 'St. Jude’s University, Cambridge',
        department: 'Department of Humanities & Digital Inquiry',
        duration: '2019 – Present',
        current: true,
        responsibilities: [
          'Lead graduate and undergraduate curricula in digital philology and research ethics.',
          'Supervise 9 active doctoral candidates and 4 postdoctoral research fellows.',
          'Manage the Centre for Textual Epistemology annual research budget and colloquium series.',
        ],
        leadershipContributions: [
          'Co-authored the Faculty AI & Academic Integrity Charter adopted university-wide in 2024.',
          'Established dual-degree exchange fellowships with Heidelberg University and Kyoto University.',
        ],
      },
      {
        id: 'exp-prof-2',
        designation: 'Associate Professor of Digital Humanities',
        institution: 'University of Toronto',
        department: 'Faculty of Information & Literature',
        duration: '2013 – 2019',
        responsibilities: [
          'Designed core graduate seminars in corpus construction and critical textual editing.',
          'Directed the North American Early Print Digitization Initiative.',
        ],
        leadershipContributions: [
          'Chaired the Graduate Admissions & Fellowship Allocation Committee (2016–2018).',
        ],
      },
      {
        id: 'exp-prof-3',
        designation: 'Assistant Professor of Applied Linguistics',
        institution: 'University of Glasgow',
        department: 'School of Humanities',
        duration: '2009 – 2013',
        responsibilities: [
          'Taught undergraduate lecture courses in historical linguistics and quantitative text analysis.',
          'Established the Scottish Vernacular Manuscript Lab.',
        ],
        leadershipContributions: [
          'Mentored 14 honours thesis students to peer-reviewed conference publications.',
        ],
      },
    ],
    research: {
      overview:
        'My research program treats historical texts as structured, contested artifacts—combining archival philology with interpretable computational modeling.',
      domains: [
        'Interpretable Stylometry & Authorship Attribution',
        'Cross-Lingual Historical Semantic Shift',
        'Open-Access Scholarly Infrastructure',
        'Ethics of Generative Systems in Humanities Research',
      ],
      ongoingFocus: [
        'Uncovering scribal networks in 15th-century monastic correspondence via graph neural models.',
        'Developing provenance-aware annotation schemas for endangered regional dialects.',
      ],
      projects: [
        {
          id: 'res-prof-1',
          title: 'Palimpsest: Interpretable Vision & Transcription for Damaged Folios',
          role: 'Principal Investigator',
          fundingOrBody: 'Arts & Humanities Research Council (AHRC)',
          period: '2023 – 2027',
          summary:
            'Multi-institutional consortium creating multispectral alignment pipelines for 4,200 palimpsest leaves across six cathedral libraries.',
        },
        {
          id: 'res-prof-2',
          title: 'Civic Lexicons: Semantic Drift in Parliamentary Records (1750–1950)',
          role: 'Co-Investigator',
          fundingOrBody: 'European Research Partnership',
          period: '2021 – 2025',
          summary:
            'Longitudinal corpus tracking institutional vocabulary transformations across two centuries of legislative debate.',
        },
      ],
      labContributions: [
        'Built the Open Folio Corpus (1.4M annotated manuscript lines, CC-BY 4.0).',
        'Co-founded the Annual Summer Institute for Archival Computation (380+ alumni).',
      ],
    },
    publications: [
      {
        id: 'pub-prof-1',
        title: 'Provenance-First Modeling in Historical Corpus Linguistics',
        authors: 'E. Vance, H. Lindqvist',
        venue: 'Computational Humanities & Literary Quarterly',
        year: 2025,
        type: 'journal',
        volumeIssue: 'Vol. 42, Issue 2, pp. 114–148',
        doi: '10.1093/chlq/fqae029',
        url: 'https://doi.org/10.1093/chlq/fqae029',
        citations: 48,
        abstract:
          'This study establishes formal metadata provenance invariants for diachronic corpora, demonstrating how uncalibrated OCR errors distort semantic-shift estimates across 18th-century periodicals.',
      },
      {
        id: 'pub-prof-2',
        title: 'The Slow Archive: Scholarship in an Age of Automated Synthesis',
        authors: 'E. Vance',
        venue: 'Cambridge University Press (Monograph)',
        year: 2024,
        type: 'book',
        volumeIssue: 'ISBN 978-1-009-41822-1 · 312 pp.',
        doi: '10.1017/9781009418221',
        url: 'https://doi.org/10.1017/9781009418221',
        citations: 134,
        abstract:
          'A book-length philosophical and methodological defense of close reading, archival stewardship, and transparent algorithmic instrumentation in contemporary universities.',
      },
      {
        id: 'pub-prof-3',
        title: 'Cross-Scribal Hand Clustering on Unlabeled Multispectral Folios',
        authors: 'M. Sato, E. Vance, D. Okafor',
        venue: 'Proceedings of the International Conference on Digital Humanities (ADHO)',
        year: 2023,
        type: 'conference',
        volumeIssue: 'Graz, Austria · pp. 204–215',
        doi: '10.1145/3581290.3581312',
        url: 'https://doi.org/10.1145/3581290.3581312',
        citations: 67,
        abstract:
          'Introduces a curvature-invariant stroke descriptor enabling non-destructive identification of collaborative scribes in composite codices.',
      },
      {
        id: 'pub-prof-4',
        title: 'Reforming Doctoral Assessment for Collaborative Digital Monographs',
        authors: 'E. Vance',
        venue: 'Journal of Higher Education Policy & Practice',
        year: 2022,
        type: 'article',
        volumeIssue: 'Vol. 19, No. 4, pp. 45–62',
        doi: '10.1080/1360080X.2022.208914',
        url: 'https://doi.org/10.1080/1360080X.2022.208914',
        citations: 39,
        abstract:
          'Proposes credit-attribution rubrics and external examiner guidelines for non-traditional computational humanities dissertations.',
      },
    ],
    teaching: {
      methodology:
        'Seminar dialogue anchored in primary artifacts, scaffolded research studios, and iterative peer critique that treats undergraduate writers as junior scholars.',
      mentorshipSummary:
        'Supervised 22 doctoral and M.Phil. dissertations to completion, with 17 alumni currently holding faculty or curatorial appointments internationally.',
      courses: [
        {
          id: 'crs-prof-1',
          code: 'HUM-401',
          title: 'Epistemology of Digital Archives',
          level: 'Graduate Seminar',
          summary: 'Critical examination of archival digitization, metadata ethics, and corpus validity.',
        },
        {
          id: 'crs-prof-2',
          code: 'LIN-312',
          title: 'Quantitative Methods in Historical Linguistics',
          level: 'Senior Undergraduate',
          summary: 'Practical statistical workflows for analyzing diachronic textual variation.',
        },
        {
          id: 'crs-prof-3',
          code: 'HUM-108',
          title: 'Reading the Material Book: From Codex to Corpus',
          level: 'Foundation Lecture',
          summary: 'Introduction to bibliography, paleography, and textual transmission.',
        },
      ],
      workshopsAndTraining: [
        'Annual Doctoral Writing & Grant Craft Colloquium (2018–Present)',
        'Faculty Workshop Series: Responsible Assessment in the Age of AI Writing',
      ],
      curriculumDevelopment: [
        'Designed the M.Phil. Track in Computational & Archival Humanities (accredited 2021).',
        'Co-authored open-access undergraduate lab manuals adopted by 19 partner departments.',
      ],
    },
    achievements: [
      {
        id: 'ach-prof-1',
        title: 'Chancellor’s Medal for Distinguished Mentorship',
        category: 'Award',
        issuer: 'St. Jude’s University',
        year: '2024',
        description: 'Highest faculty distinction for sustained doctoral supervision and inclusive scholarly training.',
      },
      {
        id: 'ach-prof-2',
        title: 'Fellow of the Royal Historical Society',
        category: 'Fellowship',
        issuer: 'Royal Historical Society, London',
        year: '2022',
        description: 'Elected in recognition of monograph contributions to manuscript transmission history.',
      },
      {
        id: 'ach-prof-3',
        title: 'Best Paper Award — ADHO Digital Humanities Congress',
        category: 'Recognition',
        issuer: 'Alliance of Digital Humanities Organizations',
        year: '2023',
        description: 'Honored for multi-author work on interpretable scribal hand clustering.',
      },
    ],
    leadership: {
      overview:
        'Active contributor to university senate governance, academic quality assurance, and international editorial boards.',
      accreditationContributions: [
        'Lead Faculty Rapporteur for the 2023 Institutional Research Excellence Framework (REF) Humanities submission.',
        'External Curriculum Reviewer for three national university quality assurance audits.',
      ],
      committees: [
        {
          id: 'com-prof-1',
          role: 'Chair',
          body: 'University Senate Committee on Research Ethics & Open Scholarship',
          period: '2022 – Present',
        },
        {
          id: 'com-prof-2',
          role: 'Editorial Board Member',
          body: 'Oxford Studies in Digital Scholarship',
          period: '2020 – Present',
        },
      ],
      strategicInitiatives: [
        {
          id: 'str-prof-1',
          title: 'Open Monograph Publishing Subvention Fund',
          outcome: 'Secured £250k endowment enabling zero-fee open-access books for early-career faculty.',
          year: '2023',
        },
      ],
    },
    conferences: [
      {
        id: 'cnf-prof-1',
        title: 'Keynote: What Computational Models Cannot Read',
        eventRole: 'Opening Keynote Speaker',
        type: 'Keynote Lecture',
        organizer: 'European Congress of Digital Philology',
        location: 'Heidelberg, Germany',
        year: '2025',
      },
      {
        id: 'cnf-prof-2',
        title: 'Faculty Development Program on Archival Pedagogy',
        eventRole: 'Lead Resource Person',
        type: 'Faculty Development',
        organizer: 'Commonwealth Universities Consortium',
        location: 'Edinburgh, UK',
        year: '2024',
      },
      {
        id: 'cnf-prof-3',
        title: 'Symposium on Multilingual Manuscript Preservation',
        eventRole: 'Co-Chair & Panelist',
        type: 'International Conference',
        organizer: 'Bodleian Centre for the Study of the Book',
        location: 'Oxford, UK',
        year: '2023',
      },
    ],
    gallery: [
      {
        id: 'gal-prof-1',
        title: 'Annual Senate Humanities Lecture',
        category: 'Keynote Address',
        year: '2025',
        location: 'Old Schools Auditorium, Cambridge',
        caption: 'Delivering the Autumn Convocation address on archival ethics and slow scholarship.',
        imageUrl: GALLERY_IMAGES.keynote,
      },
      {
        id: 'gal-prof-2',
        title: 'Textual Epistemology Doctoral Roundtable',
        category: 'Research Symposium',
        year: '2024',
        location: 'Pembroke Seminar Room',
        caption: 'Weekly research colloquium reviewing multispectral manuscript transcriptions with fellows.',
        imageUrl: GALLERY_IMAGES.symposium,
      },
      {
        id: 'gal-prof-3',
        title: 'Chancellor’s Medal Convocation Ceremony',
        category: 'Award Ceremony',
        year: '2024',
        location: 'University Senate House',
        caption: 'Conferral of the University Mentorship Honor during the annual academic assembly.',
        imageUrl: GALLERY_IMAGES.ceremony,
      },
    ],
    testimonials: [
      {
        id: 'tes-prof-1',
        quote:
          'Professor Vance transformed how I frame archival evidence. Her margin notes pushed my dissertation from a technical exercise into a book that secured a tenure-track fellowship.',
        author: 'Dr. Mei-Ling Zhou',
        role: 'Assistant Professor of East Asian Studies',
        affiliation: 'University of British Columbia',
        category: 'Research Scholar',
      },
      {
        id: 'tes-prof-2',
        quote:
          'Rarely does a scholar combine deep philological rigor with genuine institutional leadership. Eleanor’s stewardship of our joint EU-UK grant kept twelve research teams aligned.',
        author: 'Prof. Henrik Lindqvist',
        role: 'Director, Nordic Text Lab',
        affiliation: 'Uppsala University',
        category: 'Academic Collaborator',
      },
      {
        id: 'tes-prof-3',
        quote:
          'Her undergraduate seminar taught me how to think independently, read patiently, and defend an argument without theatrics.',
        author: 'Clara Whitfield',
        role: 'M.Phil. Candidate & Former Thesis Advisee',
        affiliation: 'St. Jude’s University',
        category: 'Student',
      },
    ],
    contact: {
      email: 'e.vance@stjude-academic.edu',
      phone: '+44 1223 555 0148',
      institutionalAddress: 'Room 204, Old Library Wing, St. Jude’s University, Cambridge CB2 1TN',
      officeHours: 'Tuesdays & Thursdays, 14:00 – 16:00 (Term Time)',
      linkedin: 'https://linkedin.com',
      googleScholar: 'https://scholar.google.com',
      orcid: 'https://orcid.org/0000-0002-1825-0097',
      researchGate: 'https://researchgate.net',
    },
    sections: defaultSectionsForRole('professor'),
  },

  teacher: {
    role: 'teacher',
    roleTitle: 'Teacher Portfolio',
    fullName: 'Prof. Julian Mercer',
    monogram: 'JM',
    designation: 'Senior Educator in Physics & Inquiry-Based STEM Pedagogy',
    department: 'Department of Physical Sciences',
    institution: 'Beacon Collegiate Academy, Boston',
    institutionalSubtext: 'AP Physics Lead · National Board Certified Teacher',
    specialization: 'Experimental Mechanics, Conceptual Physics & Secondary STEM Curriculum',
    shortIntro:
      'Dedicated classroom educator with 14 years of experience transforming abstract physical laws into hands-on laboratory discovery, Olympiad mentorship, and inclusive science instruction.',
    portraitUrl: '/src/assets/images/portrait_educator_male_1796464373933.jpg',
    primaryColor: '#482735',
    accentColor: '#C4A36A',
    keyMetrics: [
      { label: 'Teaching Experience', value: '14 Years', detail: 'Secondary & Honours Physics instruction' },
      { label: 'Students Mentored', value: '1,650+', detail: 'Across AP, IB & Honours cohorts' },
      { label: 'AP Mastery Rate', value: '96%', detail: '5-year cohort qualifying benchmark' },
      { label: 'Lab Modules Built', value: '42', detail: 'Open-source experimental apparatus guides' },
    ],
    about: {
      biography: [
        'Julian Mercer is Senior Physics Educator and Science Olympiad Coordinator at Beacon Collegiate Academy. His classrooms prioritize physical intuition before algebraic formalism—inviting students to design tabletop experiments, measure uncertainty honestly, and articulate scientific arguments clearly.',
        'Beyond daily instruction, he mentors early-career STEM teachers across the New England Educators Network and publishes open laboratory guides adopted by public and independent schools.',
      ],
      teachingPhilosophy:
        'Students remember concepts they have measured with their own hands. My duty as a teacher is not to perform brilliance at the board, but to architect moments of genuine curiosity and disciplined inquiry.',
      mission:
        'To ensure every learner—regardless of prior confidence in mathematics—discovers the clarity, rigor, and joy of scientific reasoning.',
      expertiseAreas: [
        'Inquiry-Based Physics Pedagogy',
        'AP Physics C & IB Higher Level Instruction',
        'Low-Cost Laboratory Apparatus Design',
        'Formative Assessment & Mastery Grading',
      ],
      academicInterests: [
        'History of Science in the Classroom',
        'Equitable STEM Bridge Programs',
        'Student Research Fair Advising',
      ],
      highlights: [
        'Presidential Award Finalist for Excellence in Mathematics and Science Teaching.',
        'Coached 18 Regional Physics Olympiad medalists over the past eight academic years.',
        'Authored the district-wide Standards-Based Grading Toolkit for High School Sciences.',
      ],
    },
    education: [
      {
        id: 'edu-tch-1',
        degree: 'M.Ed. in Science Education',
        specialization: 'Physics Curriculum & Laboratory Pedagogy',
        institution: 'Harvard Graduate School of Education',
        year: '2014',
        achievements: 'Urban & Independent STEM Teaching Fellowship Recipient.',
        certifications: ['National Board Certification (AYA Science)', 'AP Physics C Certified Reader'],
      },
      {
        id: 'edu-tch-2',
        degree: 'B.S. in Physics (Magna Cum Laude)',
        specialization: 'Classical & Quantum Mechanics',
        institution: 'Boston College',
        year: '2011',
        achievements: 'Phi Beta Kappa; Undergraduate Teaching Assistant Award.',
      },
    ],
    experience: [
      {
        id: 'exp-tch-1',
        designation: 'Senior Physics Educator & Science Olympiad Advisor',
        institution: 'Beacon Collegiate Academy',
        department: 'Department of Physical Sciences',
        duration: '2016 – Present',
        current: true,
        responsibilities: [
          'Teach AP Physics C (Mechanics & E&M), Honours Physics, and Applied Engineering.',
          'Maintain and modernize the 24-station optics and electromagnetism teaching laboratory.',
          'Advise the 45-member Robotics & Physics Olympiad student society.',
        ],
        leadershipContributions: [
          'Redesigned 9th-grade Foundations in Physical Science, raising female enrollment in senior AP Physics by 38%.',
        ],
      },
      {
        id: 'exp-tch-2',
        designation: 'Physics & Mathematics Teacher',
        institution: 'Northbridge Public High School',
        department: 'STEM Division',
        duration: '2012 – 2016',
        responsibilities: [
          'Instructed Regents and Honours Physics classes for grades 10–12.',
          'Launched after-school peer tutoring clinics for first-generation college applicants.',
        ],
        leadershipContributions: [
          'Co-chaired the School-Wide Interdisciplinary Lab Safety Audit.',
        ],
      },
    ],
    research: {
      overview: 'Action research focused on conceptual retention and lab-first physics instruction.',
      domains: ['Conceptual Change in Mechanics', 'Low-Cost Sensor Instrumentation'],
      ongoingFocus: ['Evaluating micro-controller data loggers in introductory kinematics labs.'],
      projects: [
        {
          id: 'res-tch-1',
          title: 'OpenBench: Arduino-Free Photogates for Underfunded School Labs',
          role: 'Lead Developer & Educator',
          fundingOrBody: 'New England STEM Teachers Grant',
          period: '2023 – 2025',
          summary: 'Modular $18 timing kits paired with bilingual student inquiry worksheets.',
        },
      ],
      labContributions: ['Distributed 140+ open lab kits to partner public high schools.'],
    },
    publications: [
      {
        id: 'pub-tch-1',
        title: 'Starting with Error Bars: Teaching Experimental Honesty in Grade 11',
        authors: 'J. Mercer',
        venue: 'The Physics Teacher',
        year: 2024,
        type: 'article',
        volumeIssue: 'Vol. 62, Issue 5, pp. 340–345',
        doi: '10.1119/5.0189234',
        citations: 21,
        abstract:
          'Presents a three-week introductory laboratory sequence that replaces cookbook verification labs with open-ended uncertainty estimation.',
      },
      {
        id: 'pub-tch-2',
        title: 'Peer Instruction Protocols for Diverse Secondary Science Classrooms',
        authors: 'J. Mercer, S. Alvarez',
        venue: 'NSTA National Conference Proceedings',
        year: 2023,
        type: 'conference',
        citations: 14,
        abstract:
          'Demonstrates measurable gains in conceptual Force Concept Inventory scores using structured small-group whiteboarding.',
      },
    ],
    teaching: {
      methodology:
        'Predict–Observe–Explain cycles, collaborative whiteboard derivations, and iterative mastery retakes designed to reward deep understanding over rote speed.',
      mentorshipSummary:
        'Guided 90+ senior capstone science fair projects and mentored 11 student teachers during their clinical practicum years.',
      courses: [
        {
          id: 'crs-tch-1',
          code: 'PHY-410',
          title: 'AP Physics C: Mechanics & Electromagnetism',
          level: 'Grade 12 Honours',
          summary: 'Calculus-based physical modeling paired with weekly open-inquiry experimental investigations.',
        },
        {
          id: 'crs-tch-2',
          code: 'PHY-201',
          title: 'Conceptual & Experimental Physics',
          level: 'Grade 10 Core',
          summary: 'Hands-on exploration of motion, energy, waves, and circuits through everyday phenomena.',
        },
        {
          id: 'crs-tch-3',
          code: 'ENG-305',
          title: 'Applied Engineering & Instrumentation',
          level: 'Elective Studio',
          summary: 'Design-build studio introducing structural mechanics, sensors, and experimental prototyping.',
        },
      ],
      workshopsAndTraining: [
        'Lead Facilitator: Inquiry Labs on a Modest Budget (Massachusetts Science Educators, 2024)',
        'New Teacher Induction Mentor (2019–Present)',
      ],
      curriculumDevelopment: [
        'Authored Beacon Academy’s 4-year Spiral Science Scope & Sequence.',
        'Created accessible visual study companions for neurodivergent STEM learners.',
      ],
    },
    achievements: [
      {
        id: 'ach-tch-1',
        title: 'Excellence in Secondary Science Teaching Award',
        category: 'Award',
        issuer: 'New England Association of Physics Teachers',
        year: '2024',
        description: 'Recognized for innovative tabletop instrumentation and high student engagement.',
      },
      {
        id: 'ach-tch-2',
        title: 'National Board Certified Teacher (NBCT)',
        category: 'Certification',
        issuer: 'National Board for Professional Teaching Standards',
        year: '2021',
        description: 'Rigorous peer-reviewed certification in Adolescence & Young Adulthood Science.',
      },
    ],
    leadership: {
      overview: 'Departmental lab coordinator and peer mentor.',
      accreditationContributions: [],
      committees: [],
      strategicInitiatives: [],
    },
    conferences: [
      {
        id: 'cnf-tch-1',
        title: 'Workshop: Designing Low-Cost Optics Benches',
        eventRole: 'Workshop Presenter',
        type: 'Workshop',
        organizer: 'American Association of Physics Teachers (AAPT)',
        location: 'Boston, MA',
        year: '2024',
      },
      {
        id: 'cnf-tch-2',
        title: 'Northeast STEM Pedagogy Colloquium',
        eventRole: 'Panelist',
        type: 'Faculty Development',
        organizer: 'Harvard Education Collaborative',
        location: 'Cambridge, MA',
        year: '2023',
      },
    ],
    gallery: [
      {
        id: 'gal-tch-1',
        title: 'Regional Science Educators Keynote',
        category: 'Educator Symposium',
        year: '2024',
        location: 'Boston Auditorium',
        caption: 'Addressing secondary school science faculty on practical inquiry pedagogy.',
        imageUrl: GALLERY_IMAGES.keynote,
      },
      {
        id: 'gal-tch-2',
        title: 'Curriculum Design Roundtable',
        category: 'Faculty Workshop',
        year: '2024',
        location: 'Beacon Science Commons',
        caption: 'Collaborating with regional science teachers on laboratory assessment rubrics.',
        imageUrl: GALLERY_IMAGES.symposium,
      },
      {
        id: 'gal-tch-3',
        title: 'Annual Academic Distinction Convocation',
        category: 'Honors Assembly',
        year: '2023',
        location: 'Academy Great Hall',
        caption: 'Recognizing graduating Physics Olympiad scholars and science fair laureates.',
        imageUrl: GALLERY_IMAGES.ceremony,
      },
    ],
    testimonials: [
      {
        id: 'tes-tch-1',
        quote:
          'Mr. Mercer made physics the class everyone looked forward to. Walking into university engineering felt effortless because we had already learned how to think through experiments.',
        author: 'Aarav Patel',
        role: 'Class of 2022 Alumnus · Mechanical Engineering Undergraduate',
        affiliation: 'MIT',
        category: 'Student',
      },
      {
        id: 'tes-tch-2',
        quote:
          'Julian raises the pedagogical bar for our entire faculty. His willingness to open his classroom and mentor new teachers has strengthened every science course we offer.',
        author: 'Dr. Miriam Caldwell',
        role: 'Academic Dean',
        affiliation: 'Beacon Collegiate Academy',
        category: 'Colleague',
      },
    ],
    contact: {
      email: 'j.mercer@beaconacademy.edu',
      phone: '+1 (617) 555-0192',
      institutionalAddress: 'Science Wing 112, Beacon Collegiate Academy, Boston, MA 02116',
      officeHours: 'Monday–Friday, 15:15 – 16:30 (Student & Parent Conferences)',
      linkedin: 'https://linkedin.com',
      orcid: 'https://orcid.org/0000-0003-4410-8821',
    },
    sections: defaultSectionsForRole('teacher'),
  },

  hod: {
    role: 'hod',
    roleTitle: 'Head of Department (HOD) Portfolio',
    fullName: 'Dr. Kavita Subramanian',
    monogram: 'KS',
    designation: 'Professor & Head of Department of Biotechnology',
    department: 'Department of Biotechnology & Bioprocess Engineering',
    institution: 'National Institute of Technology & Sciences',
    institutionalSubtext: 'NAAC Criterion Lead · NBA Program Chair · Doctoral Supervisor',
    specialization: 'Microbial Bioprocessing, Outcome-Based Curriculum Governance & Research Administration',
    shortIntro:
      'Academic leader and bioprocess researcher directing a 28-faculty department, overseeing NBA/NAAC accreditation excellence, industry-funded laboratories, and 600+ undergraduate and doctoral scholars.',
    portraitUrl: '/src/assets/images/portrait_hod_scientist_1796464375503.jpg',
    primaryColor: '#482735',
    accentColor: '#C4A36A',
    keyMetrics: [
      { label: 'Faculty & Staff Led', value: '34', detail: 'Professors, postdocs & lab engineers' },
      { label: 'Accreditation Standing', value: 'NAAC A++', detail: '6-year NBA Tier-I program renewal' },
      { label: 'Sponsored Grants', value: '$2.4M', detail: 'DBT, DST & industry research chairs' },
      { label: 'Journal Publications', value: '82', detail: 'Peer-reviewed SCI & Scopus papers' },
    ],
    about: {
      biography: [
        'Dr. Kavita Subramanian serves as Professor and Head of the Department of Biotechnology & Bioprocess Engineering. Over seven years of departmental stewardship, she has expanded sponsored research capacity threefold while modernizing laboratory infrastructure and outcome-based education (OBE) frameworks.',
        'Her laboratory investigates sustainable enzymatic bioconversion and circular bio-manufacturing, partnering with national life-science councils and clean-tech enterprises.',
      ],
      teachingPhilosophy:
        'Great departments thrive when research rigor feeds undergraduate curiosity. Every laboratory bench should teach precision, ethical stewardship, and collaborative problem-solving.',
      mission:
        'To build an internationally benchmarked academic department defined by transparent governance, translational research, and equitable student outcomes.',
      expertiseAreas: [
        'Bioprocess Optimization & Enzyme Engineering',
        'Outcome-Based Education (OBE) & NBA/NAAC Compliance',
        'Departmental Strategic Planning & Budgeting',
        'Industry–Academia Translational Consortia',
      ],
      academicInterests: [
        'Circular Bioeconomy Education',
        'Faculty Mentoring Frameworks',
        'Accreditation Quality Metrics',
      ],
      highlights: [
        'Led the department to full 6-year Tier-I NBA Accreditation with zero non-compliance observations.',
        'Established two Center-of-Excellence Wet Laboratories funded through national science grants.',
        'Increased doctoral fellowship placements and patent filings by 140% since 2020.',
      ],
    },
    education: [
      {
        id: 'edu-hod-1',
        degree: 'Ph.D. in Biochemical Engineering',
        specialization: 'Immobilized Biocatalysts & Reactor Scale-Up',
        institution: 'Indian Institute of Technology Madras',
        year: '2010',
        achievements: 'Institute Research Excellence Award; 4 granted process patents.',
        certifications: ['NBA Outcome-Based Accreditation Evaluator', 'ISO/IEC 17025 Lab Quality Lead'],
      },
      {
        id: 'edu-hod-2',
        degree: 'M.Tech. in Industrial Biotechnology',
        specialization: 'Fermentation Technology',
        institution: 'Anna University',
        year: '2006',
        achievements: 'University Gold Medalist (First Rank).',
      },
      {
        id: 'edu-hod-3',
        degree: 'B.Tech. in Biotechnology',
        specialization: 'Bioprocess Fundamentals',
        institution: 'PSG College of Technology',
        year: '2004',
        achievements: 'Distinction with First Class Honors.',
      },
    ],
    experience: [
      {
        id: 'exp-hod-1',
        designation: 'Professor & Head of Department (HOD)',
        institution: 'National Institute of Technology & Sciences',
        department: 'Department of Biotechnology & Bioprocess Engineering',
        duration: '2020 – Present',
        current: true,
        responsibilities: [
          'Direct academic scheduling, faculty workload allocation, and annual departmental budgets for 620 students.',
          'Chair the Board of Studies (BoS) and Departmental Research Committee (DRC).',
          'Coordinate NAAC Criterion III & NBA Program Outcome attainment audits.',
        ],
        leadershipContributions: [
          'Launched the B.Tech Honours Track in Computational Biomanufacturing with 100% placement.',
          'Signed 9 MoUs with national biopharma institutes for paid graduate internships.',
        ],
      },
      {
        id: 'exp-hod-2',
        designation: 'Associate Professor',
        institution: 'National Institute of Technology & Sciences',
        department: 'Department of Biotechnology',
        duration: '2015 – 2020',
        responsibilities: [
          'Taught Bioreactor Design and Downstream Processing.',
          'Supervised 8 Ph.D. dissertations and 24 M.Tech. theses.',
        ],
        leadershipContributions: [
          'Served as Departmental NBA Coordinator for 2018 accreditation cycle.',
        ],
      },
    ],
    research: {
      overview:
        'Translational bioprocess engineering focused on green biocatalysis and pilot-scale fermentation systems.',
      domains: [
        'Enzymatic Valorization of Agricultural Residues',
        'Continuous Perfusion Bioreactor Control',
        'Biosafety & Quality Engineering Education',
      ],
      ongoingFocus: [
        'Pilot-scale validation of thermostable cellulase variants for bio-based packaging polymers.',
      ],
      projects: [
        {
          id: 'res-hod-1',
          title: 'Sustainable Biopolymer Synthesis from Lignocellulosic Waste',
          role: 'Principal Investigator',
          fundingOrBody: 'Department of Biotechnology (DBT) National Grant',
          period: '2022 – 2026',
          summary: 'Multi-partner initiative scaling green enzymatic hydrolysis from 5L to 200L pilot reactors.',
        },
        {
          id: 'res-hod-2',
          title: 'Smart Fermentation Telemetry for Academic Pilot Plants',
          role: 'Co-Principal Investigator',
          fundingOrBody: 'Science & Engineering Research Board (SERB)',
          period: '2021 – 2024',
          summary: 'Real-time dissolved oxygen and biomass soft-sensing for undergraduate and graduate training.',
        },
      ],
      labContributions: [
        'Established the Central Bioprocess Pilot Facility (BSL-2 compliant).',
        'Mentored 6 faculty members in securing their first independent extramural research grants.',
      ],
    },
    publications: [
      {
        id: 'pub-hod-1',
        title: 'Kinetic Modeling of Immobilized Laccase Systems in Continuous Packed-Bed Reactors',
        authors: 'K. Subramanian, R. Nair, V. Menon',
        venue: 'Bioresource Technology',
        year: 2025,
        type: 'journal',
        volumeIssue: 'Vol. 394, 130214',
        doi: '10.1016/j.biortech.2024.130214',
        citations: 31,
        abstract:
          'Evaluates mass-transfer limitations and operational half-life across 40 continuous cycles in pilot-scale enzyme columns.',
      },
      {
        id: 'pub-hod-2',
        title: 'Implementing Outcome-Based Rubrics in Undergraduate Bioprocess Laboratories',
        authors: 'K. Subramanian, A. Deshmukh',
        venue: 'European Journal of Engineering Education',
        year: 2024,
        type: 'journal',
        volumeIssue: 'Vol. 49, No. 3, pp. 412–428',
        doi: '10.1080/03043797.2023.229110',
        citations: 24,
        abstract:
          'Presents quantitative CO-PO attainment mapping strategies that reduced laboratory assessment variance across cohorts.',
      },
      {
        id: 'pub-hod-3',
        title: 'Handbook of Downstream Bioprocess Validation',
        authors: 'K. Subramanian (Ed.)',
        venue: 'Springer Academic Monographs',
        year: 2023,
        type: 'book',
        volumeIssue: '418 pp.',
        doi: '10.1007/978-981-99-1142-4',
        citations: 78,
        abstract: 'Comprehensive reference text for graduate engineering programs and regulatory biomanufacturing teams.',
      },
    ],
    teaching: {
      methodology:
        'Case-anchored engineering design problems paired with hands-on pilot-scale reactor trials and structured outcome-based feedback.',
      mentorshipSummary: 'Guided 14 Ph.D. scholars and 45+ postgraduate theses to completion.',
      courses: [
        {
          id: 'crs-hod-1',
          code: 'BT-402',
          title: 'Bioreactor Design & Scale-Up Engineering',
          level: 'Senior Undergraduate',
          summary: 'Transport phenomena, aeration kinetics, and industrial sterilization design.',
        },
        {
          id: 'crs-hod-2',
          code: 'BT-611',
          title: 'Advanced Enzyme Technology & Biocatalysis',
          level: 'Postgraduate Core',
          summary: 'Protein immobilization, kinetic characterization, and reactor stability.',
        },
      ],
      workshopsAndTraining: [
        'Convener: 5-Day National FDP on Outcome-Based Education & NBA Documentation (2024)',
        'Host: Biosafety & Good Laboratory Practice (GLP) Certification Series',
      ],
      curriculumDevelopment: [
        'Chaired 2022–2024 NEP-aligned Curriculum Revision adding multidisciplinary minors.',
      ],
    },
    achievements: [
      {
        id: 'ach-hod-1',
        title: 'Distinguished Academic Leadership Award',
        category: 'Institutional',
        issuer: 'National Engineering Education Forum',
        year: '2024',
        description: 'Honored for exemplary departmental turnaround in research funding and NBA Tier-I standing.',
      },
      {
        id: 'ach-hod-2',
        title: 'Biotech Research Society Fellowship',
        category: 'Fellowship',
        issuer: 'BRSI',
        year: '2022',
        description: 'Conferred for sustained contributions to industrial enzymology.',
      },
    ],
    leadership: {
      overview:
        'Comprehensive academic administration spanning curriculum governance, accreditation audits, faculty recruitment, and industry partnerships.',
      accreditationContributions: [
        'Lead Coordinator for NBA Tier-I Accreditation (2022–2028 cycle) achieving 815/1000 assessment score.',
        'Authored the Departmental Self-Study Report (SSR) for NAAC A++ Institutional Re-accreditation.',
        'Established automated Course Outcome–Program Outcome (CO-PO) analytics across 42 courses.',
      ],
      committees: [
        {
          id: 'com-hod-1',
          role: 'Chairperson',
          body: 'Board of Studies & Departmental Academic Council',
          period: '2020 – Present',
        },
        {
          id: 'com-hod-2',
          role: 'Member',
          body: 'Internal Quality Assurance Cell (IQAC) & Academic Senate',
          period: '2019 – Present',
        },
      ],
      strategicInitiatives: [
        {
          id: 'str-hod-1',
          title: 'Departmental Research Seed & Travel Endowment',
          outcome: 'Supported 18 early-career faculty and 45 Ph.D. scholars at international conferences.',
          year: '2023',
        },
        {
          id: 'str-hod-2',
          title: 'Industry Advisory & Internship Board',
          outcome: 'Secured 100% final-year industrial training placement for three consecutive batches.',
          year: '2022',
        },
      ],
    },
    conferences: [
      {
        id: 'cnf-hod-1',
        title: 'International Symposium on Bioprocess Sustainability',
        eventRole: 'Conference Chair',
        type: 'International Conference',
        organizer: 'NIT Sciences & Asian Bioengineering Federation',
        location: 'Chennai, India',
        year: '2024',
      },
      {
        id: 'cnf-hod-2',
        title: 'National Workshop on NBA SAR Preparation & Quality Audits',
        eventRole: 'Keynote Resource Expert',
        type: 'Faculty Development',
        organizer: 'Higher Education Quality Council',
        location: 'Bengaluru, India',
        year: '2023',
      },
    ],
    gallery: [
      {
        id: 'gal-hod-1',
        title: 'National Accreditation & Quality Address',
        category: 'Leadership Forum',
        year: '2024',
        location: 'Main Academic Auditorium',
        caption: 'Presenting the Departmental Outcome-Based Education framework to visiting peer assessors.',
        imageUrl: GALLERY_IMAGES.keynote,
      },
      {
        id: 'gal-hod-2',
        title: 'Board of Studies & Industry Advisory Meeting',
        category: 'Governance',
        year: '2024',
        location: 'Senate Conference Hall',
        caption: 'Reviewing the revised B.Tech Biotechnology syllabus with external academic and industry experts.',
        imageUrl: GALLERY_IMAGES.symposium,
      },
      {
        id: 'gal-hod-3',
        title: 'Departmental Research Excellence Honors',
        category: 'Convocation',
        year: '2023',
        location: 'Institute Convocation Hall',
        caption: 'Felicitating graduating doctoral scholars and national fellowship awardees.',
        imageUrl: GALLERY_IMAGES.ceremony,
      },
    ],
    testimonials: [
      {
        id: 'tes-hod-1',
        quote:
          'Under Dr. Subramanian’s leadership, our department gained not just upgraded labs, but a transparent, supportive culture where junior faculty can flourish.',
        author: 'Dr. Arvind Krishnan',
        role: 'Associate Professor of Bioprocess Engineering',
        affiliation: 'National Institute of Technology & Sciences',
        category: 'Colleague',
      },
      {
        id: 'tes-hod-2',
        quote:
          'Her meticulous mentorship during my Ph.D. enabled two high-impact publications and a seamless transition into postdoctoral research.',
        author: 'Dr. Sneha Kulkarni',
        role: 'Postdoctoral Fellow',
        affiliation: 'ETH Zürich',
        category: 'Research Scholar',
      },
    ],
    contact: {
      email: 'hod.biotech@nits-academic.edu',
      phone: '+91 44 2257 4100',
      institutionalAddress: 'Office of the Head, Dept. of Biotechnology, Academic Block C, Chennai 600036',
      officeHours: 'Monday–Friday, 10:30 – 12:30 & 15:00 – 16:30',
      linkedin: 'https://linkedin.com',
      googleScholar: 'https://scholar.google.com',
      orcid: 'https://orcid.org/0000-0001-9823-4412',
      researchGate: 'https://researchgate.net',
    },
    sections: defaultSectionsForRole('hod'),
  },

  principal: {
    role: 'principal',
    roleTitle: 'Principal Portfolio',
    fullName: 'Dr. Arthur Pendelton',
    monogram: 'AP',
    designation: 'Principal & Chief Academic Officer',
    department: 'Office of the Principal',
    institution: 'St. Jude’s Collegiate Institute, Edinburgh',
    institutionalSubtext: '2,800 Students · 165 Faculty · Accredited Autonomous Institution',
    specialization: 'Institutional Governance, Accreditation Stewardship & Holistic Academic Strategy',
    shortIntro:
      'Seasoned academic administrator and educational reformer with 24 years in higher and collegiate education—leading campus transformation, accreditation excellence, and student-centered institutional governance.',
    portraitUrl: '/src/assets/images/portrait_educator_male_1796464373933.jpg',
    primaryColor: '#482735',
    accentColor: '#C4A36A',
    keyMetrics: [
      { label: 'Institutional Service', value: '24 Years', detail: 'Principal, Vice Principal & Chair roles' },
      { label: 'Campus Enrollment', value: '2,800+', detail: 'Across 14 academic divisions' },
      { label: 'Graduation Rate', value: '98.4%', detail: '5-year institutional benchmark' },
      { label: 'Endowment Growth', value: '+165%', detail: 'Scholarships & library modernization' },
    ],
    about: {
      biography: [
        'Dr. Arthur Pendelton has served as Principal of St. Jude’s Collegiate Institute since 2018, guiding the historic 110-year-old institution through comprehensive academic modernization, digital library expansion, and international accreditation renewal.',
        'Trained originally as a historian of education, he believes institutional administration is fundamentally a moral and intellectual stewardship—creating the conditions in which teachers teach freely and students learn deeply.',
      ],
      teachingPhilosophy:
        'An institution’s character is revealed not in its brochures, but in the daily dignity of its classrooms, the fairness of its governance, and the support extended to every student.',
      mission:
        'To nurture an intellectually rigorous, financially accessible, and civic-minded collegiate community anchored in enduring scholarly standards.',
      expertiseAreas: [
        'Institutional Accreditation & Quality Assurance',
        'Academic Policy & Faculty Governance',
        'Campus Master Planning & Endowment Strategy',
        'Student Welfare & Scholarship Access',
      ],
      academicInterests: [
        'History of Collegiate Architecture & Libraries',
        'First-Generation Student Retention Models',
        'Ethical Institutional Leadership',
      ],
      highlights: [
        'Directed the £12M Centennial Library & Science Pavilion capital campaign to on-time completion.',
        'Achieved top-tier Institutional Quality Commendation across all six review domains in 2023.',
        'Expanded need-blind academic bursaries to support 32% of incoming scholars.',
      ],
    },
    education: [
      {
        id: 'edu-pri-1',
        degree: 'Ed.D. in Higher Education Leadership & Policy',
        specialization: 'Institutional Governance & Quality Systems',
        institution: 'University of Edinburgh',
        year: '2007',
        achievements: 'Scottish Educational Leadership Fellow.',
        certifications: ['Chartered Academic Administrator', 'National Accreditation Peer Chair'],
      },
      {
        id: 'edu-pri-2',
        degree: 'M.A. in Modern History',
        specialization: 'Civic Institutions & Education',
        institution: 'University of St Andrews',
        year: '2001',
        achievements: 'First Class Honors.',
      },
    ],
    experience: [
      {
        id: 'exp-pri-1',
        designation: 'Principal & Chief Academic Officer',
        institution: 'St. Jude’s Collegiate Institute',
        department: 'Executive Administration',
        duration: '2018 – Present',
        current: true,
        responsibilities: [
          'Provide executive academic and operational leadership for 165 faculty members and 2,800 students.',
          'Chair the Governing Academic Council, Finance & Estates Board, and Quality Assurance Cell.',
          'Represent the Institute before national accreditation bodies, alumni trusts, and civic partners.',
        ],
        leadershipContributions: [
          'Introduced the Faculty Sabbatical & Pedagogical Innovation Grant program.',
          'Led institutional transition to interdisciplinary honors pathways with zero drop in retention.',
        ],
      },
      {
        id: 'exp-pri-2',
        designation: 'Vice Principal (Academic Affairs)',
        institution: 'Westbrook College of Arts & Sciences',
        department: 'Academic Administration',
        duration: '2012 – 2018',
        responsibilities: [
          'Oversaw curriculum approvals, examination integrity, and faculty appraisal frameworks.',
          'Coordinated two successful institutional re-accreditation cycles.',
        ],
        leadershipContributions: [
          'Built the Academic Advising & Early Intervention Center, lifting student progression by 11%.',
        ],
      },
    ],
    research: {
      overview: 'Policy scholarship on collegiate governance and student retention.',
      domains: ['Accreditation Policy', 'Educational Equity'],
      ongoingFocus: ['Longitudinal study of need-blind bursary outcomes.'],
      projects: [],
      labContributions: [],
    },
    publications: [
      {
        id: 'pub-pri-1',
        title: 'Stewardship Over Metrics: Reclaiming Trust in Collegiate Quality Assurance',
        authors: 'A. Pendelton',
        venue: 'Journal of Educational Administration & History',
        year: 2024,
        type: 'journal',
        volumeIssue: 'Vol. 56, No. 1, pp. 18–35',
        doi: '10.1080/00220620.2024.118204',
        citations: 29,
        abstract:
          'Examines how collegial peer review and qualitative teaching portfolios balance quantitative accreditation dashboards.',
      },
      {
        id: 'pub-pri-2',
        title: 'Building Enduring Colleges: Essays on Academic Governance',
        authors: 'A. Pendelton',
        venue: 'Edinburgh Academic Press',
        year: 2021,
        type: 'book',
        volumeIssue: '248 pp.',
        citations: 54,
        abstract:
          'Collection of policy essays addressing faculty autonomy, endowment stewardship, and campus civic culture.',
      },
    ],
    teaching: {
      methodology: 'Continues to teach one annual freshman honors seminar on Civic Institutions to stay closely connected to student life.',
      mentorshipSummary: 'Mentored 12 department chairs and vice principals into senior institutional leadership.',
      courses: [
        {
          id: 'crs-pri-1',
          code: 'CIV-101',
          title: 'The Idea of the University: History & Purpose',
          level: 'First-Year Honours Seminar',
          summary: 'Explores the intellectual, civic, and ethical evolution of higher learning.',
        },
      ],
      workshopsAndTraining: ['Annual Academic Leadership Retreat for Department Chairs'],
      curriculumDevelopment: ['Oversaw the 2022 Core Liberal Arts & Sciences Curriculum Renewal'],
    },
    achievements: [
      {
        id: 'ach-pri-1',
        title: 'National Exemplary Principal Citation',
        category: 'Award',
        issuer: 'Council of Collegiate Educators',
        year: '2024',
        description: 'Recognized for ethical governance, library expansion, and student scholarship growth.',
      },
      {
        id: 'ach-pri-2',
        title: 'Institutional Quality Gold Commendation',
        category: 'Institutional',
        issuer: 'Higher Education Quality Agency',
        year: '2023',
        description: 'Awarded to St. Jude’s Collegiate Institute under his principalship.',
      },
    ],
    leadership: {
      overview:
        'Executive institutional administration grounded in transparent faculty governance, accreditation rigor, and community trust.',
      accreditationContributions: [
        'Chaired the Institutional Steering Committee for full 7-year Accreditation Renewal (2023).',
        'Served as External Peer Team Chair for 8 collegiate institutional evaluations nationwide.',
      ],
      committees: [
        {
          id: 'com-pri-1',
          role: 'Ex-Officio Chair',
          body: 'Board of Governors & Academic Council',
          period: '2018 – Present',
        },
        {
          id: 'com-pri-2',
          role: 'Council Member',
          body: 'National Association of Autonomous Principals',
          period: '2020 – Present',
        },
      ],
      strategicInitiatives: [
        {
          id: 'str-pri-1',
          title: 'Vision 2030 Campus Sustainability & Library Plan',
          outcome: 'Reduced campus energy footprint by 42% while doubling study seating.',
          year: '2024',
        },
        {
          id: 'str-pri-2',
          title: 'First-Generation Scholars Endowment',
          outcome: 'Raised £4.2M supporting full tuition for 140 scholars annually.',
          year: '2022',
        },
      ],
    },
    conferences: [
      {
        id: 'cnf-pri-1',
        title: 'Convocation Address: Integrity in Institutional Leadership',
        eventRole: 'Keynote Speaker',
        type: 'Keynote Lecture',
        organizer: 'Association of Collegiate Principals',
        location: 'Edinburgh, UK',
        year: '2024',
      },
      {
        id: 'cnf-pri-2',
        title: 'Symposium on Sustainable Campus Governance',
        eventRole: 'Chair & Host',
        type: 'International Conference',
        organizer: 'St. Jude’s Collegiate Institute',
        location: 'Edinburgh, UK',
        year: '2023',
      },
    ],
    gallery: [
      {
        id: 'gal-pri-1',
        title: 'Opening Convocation Address',
        category: 'Institutional Address',
        year: '2024',
        location: 'Collegiate Great Hall',
        caption: 'Welcoming the incoming matriculating cohort and faculty fellows.',
        imageUrl: GALLERY_IMAGES.keynote,
      },
      {
        id: 'gal-pri-2',
        title: 'Board of Governors Strategic Review',
        category: 'Governance',
        year: '2024',
        location: 'Principal’s Council Room',
        caption: 'Reviewing the Vision 2030 endowment and faculty research roadmap.',
        imageUrl: GALLERY_IMAGES.symposium,
      },
      {
        id: 'gal-pri-3',
        title: 'Annual Commencement & Faculty Medals',
        category: 'Convocation',
        year: '2024',
        location: 'Main Quadrangle Auditorium',
        caption: 'Conferring institutional fellowships and graduate distinctions.',
        imageUrl: GALLERY_IMAGES.ceremony,
      },
    ],
    testimonials: [
      {
        id: 'tes-pri-1',
        quote:
          'Dr. Pendelton leads with rare calm and moral clarity. Under his principalship, faculty morale, research output, and student access have all reached historic highs.',
        author: 'Lady Margaret Henderson',
        role: 'Chair of the Board of Trustees',
        affiliation: 'St. Jude’s Collegiate Institute',
        category: 'Colleague',
      },
      {
        id: 'tes-pri-2',
        quote:
          'Even with thousands of students on campus, the Principal knew our names, attended our debates, and defended student journalism.',
        author: 'Thomas Gallagher',
        role: 'Student Union President (2023–2024)',
        affiliation: 'St. Jude’s Alumni Association',
        category: 'Student',
      },
    ],
    contact: {
      email: 'principal@stjude-collegiate.edu',
      phone: '+44 131 555 0100',
      institutionalAddress: 'Principal’s Lodge, Old Quadrangle, St. Jude’s Collegiate Institute, Edinburgh EH8 9YL',
      officeHours: 'Open Faculty & Student Forum: Wednesdays, 16:00 – 17:30',
      linkedin: 'https://linkedin.com',
      orcid: 'https://orcid.org/0000-0002-7741-9023',
    },
    sections: defaultSectionsForRole('principal'),
  },

  dean: {
    role: 'dean',
    roleTitle: 'Dean / Academic Director Portfolio',
    fullName: 'Prof. Dr. Nadia Al-Mansoor',
    monogram: 'NA',
    designation: 'Dean of the Faculty of Architecture & Sustainable Urbanism',
    department: 'School of Built Environment & Policy',
    institution: 'Metropolitan University of Design & Technology',
    institutionalSubtext: 'Member, University Executive Senate · UNESCO Chair Co-Director',
    specialization: 'Climate-Resilient Urban Design, Interdisciplinary Academic Strategy & Global Partnerships',
    shortIntro:
      'Academic Director and Dean overseeing five research departments, 110 faculty, and international studio partnerships—advancing climate-resilient urbanism and cross-faculty research excellence.',
    portraitUrl: '/src/assets/images/portrait_hod_scientist_1796464375503.jpg',
    primaryColor: '#482735',
    accentColor: '#C4A36A',
    keyMetrics: [
      { label: 'Departments Directed', value: '5 Divisions', detail: '110 faculty & 1,900 students' },
      { label: 'Global Partnerships', value: '22 MoUs', detail: 'Joint studios across 4 continents' },
      { label: 'Research Portfolio', value: '$6.8M', detail: 'Active international urbanism grants' },
      { label: 'Monographs & Papers', value: '74', detail: 'Published across architecture & policy' },
    ],
    about: {
      biography: [
        'Prof. Dr. Nadia Al-Mansoor serves as Dean of the Faculty of Architecture & Sustainable Urbanism. An architect-scholar trained in Zurich and London, she leads academic strategy, tenure-track faculty development, and major cross-disciplinary research initiatives linking urban morphology with climate resilience.',
        'She has curated international architectural exhibitions, advised municipal housing commissions, and built dual-degree graduate studios connecting scholars in Europe, South Asia, and North Africa.',
      ],
      teachingPhilosophy:
        'Design and policy education must never retreat into isolated studios; our students learn best when seated alongside civil engineers, historians, and municipal communities.',
      mission:
        'To shape an academic school where architectural craft, environmental science, and civic responsibility converge.',
      expertiseAreas: [
        'Executive Academic Direction & Tenure Governance',
        'Passive Thermal Urbanism & Heritage Conservation',
        'International Dual-Degree Program Architecture',
        'Large-Scale Interdisciplinary Research Grants',
      ],
      academicInterests: [
        'Vernacular Thermal Materials',
        'Public Space Equity',
        'Design Pedagogy Reform',
      ],
      highlights: [
        'Appointed Co-Director of the UNESCO Chair in Resilient Heritage Cities (2023).',
        'Launched the Interdisciplinary Urban Climate Lab uniting 3 university faculties.',
        'Secured accreditation from both RIBA and international urban planning boards.',
      ],
    },
    education: [
      {
        id: 'edu-dean-1',
        degree: 'Dr. sc. ETH (Doctor of Sciences in Architecture)',
        specialization: 'Passive Urban Microclimates',
        institution: 'ETH Zürich',
        year: '2009',
        achievements: 'ETH Silver Medal for Outstanding Doctoral Dissertation.',
        certifications: ['RIBA Chartered Educator', 'Executive Leadership in Higher Education (Oxford)'],
      },
      {
        id: 'edu-dean-2',
        degree: 'M.Arch. in Urbanism',
        specialization: 'Civic Infrastructure',
        institution: 'Architectural Association (AA), London',
        year: '2004',
        achievements: 'Honours Prize for Urban Thesis.',
      },
    ],
    experience: [
      {
        id: 'exp-dean-1',
        designation: 'Dean & Academic Director',
        institution: 'Metropolitan University of Design & Technology',
        department: 'Faculty of Architecture & Sustainable Urbanism',
        duration: '2021 – Present',
        current: true,
        responsibilities: [
          'Steward academic vision, faculty hiring, promotion & tenure committees across 5 departments.',
          'Manage $14M annual faculty operating budget and international research endowments.',
          'Lead global university alliances and joint doctoral exchange programs.',
        ],
        leadershipContributions: [
          'Established the Visiting Global Fellows Chair bringing 8 international practitioners annually.',
          'Raised extramural research funding by 95% within three academic years.',
        ],
      },
      {
        id: 'exp-dean-2',
        designation: 'Director of Graduate Studies & Professor',
        institution: 'Delft Institute of Urban Systems',
        department: 'Faculty of Built Environment',
        duration: '2014 – 2021',
        responsibilities: [
          'Directed 140 M.Sc. thesis studios annually and supervised 11 Ph.D. candidates.',
        ],
        leadershipContributions: [
          'Chaired European Accreditation Task Force for Sustainable Urbanism.',
        ],
      },
    ],
    research: {
      overview:
        'Cross-disciplinary investigations into urban heat mitigation, adaptive civic heritage, and low-carbon construction.',
      domains: [
        'Urban Microclimate Modeling',
        'Adaptive Reuse of Industrial Heritage',
        'Low-Carbon Structural Masonry',
      ],
      ongoingFocus: [
        'Co-directing multi-city sensor networks evaluating shaded public courtyards across Mediterranean cities.',
      ],
      projects: [
        {
          id: 'res-dean-1',
          title: 'CoolCourtyards: Passive Cooling Retrofits for High-Density Historic Districts',
          role: 'Principal Investigator',
          fundingOrBody: 'Horizon Global Cities Initiative',
          period: '2023 – 2027',
          summary: 'Collaborative study across four university partner labs testing breathable lime-mineral urban surfaces.',
        },
      ],
      labContributions: [
        'Founded the Urban Climate Fabrication & Simulation Studio.',
      ],
    },
    publications: [
      {
        id: 'pub-dean-1',
        title: 'Thermal Commons: Reimagining Street Geometry for Warming Cities',
        authors: 'N. Al-Mansoor, L. Vermeer',
        venue: 'Journal of Sustainable Urbanism & Architecture',
        year: 2025,
        type: 'journal',
        volumeIssue: 'Vol. 31, Issue 1, pp. 12–34',
        doi: '10.1016/j.jsua.2025.01.004',
        citations: 53,
        abstract:
          'Synthesizes empirical microclimate telemetry from twelve historic neighborhoods to propose zoning reform guidelines.',
      },
      {
        id: 'pub-dean-2',
        title: 'The Civic Section: Architecture, Climate, and Institutional Form',
        authors: 'N. Al-Mansoor',
        venue: 'ETH / Birkhäuser Monograph Series',
        year: 2023,
        type: 'book',
        volumeIssue: '288 pp.',
        doi: '10.1515/9783035628410',
        citations: 91,
        abstract:
          'Examines how university campuses, civic libraries, and public halls mediate urban ecology and democratic life.',
      },
    ],
    teaching: {
      methodology: 'Vertical studio critiques uniting doctoral researchers, master’s candidates, and municipal planners.',
      mentorshipSummary: 'Supervised 16 Ph.D. graduates now teaching across 11 countries.',
      courses: [
        {
          id: 'crs-dean-1',
          code: 'ARC-701',
          title: 'Doctoral Colloquium: Urban Form & Climate Policy',
          level: 'Ph.D. Seminar',
          summary: 'Critical reading and methodological framing for built-environment doctoral candidates.',
        },
      ],
      workshopsAndTraining: ['Global Deans Forum on Climate-Literate Design Curricula'],
      curriculumDevelopment: ['Launched Joint M.Sc. in Resilient Urban Heritage (2022)'],
    },
    achievements: [
      {
        id: 'ach-dean-1',
        title: 'UNESCO Chair Appointment in Resilient Heritage Cities',
        category: 'Fellowship',
        issuer: 'UNESCO Higher Education Division',
        year: '2023',
        description: 'Recognizes international research and academic capacity building.',
      },
      {
        id: 'ach-dean-2',
        title: 'Award for Excellence in Architectural Education',
        category: 'Award',
        issuer: 'European Association for Architectural Education',
        year: '2022',
        description: 'Conferred for studio curriculum innovation and cross-disciplinary leadership.',
      },
    ],
    leadership: {
      overview:
        'Strategic executive direction of multi-departmental academic excellence, international accreditation, and research translation.',
      accreditationContributions: [
        'Secured 5-year unconditional RIBA & European Urbanism Board re-accreditation (2023).',
        'Co-authored the University-Wide Climate & Campus Net-Zero Academic Mandate.',
      ],
      committees: [
        {
          id: 'com-dean-1',
          role: 'Dean & Chair',
          body: 'Faculty Executive Board & Tenure Review Panel',
          period: '2021 – Present',
        },
        {
          id: 'com-dean-2',
          role: 'Member',
          body: 'University Research Strategy Council',
          period: '2021 – Present',
        },
      ],
      strategicInitiatives: [
        {
          id: 'str-dean-1',
          title: 'Global Studio Exchange Consortium',
          outcome: 'Funded 180+ student and faculty exchanges across 22 partner schools.',
          year: '2024',
        },
      ],
    },
    conferences: [
      {
        id: 'cnf-dean-1',
        title: 'Keynote: Designing the Resilient Civic University',
        eventRole: 'Plenary Keynote',
        type: 'Keynote Lecture',
        organizer: 'Global Deans Summit on Sustainability',
        location: 'Zürich, Switzerland',
        year: '2025',
      },
      {
        id: 'cnf-dean-2',
        title: 'International Biennale Faculty Symposium',
        eventRole: 'Chair & Moderator',
        type: 'International Conference',
        organizer: 'Venice Architecture Academic Forum',
        location: 'Venice, Italy',
        year: '2023',
      },
    ],
    gallery: [
      {
        id: 'gal-dean-1',
        title: 'Plenary Address on Urban Climate Pedagogy',
        category: 'Keynote Lecture',
        year: '2025',
        location: 'Auditorium Maximum',
        caption: 'Addressing international deans and architectural educators on climate-first curricula.',
        imageUrl: GALLERY_IMAGES.keynote,
      },
      {
        id: 'gal-dean-2',
        title: 'Interdisciplinary Urban Climate Consortium',
        category: 'Research Seminar',
        year: '2024',
        location: 'Dean’s Council Studio',
        caption: 'Convening faculty chairs and municipal urbanists for the CoolCourtyards review.',
        imageUrl: GALLERY_IMAGES.symposium,
      },
      {
        id: 'gal-dean-3',
        title: 'Faculty Graduation & Fellowship Ceremony',
        category: 'Convocation',
        year: '2024',
        location: 'University Great Hall',
        caption: 'Presiding over the annual conferral of M.Arch. and doctoral degrees.',
        imageUrl: GALLERY_IMAGES.ceremony,
      },
    ],
    testimonials: [
      {
        id: 'tes-dean-1',
        quote:
          'Dean Al-Mansoor turned five separate departments into a cohesive intellectual powerhouse without ever compromising individual studio autonomy.',
        author: 'Prof. Lukas Vermeer',
        role: 'Chair of Urban Hydrology',
        affiliation: 'Delft Institute of Urban Systems',
        category: 'Academic Collaborator',
      },
      {
        id: 'tes-dean-2',
        quote:
          'Her doctoral colloquium gave me the theoretical clarity and international network that shaped my entire academic career.',
        author: 'Dr.Tariq Haddad',
        role: 'Assistant Professor of Urban Design',
        affiliation: 'American University of Beirut',
        category: 'Research Scholar',
      },
    ],
    contact: {
      email: 'dean.architecture@mudt-academic.edu',
      phone: '+41 44 555 0180',
      institutionalAddress: 'Dean’s Office, Pavilion North, Metropolitan University of Design & Technology',
      officeHours: 'Faculty & Doctoral Consultation: Thursdays, 13:30 – 16:00',
      linkedin: 'https://linkedin.com',
      googleScholar: 'https://scholar.google.com',
      orcid: 'https://orcid.org/0000-0002-5591-3104',
      researchGate: 'https://researchgate.net',
    },
    sections: defaultSectionsForRole('dean'),
  },
};
