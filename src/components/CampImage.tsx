import { useState } from 'react';
import { Mountain } from 'lucide-react';

interface CampImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackSubtitle?: string;
}

export function CampImage({
  src,
  alt,
  className = 'h-full w-full object-cover',
  fallbackTitle = 'Vukani Youth Camp',
  fallbackSubtitle = 'Murehwa Corridor · Zimbabwe',
}: CampImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-primary via-primary/90 to-secondary p-6 text-center text-primary-foreground"
      >
        <Mountain className="h-8 w-8 text-accent" aria-hidden="true" />
        <p className="mt-3 font-display text-lg tracking-tight">{fallbackTitle}</p>
        <p className="mt-1 text-xs text-primary-foreground/75">{fallbackSubtitle}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
