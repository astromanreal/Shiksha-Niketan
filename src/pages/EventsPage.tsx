import { useState } from 'react';
import { Camera, ArrowRight } from 'lucide-react';
import { SCHOOL_EVENTS, type EventCategory } from '../data/schoolData';
import { SafeImage } from '../components/SafeImage';
import type { PageRoute } from '../types';

interface EventsPageProps {
  onNavigate: (route: PageRoute) => void;
}

const CATEGORIES: EventCategory[] = [
  'All',
  'Annual & Cultural',
  'Festivals',
  'Creative & Sports',
  'Parents',
];

const PLACEHOLDER_STYLES = {
  royal: 'from-[#EBF1FE] to-[#DCE8FD] text-[#1E40AF]',
  sunshine: 'from-[#FEF3C7] to-[#FDE68A]/70 text-[#B45309]',
  leaf: 'from-[#E8F5EC] to-[#D1FAE5]/80 text-[#15803D]',
};

export function EventsPage({ onNavigate }: EventsPageProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<EventCategory>('All');

  const visibleEvents =
    selectedCategory === 'All'
      ? SCHOOL_EVENTS
      : SCHOOL_EVENTS.filter((event) => event.category === selectedCategory);

  return (
    <div className="brochure-enter">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-10">
        <div className="max-w-3xl space-y-4">
          <p className="text-sm font-medium text-[#D97706]">
            Events &amp; Celebrations
          </p>
          <h1
            className="font-display font-bold tracking-tight text-[#1D2433] leading-[1.1]"
            style={{ fontSize: 'clamp(2rem, 3.8vw, 3.1rem)' }}
          >
            Memorable moments that build joy and confidence
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-[#525B6E]">
            School life goes beyond notebooks. From annual functions and
            festivals to art days, outdoor sports, and parent-teacher meetings,
            our calendar helps children participate and shine.
          </p>
        </div>

        {/* Interactive Category Filter */}
        <div className="mt-10 flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-[#F7F2E4] border border-[#1D2433]/10 w-fit">
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors duration-150 whitespace-nowrap min-h-[40px] ${
                  active
                    ? 'bg-white text-[#1E40AF] font-semibold shadow-sm'
                    : 'text-[#525B6E] hover:text-[#1D2433]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </section>

      {/* Events Showcase Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {visibleEvents.map((event) => (
            <article
              key={event.id}
              className="rounded-3xl overflow-hidden bg-white border border-[#1D2433]/10 flex flex-col"
            >
              <div className="aspect-[4/3] w-full overflow-hidden">
                {event.image && !event.isPhotoPlaceholder ? (
                  <SafeImage
                    src={event.image}
                    alt={event.title}
                    fallbackTitle={event.title}
                    tone={event.placeholderTone}
                  />
                ) : (
                  <div
                    className={`w-full h-full bg-gradient-to-br ${PLACEHOLDER_STYLES[event.placeholderTone]} p-6 flex flex-col items-center justify-center text-center gap-2.5`}
                  >
                    <Camera
                      className="w-7 h-7 opacity-75"
                      aria-hidden="true"
                    />
                    <p className="text-sm font-semibold text-[#1D2433]">
                      Event photo frame ready
                    </p>
                    <p className="text-xs text-[#525B6E] max-w-[24ch]">
                      Replace with real school event photographs &amp; confirmed
                      date
                    </p>
                  </div>
                )}
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <p className="text-xs font-medium text-[#525B6E]">
                    <span>{event.category}</span>
                    <span aria-hidden="true" className="mx-1.5">
                      ·
                    </span>
                    <span>{event.seasonLabel}</span>
                  </p>
                  <h2 className="font-display text-xl font-bold text-[#1D2433]">
                    {event.title}
                  </h2>
                  <p className="text-[15px] leading-relaxed text-[#525B6E]">
                    {event.description}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 p-6 sm:p-8 rounded-2xl bg-[#F7F2E4] border border-[#1D2433]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-[15px] text-[#525B6E] max-w-2xl">
            Exact dates for upcoming functions, holidays, and parent-teacher
            meetings are announced in the student diary and at the school
            notice board. The first three images show representative scenes;
            remaining frames are ready for real event photography.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E40AF] hover:text-[#1E3A8A] whitespace-nowrap shrink-0"
          >
            Contact School Office
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </section>
    </div>
  );
}
