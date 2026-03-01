// ============================================================================
// Placeholder AI Service – Canned Responses (no real backend required)
// Replace the `askQuestion` implementation when a backend is wired up.
// ============================================================================

interface AiResponse {
  answer: string;
  disclaimer: string;
}

const DISCLAIMER =
  "This response is for educational purposes only and does not constitute legal advice. Consult a qualified attorney for advice specific to your situation.";

// Simple keyword-based canned responses
const CANNED_RESPONSES: { keywords: string[]; answer: string }[] = [
  {
    keywords: ["medical", "healthcare", "sick", "treatment", "doctor", "denied care"],
    answer:
      "Under the Eighth Amendment, incarcerated individuals have the right to adequate medical care. Deliberate indifference to serious medical needs is unconstitutional (Estelle v. Gamble, 429 U.S. 97). If you are denied care: (1) submit a sick-call request in writing, (2) file a medical grievance if refused, (3) document everything with dates and names, and (4) contact a prisoners rights organization if the issue persists.",
  },
  {
    keywords: ["grievance", "complaint", "file", "appeal"],
    answer:
      "The grievance process typically works as follows: (1) Attempt informal resolution with staff first. (2) Request a grievance form and complete it in full -- include dates, times, names, and specific details. (3) Keep copies of everything. (4) Submit to the grievance coordinator and await a written response (usually 15-30 days). (5) If denied, appeal to the Warden, then Regional Director, then Central Office. Exhausting all administrative remedies is required by the PLRA before filing a federal lawsuit (42 U.S.C. section 1997e).",
  },
  {
    keywords: ["good time", "credit", "early release", "sentence reduction"],
    answer:
      "Under the First Step Act (2018), federal inmates can earn up to 54 days of good-time credit per year. The Earned Time Credit (ETC) program allows earning 10-15 days of credit per 30 days of program participation, redeemable for early transfer to prerelease custody. State rules vary -- check your state DOC policy. Disciplinary infractions can reduce or eliminate earned credits.",
  },
  {
    keywords: ["bail", "bond", "bondsman", "release"],
    answer:
      "Bail is the amount set by the court for temporary release. A bail bond is a financial guarantee posted by a bondsman (typically 10% non-refundable premium). Types: (1) Cash bail -- pay the full amount directly; (2) Surety bond -- use a bondsman who posts bail for a fee; (3) Release on recognizance (ROR) -- no money required, just a promise to appear. The Eighth Amendment prohibits excessive bail. If you believe bail is excessive, your attorney can file a motion to reduce it.",
  },
  {
    keywords: ["public defender", "attorney", "lawyer", "counsel", "representation"],
    answer:
      "The Sixth Amendment guarantees the right to counsel. If you cannot afford an attorney, the government must appoint one (Gideon v. Wainwright, 372 U.S. 335). To request a public defender: (1) At arraignment, state that you cannot afford counsel and request appointment. (2) You may need to complete a financial affidavit. (3) If dissatisfied, you can request a different attorney, though this is not guaranteed. For civil matters, contact your local Legal Aid organization (lsc.gov/find-legal-aid).",
  },
  {
    keywords: ["mail", "letter", "send", "package", "inmate"],
    answer:
      "Mail rules vary by facility but generally: (1) Letters -- plain white envelopes, no glitter or stickers; (2) Photos -- typically allowed (4x6 max, no Polaroids); (3) Books and magazines -- usually must be sent directly from a publisher or retailer; (4) No cash in envelopes -- use the facility account system; (5) No contraband -- facilities can open and read non-legal mail. Legal mail (from attorneys) has stronger protections. Always check the specific facility mail policy before sending anything.",
  },
  {
    keywords: ["search", "stop", "fourth amendment", "warrant", "probable cause"],
    answer:
      "The Fourth Amendment protects against unreasonable searches and seizures. Key rules: (1) Police generally need a warrant supported by probable cause; (2) Exceptions include: search incident to arrest, plain-view doctrine, exigent circumstances, consent; (3) During a traffic stop, you can be briefly detained but generally not searched without consent or probable cause; (4) You can calmly state that you do not consent to a search -- never physically resist; (5) Evidence obtained through illegal searches may be suppressed under the exclusionary rule.",
  },
  {
    keywords: ["fifth amendment", "self-incrimination", "miranda", "right to remain silent"],
    answer:
      "The Fifth Amendment gives you the right to remain silent -- you cannot be forced to testify against yourself. Key points: (1) Once in custody, police must read Miranda rights before interrogation; (2) Clearly state that you are invoking your right to remain silent and that you want an attorney; (3) Do not answer questions without counsel present; (4) Anything you say CAN and will be used against you; (5) Silence cannot be used as evidence of guilt (Doyle v. Ohio). If Miranda warnings were not given, statements made may be suppressed.",
  },
  {
    keywords: ["expungement", "clear record", "sealing", "record"],
    answer:
      "Expungement clears a criminal record so it no longer appears in most background checks. Eligibility varies by state but often includes: (1) First-time offenses; (2) Non-violent misdemeanors or low-level felonies; (3) Completion of sentence and probation; (4) Waiting period (typically 3-10 years). Steps: (1) Obtain your criminal history; (2) File a petition in the court where convicted; (3) Serve copies on the DA; (4) Attend a hearing if required. Check our Expungement Guide in the app for state-specific details.",
  },
  {
    keywords: ["reentry", "after release", "probation", "parole", "housing"],
    answer:
      "Reentry resources to know: (1) Housing -- HUD bans on federally subsidized housing can be challenged; look into reentry housing programs; (2) Employment -- Ban the Box laws prevent employers from asking about criminal history on initial applications in many states; (3) Benefits -- SSI/SSDI can be reinstated upon release; (4) Voting -- rights are automatically restored in most states after release; (5) ID -- most states provide a free state ID upon release. Visit our Reentry Resources section for local programs.",
  },
];

const FALLBACK_RESPONSE =
  "That is a great question. While I do not have a specific canned answer for that topic, I recommend: (1) Visiting the Know Your Rights section of this app for constitutional protections; (2) Checking the Law Library for relevant statutes; (3) Contacting a legal aid organization -- most offer free consultations (lsc.gov/find-legal-aid); (4) Reaching out to the ACLU (aclu.org) for civil rights issues. Remember: always consult a licensed attorney for advice specific to your situation.";

export async function askQuestion(question: string): Promise<AiResponse> {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 800));

  const q = question.toLowerCase();
  const match = CANNED_RESPONSES.find((r) =>
    r.keywords.some((kw) => q.includes(kw)),
  );

  return {
    answer: match ? match.answer : FALLBACK_RESPONSE,
    disclaimer: DISCLAIMER,
  };
}
