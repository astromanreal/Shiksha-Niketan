import { ArrowRight, ArrowUpRight, Share2 } from 'lucide-react';
import { HIGHLIGHTS, MEDIA, SCHOOL_INFO } from '../data/schoolData';
import { useSchoolPlaces } from '../context/SchoolPlacesContext';
import { SafeImage } from '../components/SafeImage';
import { StarRating } from '../components/StarRating';
import type { PageRoute } from '../types';

interface HomePageProps {
  onNavigate: (route: PageRoute) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const { placeData, isLoading } = useSchoolPlaces();

  const liveReviews = placeData?.reviews || [];
  const previewReviews = liveReviews.slice(0, 3);
  const mapsUrl = placeData?.googleMapsURI || SCHOOL_INFO.googleMapsUrl;

  const shareMessage = encodeURIComponent(
    `Shiksha Niketan — Primary School near Chirki, Pirtand, Giridih, Jharkhand.\nExplore academics, celebrations, admissions & campus map:\n${window.location.href}`
  );

  return (
    <div className="brochure-enter">
      {/* Bright Split Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 lg:pt-14 lg:pb-18">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Copy column */}
          <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
            <p className="text-sm font-medium text-[#15803D] dark:text-[#4ADE80]">
              Near Chirki, Pirtand · Giridih District, Jharkhand
            </p>

            <h1
              className="font-display font-bold tracking-tight text-[#1D2433] dark:text-[#F8FAFC] leading-[1.08]"
              style={{ fontSize: 'clamp(2.25rem, 4.2vw, 3.6rem)' }}
            >
              A safe, joyful foundation for your child’s early years
            </h1>

            <p className="text-base sm:text-lg leading-relaxed text-[#525B6E] dark:text-[#B4BED0] max-w-xl">
              At Shiksha Niketan, caring teachers, playful early-learning
              methods, and steady daily attention help young learners build
              confidence in reading, numbers, and good values right here in our
              neighborhood.
            </p>

            <div className="flex flex-wrap items-center gap-5 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('admissions')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#1E40AF] dark:bg-[#2563EB] text-white text-[15px] font-semibold hover:bg-[#1E3A8A] dark:hover:bg-[#3B82F6] transition-colors duration-150 whitespace-nowrap"
              >
                Enquire for Admissions
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('academics')}
                className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#1E3A8A] dark:text-[#93C5FD] hover:text-[#1E40AF] dark:hover:text-white underline underline-offset-4 decoration-[#F59E0B] decoration-2 transition-colors whitespace-nowrap"
              >
                Explore Academics
              </button>
            </div>

            <div className="pt-4 border-t border-[#1D2433]/10 dark:border-white/10 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-[#525B6E] dark:text-[#B4BED0] tabular-nums">
              <span>Est. {SCHOOL_INFO.establishedYear}</span>
              <span aria-hidden="true">·</span>
              <span>Pre-Primary to Class 8</span>
              <span aria-hidden="true">·</span>
              <span>{SCHOOL_INFO.medium}</span>
            </div>
          </div>

