import { ArrowRight, ArrowUpRight, RefreshCw } from 'lucide-react';
import { SCHOOL_INFO } from '../data/schoolData';
import { useSchoolPlaces } from '../context/SchoolPlacesContext';
import { StarRating } from '../components/StarRating';
import { SafeImage } from '../components/SafeImage';
import type { PageRoute } from '../types';

interface ReviewsPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function ReviewsPage({ onNavigate }: ReviewsPageProps) {
  const { placeData, isLoading, error, retry } = useSchoolPlaces();

  const reviews = placeData?.reviews || [];
  const photos = placeData?.photos || [];
  const mapsUrl = placeData?.googleMapsURI || SCHOOL_INFO.googleMapsUrl;
  const rating = placeData?.rating;
  const ratingCount = placeData?.userRatingCount;

  return (
    <div className="brochure-enter">
      {/* Header + Rating Summary */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-sm font-medium text-[#15803D] dark:text-[#4ADE80]">
              Parent Reviews &amp; Testimonials · Google Maps
            </p>
            <h1
              className="font-display font-bold tracking-tight text-[#1D2433] dark:text-[#F8FAFC] leading-[1.1]"
              style={{ fontSize: 'clamp(2rem, 3.8vw, 3.1rem)' }}
            >
              Authentic voices from families on Google Maps
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#525B6E] dark:text-[#B4BED0]">
              Every rating and review shown here is fetched directly from our
              public Google Maps listing so prospective families see genuine
              community feedback.
            </p>
          </div>

          {/* Summary Card */}
          <div className="lg:col-span-5">
            <div className="p-6 sm:p-8 rounded-3xl bg-[#F7F2E4] dark:bg-[#1B2436] border border-[#1D2433]/10 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="space-y-1.5">
                {isLoading ? (
                  <p className="text-sm text-[#525B6E] dark:text-[#B4BED0]">
                    Checking Google Maps listing…
                  </p>
                ) : typeof rating === 'number' ? (
                  <>
                    <p className="font-display text-4xl font-bold text-[#1D2433] dark:text-[#F8FAFC] tabular-nums leading-none">
                      {rating.toFixed(1)}
                    </p>
                    <StarRating rating={rating} size="md" />
                    <p className="text-sm text-[#525B6E] dark:text-[#B4BED0] tabular-nums pt-0.5">
                      Based on {ratingCount ?? reviews.length} Google{' '}
                      {(ratingCount ?? reviews.length) === 1
                        ? 'rating'
                        : 'ratings'}
                    </p>
                  </>
                ) : (
                  <>
                    <p className="font-display text-xl font-bold text-[#1D2433] dark:text-[#F8FAFC]">
                      Google Maps Listing
                    </p>
                    <p className="text-sm text-[#525B6E] dark:text-[#B4BED0]">
                      Read or add your review directly on Google Maps.
                    </p>
                  </>
                )}
              </div>

              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-5 py-3 rounded-full bg-[#1E40AF] dark:bg-[#2563EB] text-white text-sm font-semibold hover:bg-[#1E3A8A] dark:hover:bg-[#3B82F6] transition-colors whitespace-nowrap shrink-0"
              >
                Write a Review
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Error Notice */}
      {error && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
          <div className="p-4 sm:p-5 rounded-2xl bg-[#FEF3C7]/60 dark:bg-[#451A03]/50 border border-[#D97706]/25 dark:border-[#F59E0B]/30 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-[#1D2433] dark:text-[#FEF3C7]">{error}</p>
            <button
              type="button"
              onClick={retry}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E40AF] dark:text-[#93C5FD] hover:text-[#1E3A8A] dark:hover:text-white"
            >
              <RefreshCw className="w-4 h-4" aria-hidden="true" />
              Try again
            </button>
          </div>
        </section>
      )}

      {/* Live Reviews List */}
      <section className="border-t border-[#1D2433]/10 dark:border-white/10 bg-white dark:bg-[#141B29]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="p-6 rounded-2xl bg-[#F7F2E4]/60 dark:bg-[#1B2436] border border-[#1D2433]/8 dark:border-white/10 space-y-3 animate-pulse"
                >
                  <div className="h-4 w-24 bg-[#1D2433]/10 dark:bg-white/10 rounded" />
                  <div className="h-4 w-full bg-[#1D2433]/10 dark:bg-white/10 rounded" />
                  <div className="h-4 w-5/6 bg-[#1D2433]/10 dark:bg-white/10 rounded" />
                  <div className="h-4 w-2/3 bg-[#1D2433]/10 dark:bg-white/10 rounded" />
                </div>
              ))}
            </div>
          ) : reviews.length > 0 ? (
            <div className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {reviews.map((review, index) => (
                  <article
                    key={`${review.authorName}-${index}`}
                    className="p-6 rounded-2xl bg-[#FFFDF7] dark:bg-[#1B2436] border border-[#1D2433]/10 dark:border-white/10 flex flex-col justify-between gap-5"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <StarRating rating={review.rating} size="sm" showValue />
                        <span className="text-xs text-[#525B6E] dark:text-[#9CA8BC]">
                          {review.relativeTimeDescription}
                        </span>
                      </div>
                      <p className="text-[15px] leading-relaxed text-[#1D2433] dark:text-[#E5E7EB]">
                        {review.text || 'Left a star rating on Google Maps.'}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#1D2433]/8 dark:border-white/10 flex items-center gap-3">
                      {review.authorPhotoUrl ? (
                        <img
                          src={review.authorPhotoUrl}
                          alt={review.authorName}
                          referrerPolicy="no-referrer"
                          className="w-9 h-9 rounded-full object-cover bg-[#F7F2E4] dark:bg-[#0F141F] shrink-0"
                        />
                      ) : (
                        <div
                          aria-hidden="true"
                          className="w-9 h-9 rounded-full bg-[#EBF1FE] dark:bg-[#1E3A8A]/50 text-[#1E40AF] dark:text-[#93C5FD] font-display font-bold text-sm flex items-center justify-center shrink-0"
                        >
                          {review.authorName.charAt(0).toUpperCase()}
                        </div>
                      )}
                      <div className="min-w-0">
                        {review.authorUrl ? (
                          <a
                            href={review.authorUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block text-sm font-semibold text-[#1D2433] dark:text-[#F8FAFC] hover:text-[#1E40AF] dark:hover:text-[#93C5FD] truncate"
                          >
                            {review.authorName}
                          </a>
                        ) : (
                          <p className="text-sm font-semibold text-[#1D2433] dark:text-[#F8FAFC] truncate">
                            {review.authorName}
                          </p>
                        )}
                        <p className="text-xs text-[#525B6E] dark:text-[#9CA8BC]">
                          Google Maps review
                        </p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 text-xs text-[#525B6E] dark:text-[#9CA8BC]">
                <p>
                  Showing public reviews returned live from Google Maps for{' '}
                  {placeData?.displayName || SCHOOL_INFO.name}.
                </p>
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[#1E40AF] dark:text-[#93C5FD] hover:underline"
                >
                  See all reviews on Google Maps
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          ) : (
            <div className="p-8 sm:p-10 rounded-3xl bg-[#FFFDF7] dark:bg-[#1B2436] border border-[#1D2433]/10 dark:border-white/10 text-center max-w-2xl mx-auto space-y-4">
              <h2 className="font-display text-2xl font-bold text-[#1D2433] dark:text-[#F8FAFC]">
                No written reviews returned from Google Maps yet
              </h2>
              <p className="text-[15px] leading-relaxed text-[#525B6E] dark:text-[#B4BED0]">
                Many rural primary school listings have ratings without written
                comments yet. We keep this page strictly authentic—never adding
                fabricated reviews. Parents are warmly welcome to view the
                listing or share their experience directly on Google Maps.
              </p>
              <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#1E40AF] dark:bg-[#2563EB] text-white text-sm font-semibold hover:bg-[#1E3A8A] dark:hover:bg-[#3B82F6] transition-colors"
                >
                  Open Google Maps Listing
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate('admissions')}
                  className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full border border-[#1D2433]/15 dark:border-white/15 text-[#1D2433] dark:text-[#F3F4F6] text-sm font-semibold hover:bg-[#F7F2E4] dark:hover:bg-[#243047] transition-colors"
                >
                  Schedule a Campus Visit
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Live Google Maps Listing Photos (only rendered when returned by Places API) */}
      {photos.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="space-y-2 mb-8">
            <p className="text-sm font-medium text-[#1E40AF] dark:text-[#93C5FD]">
              Photos from Google Maps
            </p>
            <h2 className="font-display text-2xl font-bold text-[#1D2433] dark:text-[#F8FAFC]">
              Campus snapshots shared on Google Maps
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {photos.map((photo, index) => (
              <figure
                key={`${photo.url}-${index}`}
                className="rounded-2xl overflow-hidden bg-[#F7F2E4] dark:bg-[#1B2436] border border-[#1D2433]/10 dark:border-white/10"
              >
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <SafeImage
                    src={photo.url}
                    alt={`${SCHOOL_INFO.name} photo from Google Maps`}
                    fallbackTitle={SCHOOL_INFO.name}
                    tone="royal"
                  />
                </div>
                {photo.attributionName && (
                  <figcaption className="px-4 py-2.5 text-xs text-[#525B6E] dark:text-[#B4BED0] bg-white dark:bg-[#182032]">
                    Photo by{' '}
                    {photo.attributionUrl ? (
                      <a
                        href={photo.attributionUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline hover:text-[#1D2433] dark:hover:text-white"
                      >
                        {photo.attributionName}
                      </a>
                    ) : (
                      photo.attributionName
                    )}
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
