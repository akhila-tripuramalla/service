import { BatteryCharging, Droplets, Wrench, Zap } from 'lucide-react';
import { useState } from 'react';
import { ServiceCategoryId } from '../types';

interface ServiceImageProps {
  src: string;
  alt: string;
  categoryId: ServiceCategoryId;
  title: string;
  objectPosition?: string;
  className?: string;
}

export function ServiceImage({
  src,
  alt,
  categoryId,
  title,
  objectPosition = 'center center',
  className = '',
}: ServiceImageProps) {
  const [hasError, setHasError] = useState(false);

  const renderFallbackIcon = () => {
    switch (categoryId) {
      case 'electrical':
        return <Zap className="w-8 h-8 text-sky-brand" aria-hidden="true" />;
      case 'plumbing':
        return <Droplets className="w-8 h-8 text-sky-brand" aria-hidden="true" />;
      case 'inverter':
        return <BatteryCharging className="w-8 h-8 text-sky-brand" aria-hidden="true" />;
      case 'home-repairs':
      default:
        return <Wrench className="w-8 h-8 text-sky-brand" aria-hidden="true" />;
    }
  };

  if (hasError || !src) {
    return (
      <div
        className={`w-full h-full bg-gradient-to-br from-navy-900 via-navy-800 to-sky-brand/80 flex flex-col items-center justify-center p-6 text-center ${className}`}
      >
        <div className="w-14 h-14 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center mb-3">
          {renderFallbackIcon()}
        </div>
        <span className="text-sm font-semibold text-white">{title}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      style={{ objectPosition }}
      className={`w-full h-full object-cover ${className}`}
      loading="lazy"
    />
  );
}