          {/* Focal Hero Photograph */}
          <div className="lg:col-span-6">
            <div className="w-full h-full min-h-[300px] sm:min-h-[380px] lg:min-h-[440px] rounded-3xl overflow-hidden bg-[#F7F2E4] dark:bg-[#1B2436] border border-[#1D2433]/8 dark:border-white/10">
              <SafeImage
                src={MEDIA.heroCampus}
                alt="Sunny morning arrival at a welcoming primary school campus surrounded by green trees"
                loading="eager"
                fallbackTitle="Shiksha Niketan Campus"
                tone="sunshine"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why Parents Choose Shiksha Niketan — Full-width 4-column strip */}
      <section className="border-y border-[#1D2433]/10 dark:border-white/10 bg-[#F7F2E4]/75 dark:bg-[#141B29]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="space-y-2">
              <p className="text-sm font-medium text-[#D97706] dark:text-[#FBBF24]">
                Why Parents Choose Us
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1D2433] dark:text-[#F8FAFC]">
                Thoughtful primary education close to home
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E40AF] dark:text-[#93C5FD] hover:text-[#1E3A8A] dark:hover:text-white whitespace-nowrap self-start sm:self-auto"
            >
              Read our story
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {HIGHLIGHTS.map((item) => {
              const numColor =
                item.accent === 'leaf'
                  ? 'text-[#15803D] dark:text-[#4ADE80]'
                  : item.accent === 'sunshine'
                    ? 'text-[#D97706] dark:text-[#FBBF24]'
                    : 'text-[#1E40AF] dark:text-[#93C5FD]';

              return (
                <div
                  key={item.number}
                  className="pt-5 border-t border-[#1D2433]/15 dark:border-white/15 space-y-2.5"
                >
                  <p
                    className={`font-display text-lg font-bold tabular-nums ${numColor}`}
                  >
                    {item.number}
                  </p>
                  <h3 className="font-display text-lg font-semibold text-[#1D2433] dark:text-[#F8FAFC]">
                    {item.title}
                  </h3>
                  <p className="text-[15px] leading-relaxed text-[#525B6E] dark:text-[#B4BED0]">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Asymmetric School Life Glimpse */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between rounded-3xl overflow-hidden bg-white dark:bg-[#182032] border border-[#1D2433]/10 dark:border-white/10">
            <div className="aspect-[16/10] w-full overflow-hidden">
              <SafeImage
                src={MEDIA.classroom}
                alt="Teacher guiding young primary students with colorful counting beads and flashcards"
                fallbackTitle="Activity-Based Classrooms"
                tone="royal"
              />
            </div>
            <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-1.5 max-w-lg">
                <p className="text-xs font-medium text-[#1E40AF] dark:text-[#93C5FD]">
                  Academics &amp; Routine · Pre-Primary to Class 8
                </p>
                <h2 className="font-display text-2xl font-bold text-[#1D2433] dark:text-[#F8FAFC]">
                  Clear daily structure built for curious minds
                </h2>
                <p className="text-[15px] text-[#525B6E] dark:text-[#B4BED0] leading-relaxed">
                  See how morning assembly, reading, hands-on math, and creative
                  periods fit smoothly together each school day.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('academics')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E40AF] dark:text-[#93C5FD] hover:text-[#1E3A8A] dark:hover:text-white whitespace-nowrap shrink-0"
              >
                View Curriculum
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between rounded-3xl overflow-hidden bg-[#FEF3C7]/45 dark:bg-[#241E14] border border-[#D97706]/15 dark:border-[#F59E0B]/25">
            <div className="aspect-[4/3] w-full overflow-hidden">
              <SafeImage
                src={MEDIA.artCraft}
                alt="Young children happily painting and crafting origami during school activity day"
                fallbackTitle="Events & Celebrations"
                tone="sunshine"
              />
            </div>
            <div className="p-6 sm:p-8 space-y-3">
              <p className="text-xs font-medium text-[#B45309] dark:text-[#FBBF24]">
                Campus Life · Festivals &amp; Sports
              </p>
              <h2 className="font-display text-2xl font-bold text-[#1D2433] dark:text-[#F8FAFC]">
                Joyful celebrations all year round
              </h2>
              <p className="text-[15px] text-[#525B6E] dark:text-[#D1D5DB] leading-relaxed">
                From annual functions and art days to outdoor games and
                parent-teacher meetings, children grow in confidence beyond
                textbooks.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('events')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D2433] dark:text-[#FBBF24] hover:text-[#1E40AF] dark:hover:text-white pt-1 whitespace-nowrap"
              >
                See Events &amp; Celebrations
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
        <p className="text-xs text-[#525B6E] dark:text-[#9CA8BC] mt-4">
          Representative campus imagery shown. Schools may swap these slots with
          real photographs anytime.
        </p>
      </section>

      {/* Parent Reviews Preview (Live from Google Maps) */}
      <section className="border-t border-[#1D2433]/10 dark:border-white/10 bg-white dark:bg-[#141B29]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="space-y-2 max-w-xl">
              <p className="text-sm font-medium text-[#15803D] dark:text-[#4ADE80]">
                Parent Reviews · Google Maps
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1D2433] dark:text-[#F8FAFC]">
                Trusted by local families around Pirtand
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              {typeof placeData?.rating === 'number' && (
                <div className="flex items-center gap-2 text-sm text-[#1D2433] dark:text-[#F3F4F6]">
                  <StarRating rating={placeData.rating} size="md" showValue />
                  <span className="text-[#525B6E] dark:text-[#B4BED0] tabular-nums">
                    ({placeData.userRatingCount ?? liveReviews.length} Google{' '}
                    {(placeData.userRatingCount ?? liveReviews.length) === 1
                      ? 'review'
                      : 'reviews'}
                    )
                  </span>
                </div>
              )}
              <button
                type="button"
                onClick={() => onNavigate('reviews')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E40AF] dark:text-[#93C5FD] hover:text-[#1E3A8A] dark:hover:text-white whitespace-nowrap"
              >
                All Reviews
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="p-6 rounded-2xl bg-[#F7F2E4]/60 dark:bg-[#1B2436] border border-[#1D2433]/8 dark:border-white/10 space-y-3 animate-pulse"
                >
                  <div className="h-4 w-24 bg-[#1D2433]/10 dark:bg-white/10 rounded" />
                  <div className="h-4 w-full bg-[#1D2433]/10 dark:bg-white/10 rounded" />
                  <div className="h-4 w-3/4 bg-[#1D2433]/10 dark:bg-white/10 rounded" />
                </div>
              ))}
            </div>
          ) : previewReviews.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {previewReviews.map((review, index) => (
                <article
                  key={`${review.authorName}-${index}`}
                  className="p-6 rounded-2xl bg-[#FFFDF7] dark:bg-[#1B2436] border border-[#1D2433]/10 dark:border-white/10 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3">
                    <StarRating rating={review.rating} size="sm" />
                    <p className="text-[15px] leading-relaxed text-[#1D2433] dark:text-[#E5E7EB] line-clamp-5">
                      {review.text || 'Rated on Google Maps.'}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-[#1D2433]/8 dark:border-white/10 flex items-center justify-between gap-2 text-xs text-[#525B6E] dark:text-[#B4BED0]">
                    {review.authorUrl ? (
                      <a
                        href={review.authorUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-[#1D2433] dark:text-[#F3F4F6] hover:text-[#1E40AF] dark:hover:text-[#93C5FD] truncate"
                      >
                        {review.authorName}
                      </a>
                    ) : (
                      <span className="font-semibold text-[#1D2433] dark:text-[#F3F4F6] truncate">
                        {review.authorName}
                      </span>
                    )}
                    <span className="whitespace-nowrap shrink-0">
                      {review.relativeTimeDescription}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="p-8 rounded-2xl bg-[#F7F2E4]/70 dark:bg-[#1B2436] border border-[#1D2433]/10 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="space-y-1.5 max-w-xl">
                <p className="font-display text-lg font-semibold text-[#1D2433] dark:text-[#F8FAFC]">
                  {typeof placeData?.rating === 'number'
                    ? `Rated ${placeData.rating.toFixed(1)} out of 5 on Google Maps`
                    : 'View Shiksha Niketan on Google Maps'}
                </p>
                <p className="text-[15px] text-[#525B6E] dark:text-[#B4BED0] leading-relaxed">
                  See live photos, community ratings, and share your own
                  experience as a Shiksha Niketan parent directly on our Google
                  Maps listing.
                </p>
              </div>
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white dark:bg-[#0F141F] border border-[#1E40AF]/25 dark:border-[#60A5FA]/40 text-[#1E40AF] dark:text-[#93C5FD] text-sm font-semibold hover:bg-[#EBF1FE] dark:hover:bg-[#1E3A8A]/40 transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
              >
                Open Google Maps Listing
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          )}
        </div>
      </section>

      {/* Conversion & WhatsApp Share Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="rounded-3xl bg-[#1E3A8A] dark:bg-[#172554] dark:border dark:border-[#3B82F6]/30 text-white p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
              Plan a calm morning visit to Shiksha Niketan
            </h2>
            <p className="text-[15px] sm:text-base text-white/85 leading-relaxed">
              Bring your child along to see the classrooms, speak with our
              teachers, and collect the admission guide. You can also share this
              digital brochure directly with relatives on WhatsApp.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="px-6 py-3 rounded-full bg-[#F59E0B] text-[#1D2433] text-sm font-bold hover:bg-[#FBBF24] transition-colors whitespace-nowrap"
            >
              Get Directions &amp; Contact
            </button>
            <a
              href={`https://wa.me/?text=${shareMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/30 text-white text-sm font-semibold hover:bg-white/10 transition-colors whitespace-nowrap"
            >
              <Share2 className="w-4 h-4" aria-hidden="true" />
              Share on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
