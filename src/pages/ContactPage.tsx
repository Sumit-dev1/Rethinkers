import { FormEvent, KeyboardEvent, useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AlertCircle, ArrowRight, Check, Copy } from 'lucide-react';
import { PageMeta } from '../components/layout/PageMeta';
import { Badge, TrackPill } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { TextField } from '../components/ui/TextField';
import { buttonClasses } from '../components/ui/buttonStyles';
import { MilestoneItem } from '../components/shared/MilestoneItem';
import { CONTACT_EMAIL } from '../data/siteConfig';
import {
  INQUIRY_ROLES,
  INQUIRY_TRACKS,
  InquiryRole,
  InquirySubmissionResult,
  InquiryTrack,
  InquiryValidationErrors,
  TRACK_TO_FOCUS,
  submitExecutiveInquiry,
  validateInquiry,
} from '../services/inquiryService';

const NEXT_STEPS = [
  { year: '01', title: 'The partners read your note', detail: 'It is routed to the team for the track you choose.' },
  { year: '02', title: 'A first conversation', detail: 'A call to understand the problem, not to pitch you.' },
  { year: '03', title: 'The right people in the room', detail: 'Capital, fund or family-office specialists, depending on what the mandate needs.' },
];

const OFFICES = [
  { name: 'Indore · HQ', detail: 'Madhya Pradesh, India' },
  { name: 'Mumbai', detail: 'Maharashtra, India' },
  { name: 'UAE', detail: 'UAE Office' },
];

/** ?track= deep links, e.g. /contact?track=fof. Old links (studio, advisory, capital) still resolve. */
const TRACK_PARAM: Record<string, InquiryTrack> = {
  fundraising: 'Startup Fundraising',
  capital: 'Startup Fundraising',
  fof: 'Fund of Funds (FoF) Setup',
  family: 'Family House Setup & Advisory',
  advisory: 'Family House Setup & Advisory',
  studio: 'Startup Fundraising',
};

