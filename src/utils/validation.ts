import type { MaterialKey } from '../config/company.ts';

export interface LeadInput {
  name: string;
  phone: string;
  email: string;
  postcode: string;
  sector: 'Domestic' | 'Commercial & High-Security';
  fenceType: string;
  message: string;
  designSummary?: string;
  source?: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
  sanitized: LeadInput;
}

export const ALLOWED_SECTORS: readonly ('Domestic' | 'Commercial & High-Security')[] = [
  'Domestic',
  'Commercial & High-Security',
];

export const ALLOWED_FENCE_TYPES = [
  'Slatted Timber Fencing',
  'Closeboard & Panels',
  'Bespoke Timber Gate',
  'Automated Driveway Gate',
  '358 Security Mesh',
  'Steel Palisade Fencing',
  'Commercial Access & Bollards',
] as const;

export const MATERIAL_LABEL_TO_TYPE: Record<MaterialKey, string> = {
  slatted_timber: 'Slatted Timber Fencing',
  closeboard: 'Closeboard & Panels',
  security_mesh: '358 Security Mesh',
  palisade: 'Steel Palisade Fencing',
  automated_gate: 'Automated Driveway Gate',
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// Standard UK postcode pattern (e.g., M2 4WQ, EC2A 4NE, SW1A 1AA, or outward+inward)
const UK_POSTCODE_REGEX = /^[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}$/i;
const PHONE_DIGITS_REGEX = /\d/g;

export function formatUkPostcode(raw: string): string {
  const cleaned = raw.toUpperCase().replace(/[^A-Z0-9]/g, '');
  if (cleaned.length <= 3) return cleaned;
  return `${cleaned.slice(0, -3)} ${cleaned.slice(-3)}`;
}

export function validateLeadInput(raw: Partial<LeadInput>): ValidationResult {
  const name = String(raw.name ?? '').trim();
  const phone = String(raw.phone ?? '').trim();
  const email = String(raw.email ?? '').trim();
  const postcode = formatUkPostcode(String(raw.postcode ?? '').trim());
  const rawSector = String(raw.sector ?? 'Domestic').trim();
  const sector: 'Domestic' | 'Commercial & High-Security' =
    rawSector === 'Commercial & High-Security' ? 'Commercial & High-Security' : 'Domestic';
  const fenceType = String(raw.fenceType ?? '').trim();
  const message = String(raw.message ?? '').trim().slice(0, 1500);
  const designSummary = raw.designSummary
    ? String(raw.designSummary).trim().slice(0, 500)
    : undefined;
  const source = raw.source ? String(raw.source).trim().slice(0, 60) : 'website';

  const errors: Record<string, string> = {};

  if (name.length < 2 || name.length > 100) {
    errors.name = 'Please enter a demo name (2 to 100 characters).';
  }

  const digitCount = (phone.match(PHONE_DIGITS_REGEX) || []).length;
  if (digitCount < 10 || digitCount > 15) {
    errors.phone = 'Please enter a valid UK telephone number (e.g. 0208 243 8577).';
  }

  if (!EMAIL_REGEX.test(email)) {
    errors.email = 'Please enter a valid format demo email address.';
  }

  if (!UK_POSTCODE_REGEX.test(postcode)) {
    errors.postcode = 'Please enter a valid UK postcode (e.g. M2 4WQ or EC2A 4NE).';
  }

  if (!ALLOWED_FENCE_TYPES.includes(fenceType as (typeof ALLOWED_FENCE_TYPES)[number])) {
    errors.fenceType = 'Please choose a valid fencing or gate system.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    sanitized: {
      name,
      phone,
      email,
      postcode,
      sector,
      fenceType,
      message,
      ...(designSummary ? { designSummary } : {}),
      source,
    },
  };
}
