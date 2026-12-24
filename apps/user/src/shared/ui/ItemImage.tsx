"use client";

import Image from "next/image";
import { useItemImage } from "@/src/shared/lib/useItemImage";

interface ItemImageProps {
  imageUrl?: string;
  size: number;
  alt: string;
  className?: string;
  onLoad?: () => void;
}

export default function ItemImage({
  imageUrl,
  size,
  alt,
  className,
  onLoad,
}: ItemImageProps) {
  const image = useItemImage(imageUrl);

  return (
    <Image
      className={className}
      src={image.src}
      width={size}
      height={size}
      alt={alt}
      onLoad={onLoad}
      onError={image.onError}
    />
  );
}
