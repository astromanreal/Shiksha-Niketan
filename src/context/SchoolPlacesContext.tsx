import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { useMapsLibrary } from '@vis.gl/react-google-maps';
import { SCHOOL_INFO } from '../data/schoolData';
import type { LivePhoto, LivePlaceData, LiveReview } from '../types';

interface SchoolPlacesContextValue {
  placeData: LivePlaceData | null;
  isLoading: boolean;
  error: string | null;
  hasApiKey: boolean;
  retry: () => void;
}

const SchoolPlacesContext = createContext<SchoolPlacesContextValue>({
  placeData: null,
  isLoading: false,
  error: null,
  hasApiKey: false,
  retry: () => undefined,
});

function isQuotaError(err: unknown): boolean {
  const msg =
    err instanceof Error
      ? err.message
      : typeof err === 'string'
        ? err
        : JSON.stringify(err ?? '');
  return (
    msg.includes('OVER_QUERY_LIMIT') ||
    msg.includes('RESOURCE_EXHAUSTED') ||
    msg.includes('QuotaExceeded') ||
    msg.includes('429')
  );
}

interface PlacesReviewLike {
  authorAttribution?: {
    displayName?: string;
    uri?: string;
    photoURI?: string;
  } | null;
  rating?: number | null;
  text?: string | null;
  relativePublishTimeDescription?: string | null;
  publishTime?: Date | string | null;
}

interface PlacesPhotoLike {
  authorAttributions?: Array<{ displayName?: string; uri?: string }> | null;
  widthPx?: number;
  heightPx?: number;
  getURI: (options: { maxWidth?: number; maxHeight?: number }) => string;
}

interface PlacesLocationLike {
  lat: (() => number) | number;
  lng: (() => number) | number;
}

interface PlaceLike {
  id?: string | null;
  displayName?: string | null;
  formattedAddress?: string | null;
  location?: PlacesLocationLike | null;
  googleMapsURI?: string | null;
  rating?: number | null;
  userRatingCount?: number | null;
  reviews?: PlacesReviewLike[] | null;
  regularOpeningHours?: { weekdayDescriptions?: string[] | null } | null;
  nationalPhoneNumber?: string | null;
  internationalPhoneNumber?: string | null;
  businessStatus?: string | null;
  photos?: PlacesPhotoLike[] | null;
  fetchFields: (options: { fields: string[] }) => Promise<unknown>;
}

interface PlacesLibraryLike {
  Place: {
    searchByText: (request: {
      textQuery: string;
      fields: string[];
      locationBias: { lat: number; lng: number };
      maxResultCount: number;
    }) => Promise<{ places?: PlaceLike[] }>;
  };
}

function getCoord(value: (() => number) | number): number {
  return typeof value === 'function' ? value() : value;
}

function mapPlaceToLiveData(place: PlaceLike): LivePlaceData {
  const rawReviews = Array.isArray(place.reviews) ? place.reviews : [];
  const reviews: LiveReview[] = rawReviews.map((r) => ({
    authorName: r.authorAttribution?.displayName || 'Google Maps Reviewer',
    authorUrl: r.authorAttribution?.uri || undefined,
    authorPhotoUrl: r.authorAttribution?.photoURI || undefined,
    rating: typeof r.rating === 'number' ? r.rating : 0,
    text: r.text || '',
    relativeTimeDescription: r.relativePublishTimeDescription || '',
    publishTime: r.publishTime ? String(r.publishTime) : undefined,
  }));

  const rawPhotos = Array.isArray(place.photos) ? place.photos : [];
  const photos: LivePhoto[] = rawPhotos
    .slice(0, 6)
    .map((p) => {
      const attribution = p.authorAttributions?.[0];
      let url = '';
      try {
        url = p.getURI({ maxWidth: 960, maxHeight: 720 });
      } catch {
        url = '';
      }
      return {
        url,
        widthPx: p.widthPx,
        heightPx: p.heightPx,
        attributionName: attribution?.displayName || undefined,
        attributionUrl: attribution?.uri || undefined,
      };
    })
    .filter((p) => Boolean(p.url));

  const loc = place.location;
  const lat = loc ? getCoord(loc.lat) : SCHOOL_INFO.coordinates.lat;
  const lng = loc ? getCoord(loc.lng) : SCHOOL_INFO.coordinates.lng;

  const weekdayDescriptions =
    place.regularOpeningHours?.weekdayDescriptions &&
    Array.isArray(place.regularOpeningHours.weekdayDescriptions)
      ? [...place.regularOpeningHours.weekdayDescriptions]
      : [];

  return {
    id: place.id || undefined,
    displayName: place.displayName || undefined,
    formattedAddress: place.formattedAddress || undefined,
    location: { lat, lng },
    googleMapsURI: place.googleMapsURI || undefined,
    rating: typeof place.rating === 'number' ? place.rating : undefined,
    userRatingCount:
      typeof place.userRatingCount === 'number'
        ? place.userRatingCount
        : undefined,
    reviews,
    weekdayDescriptions,
    nationalPhoneNumber: place.nationalPhoneNumber || undefined,
    internationalPhoneNumber: place.internationalPhoneNumber || undefined,
    businessStatus: place.businessStatus ? String(place.businessStatus) : undefined,
    photos,
  };
}

