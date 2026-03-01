/**
 * Comprehensive lawyer directory data: state bar associations,
 * pro bono programs, pricing data, and county-level resources.
 */

// ── State Bar Association Lookup URLs ──────────────────────────────────
export const STATE_BAR_ASSOCIATIONS = [
  { state: "Alabama", abbr: "AL", url: "https://www.alabar.org/membership/find-a-member/", phone: "(334) 269-1515", proBono: "https://www.alabar.org/giving-back/volunteer-lawyers-program/" },
  { state: "Alaska", abbr: "AK", url: "https://www.alaskabar.org/lawyer-referral/", phone: "(907) 272-7469", proBono: "https://www.alaskabar.org/lawyer-referral/" },
  { state: "Arizona", abbr: "AZ", url: "https://azbar.legalserviceslink.com/", phone: "(602) 340-7575", proBono: "https://www.azflse.org/" },
  { state: "Arkansas", abbr: "AR", url: "https://www.arkbar.com/for-the-public/find-a-lawyer", phone: "(501) 375-4606", proBono: "https://www.arlegalservices.org/" },
  { state: "California", abbr: "CA", url: "https://www.calbar.ca.gov/attorneys/lawyer-regulation/lawyersearch", phone: "(866) 442-2529", proBono: "https://www.calbar.ca.gov/Access-to-Justice" },
  { state: "Colorado", abbr: "CO", url: "https://www.cobar.org/Find-a-Lawyer", phone: "(303) 860-1115", proBono: "https://www.cobar.org/For-the-Public/Free-Legal-Help" },
  { state: "Connecticut", abbr: "CT", url: "https://www.ctbar.org/public/find-a-lawyer", phone: "(860) 223-4400", proBono: "https://ctlawhelp.org/" },
  { state: "Delaware", abbr: "DE", url: "https://www.dsba.org/find-a-lawyer/", phone: "(302) 658-5279", proBono: "https://www.declasi.org/" },
  { state: "Florida", abbr: "FL", url: "https://www.floridabar.org/directories/find-mbr/", phone: "(850) 561-5600", proBono: "https://thefloridabarprobono.org/" },
  { state: "Georgia", abbr: "GA", url: "https://www.gabar.org/forthepublic/findalawyeraliststipulationletters.cfm", phone: "(404) 527-8700", proBono: "https://www.georgialegalaid.org/" },
  { state: "Hawaii", abbr: "HI", url: "https://hsba.org/HSBA/FOR_THE_PUBLIC/Find_a_Lawyer/HSBA/FOR_THE_PUBLIC/Find_a_Lawyer.aspx", phone: "(808) 537-1868", proBono: "https://www.legalaidhawaii.org/" },
  { state: "Idaho", abbr: "ID", url: "https://isb.idaho.gov/licensing/attorney-roster/", phone: "(208) 334-4500", proBono: "https://www.idaholegalaid.org/" },
  { state: "Illinois", abbr: "IL", url: "https://www.isba.org/public/findlawyer", phone: "(217) 525-1760", proBono: "https://www.illinoislegalaid.org/" },
  { state: "Indiana", abbr: "IN", url: "https://www.inbar.org/ISBAFindaLawyer", phone: "(317) 639-5465", proBono: "https://www.indianalegalservices.org/" },
  { state: "Iowa", abbr: "IA", url: "https://www.iowabar.org/page/FindALawyer", phone: "(515) 243-3179", proBono: "https://www.iowalegalaid.org/" },
  { state: "Kansas", abbr: "KS", url: "https://www.ksbar.org/page/findlawyer", phone: "(785) 234-5696", proBono: "https://www.kansaslegalservices.org/" },
  { state: "Kentucky", abbr: "KY", url: "https://www.kybar.org/page/search", phone: "(502) 564-3795", proBono: "https://kyjustice.org/" },
  { state: "Louisiana", abbr: "LA", url: "https://www.lsba.org/public/FindLawyer.aspx", phone: "(504) 566-1600", proBono: "https://louisianalawhelp.org/" },
  { state: "Maine", abbr: "ME", url: "https://www.mainebar.org/page/FindaLawyer", phone: "(207) 622-7523", proBono: "https://www.ptla.org/" },
  { state: "Maryland", abbr: "MD", url: "https://www.msba.org/for-the-public/lawyer-referral-service/", phone: "(410) 685-7878", proBono: "https://www.mdlab.org/" },
  { state: "Massachusetts", abbr: "MA", url: "https://www.massbbo.org/AttorneySearch", phone: "(617) 338-0500", proBono: "https://www.masslegalhelp.org/" },
  { state: "Michigan", abbr: "MI", url: "https://www.michbar.org/programs/lawyerfinder", phone: "(517) 346-6300", proBono: "https://michiganlegalhelp.org/" },
  { state: "Minnesota", abbr: "MN", url: "https://www.mnbar.org/member-directory/find-a-lawyer", phone: "(612) 333-1183", proBono: "https://www.lawhelpmn.org/" },
  { state: "Mississippi", abbr: "MS", url: "https://www.msbar.org/for-the-public/find-a-lawyer/", phone: "(601) 948-4471", proBono: "https://www.mslegalservices.org/" },
  { state: "Missouri", abbr: "MO", url: "https://mobar.org/public/LegalResources/Find-a-Lawyer.aspx", phone: "(573) 635-4128", proBono: "https://www.lsmo.org/" },
  { state: "Montana", abbr: "MT", url: "https://www.montanabar.org/page/FindLawyer", phone: "(406) 442-7660", proBono: "https://www.montanalawhelp.org/" },
  { state: "Nebraska", abbr: "NE", url: "https://www.nebar.com/page/referral", phone: "(402) 475-7091", proBono: "https://www.legalaidofnebraska.org/" },
  { state: "Nevada", abbr: "NV", url: "https://www.nvbar.org/find-a-lawyer/", phone: "(702) 382-2200", proBono: "https://www.nevadalegalservices.org/" },
  { state: "New Hampshire", abbr: "NH", url: "https://www.nhbar.org/lawyer-referral-service", phone: "(603) 229-0002", proBono: "https://www.nhla.org/" },
  { state: "New Jersey", abbr: "NJ", url: "https://tcms.njsba.com/PersonifyEbusiness/LegalResources/FindALawyer.aspx", phone: "(732) 249-5000", proBono: "https://www.lsnj.org/" },
  { state: "New Mexico", abbr: "NM", url: "https://www.sbnm.org/For-Public/Find-A-Lawyer", phone: "(505) 797-6000", proBono: "https://www.newmexicolegalaid.org/" },
  { state: "New York", abbr: "NY", url: "https://www.nysba.org/lawyerreferral/", phone: "(518) 463-3200", proBono: "https://www.lawhelpny.org/" },
  { state: "North Carolina", abbr: "NC", url: "https://www.ncbar.org/public-resources/find-a-nc-lawyer/", phone: "(919) 677-0561", proBono: "https://www.legalaidnc.org/" },
  { state: "North Dakota", abbr: "ND", url: "https://www.sband.org/page/findlawyer", phone: "(701) 255-1404", proBono: "https://www.legalassist.org/" },
  { state: "Ohio", abbr: "OH", url: "https://www.ohiobar.org/public-resources/find-a-lawyer/", phone: "(614) 487-2050", proBono: "https://www.ohiolegalhelp.org/" },
  { state: "Oklahoma", abbr: "OK", url: "https://www.okbar.org/freelegalinfo/findlawyer/", phone: "(405) 416-7000", proBono: "https://www.legalaidok.org/" },
  { state: "Oregon", abbr: "OR", url: "https://www.osbar.org/lawyerreferral/", phone: "(503) 620-0222", proBono: "https://oregonlawhelp.org/" },
  { state: "Pennsylvania", abbr: "PA", url: "https://www.pabar.org/site/For-the-Public/Find-a-Lawyer", phone: "(717) 238-6715", proBono: "https://palawhelp.org/" },
  { state: "Rhode Island", abbr: "RI", url: "https://www.ribar.com/For-the-Public/Lawyer-Referral-Service", phone: "(401) 421-5740", proBono: "https://www.helprilaw.org/" },
  { state: "South Carolina", abbr: "SC", url: "https://www.scbar.org/public/get-legal-help/find-a-lawyer/", phone: "(803) 799-6653", proBono: "https://sclegal.org/" },
  { state: "South Dakota", abbr: "SD", url: "https://www.statebarofsouthdakota.com/page/findlawyer", phone: "(605) 224-7554", proBono: "https://www.sdjustice.org/" },
  { state: "Tennessee", abbr: "TN", url: "https://www.tba.org/index.cfm?pg=lawyer-referral-info", phone: "(615) 383-7421", proBono: "https://www.tals.org/" },
  { state: "Texas", abbr: "TX", url: "https://www.texasbar.com/AM/Template.cfm?Section=Find_A_Lawyer", phone: "(512) 427-1463", proBono: "https://www.texaslawhelp.org/" },
  { state: "Utah", abbr: "UT", url: "https://www.utahbar.org/public-services/find-a-lawyer/", phone: "(801) 531-9077", proBono: "https://www.utahlegalservices.org/" },
  { state: "Vermont", abbr: "VT", url: "https://www.vtbar.org/FOR%20THE%20PUBLIC/Find%20a%20Lawyer/Lawyer%20Referral%20Service.aspx", phone: "(802) 223-2020", proBono: "https://www.vtlegalaid.org/" },
  { state: "Virginia", abbr: "VA", url: "https://www.vsb.org/vlrs/", phone: "(804) 775-0500", proBono: "https://www.valegalaid.org/" },
  { state: "Washington", abbr: "WA", url: "https://www.wsba.org/legal-community/lawyer-directory", phone: "(206) 443-9722", proBono: "https://nwjustice.org/" },
  { state: "West Virginia", abbr: "WV", url: "https://wvbar.org/lawyerreferralservice/", phone: "(304) 558-2456", proBono: "https://lawhelp.org/wv/" },
  { state: "Wisconsin", abbr: "WI", url: "https://www.wisbar.org/forPublic/Pages/Find-a-Lawyer.aspx", phone: "(608) 257-3838", proBono: "https://www.wilaw.org/" },
  { state: "Wyoming", abbr: "WY", url: "https://www.wyomingbar.org/for-the-public/hire-a-lawyer/lawyer-referral-service/", phone: "(307) 632-9061", proBono: "https://www.lawyerscare.org/" },
];

