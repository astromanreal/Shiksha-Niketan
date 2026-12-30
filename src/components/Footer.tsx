import { ArrowUpRight, MapPin, Phone, Share2 } from 'lucide-react';
import { SCHOOL_INFO } from '../data/schoolData';
import { useSchoolPlaces } from '../context/SchoolPlacesContext';
import type { PageRoute } from '../types';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const { placeData } = useSchoolPlaces();

  const address = placeData?.formattedAddress || SCHOOL_INFO.fallbackAddress;
  const phone = placeData?.nationalPhoneNumber;
  const mapsUrl = placeData?.googleMapsURI || SCHOOL_INFO.googleMapsUrl;

  const shareText = encodeURIComponent(
    `${SCHOOL_INFO.name} — Primary School near Chirki, Pirtand, Giridih, Jharkhand.\nAddress: ${address}\nLocation: ${SCHOOL_INFO.googleMapsDirectionsUrl}\nView digital brochure: ${window.location.href}`
  );

  return (
    <footer className="border-t border-[#1D2433]/10 dark:border-white/10 bg-[#F7F2E4] dark:bg-[#141B29] text-[#1D2433] dark:text-[#F3F4F6] transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#1D2433]/10 dark:border-white/10">
          {/* Brand & Brochure Invitation */}
          <div className="md:col-span-5 space-y-4">
            <h2 className="font-display text-2xl font-bold text-[#1E3A8A] dark:text-[#93C5FD]">
              {SCHOOL_INFO.name}
            </h2>
            <p className="text-[15px] leading-relaxed text-[#525B6E] dark:text-[#B4BED0] max-w-md">
              We warmly invite parents and families from Chirki, Pirtand, and
              nearby villages to visit our campus, meet our teachers, and see
              how young learners begin their journey with care and joy.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('admissions')}
                className="px-5 py-2.5 rounded-full bg-[#1E40AF] dark:bg-[#2563EB] text-white text-sm font-semibold hover:bg-[#1E3A8A] dark:hover:bg-[#3B82F6] transition-colors whitespace-nowrap"
              >
                Schedule a Visit
              </button>
              <a
                href={`https://wa.me/?text=${shareText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#15803D]/30 dark:border-[#4ADE80]/30 bg-white dark:bg-[#1B2436] text-[#15803D] dark:text-[#4ADE80] text-sm font-semibold hover:bg-[#E8F5EC] dark:hover:bg-[#15803D]/20 transition-colors whitespace-nowrap"
              >
                <Share2 className="w-4 h-4" aria-hidden="true" />
                Share Brochure
              </a>
            </div>
          </div>

          {/* Explore Links */}
          <div className="md:col-span-3 space-y-3">
            <p className="text-sm font-semibold text-[#1D2433] dark:text-[#F3F4F6]">
              Explore Brochure
            </p>
            <ul className="space-y-2.5 text-[15px] text-[#525B6E] dark:text-[#B4BED0]">
              {[
                { label: 'Home', route: 'home' as PageRoute },
                { label: 'About Us & Vision', route: 'about' as PageRoute },
                { label: 'Academics & Routine', route: 'academics' as PageRoute },
                { label: 'Events & Celebrations', route: 'events' as PageRoute },
                { label: 'Parent Reviews', route: 'reviews' as PageRoute },
                { label: 'Admissions & Enquiry', route: 'admissions' as PageRoute },
                { label: 'Location & Contact', route: 'contact' as PageRoute },
              ].map((link) => (
                <li key={link.route}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.route)}
                    className="hover:text-[#1E40AF] dark:hover:text-[#93C5FD] transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Directions */}
          <div className="md:col-span-4 space-y-3">
            <p className="text-sm font-semibold text-[#1D2433] dark:text-[#F3F4F6]">
              Visit the Campus
            </p>
            <div className="space-y-3 text-[15px] text-[#525B6E] dark:text-[#B4BED0]">
              <p className="flex items-start gap-2.5 leading-relaxed">
                <MapPin
                  className="w-4 h-4 mt-1 shrink-0 text-[#15803D] dark:text-[#4ADE80]"
                  aria-hidden="true"
                />
                <span>{address}</span>
              </p>
              {phone ? (
                <p className="flex items-center gap-2.5">
                  <Phone
                    className="w-4 h-4 shrink-0 text-[#1E40AF] dark:text-[#93C5FD]"
                    aria-hidden="true"
                  />
                  <a
                    href={`tel:${phone.replace(/[^\d+]/g, '')}`}
                    className="hover:text-[#1E40AF] dark:hover:text-[#93C5FD] font-medium tabular-nums"
                  >
                    {phone}
                  </a>
                </p>
              ) : (
                <p className="flex items-center gap-2.5">
                  <Phone
                    className="w-4 h-4 shrink-0 text-[#1E40AF] dark:text-[#93C5FD]"
                    aria-hidden="true"
                  />
                  <span>Office phone shared on campus visit</span>
                </p>
              )}
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E40AF] hover:text-[#1E3A8A] dark:text-[#93C5FD] dark:hover:text-white pt-1"
              >
                Open in Google Maps
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#525B6E] dark:text-[#9CA8BC]">
          <p className="tabular-nums">
            © {new Date().getFullYear()} {SCHOOL_INFO.name} · Est.{' '}
            {SCHOOL_INFO.establishedYear} · UDISE {SCHOOL_INFO.udiseCode}
          </p>
          <p>
            Location &amp; reviews powered by Google Maps Platform ·{' '}
            <a
              href="https://maps.google.com/help/terms_maps/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-[#1D2433] dark:hover:text-white"
            >
              Google Maps Terms
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
