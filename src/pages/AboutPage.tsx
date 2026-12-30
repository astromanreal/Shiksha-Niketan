import { ArrowRight, UserRound } from 'lucide-react';
import { MEDIA, SCHOOL_INFO } from '../data/schoolData';
import { SafeImage } from '../components/SafeImage';
import type { PageRoute } from '../types';

interface AboutPageProps {
  onNavigate: (route: PageRoute) => void;
}

const PILLARS = [
  {
    number: '01',
    title: 'Child-First Patience',
    body: 'Young children learn best when they feel safe to ask questions, make mistakes, and try again without hesitation.',
  },
  {
    number: '02',
    title: 'Clear Core Fundamentals',
    body: 'We prioritize strong reading fluency, clean handwriting, spoken confidence, and everyday number sense before rushing ahead.',
  },
  {
    number: '03',
    title: 'Partnering With Parents',
    body: 'Regular diary notes and honest parent-teacher conversations keep home and classroom working warmly together.',
  },
  {
    number: '04',
    title: 'Values & Everyday Discipline',
    body: 'Respect for elders, cleanliness, kindness toward classmates, and curiosity about nature are woven into daily school life.',
  },
];

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="brochure-enter">
      {/* Page Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-12">
        <div className="max-w-3xl space-y-4">
          <p className="text-sm font-medium text-[#15803D] dark:text-[#4ADE80]">
            About Us &amp; Vision · Est. {SCHOOL_INFO.establishedYear}
          </p>
          <h1
            className="font-display font-bold tracking-tight text-[#1D2433] dark:text-[#F8FAFC] leading-[1.1]"
            style={{ fontSize: 'clamp(2rem, 3.8vw, 3.1rem)' }}
          >
            Building bright beginnings with warmth, care, and purpose
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-[#525B6E] dark:text-[#B4BED0]">
            Founded to serve families near Chirki and the wider Pirtand block of
            Giridih, Shiksha Niketan focuses on what matters most in the
            primary years: feeling welcomed, enjoying learning, and developing a
            steady foundation for future schooling.
          </p>
        </div>

        {/* Verified Profile Row */}
        <dl className="mt-10 pt-8 border-t border-[#1D2433]/10 dark:border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-6 text-sm">
          <div>
            <dt className="text-[#525B6E] dark:text-[#B4BED0]">Established</dt>
            <dd className="font-display text-xl font-bold text-[#1E3A8A] dark:text-[#93C5FD] mt-1 tabular-nums">
              {SCHOOL_INFO.establishedYear}
            </dd>
          </div>
          <div>
            <dt className="text-[#525B6E] dark:text-[#B4BED0]">Classes Offered</dt>
            <dd className="font-display text-xl font-bold text-[#1D2433] dark:text-[#F8FAFC] mt-1">
              Pre-Primary – Class 8
            </dd>
          </div>
          <div>
            <dt className="text-[#525B6E] dark:text-[#B4BED0]">Medium &amp; Type</dt>
            <dd className="font-display text-xl font-bold text-[#1D2433] dark:text-[#F8FAFC] mt-1">
              English · Co-Ed
            </dd>
          </div>
          <div>
            <dt className="text-[#525B6E] dark:text-[#B4BED0]">UDISE Record Code</dt>
            <dd className="font-display text-xl font-bold text-[#15803D] dark:text-[#4ADE80] mt-1 tabular-nums">
              {SCHOOL_INFO.udiseCode}
            </dd>
          </div>
        </dl>
      </section>

      {/* Principal / Leadership Welcome with Framed Photo Placeholder */}
      <section className="border-y border-[#1D2433]/10 dark:border-white/10 bg-[#F7F2E4]/75 dark:bg-[#141B29]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Framed Portrait Placeholder */}
            <div className="lg:col-span-5">
              <div className="max-w-sm mx-auto lg:mx-0">
                <div className="aspect-[3/4] rounded-3xl bg-white dark:bg-[#1B2436] border border-[#1D2433]/12 dark:border-white/10 p-4">
                  <div className="w-full h-full rounded-2xl bg-[#EBF1FE]/60 dark:bg-[#0F141F]/70 border border-dashed border-[#1E40AF]/30 dark:border-[#60A5FA]/40 flex flex-col items-center justify-center p-8 text-center gap-4">
                    <div className="w-20 h-20 rounded-full bg-white dark:bg-[#1B2436] flex items-center justify-center text-[#1E40AF]/70 dark:text-[#93C5FD] border border-[#1E40AF]/15 dark:border-white/10">
                      <UserRound className="w-10 h-10" aria-hidden="true" />
                    </div>
                    <div className="space-y-1.5">
                      <p className="font-display text-lg font-semibold text-[#1D2433] dark:text-[#F8FAFC]">
                        Principal Portrait
                      </p>
                      <p className="text-xs leading-relaxed text-[#525B6E] dark:text-[#B4BED0]">
                        Framed space reserved for the official photograph of the
                        Principal / School Head.
                      </p>
                    </div>
                  </div>
                </div>
                <p className="text-sm text-[#525B6E] dark:text-[#B4BED0] mt-3 text-center lg:text-left">
                  Office of the Principal · {SCHOOL_INFO.name}, Pirtand
                </p>
              </div>
            </div>

            {/* Welcome Message */}
            <div className="lg:col-span-7 space-y-5">
              <p className="text-sm font-medium text-[#D97706] dark:text-[#FBBF24]">
                A Message to Parents
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1D2433] dark:text-[#F8FAFC]">
                Every child arrives with curiosity waiting to be nurtured
              </h2>
              <div className="space-y-4 text-[15px] sm:text-base leading-relaxed text-[#525B6E] dark:text-[#C5CEE0] max-w-2xl">
                <p>
                  Choosing a child’s first school is a deeply personal decision
                  for every family. At Shiksha Niketan, our commitment is
                  simple: to provide a calm, safe, and encouraging environment
                  where young learners look forward to arriving each morning.
                </p>
                <p>
                  Our teachers focus on steady progress rather than pressure—
                  guiding children gently through early reading, conversation,
                  mathematics, drawing, and good habits. We believe that when
                  school feels trustworthy and warm, confidence naturally
                  follows.
                </p>
                <p>
                  We welcome you to visit our campus near Chirki, meet the
                  teaching team personally, and partner with us in shaping your
                  child’s foundational years.
                </p>
              </div>
              <div className="pt-2">
                <p className="font-display font-bold text-[#1D2433] dark:text-[#F8FAFC]">
                  Principal &amp; Academic Team
                </p>
                <p className="text-sm text-[#525B6E] dark:text-[#B4BED0]">
                  {SCHOOL_INFO.name} · Chirki, Pirtand, Giridih
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy & Child-Centric Approach */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-5">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1D2433] dark:text-[#F8FAFC]">
              What guides our classrooms every day
            </h2>
            <p className="text-[15px] leading-relaxed text-[#525B6E] dark:text-[#B4BED0]">
              Our approach blends timeless discipline with child-friendly
              teaching—helping students from local rural and semi-urban families
              grow fluent, confident, and eager to learn.
            </p>
            <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-[#F7F2E4] dark:bg-[#1B2436] border border-[#1D2433]/10 dark:border-white/10">
              <SafeImage
                src={MEDIA.readingCorner}
                alt="Calm sunlit early learning corner with picture books, wooden alphabet blocks, and potted plants"
                fallbackTitle="Early Learning Corner"
                tone="leaf"
              />
            </div>
          </div>

          <div className="lg:col-span-7 divide-y divide-[#1D2433]/10 dark:divide-white/10 border-t border-b border-[#1D2433]/10 dark:border-white/10">
            {PILLARS.map((pillar) => (
              <div
                key={pillar.number}
                className="py-6 grid grid-cols-12 gap-4 items-start"
              >
                <span className="col-span-2 sm:col-span-1 font-display text-lg font-bold text-[#1E40AF] dark:text-[#93C5FD] tabular-nums">
                  {pillar.number}
                </span>
                <div className="col-span-10 sm:col-span-11 space-y-1.5">
                  <h3 className="font-display text-lg font-semibold text-[#1D2433] dark:text-[#F8FAFC]">
                    {pillar.title}
                  </h3>
                  <p className="text-[15px] leading-relaxed text-[#525B6E] dark:text-[#B4BED0]">
                    {pillar.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={() => onNavigate('academics')}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1E40AF] dark:bg-[#2563EB] text-white text-sm font-semibold hover:bg-[#1E3A8A] dark:hover:bg-[#3B82F6] transition-colors"
          >
            Explore Academics &amp; Routine
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('admissions')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D2433] dark:text-[#F3F4F6] hover:text-[#1E40AF] dark:hover:text-[#93C5FD] px-2 py-2"
          >
            View Admission Steps
          </button>
        </div>
      </section>
    </div>
  );
}