// ── Pro Bono & Free Legal Help Resources ───────────────────────────────
export const PRO_BONO_RESOURCES = [
  { name: "Legal Services Corporation Locator", desc: "Find free legal aid by zip code — the largest funder of civil legal aid in the U.S.", url: "https://www.lsc.gov/about-lsc/what-legal-aid/get-legal-help", type: "locator", featured: true },
  { name: "LawHelp.org", desc: "Find free legal help by state — housing, family, consumer, benefits", url: "https://www.lawhelp.org/", type: "locator", featured: true },
  { name: "ABA Free Legal Answers", desc: "Get free legal Q&A from licensed volunteer attorneys online", url: "https://abafreelegalanswers.org/", type: "qa", featured: true },
  { name: "Federal Defender Services", desc: "Free representation for those who cannot afford counsel in federal cases", url: "https://www.fd.org/", type: "federal", featured: true },
  { name: "NACDL Find a Lawyer", desc: "National Association of Criminal Defense Lawyers directory", url: "https://www.nacdl.org/Find-an-Attorney/", type: "directory", featured: false },
  { name: "Legal Aid Society", desc: "One of the nation's oldest and largest legal aid organizations", url: "https://www.legalaidnyc.org/", type: "org", featured: false },
  { name: "ACLU Legal Help", desc: "American Civil Liberties Union — civil rights and liberties cases", url: "https://www.aclu.org/need-legal-help", type: "civil-rights", featured: false },
  { name: "Innocence Project", desc: "Free legal help for wrongful convictions using DNA evidence", url: "https://innocenceproject.org/", type: "wrongful-conviction", featured: false },
  { name: "National Legal Aid & Defender", desc: "NLADA — advocates for equal access to justice", url: "https://www.nlada.org/", type: "org", featured: false },
  { name: "Pro Bono Net", desc: "Connects volunteer lawyers with people who need free legal help", url: "https://www.probono.net/", type: "network", featured: false },
];

