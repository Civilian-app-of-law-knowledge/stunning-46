// ============================================================================
// Law Library – Seeded Sample Items
// US Constitution Amendments + Example Statutes
// ============================================================================

export interface LawLibraryItem {
  id: string;
  category: 'constitutional' | 'statute' | 'case_law' | 'regulation';
  title: string;
  citation: string;
  summary: string;
  fullText: string;
  jurisdiction: string;
  tags: string[];
  sourceUrl: string;
}

export const LAW_LIBRARY_ITEMS: LawLibraryItem[] = [
  // ── Constitutional Amendments ────────────────────────────────────────────
  {
    id: 'const-amend-1',
    category: 'constitutional',
    title: 'First Amendment – Free Speech & Religion',
    citation: 'U.S. Const. amend. I',
    summary:
      'Prohibits laws abridging freedom of speech, press, assembly, or petition, and prohibits government establishment of religion or interference with free exercise.',
    fullText:
      'Congress shall make no law respecting an establishment of religion, or prohibiting the free exercise thereof; or abridging the freedom of speech, or of the press; or the right of the people peaceably to assemble, and to petition the Government for a redress of grievances.',
    jurisdiction: 'Federal',
    tags: ['speech', 'religion', 'press', 'assembly', 'petition'],
    sourceUrl: 'https://constitution.congress.gov/constitution/amendment-1/',
  },
  {
    id: 'const-amend-4',
    category: 'constitutional',
    title: 'Fourth Amendment – Search & Seizure',
    citation: 'U.S. Const. amend. IV',
    summary:
      'Protects against unreasonable searches and seizures; requires warrants to be supported by probable cause.',
    fullText:
      'The right of the people to be secure in their persons, houses, papers, and effects, against unreasonable searches and seizures, shall not be violated, and no Warrants shall issue, but upon probable cause, supported by Oath or affirmation, and particularly describing the place to be searched, and the persons or things to be seized.',
    jurisdiction: 'Federal',
    tags: ['search', 'seizure', 'warrant', 'probable cause', 'privacy'],
    sourceUrl: 'https://constitution.congress.gov/constitution/amendment-4/',
  },
  {
    id: 'const-amend-5',
    category: 'constitutional',
    title: 'Fifth Amendment – Due Process & Self-Incrimination',
    citation: 'U.S. Const. amend. V',
    summary:
      'Protects against double jeopardy, self-incrimination, and deprivation of life, liberty, or property without due process.',
    fullText:
      'No person shall be held to answer for a capital, or otherwise infamous crime, unless on a presentment or indictment of a Grand Jury, except in cases arising in the land or naval forces, or in the Militia, when in actual service in time of War or public danger; nor shall any person be subject for the same offence to be twice put in jeopardy of life or limb; nor shall be compelled in any criminal case to be a witness against himself, nor be deprived of life, liberty, or property, without due process of law; nor shall private property be taken for public use, without just compensation.',
    jurisdiction: 'Federal',
    tags: ['due process', 'self-incrimination', 'double jeopardy', 'grand jury'],
    sourceUrl: 'https://constitution.congress.gov/constitution/amendment-5/',
  },
  {
    id: 'const-amend-6',
    category: 'constitutional',
    title: 'Sixth Amendment – Right to Counsel & Fair Trial',
    citation: 'U.S. Const. amend. VI',
    summary:
      'Guarantees the right to a speedy and public trial, an impartial jury, to be informed of charges, to confront witnesses, and to have the assistance of counsel.',
    fullText:
      'In all criminal prosecutions, the accused shall enjoy the right to a speedy and public trial, by an impartial jury of the State and district wherein the crime shall have been committed, which district shall have been previously ascertained by law, and to be informed of the nature and cause of the accusation; to be confronted with the witnesses against him; to have compulsory process for obtaining witnesses in his favor, and to have the Assistance of Counsel for his defence.',
    jurisdiction: 'Federal',
    tags: ['right to counsel', 'speedy trial', 'jury', 'confrontation clause'],
    sourceUrl: 'https://constitution.congress.gov/constitution/amendment-6/',
  },
  {
    id: 'const-amend-8',
    category: 'constitutional',
    title: 'Eighth Amendment – Cruel & Unusual Punishment',
    citation: 'U.S. Const. amend. VIII',
    summary:
      'Prohibits excessive bail, excessive fines, and cruel and unusual punishment.',
    fullText:
      'Excessive bail shall not be required, nor excessive fines imposed, nor cruel and unusual punishments inflicted.',
    jurisdiction: 'Federal',
    tags: ['cruel punishment', 'bail', 'fines', 'incarceration', 'medical care'],
    sourceUrl: 'https://constitution.congress.gov/constitution/amendment-8/',
  },
  {
    id: 'const-amend-14',
    category: 'constitutional',
    title: 'Fourteenth Amendment – Equal Protection & Due Process',
    citation: 'U.S. Const. amend. XIV',
    summary:
      'Prohibits states from denying any person equal protection of the laws or depriving them of life, liberty, or property without due process.',
    fullText:
      'All persons born or naturalized in the United States, and subject to the jurisdiction thereof, are citizens of the United States and of the State wherein they reside. No State shall make or enforce any law which shall abridge the privileges or immunities of citizens of the United States; nor shall any State deprive any person of life, liberty, or property, without due process of law; nor deny to any person within its jurisdiction the equal protection of the laws.',
    jurisdiction: 'Federal',
    tags: ['equal protection', 'due process', 'citizenship', 'civil rights'],
    sourceUrl: 'https://constitution.congress.gov/constitution/amendment-14/',
  },

  // ── Example Federal Statutes ─────────────────────────────────────────────
  {
    id: 'stat-plra',
    category: 'statute',
    title: 'Prison Litigation Reform Act (PLRA)',
    citation: '42 U.S.C. § 1997e',
    summary:
      'Requires incarcerated individuals to exhaust all administrative remedies (grievance procedures) before filing a federal civil rights lawsuit about prison conditions.',
    fullText:
      'No action shall be brought with respect to prison conditions under section 1983 of this title, or any other Federal law, by a prisoner confined in any jail, prison, or other correctional facility until such administrative remedies as are available are exhausted.',
    jurisdiction: 'Federal',
    tags: ['grievances', 'lawsuit', 'exhaustion', 'civil rights', 'prison conditions'],
    sourceUrl: 'https://www.law.cornell.edu/uscode/text/42/1997e',
  },
  {
    id: 'stat-prea',
    category: 'statute',
    title: 'Prison Rape Elimination Act (PREA)',
    citation: '34 U.S.C. § 30301 et seq.',
    summary:
      'Federal law that establishes national standards to prevent, detect, and respond to sexual abuse in confinement. Requires facilities to maintain zero-tolerance policies.',
    fullText:
      'The purpose of this Act is to (1) establish a zero-tolerance standard for the incidence of prison rape in prisons in the United States; (2) make the prevention of prison rape a top priority in each prison system; (3) develop and implement national standards for the detection, prevention, reduction, and punishment of prison rape.',
    jurisdiction: 'Federal',
    tags: ['sexual abuse', 'PREA', 'prison', 'reporting', 'zero tolerance'],
    sourceUrl: 'https://www.law.cornell.edu/uscode/text/34/chapter-303',
  },
  {
    id: 'stat-42-1983',
    category: 'statute',
    title: 'Civil Rights Act – Section 1983',
    citation: '42 U.S.C. § 1983',
    summary:
      'Allows individuals to sue state officials who violated their constitutional rights under color of state law. The primary vehicle for civil rights claims against police and prison officials.',
    fullText:
      'Every person who, under color of any statute, ordinance, regulation, custom, or usage, of any State or Territory or the District of Columbia, subjects, or causes to be subjected, any citizen of the United States or other person within the jurisdiction thereof to the deprivation of any rights, privileges, or immunities secured by the Constitution and laws, shall be liable to the party injured in an action at law, suit in equity, or other proper proceeding for redress.',
    jurisdiction: 'Federal',
    tags: ['civil rights', 'section 1983', 'lawsuit', 'police', 'constitutional violation'],
    sourceUrl: 'https://www.law.cornell.edu/uscode/text/42/1983',
  },
  {
    id: 'stat-ada',
    category: 'statute',
    title: 'Americans with Disabilities Act (ADA) – Title II',
    citation: '42 U.S.C. § 12132',
    summary:
      'Prohibits discrimination against individuals with disabilities by public entities, including jails and prisons. Requires reasonable accommodations.',
    fullText:
      'Subject to the provisions of this subchapter, no qualified individual with a disability shall, by reason of such disability, be excluded from participation in or be denied the benefits of the services, programs, or activities of a public entity, or be subjected to discrimination by any such entity.',
    jurisdiction: 'Federal',
    tags: ['disability', 'ADA', 'accommodation', 'discrimination', 'prison'],
    sourceUrl: 'https://www.law.cornell.edu/uscode/text/42/12132',
  },
  {
    id: 'stat-fsa',
    category: 'statute',
    title: 'First Step Act (FSA) – Sentence Reduction & Good Time Credit',
    citation: 'Pub. L. 115-391 (2018)',
    summary:
      'Federal criminal justice reform law that expanded good-time credits, created the Earned Time Credit (ETC) program, and allowed for compassionate release expansions.',
    fullText:
      'The First Step Act of 2018 reformed the federal prison system and sentencing laws. Key provisions include: expanding good-time credits to a maximum of 54 days per year; establishing the Earned Time Credit (ETC) program allowing up to 365 days of early release to prerelease custody; expanding eligibility for compassionate release; and requiring the BOP to place inmates within 500 driving miles of their primary residence.',
    jurisdiction: 'Federal',
    tags: ['good time credit', 'early release', 'compassionate release', 'BOP', 'First Step Act'],
    sourceUrl: 'https://www.congress.gov/bill/115th-congress/senate-bill/756',
  },
];

export function searchLawLibrary(query: string): LawLibraryItem[] {
  if (!query.trim()) return LAW_LIBRARY_ITEMS;
  const q = query.toLowerCase();
  return LAW_LIBRARY_ITEMS.filter(
    (item) =>
      item.title.toLowerCase().includes(q) ||
      item.summary.toLowerCase().includes(q) ||
      item.tags.some((t) => t.includes(q)) ||
      item.citation.toLowerCase().includes(q),
  );
}