/** Figma Screen/StartConversation. Submission still goes through submitExecutiveInquiry. */
export function ContactPage() {
  const [searchParams] = useSearchParams();
  const [role, setRole] = useState<InquiryRole>('Family Business / Promoter');
  const [track, setTrack] = useState<InquiryTrack>('Startup Fundraising');
  const [fullName, setFullName] = useState('');
  const [workEmail, setWorkEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<InquiryValidationErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(false);
  const [result, setResult] = useState<InquirySubmissionResult | null>(null);
  const [copiedBrief, setCopiedBrief] = useState(false);
  const pillRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const roleParam = searchParams.get('role');
    if (roleParam && INQUIRY_ROLES.includes(roleParam as InquiryRole)) {
      setRole(roleParam as InquiryRole);
    }
    const trackParam = searchParams.get('track');
    if (trackParam && TRACK_PARAM[trackParam]) setTrack(TRACK_PARAM[trackParam]);
  }, [searchParams]);

  const payload = { role, track, fullName, workEmail, organization, focus: TRACK_TO_FOCUS[track], message };

  // After the first submit attempt, re-validate as the user types so errors clear live.
  useEffect(() => {
    if (submitted) setErrors(validateInquiry(payload));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fullName, workEmail, organization, message, submitted]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    const validation = validateInquiry(payload);
    setErrors(validation);
    setSubmitError(false);
    if (Object.keys(validation).length > 0) {
      // Move focus to the first invalid field so keyboard and screen-reader users land on the problem.
      const order: [keyof InquiryValidationErrors, string][] = [
        ['fullName', 'cf-name'],
        ['workEmail', 'cf-email'],
        ['organization', 'cf-org'],
        ['message', 'cf-message'],
      ];
      const first = order.find(([k]) => validation[k]);
      if (first) document.getElementById(first[1])?.focus();
      return;
    }

    setSubmitting(true);
    try {
      setResult(await submitExecutiveInquiry(payload));
    } catch {
      setSubmitError(true);
    } finally {
      setSubmitting(false);
    }
  };

  // Arrow keys move between track pills, like a native radio group.
  const handlePillKey = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const delta = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
    if (!delta) return;
    e.preventDefault();
    const next = (index + delta + INQUIRY_TRACKS.length) % INQUIRY_TRACKS.length;
    setTrack(INQUIRY_TRACKS[next]);
    pillRefs.current[next]?.focus();
  };

  const handleCopyBrief = () => {
    if (!result) return;
    navigator.clipboard?.writeText(result.formattedBrief).then(() => {
      setCopiedBrief(true);
      setTimeout(() => setCopiedBrief(false), 2400);
    });
  };

  const handleReset = () => {
    setResult(null);
    setFullName('');
    setWorkEmail('');
    setOrganization('');
    setMessage('');
    setErrors({});
    setSubmitted(false);
  };

  // 'api' / 'supabase' means the endpoint answered OK. 'local-receipt' means nothing was sent.
  const delivered = result !== null && result.mode !== 'local-receipt';

  const mailtoHref =
    result && CONTACT_EMAIL
      ? `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Inquiry ${result.referenceId}`)}&body=${encodeURIComponent(
          result.formattedBrief
        )}`
      : undefined;

  return (
    <>
      <PageMeta
        title="Start a Conversation"
        description="Start a conversation with Rethinkers Advisory LLP about startup fundraising, Fund of Funds setup, or family office setup and advisory. Offices in Indore, Mumbai and the UAE."
      />

      <section className="bg-subtle py-14 lg:py-24">
        <div className="container-x grid grid-cols-1 items-start gap-12 lg:grid-cols-[minmax(0,500px)_minmax(0,1fr)] lg:gap-20">
          {/* Intro */}
          <div className="flex flex-col gap-10">
            <div className="flex flex-col gap-4">
              <Badge tone="brand" className="self-start !whitespace-normal">
                For founders, fund managers &amp; family houses
              </Badge>
              <h1 className="text-m-display text-heading lg:text-h1">Tell us where you are. We&rsquo;ll bring the right people.</h1>
              <p className="text-m-body-lg text-body lg:text-body-lg">
                Whether you are raising your next round, structuring a Fund of Funds or setting up a family office, start
                with a short note. It goes straight to the partners.
              </p>
            </div>

            <div className="flex flex-col gap-5">
              <p className="label text-muted">What happens next</p>
              <ol className="flex flex-col gap-5">
                {NEXT_STEPS.map((s) => (
                  <MilestoneItem key={s.year} {...s} />
                ))}
              </ol>
            </div>

            <div className="flex flex-col gap-5 rounded-lg border border-line bg-canvas p-6">
              <p className="label text-muted">Offices</p>
              <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-6">
                {OFFICES.map((o) => (
                  <div key={o.name} className="flex flex-col gap-1">
                    <dt className="text-label-sm text-heading">{o.name}</dt>
                    <dd className="text-body-sm text-muted">{o.detail}</dd>
                  </div>
                ))}
              </dl>
              {CONTACT_EMAIL && (
                <>
                  <div className="h-px bg-line" aria-hidden="true" />
                  <p className="flex flex-wrap items-center gap-2 text-body-sm">
                    <span className="text-muted">Email</span>
                    <a href={`mailto:${CONTACT_EMAIL}`} className="break-all text-label-sm text-brand hover:text-brand-hover">
                      {CONTACT_EMAIL}
                    </a>
                  </p>
                </>
              )}
            </div>
          </div>

          {/* Form card */}
          <div id="inquiry-form" className="scroll-mt-28 rounded-xl border border-line bg-canvas p-6 shadow-raised sm:p-10">
            {result ? (
              delivered ? (
                <div className="flex flex-col gap-5" aria-live="polite">
                  <Badge tone="mint" className="self-start">
                    Inquiry sent
                  </Badge>
                  <h2 className="text-m-h3 lg:text-h3">Thank you, {result.payload.fullName}.</h2>
                  <p className="text-body text-body">
                    Your note reached the partners. Please quote reference{' '}
                    <strong className="font-semibold text-heading">{result.referenceId}</strong> in any follow-up.
                  </p>
                  <BriefSummary result={result} />
                  <Button variant="secondary" onClick={handleReset} className="self-start">
                    Send another note
                  </Button>
                </div>
              ) : (
                <div className="flex flex-col gap-5" role="alert">
                  <span className="inline-flex items-center gap-2 self-start rounded-pill bg-danger/10 px-3 text-label-sm text-danger">
                    <AlertCircle className="h-4 w-4" aria-hidden="true" />
                    Not sent
                  </span>
                  <h2 className="text-m-h3 lg:text-h3">We couldn&rsquo;t send your note online.</h2>
                  <p className="text-body text-body">
                    Your message has <strong className="font-semibold text-heading">not</strong> been delivered to us.{' '}
                    {CONTACT_EMAIL
                      ? 'Please email it to us directly using the button below, or try again.'
                      : 'Please copy your brief below so you don’t lose it, and try again shortly.'}
                  </p>
                  <BriefSummary result={result} />
                  <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                    {mailtoHref && (
                      <a href={mailtoHref} className={buttonClasses('primary', 'light')}>
                        <span>Email us at {CONTACT_EMAIL}</span>
                        <ArrowRight className="h-5 w-5" aria-hidden="true" />
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={handleCopyBrief}
                      className={buttonClasses(mailtoHref ? 'secondary' : 'primary', 'light')}
                    >
                      {copiedBrief ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
                      <span>{copiedBrief ? 'Brief copied' : 'Copy brief'}</span>
                    </button>
                    <Button variant="secondary" onClick={() => setResult(null)}>
                      Edit &amp; try again
                    </Button>
                  </div>
                </div>
              )
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6" noValidate>
                <div className="flex flex-col gap-2">
                  <h2 className="text-m-h3 lg:text-h3">Start a conversation</h2>
                  <p className="text-body-sm text-muted">Name, work email and company are required. The note is optional.</p>
                </div>

                <div className="flex flex-col gap-3">
                  <p id="track-label" className="text-label-sm text-heading">
                    Which track fits best?
                  </p>
                  <div role="radiogroup" aria-labelledby="track-label" className="flex flex-wrap gap-2">
                    {INQUIRY_TRACKS.map((t, i) => (
                      <TrackPill
                        key={t}
                        label={t}
                        selected={track === t}
                        tabbable={track === t}
                        onSelect={() => setTrack(t)}
                        onKeyDown={(e) => handlePillKey(e, i)}
                        buttonRef={(el) => {
                          pillRefs.current[i] = el;
                        }}
                      />
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-4">
                  <TextField
                    id="cf-name"
                    label="Full name"
                    type="text"
                    autoComplete="name"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your full name"
                    error={errors.fullName}
                  />
                  <TextField
                    id="cf-email"
                    label="Work email"
                    type="email"
                    autoComplete="email"
                    required
                    value={workEmail}
                    onChange={(e) => setWorkEmail(e.target.value)}
                    placeholder="name@company.com"
                    error={errors.workEmail}
                  />
                </div>

                <TextField
                  id="cf-org"
                  label="Company / Organization"
                  type="text"
                  autoComplete="organization"
                  required
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  placeholder="Company, family business or fund"
                  error={errors.organization}
                />

                <TextField
                  multiline
                  id="cf-message"
                  label="Brief note (optional)"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="What are you building, and where do you need help?"
                  error={errors.message}
                />

                {submitError && (
                  <p role="alert" className="flex items-start gap-2 text-body-sm font-medium text-danger">
                    <AlertCircle className="mt-[3px] h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Something went wrong while sending. Your message has not been sent. Please try again.</span>
                  </p>
                )}

                <div className="flex flex-col gap-3">
                  <Button type="submit" disabled={submitting} arrow={!submitting} className="w-full min-h-[56px]">
                    {submitting ? 'Sending…' : 'Start a conversation'}
                  </Button>
                  <p className="text-body-sm text-muted">We use these details only to reply to your inquiry.</p>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

function BriefSummary({ result }: { result: InquirySubmissionResult }) {
  const rows: [string, string][] = [
    ['Reference', result.referenceId],
    ['Track', result.payload.track ?? result.payload.focus],
    ['Work email', result.payload.workEmail],
    ['Company', result.payload.organization || 'Not specified'],
    ['Note', result.payload.message || 'Not provided'],
  ];
  return (
    <dl className="divide-y divide-line rounded-lg border border-line bg-subtle px-5 text-body-sm">
      {rows.map(([k, v]) => (
        <div key={k} className="grid grid-cols-1 gap-0.5 py-3 sm:grid-cols-[110px_1fr] sm:gap-4">
          <dt className="text-muted">{k}</dt>
          <dd className="break-words font-medium text-heading">{v}</dd>
        </div>
      ))}
    </dl>
  );
}
