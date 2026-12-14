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
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const normalizedSrc = typeof src === "string" && src.trim() !== "" ? src : null;

  if (!normalizedSrc || failedSrc === normalizedSrc) {
    return (
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-muted text-muted-foreground">
        <ImageOff className="size-6" aria-hidden />
        {alt !== "" && (
          <span className="px-2 text-center text-sm">{alt || fallbackText}</span>
        )}
      </div>
    );
  }

  return (
    <Image
      {...props}
      src={normalizedSrc}
      alt={alt}
      className={className}
      onError={() => setFailedSrc(normalizedSrc)}
    />
  );
}
