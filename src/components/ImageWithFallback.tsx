"use client";

import { ImageIcon } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

type ImageWithFallbackProps = {
  src: string;
  alt: string;
  className?: string;
};

export function ImageWithFallback({ src, alt, className }: ImageWithFallbackProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex min-h-52 items-center justify-center bg-[#eef1ef] text-[#123044] ${className ?? ""}`}
        role="img"
        aria-label={`${alt}. Image coming soon`}
      >
        <div className="text-center">
          <ImageIcon className="mx-auto mb-3 h-9 w-9 text-[#b8924a]" aria-hidden="true" />
          <p className="text-sm font-semibold">Image coming soon</p>
        </div>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={1400}
      height={900}
      className={className}
      loading="lazy"
      unoptimized
      onError={() => setFailed(true)}
    />
  );
}
