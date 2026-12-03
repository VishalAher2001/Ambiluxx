import React, { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { SlidingCurtainButton } from './MotionPrimitives';

interface EnquiryState {
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

const initialState: EnquiryState = {
  fullName: '',
  companyName: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
};

const quickTopics = [
  'Customized Lighting',
  'Light Planning',
  'Acoustic Luminaires',
  'Casambi Control',
  'Luminaire Catalogue',
];

const EMAILJS_SERVICE = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const EMAILJS_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

export function EnquiryForm({
  compact = false,
  defaultSubject = '',
}: {
  compact?: boolean;
  defaultSubject?: string;
}) {
  const [form, setForm] = useState<EnquiryState>({
    ...initialState,
    subject: defaultSubject,
  });
  const [errors, setErrors] = useState<Partial<EnquiryState>>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [success, setSuccess] = useState<{ referenceId: string; message: string } | null>(null);

  useEffect(() => {
    if (defaultSubject) {
      setForm((prev) => ({ ...prev, subject: defaultSubject }));
    }
  }, [defaultSubject]);

  const validate = (data: EnquiryState) => {
    const e: Partial<EnquiryState> = {};
    if (data.fullName.trim().length < 2) e.fullName = 'Full name is required.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      e.email = 'Please provide a valid email address.';
    }
    if (data.subject.trim().length < 2) e.subject = 'Please enter a subject.';
    if (data.message.trim().length < 10) {
      e.message = 'Please enter at least 10 characters describing your enquiry.';
    }
    return e;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);
    setSuccess(null);

    const v = validate(form);
    if (Object.keys(v).length > 0) {
      setErrors(v);
      return;
    }

    if (!EMAILJS_SERVICE || !EMAILJS_TEMPLATE || !EMAILJS_KEY) {
      setServerError(
        'The enquiry form is not configured yet. Please email sales@ambilux.in directly.',
      );
      return;
    }

    setErrors({});
    setSubmitting(true);
    try {
      const resp = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          lib_version: '5.0.3',
          user_id: EMAILJS_KEY,
          service_id: EMAILJS_SERVICE,
          template_id: EMAILJS_TEMPLATE,
          template_params: {
            full_name: form.fullName,
            company_name: form.companyName,
            email_address: form.email,
            phone_number: form.phone,
            subject: form.subject,
            message: form.message,
          },
        }),
      });
      if (!resp.ok) throw new Error(await resp.text());
      setSuccess({
        referenceId: `AMB-${Date.now().toString().slice(-6)}`,
        message: 'Thank you! Your enquiry has been successfully sent. Our team will contact you soon.',
      });
      setForm(initialState);
    } catch {
      setServerError(
        'Unable to send your enquiry right now. Please try again or email sales@ambilux.in directly.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  const inputCls =
    'w-full rounded-[3px] border border-[#1F1B17]/15 bg-[#FFFDF9] px-4 py-3 text-[15px] text-[#1F1B17] placeholder:text-[#1F1B17]/35 transition-colors duration-300 focus:border-[#B8653F] focus:outline-none';

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {success && (
        <div
          role="status"
          className="flex items-start gap-3 rounded-[4px] border border-[#1F1B17]/20 bg-[#FBF8F3] p-5 text-sm text-[#1F1B17]"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#B8653F]" aria-hidden="true" />
          <div className="space-y-1">
            <p className="font-archivo font-semibold text-[#1F1B17]">
              Enquiry received ({success.referenceId})
            </p>
            <p className="text-[#1F1B17]/75">{success.message}</p>
          </div>
        </div>
      )}

      {serverError && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-[4px] border border-[#B8653F] bg-[#B8653F]/10 p-4 text-sm text-[#1F1B17]"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#B8653F]" aria-hidden="true" />
          <p>{serverError}</p>
        </div>
      )}

      <div className="space-y-2">
        <span className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#1F1B17]/55">
          Quick Topics
        </span>
        <div className="flex flex-wrap gap-2">
          {quickTopics.map((topic) => {
            const active = form.subject === topic;
            return (
              <button
                key={topic}
                type="button"
                onClick={() => setForm((prev) => ({ ...prev, subject: topic }))}
                className={`rounded-full px-3 py-1 text-xs font-medium transition-all duration-300 ${
                  active
                    ? 'bg-[#B8653F] text-[#F7F2EB]'
                    : 'bg-[#EFE9DF] text-[#1F1B17]/75 hover:bg-[#E6DED3]'
                }`}
              >
                {topic}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <label
            htmlFor="fullName"
            className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#1F1B17]/65"
          >
            Full Name *
          </label>
          <input
            id="fullName"
            type="text"
            required
            value={form.fullName}
            onChange={(ev) => setForm({ ...form, fullName: ev.target.value })}
            placeholder="Your full name"
            className={inputCls}
          />
          {errors.fullName && <p className="text-xs font-medium text-[#B8653F]">{errors.fullName}</p>}
        </div>

        <div className="space-y-2">
          <label
            htmlFor="companyName"
            className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#1F1B17]/65"
          >
            Company Name
          </label>
          <input
            id="companyName"
            type="text"
            value={form.companyName}
            onChange={(ev) => setForm({ ...form, companyName: ev.target.value })}
            placeholder="Architecture practice or organization"
            className={inputCls}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <label
            htmlFor="email"
            className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#1F1B17]/65"
          >
            Email Address *
          </label>
          <input
            id="email"
            type="email"
            required
            value={form.email}
            onChange={(ev) => setForm({ ...form, email: ev.target.value })}
            placeholder="name@company.com"
            className={inputCls}
          />
          {errors.email && <p className="text-xs font-medium text-[#B8653F]">{errors.email}</p>}
        </div>

        <div className="space-y-2">
          <label
            htmlFor="phone"
            className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#1F1B17]/65"
          >
            Phone Number
          </label>
          <input
            id="phone"
            type="tel"
            value={form.phone}
            onChange={(ev) => setForm({ ...form, phone: ev.target.value })}
            placeholder="+91 ..."
            className={inputCls}
          />
        </div>
      </div>

      <div className="space-y-2">
        <label
          htmlFor="subject"
          className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#1F1B17]/65"
        >
          Subject *
        </label>
        <input
          id="subject"
          type="text"
          required
          value={form.subject}
          onChange={(ev) => setForm({ ...form, subject: ev.target.value })}
          placeholder="Customized fixture enquiry, light planning, or sample request"
          className={inputCls}
        />
        {errors.subject && <p className="text-xs font-medium text-[#B8653F]">{errors.subject}</p>}
      </div>

      <div className="space-y-2">
        <label
          htmlFor="message"
          className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#1F1B17]/65"
        >
          Project Details / Message *
        </label>
        <textarea
          id="message"
          rows={compact ? 4 : 5}
          required
          value={form.message}
          onChange={(ev) => setForm({ ...form, message: ev.target.value })}
          placeholder="Tell us about your architectural space, product series interest, or timeline..."
          className={inputCls}
        />
        {errors.message && <p className="text-xs font-medium text-[#B8653F]">{errors.message}</p>}
      </div>

      <div className="pt-2">
        <SlidingCurtainButton
          type="submit"
          disabled={submitting}
          label={submitting ? 'Sending enquiry...' : 'Send Enquiry'}
          tone="ink"
        />
      </div>
    </form>
  );
}