// ── Lawyer Search Aggregator URLs (with pre-fill patterns) ─────────────
export const LAWYER_SEARCH_AGGREGATORS = [
  {
    name: "Avvo",
    desc: "Detailed ratings (1-10), reviews, disciplinary info, and free Q&A",
    baseUrl: "https://www.avvo.com/find-a-lawyer",
    searchUrl: (zip: string, specialty: string) =>
      `https://www.avvo.com/find-a-lawyer/criminal-defense${specialty !== "All" ? "" : ""}-${zip}.html`,
    ratingSystem: "Avvo Rating 1-10 (10 = Superb)",
    tip: "Look for Avvo ratings of 8.0+ with 'Superb' or 'Excellent' designation",
  },
  {
    name: "Super Lawyers",
    desc: "Top 5% of attorneys selected by independent research + peer nomination",
    baseUrl: "https://www.superlawyers.com",
    searchUrl: (zip: string, specialty: string) =>
      `https://www.superlawyers.com/results?search=${encodeURIComponent(specialty !== "All" ? specialty : "criminal defense")}&location=${zip}`,
    ratingSystem: "Peer-selected, top 5% in each state",
    tip: "Super Lawyers selection means the attorney is in the top 5% — excellent credential",
  },
  {
    name: "Martindale-Hubbell",
    desc: "Oldest lawyer rating system — peer-reviewed since 1868",
    baseUrl: "https://www.martindale.com",
    searchUrl: (zip: string, specialty: string) =>
      `https://www.martindale.com/results?ft=${encodeURIComponent(specialty !== "All" ? specialty : "criminal defense")}&loc=${zip}`,
    ratingSystem: "AV Preeminent (highest), BV Distinguished",
    tip: "AV Preeminent is the gold standard — means highest ethical standards + legal ability",
  },
  {
    name: "FindLaw",
    desc: "Thomson Reuters directory with client reviews and detailed profiles",
    baseUrl: "https://lawyers.findlaw.com",
    searchUrl: (zip: string, specialty: string) =>
      `https://lawyers.findlaw.com/lawyer/practice/${encodeURIComponent(specialty !== "All" ? specialty.toLowerCase().replace(/ /g, "-") : "criminal-law")}/${zip}`,
    ratingSystem: "Client reviews + professional ratings",
    tip: "Read multiple client reviews — focus on communication and outcome descriptions",
  },
  {
    name: "Justia",
    desc: "Free profiles with peer endorsements, publications, and case results",
    baseUrl: "https://www.justia.com/lawyers",
    searchUrl: (zip: string, specialty: string) =>
      `https://www.justia.com/lawyers/${encodeURIComponent(specialty !== "All" ? specialty.toLowerCase().replace(/ /g, "-") : "criminal-law")}`,
    ratingSystem: "Client reviews + peer endorsements",
    tip: "Check the 'peer endorsements' section — other lawyers vouching for them is a strong signal",
  },
];

