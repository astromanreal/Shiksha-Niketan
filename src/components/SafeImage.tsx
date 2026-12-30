import { useState } from 'react';
import { BookOpen } from 'lucide-react';

interface SafeImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  tone?: 'royal' | 'sunshine' | 'leaf';
  loading?: 'lazy' | 'eager';
}

const TONE_CLASSES: Record<'royal' | 'sunshine' | 'leaf', string> = {
  royal:
    'from-[#EBF1FE] via-[#F7F2E4] to-[#DCE8FD] text-[#1E40AF] dark:from-[#172554] dark:via-[#1B2436] dark:to-[#1E3A8A]/60 dark:text-[#93C5FD]',
  sunshine:
    'from-[#FEF3C7] via-[#FFF9E6] to-[#FDE68A] text-[#B45309] dark:from-[#451A03] dark:via-[#1B2436] dark:to-[#78350F]/60 dark:text-[#FBBF24]',
  leaf:
    'from-[#E8F5EC] via-[#F4FBF6] to-[#D1FAE5] text-[#15803D] dark:from-[#052E16] dark:via-[#1B2436] dark:to-[#14532D]/60 dark:text-[#4ADE80]',
};

export function SafeImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle,
  tone = 'royal',
  loading = 'lazy',
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`w-full h-full bg-gradient-to-br ${TONE_CLASSES[tone]} flex flex-col items-center justify-center p-6 text-center`}
      >
        <BookOpen className="w-8 h-8 opacity-60 mb-2.5" aria-hidden="true" />
        <p className="text-sm font-medium text-[#1D2433] dark:text-[#F3F4F6] max-w-[20ch] leading-snug">
          {fallbackTitle || alt}
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
