import { useState } from "react";

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  objectPosition?: string;
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = "",
  objectPosition = "center center",
  fallbackTitle,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#2B2522] via-[#1A1715] to-[#4F1321] p-6 text-center text-[#FAF7F2] ${className}`}
      >
        <img
          src="/assets/logo.png"
          alt="Central Caterers & Decor'e"
          className="mb-3 h-12 w-auto object-contain"
        />
        <p className="font-display text-lg font-medium text-[#FAF7F2]">
          {fallbackTitle || "Central Caterers & Decor'e"}
        </p>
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
      className={className}
      loading="lazy"
    />
  );
}
