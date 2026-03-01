// ============================================================================
// Charge Tier Definitions – Seeded Data
// Source: PA Title 18 & general US criminal classification framework
// ============================================================================

export interface ChargeTierDefinition {
  tier: string;
  level: string;
  label: string;
  description: string;
  typicalSentenceRange: string;
  maxFine: string;
  examples: string[];
}

export const CHARGE_TIER_DEFINITIONS: ChargeTierDefinition[] = [
  {
    tier: 'summary',
    level: 'Summary Offense',
    label: 'Summary',
    description:
      'The least serious type of criminal offense. Often handled without a jury trial. May result in a fine or up to 90 days in jail.',
    typicalSentenceRange: 'Up to 90 days incarceration',
    maxFine: '$300',
    examples: [
      'Disorderly conduct',
      'Public drunkenness',
      'Retail theft (< $150)',
      'Minor traffic violations',
    ],
  },
  {
    tier: 'M3',
    level: 'Misdemeanor',
    label: 'Misdemeanor 3rd Degree (M3)',
    description:
      'The least serious misdemeanor. Carries up to 1 year in county jail and modest fines.',
    typicalSentenceRange: 'Up to 1 year',
    maxFine: '$2,500',
    examples: [
      'Simple assault (mutual fight)',
      'Harassment',
      'Possession of a small amount of marijuana',
    ],
  },
  {
    tier: 'M2',
    level: 'Misdemeanor',
    label: 'Misdemeanor 2nd Degree (M2)',
    description:
      'A mid-level misdemeanor. May result in up to 2 years in county jail.',
    typicalSentenceRange: 'Up to 2 years',
    maxFine: '$5,000',
    examples: [
      'Recklessly endangering another person',
      'Theft ($200–$2,000)',
      'Criminal mischief (moderate damage)',
    ],
  },
  {
    tier: 'M1',
    level: 'Misdemeanor',
    label: 'Misdemeanor 1st Degree (M1)',
    description:
      'The most serious misdemeanor. Can result in up to 5 years in county jail.',
    typicalSentenceRange: 'Up to 5 years',
    maxFine: '$10,000',
    examples: [
      'Simple assault on a minor',
      'Indecent assault',
      'Theft ($2,000–$10,000)',
      'Terroristic threats',
    ],
  },
  {
    tier: 'F5',
    level: 'Felony',
    label: 'Felony 5th Degree (F5)',
    description:
      'A low-level felony. Carries a state prison sentence of 6 to 12 months under many sentencing grids.',
    typicalSentenceRange: '6–12 months',
    maxFine: '$10,000',
    examples: [
      'Theft (< $1,000, prior record)',
      'Bad checks',
    ],
  },
  {
    tier: 'F4',
    level: 'Felony',
    label: 'Felony 4th Degree (F4)',
    description:
      'A mid-low felony. State prison sentence ranges from 1–2 years under typical guidelines.',
    typicalSentenceRange: '1–2 years',
    maxFine: '$15,000',
    examples: [
      'Theft ($10,000+)',
      'Forgery',
      'Insurance fraud (small amount)',
    ],
  },
  {
    tier: 'F3',
    level: 'Felony',
    label: 'Felony 3rd Degree (F3)',
    description:
      'A serious felony. Carries up to 7 years in state prison.',
    typicalSentenceRange: 'Up to 7 years',
    maxFine: '$15,000',
    examples: [
      'Aggravated assault (serious injury)',
      'Robbery',
      'Drug delivery (small amount)',
      'Burglary (unoccupied structure)',
    ],
  },
  {
    tier: 'F2',
    level: 'Felony',
    label: 'Felony 2nd Degree (F2)',
    description:
      'A very serious felony. Carries up to 10 years in state prison.',
    typicalSentenceRange: 'Up to 10 years',
    maxFine: '$25,000',
    examples: [
      'Burglary (occupied home)',
      'Drug trafficking (moderate quantity)',
      'Involuntary manslaughter',
    ],
  },
  {
    tier: 'F1',
    level: 'Felony',
    label: 'Felony 1st Degree (F1)',
    description:
      'The most serious felony classification. Carries up to 20 years or life in state prison.',
    typicalSentenceRange: 'Up to 20 years to life',
    maxFine: '$25,000',
    examples: [
      'Murder (2nd degree)',
      'Rape',
      'Kidnapping',
      'Arson (occupied building)',
      'Drug trafficking (large quantity)',
    ],
  },
];

export function getTierDefinition(tier: string): ChargeTierDefinition | undefined {
  return CHARGE_TIER_DEFINITIONS.find((d) => d.tier === tier);
}
