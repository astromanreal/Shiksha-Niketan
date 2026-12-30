import { useState } from 'react';
import {
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
} from '@vis.gl/react-google-maps';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { SCHOOL_INFO } from '../data/schoolData';
import { useSchoolPlaces } from '../context/SchoolPlacesContext';

interface CampusMapProps {
  heightClass?: string;
}

export function CampusMap({ heightClass = 'h-[420px]' }: CampusMapProps) {
  const { placeData, hasApiKey } = useSchoolPlaces();
  const [infoOpen, setInfoOpen] = useState(true);
  const [markerRef, marker] = useAdvancedMarkerRef();

  const position = placeData?.location || SCHOOL_INFO.coordinates;
  const title = placeData?.displayName || SCHOOL_INFO.name;
  const address = placeData?.formattedAddress || SCHOOL_INFO.fallbackAddress;
  const directionsUrl =
    placeData?.googleMapsURI || SCHOOL_INFO.googleMapsDirectionsUrl;

  if (!hasApiKey) {
    return (
      <div
        className={`w-full ${heightClass} rounded-2xl bg-[#EBF1FE] dark:bg-[#1B2436] border border-[#1E40AF]/15 dark:border-white/10 flex flex-col items-center justify-center p-8 text-center gap-4`}
      >
        <div className="w-12 h-12 rounded-full bg-white dark:bg-[#0F141F] flex items-center justify-center text-[#1E40AF] dark:text-[#93C5FD] shadow-sm">
          <MapPin className="w-6 h-6" aria-hidden="true" />
        </div>
        <div className="space-y-1.5 max-w-md">
          <p className="font-display text-lg font-semibold text-[#1D2433] dark:text-[#F3F4F6]">
            {SCHOOL_INFO.name}
          </p>
          <p className="text-sm text-[#525B6E] dark:text-[#B4BED0]">{address}</p>
          <p className="text-xs text-[#525B6E] dark:text-[#9CA8BC] tabular-nums">
            Coordinates: {SCHOOL_INFO.coordinates.lat},{' '}
            {SCHOOL_INFO.coordinates.lng}
          </p>
        </div>
        <a
          href={SCHOOL_INFO.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1E40AF] dark:bg-[#2563EB] text-white text-sm font-semibold hover:bg-[#1E3A8A] dark:hover:bg-[#3B82F6] transition-colors"
        >
          Open in Google Maps
          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
        </a>
      </div>
    );
  }

  return (
    <div
      className={`w-full ${heightClass} rounded-2xl overflow-hidden border border-[#1D2433]/10 dark:border-white/10 bg-[#F7F2E4] dark:bg-[#1B2436]`}
    >
      <GoogleMap
        defaultCenter={SCHOOL_INFO.coordinates}
        defaultZoom={16}
        mapId="DEMO_MAP_ID"
        gestureHandling="greedy"
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        style={{ width: '100%', height: '100%' }}
      >
        <AdvancedMarker
          ref={markerRef}
          position={position}
          title={title}
          onClick={() => setInfoOpen(true)}
        >
          <Pin
            background="#1E40AF"
            borderColor="#FFFFFF"
            glyphColor="#FEF3C7"
            scale={1.15}
          />
        </AdvancedMarker>

        {infoOpen && marker && (
          <InfoWindow
            anchor={marker}
            maxWidth={260}
            onCloseClick={() => setInfoOpen(false)}
          >
            <div className="p-1 text-[#1D2433] font-sans">
              <p className="font-display font-bold text-sm text-[#1E3A8A]">
                {title}
              </p>
              <p className="text-xs text-[#525B6E] mt-1 leading-relaxed">
                {address}
              </p>
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#1E40AF] hover:underline mt-2"
              >
                Get Directions on Google Maps
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </InfoWindow>
        )}
      </GoogleMap>
    </div>
  );
}
