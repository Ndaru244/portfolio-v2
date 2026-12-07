"use client";

import { useState } from "react";
import Image, { ImageProps } from "next/image";
import { ImageOff } from "lucide-react";

interface Props extends ImageProps {
  fallbackText?: string;
}

export default function ImageWithFallback({
  src,
  alt,
  fallbackText,
  className,
  ...props
}: Props) {
  const [error, setError] = useState(false);
  const normalizedSrc = typeof src === "string" && src.trim() !== "" ? src : null;

  if (!normalizedSrc || error) {
    return (
      <div className="w-full h-full min-h-[150px] flex flex-col items-center justify-center bg-muted text-muted-foreground rounded-[var(--radius)]">
        <ImageOff className="w-6 h-6 opacity-40 mb-2" aria-hidden />
        <span className="text-[10px] font-medium opacity-70 px-2 text-center">
          [Placeholder] {fallbackText || "Image"}
        </span>
      </div>
    );
  }

  return (
    <Image
      {...props}
      src={normalizedSrc}
      alt={alt}
      className={className}
      onError={() => setError(true)}
    />
  );
}
