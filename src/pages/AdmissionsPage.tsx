import { useState, type FormEvent } from 'react';
import {
  Check,
  CheckCircle2,
  RotateCcw,
  Share2,
} from 'lucide-react';
import {
  ADMISSION_STEPS,
  AGE_GUIDELINES,
  DOCUMENT_CHECKLIST,
  SCHOOL_INFO,
} from '../data/schoolData';
import { useSchoolPlaces } from '../context/SchoolPlacesContext';
import type { EnquirySubmission } from '../types';

const STORAGE_KEY = 'shiksha_niketan_enquiries_v1';

function loadSavedEnquiries(): EnquirySubmission[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function AdmissionsPage() {
  const { placeData } = useSchoolPlaces();

  const [checkedDocs, setCheckedDocs] = useState<Record<string, boolean>>({});
  const [childName, setChildName] = useState('');
  const [childAge, setChildAge] = useState('');
  const [applyingClass, setApplyingClass] = useState('Nursery / LKG / UKG');
  const [parentName, setParentName] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredVisit, setPreferredVisit] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<EnquirySubmission | null>(null);
  const [recentEnquiries, setRecentEnquiries] = useState<EnquirySubmission[]>(
    () => loadSavedEnquiries()
  );

  const toggleDoc = (id: string) => {
    setCheckedDocs((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const resetChecklist = () => {
    setCheckedDocs({});
  };

  const checkedCount = DOCUMENT_CHECKLIST.filter((d) => checkedDocs[d.id]).length;

  const schoolPhoneDigits = placeData?.internationalPhoneNumber?.replace(
    /[^\d]/g,
    ''
  );

  const buildWhatsAppUrl = (entry: EnquirySubmission) => {
    const text = encodeURIComponent(
      `Admission Enquiry — ${SCHOOL_INFO.name}\n` +
        `Child's Name: ${entry.childName}\n` +
        `Age: ${entry.childAge || 'Not specified'}\n` +
        `Class: ${entry.applyingClass}\n` +
        `Parent Name: ${entry.parentName}\n` +
        `Contact Number: ${entry.phone}\n` +
        `Preferred Visit: ${entry.preferredVisit || 'Morning school hours'}\n` +
        (entry.message ? `Note: ${entry.message}` : '')
    );
    return schoolPhoneDigits
      ? `https://wa.me/${schoolPhoneDigits}?text=${text}`
      : `https://wa.me/?text=${text}`;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);

    if (!childName.trim() || !parentName.trim()) {
      setFormError("Please enter both the child's name and parent's name.");
      return;
    }

    const cleanedPhone = phone.replace(/[^\d+]/g, '');
    if (cleanedPhone.length < 10) {
      setFormError('Please enter a valid 10-digit mobile number.');
      return;
    }

    const newEntry: EnquirySubmission = {
      id: `${Date.now()}`,
      childName: childName.trim(),
      childAge: childAge.trim(),
      applyingClass,
      parentName: parentName.trim(),
      phone: phone.trim(),
      preferredVisit: preferredVisit.trim(),
      message: message.trim(),
      submittedAt: new Date().toLocaleString('en-IN', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
    };

    const updated = [newEntry, ...recentEnquiries].slice(0, 5);
    setRecentEnquiries(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage quota restrictions
    }

    setSubmitted(newEntry);
    setChildName('');
    setChildAge('');
    setParentName('');
    setPhone('');
    setPreferredVisit('');
    setMessage('');
  };

  const inputClassName =
    'w-full px-4 py-3 rounded-xl border border-[#1D2433]/15 dark:border-white/15 bg-[#FFFDF7] dark:bg-[#0F141F] text-[15px] text-[#1D2433] dark:text-[#F3F4F6] placeholder:text-[#7B8498] dark:placeholder:text-[#6B768B] focus:outline-none focus:border-[#1E40AF] dark:focus:border-[#60A5FA] focus:ring-2 focus:ring-[#1E40AF]/15 dark:focus:ring-[#60A5FA]/20';

  return (
    <div className="brochure-enter">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-12">
        <div className="max-w-3xl space-y-4">
          <p className="text-sm font-medium text-[#1E40AF] dark:text-[#93C5FD]">
            Admissions &amp; Enquiry
          </p>
          <h1
            className="font-display font-bold tracking-tight text-[#1D2433] dark:text-[#F8FAFC] leading-[1.1]"
            style={{ fontSize: 'clamp(2rem, 3.8vw, 3.1rem)' }}
          >
            A simple, welcoming admission process for families
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-[#525B6E] dark:text-[#B4BED0]">
            Review the steps, tick off documents you already have ready, and
            send a quick enquiry to arrange a relaxed campus visit.
          </p>
        </div>

        {/* 4-Step Process */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ADMISSION_STEPS.map((item) => (
            <div
              key={item.step}
              className="pt-5 border-t border-[#1D2433]/15 dark:border-white/15 space-y-2"
            >
              <p className="font-display text-lg font-bold text-[#1E40AF] dark:text-[#93C5FD] tabular-nums">
                {item.step}
              </p>
              <h2 className="font-display text-lg font-semibold text-[#1D2433] dark:text-[#F8FAFC]">
                {item.title}
              </h2>
              <p className="text-[15px] leading-relaxed text-[#525B6E] dark:text-[#B4BED0]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Main Two-Column Grid: Enquiry Form + Checklist & Age Guidelines */}
      <section className="border-t border-[#1D2433]/10 dark:border-white/10 bg-[#F7F2E4]/70 dark:bg-[#141B29]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-white dark:bg-[#182032] border border-[#1D2433]/10 dark:border-white/10 p-6 sm:p-10">
              {submitted ? (
                <div className="space-y-6 py-4">
                  <div className="w-12 h-12 rounded-full bg-[#E8F5EC] dark:bg-[#15803D]/25 text-[#15803D] dark:text-[#4ADE80] flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <div className="space-y-2">
                    <h2 className="font-display text-2xl font-bold text-[#1D2433] dark:text-[#F8FAFC]">
                      Enquiry saved for {submitted.childName}
                    </h2>
                    <p className="text-[15px] text-[#525B6E] dark:text-[#B4BED0] leading-relaxed">
                      Thank you, {submitted.parentName}. Your enquiry details
                      for <strong className="text-[#1D2433] dark:text-white">{submitted.applyingClass}</strong> are ready
                      below. You can forward them directly on WhatsApp or bring
                      them along when you visit the campus near Chirki.
                    </p>
                  </div>

                  <dl className="p-5 rounded-2xl bg-[#FFFDF7] dark:bg-[#0F141F] border border-[#1D2433]/10 dark:border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                    <div>
                      <dt className="text-[#525B6E] dark:text-[#9CA8BC]">Child’s Name</dt>
                      <dd className="font-semibold text-[#1D2433] dark:text-[#F8FAFC]">
                        {submitted.childName}
                        {submitted.childAge ? ` (${submitted.childAge})` : ''}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#525B6E] dark:text-[#9CA8BC]">Applying For</dt>
                      <dd className="font-semibold text-[#1D2433] dark:text-[#F8FAFC]">
                        {submitted.applyingClass}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#525B6E] dark:text-[#9CA8BC]">Contact Number</dt>
                      <dd className="font-semibold text-[#1D2433] dark:text-[#F8FAFC] tabular-nums">
                        {submitted.phone}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#525B6E] dark:text-[#9CA8BC]">Preferred Visit</dt>
                      <dd className="font-semibold text-[#1D2433] dark:text-[#F8FAFC]">
                        {submitted.preferredVisit || 'Morning school hours'}
                      </dd>
                    </div>
                  </dl>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={buildWhatsAppUrl(submitted)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#15803D] text-white text-sm font-semibold hover:bg-[#166534] transition-colors"
                    >
                      <Share2 className="w-4 h-4" aria-hidden="true" />
                      Send on WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(null)}
                      className="px-5 py-3 rounded-full border border-[#1D2433]/15 dark:border-white/15 text-[#1D2433] dark:text-[#F3F4F6] text-sm font-semibold hover:bg-[#F7F2E4] dark:hover:bg-[#243047] transition-colors"
                    >
                      Submit Another Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                  <div className="space-y-1.5">
                    <h2 className="font-display text-2xl font-bold text-[#1D2433] dark:text-[#F8FAFC]">
                      Admission Enquiry &amp; Visit Request
                    </h2>
                    <p className="text-sm text-[#525B6E] dark:text-[#B4BED0]">
                      Share a few basic details to prepare your admission
                      enquiry. After submitting, you can send it on WhatsApp in
                      one tap.
                    </p>
                  </div>

                  {formError && (
                    <div
                      role="alert"
                      className="p-3.5 rounded-xl bg-[#FEF3C7] dark:bg-[#451A03]/70 border border-[#D97706]/30 dark:border-[#F59E0B]/40 text-sm text-[#1D2433] dark:text-[#FEF3C7]"
                    >
                      {formError}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="childName"
                        className="block text-sm font-medium text-[#1D2433] dark:text-[#E5E7EB]"
                      >
                        Child’s Name *
                      </label>
                      <input
                        id="childName"
                        type="text"
                        required
                        value={childName}
                        onChange={(e) => setChildName(e.target.value)}
                        placeholder="e.g. Aarav Kumar"
                        className={inputClassName}
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="childAge"
                        className="block text-sm font-medium text-[#1D2433] dark:text-[#E5E7EB]"
                      >
                        Child’s Age
                      </label>
                      <input
                        id="childAge"
                        type="text"
                        value={childAge}
                        onChange={(e) => setChildAge(e.target.value)}
                        placeholder="e.g. 5 years"
                        className={inputClassName}
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="applyingClass"
                        className="block text-sm font-medium text-[#1D2433] dark:text-[#E5E7EB]"
                      >
                        Class Seeking Admission
                      </label>
                      <select
                        id="applyingClass"
                        value={applyingClass}
                        onChange={(e) => setApplyingClass(e.target.value)}
                        className={inputClassName}
                      >
                        <option>Nursery / LKG / UKG</option>
                        <option>Class 1</option>
                        <option>Class 2</option>
                        <option>Class 3</option>
                        <option>Class 4</option>
                        <option>Class 5</option>
                        <option>Classes 6 to 8</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="parentName"
                        className="block text-sm font-medium text-[#1D2433] dark:text-[#E5E7EB]"
                      >
                        Parent / Guardian Name *
                      </label>
                      <input
                        id="parentName"
                        type="text"
                        required
                        value={parentName}
                        onChange={(e) => setParentName(e.target.value)}
                        placeholder="Full name"
                        className={inputClassName}
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="phone"
                        className="block text-sm font-medium text-[#1D2433] dark:text-[#E5E7EB]"
                      >
                        Mobile / WhatsApp Number *
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="10-digit mobile number"
                        className={`${inputClassName} tabular-nums`}
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="preferredVisit"
                        className="block text-sm font-medium text-[#1D2433] dark:text-[#E5E7EB]"
                      >
                        Preferred Visit Day
                      </label>
                      <input
                        id="preferredVisit"
                        type="text"
                        value={preferredVisit}
                        onChange={(e) => setPreferredVisit(e.target.value)}
                        placeholder="e.g. Saturday morning"
                        className={inputClassName}
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium text-[#1D2433] dark:text-[#E5E7EB]"
                    >
                      Questions or Notes (optional)
                    </label>
                    <textarea
                      id="message"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Ask about fees, timings, school transport, or anything else."
                      className={`${inputClassName} resize-y`}
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#1E40AF] dark:bg-[#2563EB] text-white text-[15px] font-semibold hover:bg-[#1E3A8A] dark:hover:bg-[#3B82F6] transition-colors min-h-[46px]"
                  >
                    Prepare Admission Enquiry
                  </button>
                </form>
              )}

              {recentEnquiries.length > 0 && !submitted && (
                <div className="mt-8 pt-6 border-t border-[#1D2433]/10 dark:border-white/10 space-y-3">
                  <p className="text-xs font-semibold text-[#525B6E] dark:text-[#9CA8BC]">
                    Saved enquiries on this device ({recentEnquiries.length})
                  </p>
                  <div className="space-y-2">
                    {recentEnquiries.slice(0, 2).map((entry) => (
                      <div
                        key={entry.id}
                        className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#525B6E] dark:text-[#B4BED0] py-2 border-b border-[#1D2433]/6 dark:border-white/8 last:border-b-0"
                      >
                        <span>
                          <strong className="text-[#1D2433] dark:text-[#F8FAFC]">
                            {entry.childName}
                          </strong>{' '}
                          · {entry.applyingClass} · {entry.submittedAt}
                        </span>
                        <a
                          href={buildWhatsAppUrl(entry)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-[#15803D] dark:text-[#4ADE80] hover:underline"
                        >
                          Share on WhatsApp
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Checklist + Age Guidelines */}
          <div className="lg:col-span-5 space-y-8">
            {/* Interactive Documents Checklist */}
            <div className="rounded-3xl bg-white dark:bg-[#182032] border border-[#1D2433]/10 dark:border-white/10 p-6 sm:p-8 space-y-5">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <h2 className="font-display text-xl font-bold text-[#1D2433] dark:text-[#F8FAFC]">
                    Documents Checklist
                  </h2>
                  <p className="text-sm text-[#525B6E] dark:text-[#B4BED0] tabular-nums">
                    {checkedCount} of {DOCUMENT_CHECKLIST.length} ready
                  </p>
                </div>
                {checkedCount > 0 && (
                  <button
                    type="button"
                    onClick={resetChecklist}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#525B6E] dark:text-[#B4BED0] hover:text-[#1D2433] dark:hover:text-white"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    Reset
                  </button>
                )}
              </div>

              <ul className="divide-y divide-[#1D2433]/8 dark:divide-white/10">
                {DOCUMENT_CHECKLIST.map((doc) => {
                  const checked = Boolean(checkedDocs[doc.id]);
                  return (
                    <li key={doc.id} className="py-3 first:pt-0 last:pb-0">
                      <button
                        type="button"
                        onClick={() => toggleDoc(doc.id)}
                        className="w-full text-left flex items-start gap-3 group"
                        aria-pressed={checked}
                      >
                        <span
                          className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                            checked
                              ? 'bg-[#15803D] border-[#15803D] text-white'
                              : 'border-[#1D2433]/25 dark:border-white/25 bg-white dark:bg-[#0F141F] group-hover:border-[#1E40AF] dark:group-hover:border-[#60A5FA]'
                          }`}
                        >
                          {checked && (
                            <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          )}
                        </span>
                        <span className="space-y-0.5">
                          <span
                            className={`block text-sm font-medium ${
                              checked
                                ? 'text-[#525B6E] dark:text-[#7D889D] line-through'
                                : 'text-[#1D2433] dark:text-[#F3F4F6]'
                            }`}
                          >
                            {doc.label}
                          </span>
                          <span className="block text-xs text-[#525B6E] dark:text-[#9CA8BC]">
                            {doc.note}
                          </span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Editable Age Guidelines */}
            <div className="rounded-3xl bg-white dark:bg-[#182032] border border-[#1D2433]/10 dark:border-white/10 p-6 sm:p-8 space-y-4">
              <div className="space-y-1">
                <h2 className="font-display text-xl font-bold text-[#1D2433] dark:text-[#F8FAFC]">
                  Indicative Age Guidelines
                </h2>
                <p className="text-xs text-[#525B6E] dark:text-[#9CA8BC]">
                  Editable reference table — confirm exact session cut-off dates
                  at the school office.
                </p>
              </div>
              <div className="divide-y divide-[#1D2433]/8 dark:divide-white/10 text-sm">
                {AGE_GUIDELINES.map((row) => (
                  <div
                    key={row.stage}
                    className="py-3 first:pt-1 last:pb-0 flex items-baseline justify-between gap-4"
                  >
                    <div>
                      <p className="font-semibold text-[#1D2433] dark:text-[#F8FAFC]">
                        {row.stage}
                      </p>
                      <p className="text-xs text-[#525B6E] dark:text-[#9CA8BC]">
                        {row.note}
                      </p>
                    </div>
                    <p className="font-medium text-[#1E40AF] dark:text-[#93C5FD] tabular-nums whitespace-nowrap shrink-0">
                      {row.age}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