export function SchoolPlacesProvider({
  children,
  hasApiKey,
}: {
  children: ReactNode;
  hasApiKey: boolean;
}) {
  const placesLib = useMapsLibrary('places') as unknown as PlacesLibraryLike | null;
  const [placeData, setPlaceData] = useState<LivePlaceData | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(hasApiKey);
  const [error, setError] = useState<string | null>(null);

  const lastFetchedRef = useRef(false);
  const inFlightRef = useRef<Promise<LivePlaceData | null> | null>(null);
  const [retryCounter, setRetryCounter] = useState(0);

  const fetchListing = useCallback(
    async (lib: PlacesLibraryLike): Promise<LivePlaceData | null> => {
      const searchResponse = await lib.Place.searchByText({
        textQuery: 'SHIKSHA NIKETAN Chirki Pirtand Giridih Jharkhand',
        fields: ['id', 'displayName', 'location'],
        locationBias: {
          lat: SCHOOL_INFO.coordinates.lat,
          lng: SCHOOL_INFO.coordinates.lng,
        },
        maxResultCount: 3,
      });

      const candidates = searchResponse.places || [];
      if (candidates.length === 0) {
        return null;
      }

      // Pick the closest candidate to the pinned campus coordinates (24.0489505, 86.1577625)
      let selected = candidates[0];
      let smallestDist = Number.POSITIVE_INFINITY;
      for (const candidate of candidates) {
        if (!candidate.location) continue;
        const cLat =
          typeof candidate.location.lat === 'function'
            ? candidate.location.lat()
            : SCHOOL_INFO.coordinates.lat;
        const cLng =
          typeof candidate.location.lng === 'function'
            ? candidate.location.lng()
            : SCHOOL_INFO.coordinates.lng;
        const dLat = cLat - SCHOOL_INFO.coordinates.lat;
        const dLng = cLng - SCHOOL_INFO.coordinates.lng;
        const dist = dLat * dLat + dLng * dLng;
        if (dist < smallestDist) {
          smallestDist = dist;
          selected = candidate;
        }
      }

      await selected.fetchFields({
        fields: [
          'displayName',
          'formattedAddress',
          'location',
          'googleMapsURI',
          'rating',
          'userRatingCount',
          'reviews',
          'regularOpeningHours',
          'nationalPhoneNumber',
          'internationalPhoneNumber',
          'businessStatus',
          'photos',
        ],
      });

      return mapPlaceToLiveData(selected);
    },
    []
  );

  useEffect(() => {
    if (!hasApiKey) {
      setIsLoading(false);
      return;
    }
    if (!placesLib) return;
    if (lastFetchedRef.current) return;

    let cancelled = false;
    setIsLoading(true);
    setError(null);

    if (!inFlightRef.current) {
      inFlightRef.current = fetchListing(placesLib);
    }

    inFlightRef.current
      .then((data) => {
        if (cancelled) return;
        lastFetchedRef.current = true;
        inFlightRef.current = null;
        setPlaceData(data);
        setIsLoading(false);
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        lastFetchedRef.current = true;
        inFlightRef.current = null;
        if (isQuotaError(err)) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setError('Unable to load live Google Maps details right now.');
        setIsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [hasApiKey, placesLib, fetchListing, retryCounter]);

  const retry = useCallback(() => {
    lastFetchedRef.current = false;
    inFlightRef.current = null;
    setRetryCounter((c) => c + 1);
  }, []);

  return (
    <SchoolPlacesContext.Provider
      value={{ placeData, isLoading, error, hasApiKey, retry }}
    >
      {children}
    </SchoolPlacesContext.Provider>
  );
}

export function useSchoolPlaces() {
  return useContext(SchoolPlacesContext);
}
