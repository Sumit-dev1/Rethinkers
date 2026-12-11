export type InquiryRole =
  | 'Family Business / Promoter'
  | 'Founder'
  | 'Investor / Family Office'
  | 'Corporate / Institution';

export type InquiryFocus =
  | 'Capital Raising'
  | 'Venture Studio / Strategy'
  | 'Corporate Finance / M&A'
  | 'Product Engineering'
  | 'Investor / LP Inquiry';

/** Tracks offered on the Start a Conversation form (Figma TrackPill). */
export type InquiryTrack = 'Startup Fundraising' | 'Fund of Funds (FoF) Setup' | 'Family House Setup & Advisory';

export const INQUIRY_TRACKS: InquiryTrack[] = [
  'Startup Fundraising',
  'Fund of Funds (FoF) Setup',
  'Family House Setup & Advisory',
];

/** Each track maps onto the existing focus values, so API and Supabase payloads keep their shape. */
export const TRACK_TO_FOCUS: Record<InquiryTrack, InquiryFocus> = {
  'Startup Fundraising': 'Capital Raising',
  'Fund of Funds (FoF) Setup': 'Investor / LP Inquiry',
  'Family House Setup & Advisory': 'Venture Studio / Strategy',
};

export interface InquiryPayload {
  role: InquiryRole;
  /** Optional: the track chosen on the form. Sent to the API endpoint and included in the brief. */
  track?: InquiryTrack;
  fullName: string;
  workEmail: string;
  organization: string;
  focus: InquiryFocus;
  message: string;
}

export interface InquiryValidationErrors {
  fullName?: string;
  workEmail?: string;
  organization?: string;
  message?: string;
}

export interface InquirySubmissionResult {
  ok: boolean;
  mode: 'api' | 'supabase' | 'local-receipt';
  referenceId: string;
  submittedAt: string;
  payload: InquiryPayload;
  formattedBrief: string;
}

export const INQUIRY_ROLES: InquiryRole[] = [
  'Family Business / Promoter',
  'Founder',
  'Investor / Family Office',
  'Corporate / Institution',
];

export const INQUIRY_FOCUS_OPTIONS: InquiryFocus[] = [
  'Capital Raising',
  'Venture Studio / Strategy',
  'Corporate Finance / M&A',
  'Product Engineering',
  'Investor / LP Inquiry',
];

export function validateInquiry(payload: InquiryPayload): InquiryValidationErrors {
  const errors: InquiryValidationErrors = {};
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!payload.fullName.trim() || payload.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }
  if (!emailRegex.test(payload.workEmail.trim())) {
    errors.workEmail = 'Please enter a valid work email address.';
  }
  if (!payload.organization.trim()) {
    errors.organization = 'Please enter your company, family business or fund.';
  }
  // The note is optional on the form; only guard against an unusably long message.
  if (payload.message.trim().length > 4000) {
    errors.message = 'Please keep the note under 4,000 characters.';
  }

  return errors;
}

function buildReferenceId(): string {
  const now = new Date();
  const stamp = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(
    now.getDate()
  ).padStart(2, '0')}`;
  const suffix = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `RTH-${stamp}-${suffix}`;
}

export function formatInquiryBrief(payload: InquiryPayload, referenceId: string): string {
  return [
    'RETHINKERS ADVISORY LLP — CONFIDENTIAL INQUIRY BRIEF',
    `Reference: ${referenceId}`,
    `Role: ${payload.role}`,
    `Name: ${payload.fullName.trim()}`,
    `Work Email: ${payload.workEmail.trim()}`,
    `Organization / Family Office: ${payload.organization.trim() || 'Not specified'}`,
    ...(payload.track ? [`Track: ${payload.track}`] : []),
    `Inquiry Focus: ${payload.focus}`,
    `Mandate Summary: ${payload.message.trim() || 'Not provided'}`,
  ].join('\n');
}

/**
 * Submits an executive inquiry to a configured API endpoint (`/api/contact` or `VITE_INQUIRY_API_URL`)
 * or Supabase REST table (`VITE_SUPABASE_URL` + `VITE_SUPABASE_ANON_KEY`), with a graceful client-side
 * dossier receipt fallback when deployed as a static preview prior to backend provisioning.
 */
export async function submitExecutiveInquiry(
  payload: InquiryPayload
): Promise<InquirySubmissionResult> {
  const referenceId = buildReferenceId();
  const submittedAt = new Date().toISOString();
  const formattedBrief = formatInquiryBrief(payload, referenceId);

  const apiUrl = import.meta.env.VITE_INQUIRY_API_URL as string | undefined;
  const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
  const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

  if (apiUrl) {
    try {
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...payload, referenceId, submittedAt }),
      });
      if (response.ok) {
        return { ok: true, mode: 'api', referenceId, submittedAt, payload, formattedBrief };
      }
    } catch {
      // Fall through cleanly to local receipt fallback
    }
  }

  if (supabaseUrl && supabaseAnonKey) {
    try {
      const endpoint = `${supabaseUrl.replace(/\/+$/, '')}/rest/v1/executive_inquiries`;
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          apikey: supabaseAnonKey,
          Authorization: `Bearer ${supabaseAnonKey}`,
          Prefer: 'return=minimal',
        },
        body: JSON.stringify({
          reference_id: referenceId,
          role: payload.role,
          full_name: payload.fullName.trim(),
          work_email: payload.workEmail.trim(),
          organization: payload.organization.trim() || null,
          focus: payload.focus,
          message: payload.message.trim(),
          submitted_at: submittedAt,
        }),
      });
      if (response.ok) {
        return { ok: true, mode: 'supabase', referenceId, submittedAt, payload, formattedBrief };
      }
    } catch {
      // Fall through cleanly to local receipt fallback
    }
  }

  return {
    ok: true,
    mode: 'local-receipt',
    referenceId,
    submittedAt,
    payload,
    formattedBrief,
  };
}
