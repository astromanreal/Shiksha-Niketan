import {
  ArrowUpRight,
  Clock,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Share2,
} from 'lucide-react';
import { SCHOOL_INFO } from '../data/schoolData';
import { useSchoolPlaces } from '../context/SchoolPlacesContext';
import { CampusMap } from '../components/CampusMap';

export function ContactPage() {
  const { placeData, isLoading } = useSchoolPlaces();

  const address = placeData?.formattedAddress || SCHOOL_INFO.fallbackAddress;
  const phone = placeData?.nationalPhoneNumber;
  const intlPhoneDigits = placeData?.internationalPhoneNumber?.replace(
    /[^\d]/g,
    ''
  );
  const hours = placeData?.weekdayDescriptions || [];
  const mapsUrl = placeData?.googleMapsURI || SCHOOL_INFO.googleMapsUrl;
  const directionsUrl = SCHOOL_INFO.googleMapsDirectionsUrl;

  const locationShareText = encodeURIComponent(
    `${SCHOOL_INFO.name} — Primary School near Chirki, Pirtand, Giridih, Jharkhand.\nAddress: ${address}\nDirections: ${directionsUrl}`
  );

  return (
    <div className="brochure-enter">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-4">
            <p className="text-sm font-medium text-[#15803D] dark:text-[#4ADE80]">
              Location &amp; Contact
            </p>
            <h1
              className="font-display font-bold tracking-tight text-[#1D2433] dark:text-[#F8FAFC] leading-[1.1]"
              style={{ fontSize: 'clamp(2rem, 3.8vw, 3.1rem)' }}
            >
              Visit Shiksha Niketan near Chirki, Pirtand
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#525B6E] dark:text-[#B4BED0]">
              Find our exact campus pin, open turn-by-turn directions in Google
              Maps, or share the school location with family members on
              WhatsApp.
            </p>
          </div>

          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#1E40AF] dark:bg-[#2563EB] text-white text-[15px] font-semibold hover:bg-[#1E3A8A] dark:hover:bg-[#3B82F6] transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
          >
            <Navigation className="w-4 h-4" aria-hidden="true" />
            Get Directions
          </a>
        </div>
      </section>

      {/* Contact Details + Interactive Map */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Details Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl bg-white dark:bg-[#182032] border border-[#1D2433]/10 dark:border-white/10 divide-y divide-[#1D2433]/10 dark:divide-white/10">
              {/* Address */}
              <div className="p-6 space-y-2">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#15803D] dark:text-[#4ADE80]">
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                  <span>Campus Address</span>
                </div>
                <p className="text-[15px] leading-relaxed text-[#1D2433] dark:text-[#F3F4F6]">
                  {address}
                </p>
                <p className="text-xs text-[#525B6E] dark:text-[#9CA8BC] tabular-nums">
                  GPS: {SCHOOL_INFO.coordinates.lat},{' '}
                  {SCHOOL_INFO.coordinates.lng}
                </p>
              </div>

              {/* Phone */}
              <div className="p-6 space-y-2">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#1E40AF] dark:text-[#93C5FD]">
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>School Office Phone</span>
                </div>
                {isLoading ? (
                  <p className="text-sm text-[#525B6E] dark:text-[#B4BED0]">
                    Checking Google Maps contact details…
                  </p>
                ) : phone ? (
                  <a
                    href={`tel:${phone.replace(/[^\d+]/g, '')}`}
                    className="inline-block text-lg font-display font-bold text-[#1D2433] dark:text-[#F8FAFC] hover:text-[#1E40AF] dark:hover:text-[#93C5FD] tabular-nums"
                  >
                    {phone}
                  </a>
                ) : (
                  <p className="text-[15px] text-[#525B6E] dark:text-[#B4BED0] leading-relaxed">
                    No direct phone number is currently listed on Google Maps.
                    Please visit the school office during morning hours or add
                    your official school number here before sharing.
                  </p>
                )}
              </div>

              {/* Timings */}
              <div className="p-6 space-y-2.5">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#D97706] dark:text-[#FBBF24]">
                  <Clock className="w-4 h-4" aria-hidden="true" />
                  <span>School Timings</span>
                </div>
                {hours.length > 0 ? (
                  <ul className="space-y-1.5 text-sm text-[#1D2433] dark:text-[#E5E7EB] tabular-nums">
                    {hours.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-[15px] text-[#525B6E] dark:text-[#B4BED0] leading-relaxed">
                    {SCHOOL_INFO.officeHoursNote}
                  </p>
                )}
              </div>
            </div>

            {/* Quick Mobile Actions */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {phone ? (
                <a
                  href={`tel:${phone.replace(/[^\d+]/g, '')}`}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-[#1E40AF] dark:bg-[#2563EB] text-white text-sm font-semibold hover:bg-[#1E3A8A] dark:hover:bg-[#3B82F6] transition-colors min-h-[46px]"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  Call Office
                </a>
              ) : (
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-[#1E40AF] dark:bg-[#2563EB] text-white text-sm font-semibold hover:bg-[#1E3A8A] dark:hover:bg-[#3B82F6] transition-colors min-h-[46px]"
                >
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  View Listing
                </a>
              )}

              <a
                href={
                  intlPhoneDigits
                    ? `https://wa.me/${intlPhoneDigits}?text=${locationShareText}`
                    : `https://wa.me/?text=${locationShareText}`
                }
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-[#15803D] text-white text-sm font-semibold hover:bg-[#166534] transition-colors min-h-[46px]"
              >
                {intlPhoneDigits ? (
                  <>
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    WhatsApp Office
                  </>
                ) : (
                  <>
                    <Share2 className="w-4 h-4" aria-hidden="true" />
                    Share Location
                  </>
                )}
              </a>
            </div>
          </div>

          {/* Interactive Google Map Column */}
          <div className="lg:col-span-7 space-y-3">
            <CampusMap heightClass="h-[440px] sm:h-[500px]" />
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#525B6E] dark:text-[#9CA8BC] px-1">
              <span>Pinned at 24.0489505, 86.1577625 · Near M.S. Chirki, Pirtand</span>
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#1E40AF] dark:text-[#93C5FD] hover:underline inline-flex items-center gap-1"
              >
                Open full Google Maps page
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
