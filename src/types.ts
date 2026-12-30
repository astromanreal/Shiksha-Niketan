export type PageRoute =
  | 'home'
  | 'about'
  | 'academics'
  | 'events'
  | 'reviews'
  | 'admissions'
  | 'contact';

export interface LiveReview {
  authorName: string;
  authorUrl?: string;
  authorPhotoUrl?: string;
  rating: number;
  text: string;
  relativeTimeDescription: string;
  publishTime?: string;
}

export interface LivePhoto {
  url: string;
  widthPx?: number;
  heightPx?: number;
  attributionName?: string;
  attributionUrl?: string;
}

export interface LivePlaceData {
  id?: string;
  displayName?: string;
  formattedAddress?: string;
  location: { lat: number; lng: number };
  googleMapsURI?: string;
  rating?: number;
  userRatingCount?: number;
  reviews: LiveReview[];
  weekdayDescriptions: string[];
  nationalPhoneNumber?: string;
  internationalPhoneNumber?: string;
  businessStatus?: string;
  photos: LivePhoto[];
}

export interface EnquirySubmission {
  id: string;
  childName: string;
  childAge: string;
  applyingClass: string;
  parentName: string;
  phone: string;
  preferredVisit: string;
  message: string;
  submittedAt: string;
}
