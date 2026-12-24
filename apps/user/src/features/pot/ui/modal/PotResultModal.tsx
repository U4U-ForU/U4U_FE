"use client";

import styled from "@emotion/styled";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import ModalParent from "@/src/shared/ui/modal/ModalParent";
import { RESULT_MODAL_DURATION } from "@/src/shared/ui/modal/resultDuration";
import ItemImage from "@/src/shared/ui/ItemImage";

interface PotResultItem {
  name: string;
  imageUrl?: string;
}

interface PotResultModalProps {
  isOpen: boolean;
  title: string;
  text: string;
  item?: PotResultItem;
  onDone: () => void;
}

const IMAGE_WAIT_LIMIT = 3000;

export default function PotResultModal({
  isOpen,
  title,
  text,
  item,
  onDone,
}: PotResultModalProps) {
  const onDoneRef = useRef(onDone);
  const [isImageReady, setIsImageReady] = useState(false);
  const [wasOpen, setWasOpen] = useState(isOpen);

  if (wasOpen !== isOpen) {
    setWasOpen(isOpen);
    setIsImageReady(false);
  }

  useEffect(() => {
    onDoneRef.current = onDone;
  });

  useEffect(() => {
    if (!isOpen) return;

    const timer = setTimeout(() => setIsImageReady(true), IMAGE_WAIT_LIMIT);

    return () => clearTimeout(timer);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || !isImageReady) return;

    const timer = setTimeout(() => onDoneRef.current(), RESULT_MODAL_DURATION);

    return () => clearTimeout(timer);
  }, [isOpen, isImageReady]);

  return (
    <ModalParent isOpen={isOpen} onClose={onDone}>
      <Wrapper role="status" aria-live="polite">
        <TopGlow />
        <BottomGlow />
        <Title>{title}</Title>
        <Frame>
          <ItemImage
            imageUrl={item?.imageUrl}
            size={ITEM_SIZE}
            alt={item?.name ?? ""}
            onLoad={() => setIsImageReady(true)}
          />
        </Frame>
        <Star src="/img/star.svg" width={54} height={57} alt="" />
        <Character
          src="/img/pot_result_character.svg"
          width={184}
          height={193}
          alt=""
        />
        <SubText>{text}</SubText>
      </Wrapper>
    </ModalParent>
  );
}

const ITEM_SIZE = 206;

const Wrapper = styled.div`
  position: relative;
  width: 320px;
  height: 470px;
  box-sizing: border-box;
  padding: 22px 17px;
  border-radius: var(--radius-md, 12px);
  overflow: hidden;
  background: #fff url("/img/background/100.png") center / cover no-repeat;
`;

const Glow = styled.div`
  position: absolute;
  left: -40px;
  width: 400px;
  border-radius: 285px;
  filter: blur(30px);
  pointer-events: none;
`;

const TopGlow = styled(Glow)`
  top: -80px;
  height: 200px;
  background: rgba(255, 255, 255, 0.4);
`;

const BottomGlow = styled(Glow)`
  bottom: -90px;
  height: 300px;
  background: rgba(255, 255, 255, 0.5);
`;

const Title = styled.div`
  position: relative;
  color: var(--gray-0, #fff);
  text-align: center;
  -webkit-text-stroke: 4px var(--brown-p1, #a06d6d);
  paint-order: stroke fill;
  font-family: "Cafe24 Ssurround";
  font-size: 32px;
  font-style: normal;
  font-weight: 700;
  line-height: normal;
`;

const Frame = styled.div`
  display: flex;
  width: 232px;
  height: 232px;
  margin: 28px auto 0;
  justify-content: center;
  align-items: center;
  background: rgba(255, 255, 255, 0.45);
`;

const Star = styled(Image)`
  position: absolute;
  top: 70px;
  right: 16px;
  pointer-events: none;
`;

const Character = styled(Image)`
  position: absolute;
  left: 0;
  bottom: 0;
  pointer-events: none;
`;

const SubText = styled.div`
  position: absolute;
  right: 17px;
  bottom: 22px;
  color: var(--brown-p1, #a06d6d);
  text-align: right;
  white-space: pre-line;
  font-family: "Cafe24 Ssurround";
  font-size: 20px;
  font-style: normal;
  font-weight: 700;
  line-height: normal;
`;
