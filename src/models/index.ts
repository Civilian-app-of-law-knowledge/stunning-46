// ============================================================================
// Civilian Law of Knowledge – Typed Data Models
// ============================================================================

// ─── Profile ────────────────────────────────────────────────────────────────

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  /** Optional case/inmate reference number */
  caseReference: string;
  /** Jurisdiction / state */
  jurisdiction: string;
  privacyModeEnabled: boolean;
  shareDataWithAttorney: boolean;
  receiveNotifications: boolean;
  createdAt: string;
  updatedAt: string;
}

// ─── Documents (Legal Wallet) ────────────────────────────────────────────────

export type DocumentType =
  | 'affidavit'
  | 'docket'
  | 'disposition'
  | 'court_order'
  | 'bail_papers'
  | 'police_report'
  | 'evidence'
  | 'correspondence'
  | 'identification'
  | 'other';

export interface LegalDocument {
  id: string;
  name: string;
  type: DocumentType;
  /** Local file URI returned by the document picker */
  uri: string;
  mimeType: string;
  fileSize: number;
  notes: string;
  /** Whether this document is pinned as an "Affidavit" (primary document) */
  isPinned: boolean;
  dateAdded: string;
  updatedAt: string;
}

// ─── Cases & Charges ────────────────────────────────────────────────────────

export type ChargeLevel = 'summary' | 'misdemeanor' | 'felony';
export type ChargeTier =
  | 'summary'
  | 'M1' | 'M2' | 'M3'
  | 'F1' | 'F2' | 'F3' | 'F4' | 'F5';

export type CaseStatus = 'pending' | 'active' | 'resolved' | 'appealed' | 'dismissed';

export interface Charge {
  id: string;
  description: string;
  statute: string;
  level: ChargeLevel;
  tier: ChargeTier;
  status: 'pending' | 'convicted' | 'acquitted' | 'reduced' | 'dismissed';
  dateCharged: string;
  dateDispo?: string;
}

export interface Case {
  id: string;
  caseNumber: string;
  docketNumber: string;
  courtName: string;
  courtAddress: string;
  judge: string;
  status: CaseStatus;
  filingDate: string;
  charges: Charge[];
  notes: string;
  createdAt: string;
  updatedAt: string;
}

// ─── Grievances ──────────────────────────────────────────────────────────────

export type GrievanceType =
  | 'general'
  | 'medical'
  | 'prea'
  | 'use_of_force'
  | 'retaliation'
  | 'property'
  | 'mail'
  | 'food'
  | 'conditions'
  | 'other';

export type GrievanceStatus =
  | 'draft'
  | 'submitted'
  | 'pending_response'
  | 'denied'
  | 'granted'
  | 'appealed';

export interface Grievance {
  id: string;
  type: GrievanceType;
  title: string;
  description: string;
  facilityName: string;
  incidentDate: string;
  submittedDate: string | null;
  status: GrievanceStatus;
  responseReceived: string | null;
  responseText: string | null;
  appealDeadline: string | null;
  notes: string;
  createdAt: string;
  updatedAt: string;
}

// ─── Chat History ────────────────────────────────────────────────────────────

export type ChatRole = 'user' | 'assistant';

export interface ChatMessage {
  id: string;
  role: ChatRole;
  content: string;
  timestamp: string;
}

export interface ChatSession {
  id: string;
  messages: ChatMessage[];
  createdAt: string;
  updatedAt: string;
}