// ── Price Ranges by Case Type ──────────────────────────────────────────
export const PRICE_RANGES = [
  { caseType: "DUI / DWI (First Offense)", low: "$1,500", high: "$5,000", avg: "$2,500", notes: "Plea deal usually cheaper; trial can exceed $10K" },
  { caseType: "DUI / DWI (Second+)", low: "$3,000", high: "$12,000", avg: "$5,000", notes: "Higher stakes = higher cost; mandatory minimums may apply" },
  { caseType: "Drug Possession (Misdemeanor)", low: "$1,000", high: "$5,000", avg: "$2,000", notes: "Diversion programs may reduce costs" },
  { caseType: "Drug Trafficking / Distribution", low: "$5,000", high: "$50,000+", avg: "$15,000", notes: "Federal charges can be significantly more expensive" },
  { caseType: "Assault (Misdemeanor)", low: "$1,500", high: "$5,000", avg: "$3,000", notes: "Self-defense cases may require more investigation" },
  { caseType: "Assault (Felony)", low: "$5,000", high: "$25,000", avg: "$10,000", notes: "Trial cases with expert witnesses cost more" },
  { caseType: "Theft / Burglary", low: "$2,000", high: "$10,000", avg: "$4,000", notes: "Value of property stolen affects charge severity and cost" },
  { caseType: "Domestic Violence", low: "$2,000", high: "$10,000", avg: "$5,000", notes: "Restraining orders and custody issues add complexity" },
  { caseType: "Federal Crime", low: "$10,000", high: "$100,000+", avg: "$25,000", notes: "Federal cases are complex with mandatory sentencing guidelines" },
  { caseType: "Murder / Manslaughter", low: "$25,000", high: "$250,000+", avg: "$50,000", notes: "Capital cases can exceed $500K with appeals" },
  { caseType: "Expungement", low: "$400", high: "$2,500", avg: "$1,000", notes: "Some states have free expungement clinics" },
  { caseType: "Probation Violation", low: "$1,000", high: "$5,000", avg: "$2,000", notes: "Risk of jail time makes legal representation critical" },
];

