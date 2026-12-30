import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import {
  ACADEMIC_STAGES,
  DAILY_ROUTINE,
  MEDIA,
  type AcademicStage,
} from '../data/schoolData';
import { SafeImage } from '../components/SafeImage';
import type { PageRoute } from '../types';

interface AcademicsPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function AcademicsPage({ onNavigate }: AcademicsPageProps) {
  const [selectedStageId, setSelectedStageId] =
    useState<AcademicStage['id']>('pre-primary');

  const activeStage =
    ACADEMIC_STAGES.find((stage) => stage.id === selectedStageId) ||
    ACADEMIC_STAGES[0];

  return (
    <div className="brochure-enter">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-10">
        <div className="max-w-3xl space-y-4">
          <p className="text-sm font-medium text-[#1E40AF] dark:text-[#93C5FD]">
            Academics &amp; Early Learning
          </p>
          <h1
            className="font-display font-bold tracking-tight text-[#1D2433] dark:text-[#F8FAFC] leading-[1.1]"
            style={{ fontSize: 'clamp(2rem, 3.8vw, 3.1rem)' }}
          >
            Step-by-step learning from first letters to confident study
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-[#525B6E] dark:text-[#B4BED0]">
            Explore what children learn at each stage, our activity-based
            classroom methods, and the calm daily rhythm families can expect at
            Shiksha Niketan.
          </p>
        </div>

        {/* Interactive Stage Selector */}
        <div
          role="tablist"
          aria-label="Academic stages"
          className="mt-10 inline-flex flex-wrap items-center gap-1 p-1.5 rounded-2xl bg-[#F7F2E4] dark:bg-[#1B2436] border border-[#1D2433]/10 dark:border-white/10"
        >
          {ACADEMIC_STAGES.map((stage) => {
            const active = stage.id === activeStage.id;
            return (
              <button
                key={stage.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setSelectedStageId(stage.id)}
                className={`px-4 sm:px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors duration-150 whitespace-nowrap min-h-[42px] ${
                  active
                    ? 'bg-white dark:bg-[#0F141F] text-[#1E40AF] dark:text-[#93C5FD] shadow-sm'
                    : 'text-[#525B6E] dark:text-[#B4BED0] hover:text-[#1D2433] dark:hover:text-white'
                }`}
              >
                {stage.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Active Stage Breakdown */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="rounded-3xl bg-white dark:bg-[#182032] border border-[#1D2433]/10 dark:border-white/10 p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-sm font-medium text-[#15803D] dark:text-[#4ADE80] tabular-nums">
              {activeStage.classes} · {activeStage.ageRange}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1D2433] dark:text-[#F8FAFC]">
              {activeStage.label}
            </h2>
            <p className="text-[15px] leading-relaxed text-[#525B6E] dark:text-[#B4BED0]">
              {activeStage.summary}
            </p>

            <div className="pt-4 border-t border-[#1D2433]/10 dark:border-white/10 space-y-2">
              <p className="text-sm font-semibold text-[#1D2433] dark:text-[#F8FAFC]">
                How We Teach
              </p>
              <ul className="space-y-2.5 text-[15px] text-[#525B6E] dark:text-[#C5CEE0]">
                {activeStage.methods.map((method) => (
                  <li key={method} className="flex items-start gap-2.5">
                    <Check
                      className="w-4 h-4 mt-1 shrink-0 text-[#15803D] dark:text-[#4ADE80]"
                      aria-hidden="true"
                    />
                    <span>{method}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 rounded-2xl bg-[#FEF3C7]/60 dark:bg-[#F59E0B]/15 dark:border dark:border-[#F59E0B]/25 text-sm text-[#1D2433] dark:text-[#FEF3C7] leading-relaxed">
              <span className="font-semibold">Key outcome: </span>
              {activeStage.outcome}
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between gap-8">
            <div className="space-y-4">
              <p className="text-sm font-semibold text-[#1D2433] dark:text-[#F8FAFC]">
                Core Subjects &amp; Focus Areas
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 border-t border-[#1D2433]/10 dark:border-white/10 pt-4">
                {activeStage.subjects.map((subject, idx) => (
                  <div
                    key={subject}
                    className="pb-4 border-b border-[#1D2433]/8 dark:border-white/10 flex items-baseline gap-3"
                  >
                    <span className="text-xs font-bold text-[#D97706] dark:text-[#FBBF24] tabular-nums shrink-0">
                      0{idx + 1}
                    </span>
                    <span className="text-[15px] font-medium text-[#1D2433] dark:text-[#E5E7EB]">
                      {subject}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="aspect-[16/9] rounded-2xl overflow-hidden bg-[#F7F2E4] dark:bg-[#1B2436] border border-[#1D2433]/10 dark:border-white/10">
              <SafeImage
                src={
                  activeStage.id === 'pre-primary'
                    ? MEDIA.readingCorner
                    : activeStage.id === 'primary'
                      ? MEDIA.classroom
                      : MEDIA.heroCampus
                }
                alt={`Learning environment for ${activeStage.label}`}
                fallbackTitle={activeStage.label}
                tone="royal"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Foundational Literacy & Numeracy + Daily Routine */}
      <section className="border-y border-[#1D2433]/10 dark:border-white/10 bg-[#F7F2E4]/75 dark:bg-[#141B29]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="space-y-2 max-w-2xl">
              <p className="text-sm font-medium text-[#15803D] dark:text-[#4ADE80]">
                Daily School Routine
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1D2433] dark:text-[#F8FAFC]">
                What a typical school day looks like
              </h2>
              <p className="text-[15px] text-[#525B6E] dark:text-[#B4BED0]">
                Exact summer and winter bell timings are shared by the school
                office. Below is the balanced daily flow students follow.
              </p>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl bg-white dark:bg-[#182032] border border-[#1D2433]/10 dark:border-white/10">
            <div className="divide-y divide-[#1D2433]/10 dark:divide-white/10">
              {DAILY_ROUTINE.map((item) => (
                <div
                  key={item.slot}
                  className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-baseline"
                >
                  <p className="md:col-span-3 text-sm font-semibold text-[#1E40AF] dark:text-[#93C5FD] tabular-nums">
                    {item.slot}
                  </p>
                  <p className="md:col-span-3 font-display text-base font-semibold text-[#1D2433] dark:text-[#F8FAFC]">
                    {item.activity}
                  </p>
                  <p className="md:col-span-6 text-[15px] leading-relaxed text-[#525B6E] dark:text-[#B4BED0]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-[#1D2433]/10 dark:border-white/10">
            <p className="text-[15px] text-[#525B6E] dark:text-[#B4BED0]">
              Have questions about books, uniforms, or class placement for your
              child?
            </p>
            <button
              type="button"
              onClick={() => onNavigate('admissions')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1E40AF] dark:bg-[#2563EB] text-white text-sm font-semibold hover:bg-[#1E3A8A] dark:hover:bg-[#3B82F6] transition-colors whitespace-nowrap"
            >
              Enquire About Admissions
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
