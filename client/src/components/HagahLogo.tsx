import React from 'react';

interface HagahLogoProps {
  className?: string;
  variant?: 'full' | 'icon';
  alt?: string;
}

export const HagahIcon: React.FC<{ className?: string; alt?: string }> = ({
  className = 'h-8 w-8',
  alt = 'Hagah Bíblia Ícone'
}) => {
  return (
    <img
      src="/hagah-icon.svg"
      alt={alt}
      className={`inline-block select-none object-contain ${className}`}
      loading="eager"
    />
  );
};

export const HagahLogo: React.FC<HagahLogoProps> = ({
  className = 'h-9 w-auto',
  variant = 'full',
  alt = 'Hagah Bíblia'
}) => {
  if (variant === 'icon') {
    return <HagahIcon className={className} alt={alt} />;
  }

  return (
    <img
      src="/hagah-logo-full.svg"
      alt={alt}
      className={`inline-block select-none object-contain ${className}`}
      loading="eager"
    />
  );
};

export default HagahLogo;
