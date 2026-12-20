"use client";

import Image from "next/image";
import styled from "@emotion/styled";
import { useItemImage } from "@/src/shared/lib/useItemImage";

interface DealItemProps {
  size: number;
  name: string;
  imageUrl: string;
}

export default function DealItem({ size, name, imageUrl }: DealItemProps) {
  const image = useItemImage(imageUrl);

  return (
    <Wrapper type="button">
      <Image
        src={image.src}
        width={size}
        height={size}
        alt={name}
        onError={image.onError}
      />
    </Wrapper>
  );
}

const Wrapper = styled.button`
  display: flex;
  padding: 0;
  flex-shrink: 0;
  border: none;
  background: transparent;
  color: inherit;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
`;
