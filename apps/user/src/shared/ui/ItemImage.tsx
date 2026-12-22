"use client";

import Image from "next/image";
import { useItemImage } from "@/src/shared/lib/useItemImage";

interface ItemImageProps {
  imageUrl?: string;
  size: number;
  alt: string;
  className?: string;
}

export default function ItemImage({
  imageUrl,
  size,
  alt,
  className,
}: ItemImageProps) {
  const image = useItemImage(imageUrl);

  return (
    <Image
      className={className}
      src={image.src}
      width={size}
      height={size}
      alt={alt}
      onError={image.onError}
    />
  );
}