// ── Specialty Categories ───────────────────────────────────────────────
export const SPECIALTIES = [
  "All",
  "Criminal Defense",
  "DUI / DWI",
  "Drug Offenses",
  "Domestic Violence",
  "Federal Crimes",
  "Juvenile Defense",
  "Expungement",
  "Immigration",
  "Family Law",
  "Civil Rights",
  "Personal Injury",
  "Workers Compensation",
  "Sex Offenses",
  "White Collar Crime",
  "Appeals",
];

// ── Price Tiers for Filtering ──────────────────────────────────────────
export const PRICE_TIERS = [
  { label: "Pro Bono (Free)", id: "free", desc: "Court-appointed, legal aid, and volunteer attorneys", range: "$0" },
  { label: "Under $2,000", id: "under-2k", desc: "Misdemeanors, simple cases, expungements", range: "$500 - $2,000" },
  { label: "$2,000 - $5,000", id: "2k-5k", desc: "DUI, drug possession, simple felonies", range: "$2,000 - $5,000" },
  { label: "$5,000 - $15,000", id: "5k-15k", desc: "Serious felonies, complex cases", range: "$5,000 - $15,000" },
  { label: "$15,000+", id: "15k-plus", desc: "Federal crimes, murder, complex litigation", range: "$15,000+" },
];

// ── Red Flags / Green Flags ────────────────────────────────────────────
export const RED_FLAGS = [
  "Guarantees a specific outcome ('I'll get your case dismissed for sure')",
  "Pressures you to sign a contract immediately",
  "Won't give you a clear fee breakdown in writing",
  "Has disciplinary actions on their state bar record",
  "Can't explain their strategy for your case in plain language",
  "Passes your case off to junior associates without telling you",
  "Doesn't return calls or emails within 24-48 hours",
  "Asks for entire fee upfront with no payment plan option",
];

export const GREEN_FLAGS = [
  "Extensive experience with your specific charge type",
  "High ratings on Avvo (8+), Super Lawyers selection, or AV Preeminent on Martindale",
  "Willing to explain their strategy and realistic outcomes",
  "Transparent fee structure with payment plan options",
  "Strong local knowledge — knows the judges and prosecutors",
  "Former prosecutor experience (they know how the other side thinks)",
  "Available for trial, not just plea deals",
  "Good communication — responds within 24 hours",
  "References from past clients available on request",
  "Clean disciplinary record with state bar",
];
