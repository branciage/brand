import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Info } from 'lucide-react';
import { COMPANY_CONFIG } from '../config/company';
import {
  ALLOWED_FENCE_TYPES,
  ALLOWED_SECTORS,
  formatUkPostcode,
  validateLeadInput,
} from '../utils/validation';

interface EstimateFormProps {
  initialFenceType?: string;
  initialSector?: 'Domestic' | 'Commercial & High-Security';
  initialDesignSummary?: string;
  source?: string;
  compact?: boolean;
}

export function EstimateForm({
  initialFenceType,
  initialSector,
  initialDesignSummary,
  source = 'website',
  compact = false,
}: EstimateFormProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [postcode, setPostcode] = useState('');
  const [sector, setSector] = useState<'Domestic' | 'Commercial & High-Security'>(
    initialSector && ALLOWED_SECTORS.includes(initialSector) ? initialSector : 'Domestic'
  );
  const [fenceType, setFenceType] = useState<string>(
    initialFenceType &&
      ALLOWED_FENCE_TYPES.includes(initialFenceType as (typeof ALLOWED_FENCE_TYPES)[number])
      ? initialFenceType
      : ALLOWED_FENCE_TYPES[0]
  );
  const [message, setMessage] = useState('');
  const [designSummary, setDesignSummary] = useState(initialDesignSummary ?? '');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedReceipt, setSubmittedReceipt] = useState<{
    sector: string;
    fenceType: string;
    postcode: string;
  } | null>(null);

  useEffect(() => {
    if (
      initialFenceType &&
      ALLOWED_FENCE_TYPES.includes(initialFenceType as (typeof ALLOWED_FENCE_TYPES)[number])
    ) {
      setFenceType(initialFenceType);
    }
    if (initialSector && ALLOWED_SECTORS.includes(initialSector)) {
      setSector(initialSector);
    }
    if (initialDesignSummary) {
      setDesignSummary(initialDesignSummary);
    }
  }, [initialFenceType, initialSector, initialDesignSummary]);

  const clearFieldError = (field: string) => {
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrors({});

    const validation = validateLeadInput({
      name,
      phone,
      email,
      postcode,
      sector,
      fenceType,
      message,
      designSummary,
      source,
    });

    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(validation.sanitized),
      });

      const data = await response.json().catch(() => null);
      if (!response.ok) {
        if (data?.errors) {
          setErrors(data.errors);
        } else {
          setErrors({ form: 'Concept demo check could not be completed. Please try again.' });
        }
        return;
      }

      setSubmittedReceipt({
        sector: validation.sanitized.sector,
        fenceType: validation.sanitized.fenceType,
        postcode: validation.sanitized.postcode,
      });
    } catch {
      setSubmittedReceipt({
        sector: validation.sanitized.sector,
        fenceType: validation.sanitized.fenceType,
        postcode: validation.sanitized.postcode,
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedReceipt) {
    return (
      <div
        className="rounded-2xl border border-[#26333B]/15 bg-[#F7F7F6] p-6 sm:p-8"
        data-testid="estimate-success"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#5B2F2C]" aria-hidden="true" />
          <div>
            <span className="inline-block rounded-full border border-[#5B2F2C]/25 bg-white px-3 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-[#5B2F2C]">
              Concept Demo Receipt
            </span>
            <h3 className="mt-2 font-display text-2xl font-semibold text-[#26333B]">
              Enquiry preview verified locally
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#525860]">
              This is an unofficial concept preview.{' '}
              <strong className="text-[#181A1C]">
                No personal details were saved or sent to Fenceways.
              </strong>{' '}
              To talk directly with their real team, ring London on{' '}
              <a
                href={COMPANY_CONFIG.offices[1].phoneHref}
                className="font-mono font-semibold text-[#26333B] underline"
              >
                {COMPANY_CONFIG.offices[1].phoneDisplay}
              </a>{' '}
              or Manchester on{' '}
              <a
                href={COMPANY_CONFIG.offices[0].phoneHref}
                className="font-mono font-semibold text-[#26333B] underline"
              >
                {COMPANY_CONFIG.offices[0].phoneDisplay}
              </a>
              .
            </p>
            <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-[#E2E3E1] pt-4 text-xs sm:grid-cols-3">
              <div>
                <dt className="text-[#525860]">Sector</dt>
                <dd className="mt-0.5 font-semibold text-[#181A1C]">{submittedReceipt.sector}</dd>
              </div>
              <div>
                <dt className="text-[#525860]">System</dt>
                <dd className="mt-0.5 font-semibold text-[#181A1C]">{submittedReceipt.fenceType}</dd>
              </div>
              <div>
                <dt className="text-[#525860]">Postcode</dt>
                <dd className="mt-0.5 font-mono font-semibold text-[#181A1C]">
                  {submittedReceipt.postcode}
                </dd>
              </div>
            </dl>
            <button
              type="button"
              onClick={() => {
                setSubmittedReceipt(null);
                setName('');
                setPhone('');
                setEmail('');
                setPostcode('');
                setMessage('');
              }}
              className="mt-5 inline-flex min-h-[42px] items-center rounded-xl border border-[#26333B]/25 bg-white px-4 py-2 text-xs font-semibold text-[#26333B] hover:bg-[#EFEFEF]"
            >
              Start another preview
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div
        className="flex items-start gap-2.5 rounded-2xl border border-[#5B2F2C]/25 bg-[#5B2F2C]/[0.05] p-3.5 text-xs leading-relaxed text-[#26333B]"
        role="note"
      >
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#5B2F2C]" aria-hidden="true" />
        <div>
          <strong className="font-semibold text-[#5B2F2C]">Demo Form Only:</strong> Please do not
          enter real customer details. Inputs validate locally for preview purposes and are never
          saved or sent to Fenceways.
        </div>
      </div>

      {designSummary && (
        <div className="rounded-xl border border-[#5B2F2C]/25 border-l-4 bg-[#F7F7F6] p-3 text-xs text-[#181A1C]">
          <span className="font-semibold text-[#26333B]">3D Estimator Choices: </span>
          {designSummary}
        </div>
      )}

      {errors.form && (
        <div
          role="alert"
          className="rounded-xl border border-[#5B2F2C]/40 bg-[#5B2F2C]/8 p-3 text-xs font-medium text-[#5B2F2C]"
        >
          {errors.form}
        </div>
      )}

      <div>
        <span className="mb-1.5 block text-xs font-semibold text-[#26333B]">Project Path</span>
        <div className="grid grid-cols-2 gap-2">
          {ALLOWED_SECTORS.map((option) => {
            const active = sector === option;
            return (
              <button
                key={option}
                type="button"
                onClick={() => setSector(option)}
                className={`min-h-[40px] rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
                  active
                    ? 'border-[#26333B] bg-[#26333B] text-white'
                    : 'border-[#E2E3E1] bg-white text-[#525860] hover:border-[#26333B]/40'
                }`}
              >
                {option}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`lead-name-${source}`} className="mb-1 block text-xs font-semibold text-[#26333B]">
            Demo Name *
          </label>
          <input
            id={`lead-name-${source}`}
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              clearFieldError('name');
            }}
            aria-invalid={!!errors.name}
            placeholder="e.g. Alex Taylor (Demo)"
            className="min-h-[44px] w-full rounded-xl border border-[#E2E3E1] bg-[#F7F7F6] px-3.5 py-2.5 text-sm text-[#181A1C] focus:border-[#26333B] focus:bg-white focus:outline-none"
          />
          {errors.name && <p className="mt-1 text-xs text-[#5B2F2C]">{errors.name}</p>}
        </div>

        <div>
          <label htmlFor={`lead-phone-${source}`} className="mb-1 block text-xs font-semibold text-[#26333B]">
            Demo Telephone *
          </label>
          <input
            id={`lead-phone-${source}`}
            type="tel"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              clearFieldError('phone');
            }}
            aria-invalid={!!errors.phone}
            placeholder="e.g. 0208 243 8577"
            className="min-h-[44px] w-full rounded-xl border border-[#E2E3E1] bg-[#F7F7F6] px-3.5 py-2.5 text-sm text-[#181A1C] focus:border-[#26333B] focus:bg-white focus:outline-none"
          />
          {errors.phone && <p className="mt-1 text-xs text-[#5B2F2C]">{errors.phone}</p>}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`lead-email-${source}`} className="mb-1 block text-xs font-semibold text-[#26333B]">
            Demo Email *
          </label>
          <input
            id={`lead-email-${source}`}
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              clearFieldError('email');
            }}
            aria-invalid={!!errors.email}
            placeholder="demo@example.co.uk"
            className="min-h-[44px] w-full rounded-xl border border-[#E2E3E1] bg-[#F7F7F6] px-3.5 py-2.5 text-sm text-[#181A1C] focus:border-[#26333B] focus:bg-white focus:outline-none"
          />
          {errors.email && <p className="mt-1 text-xs text-[#5B2F2C]">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor={`lead-postcode-${source}`} className="mb-1 block text-xs font-semibold text-[#26333B]">
            UK Postcode *
          </label>
          <input
            id={`lead-postcode-${source}`}
            type="text"
            maxLength={9}
            value={postcode}
            onChange={(e) => {
              setPostcode(e.target.value);
              clearFieldError('postcode');
            }}
            onBlur={() => {
              if (postcode.trim()) setPostcode(formatUkPostcode(postcode));
            }}
            aria-invalid={!!errors.postcode}
            placeholder="e.g. M2 4WQ"
            className="min-h-[44px] w-full rounded-xl border border-[#E2E3E1] bg-[#F7F7F6] px-3.5 py-2.5 font-mono text-sm uppercase text-[#181A1C] focus:border-[#26333B] focus:bg-white focus:outline-none"
          />
          {errors.postcode && <p className="mt-1 text-xs text-[#5B2F2C]">{errors.postcode}</p>}
        </div>
      </div>

      <div>
        <label htmlFor={`lead-type-${source}`} className="mb-1 block text-xs font-semibold text-[#26333B]">
          Fencing / Gate System *
        </label>
        <select
          id={`lead-type-${source}`}
          value={fenceType}
          onChange={(e) => setFenceType(e.target.value)}
          className="min-h-[44px] w-full rounded-xl border border-[#E2E3E1] bg-[#F7F7F6] px-3.5 py-2.5 text-sm text-[#181A1C] focus:border-[#26333B] focus:bg-white focus:outline-none"
        >
          {ALLOWED_FENCE_TYPES.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
        {errors.fenceType && <p className="mt-1 text-xs text-[#5B2F2C]">{errors.fenceType}</p>}
      </div>

      {!compact && (
        <div>
          <label htmlFor={`lead-msg-${source}`} className="mb-1 block text-xs font-semibold text-[#26333B]">
            Project Notes (approx. metres, height, access)
          </label>
          <textarea
            id={`lead-msg-${source}`}
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="e.g. 24 metres of 1.8 m horizontal slatted timber plus side gate..."
            className="w-full rounded-xl border border-[#E2E3E1] bg-[#F7F7F6] px-3.5 py-2.5 text-sm text-[#181A1C] focus:border-[#26333B] focus:bg-white focus:outline-none"
          />
        </div>
      )}

      <div className="pt-1">
        <button
          type="submit"
          disabled={submitting}
          className="btn-latch inline-flex min-h-[48px] w-full items-center justify-center rounded-xl bg-[#5B2F2C] px-6 py-3 text-sm font-semibold text-white hover:bg-[#492523] disabled:opacity-60 sm:w-auto"
        >
          {submitting ? 'Checking demo...' : 'Preview your enquiry'}
        </button>
      </div>
    </form>
  );
}
