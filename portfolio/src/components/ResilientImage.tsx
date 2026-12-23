import { useState } from 'react';
import { Code2 } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle: string;
  fallbackSubtitle?: string;
  fallbackVariant?: 'card' | 'avatar';
  loading?: 'eager' | 'lazy';
}

export function ResilientImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle,
  fallbackSubtitle,
  fallbackVariant = 'card',
  loading = 'lazy',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    if (fallbackVariant === 'avatar') {
      const initials = fallbackTitle
        .split(' ')
        .filter(Boolean)
        .map((part) => part[0])
        .slice(0, 2)
        .join('')
        .toUpperCase();

      return (
        <div
          role="img"
          aria-label={alt}
          className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#F3E8FF] via-[#FCE7F3] to-[#FFEDD5] text-[#111827] font-bold tracking-tight select-none"
        >
          <span className="ig-gradient-text text-5xl sm:text-6xl font-bold">{initials}</span>
        </div>
      );
    }

    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#F5F3FF] via-[#FDF2F8] to-[#FFF7ED]"
      >
        <div className="w-12 h-12 rounded-xl ig-gradient flex items-center justify-center mb-3 shadow-md shadow-[#E1306C]/20">
          <Code2 className="w-5 h-5 text-white" aria-hidden="true" />
        </div>
        <p className="text-sm font-semibold text-[#111827]">{fallbackTitle}</p>
        {fallbackSubtitle && (
          <p className="text-xs text-[#4B5563] mt-1">{fallbackSubtitle}</p>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
