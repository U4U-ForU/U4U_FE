"use client";

import styled from "@emotion/styled";
import Image from "next/image";
import type { InventoryItem } from "@/src/entities/item/model/types";
import { useItemImage } from "@/src/shared/lib/useItemImage";

interface CommentInputProps {
  items: InventoryItem[];
  maxCount: number;
  onOpenPicker: () => void;
  onRemove?: (index: number) => void;
  onSend?: () => void;
}

export default function CommentInput({
  items,
  maxCount,
  onOpenPicker,
  onRemove,
  onSend,
}: CommentInputProps) {
  const isRemovable = Boolean(onRemove);
  const canSend = items.length > 0;

  return (
    <Wrapper onClick={onOpenPicker}>
      <Input>
        {items.map((item, index) => (
          <SelectedItem
            key={`${item.id}-${index}`}
            as={isRemovable ? "button" : "div"}
            type={isRemovable ? "button" : undefined}
            aria-label={isRemovable ? `${item.name} 빼기` : undefined}
            onClick={
              isRemovable
                ? (event) => {
                    event.stopPropagation();
                    onRemove?.(index);
                  }
                : undefined
            }
            $isRemovable={isRemovable}
          >
            <SelectedItemImage imageUrl={item.imageUrl} />
          </SelectedItem>
        ))}
        {items.length < maxCount && (
          <AddButton type="button" aria-label="아이템 추가">
            <Image src="/img/addImg.svg" width={44} height={44} alt="" />
          </AddButton>
        )}
      </Input>
      <Bottom>
        <SendButton
          type="button"
          aria-label="거래 제안 보내기"
          disabled={!canSend}
          onClick={(event) => {
            event.stopPropagation();
            onSend?.();
          }}
        >
          <Image
            src={"/img/sendButton/send.svg"}
            width={24}
            height={24}
            alt=""
          />
        </SendButton>
      </Bottom>
    </Wrapper>
  );
}

function SelectedItemImage({ imageUrl }: { imageUrl?: string }) {
  const image = useItemImage(imageUrl);

  return (
    <Image
      src={image.src}
      width={44}
      height={44}
      alt=""
      onError={image.onError}
    />
  );
}

const Bottom = styled.div`
  display: flex;
  justify-content: flex-end;
  align-items: flex-start;
  align-self: stretch;
`;

const SendButton = styled.button`
  display: flex;
  padding: 0;
  border: none;
  background: transparent;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
`;

const Input = styled.div`
  display: grid;
  grid-template-columns: repeat(5, 44px);
  gap: 8px;
  width: fit-content;
`;

const Wrapper = styled.div`
  position: relative;
  z-index: 101;
  margin-top: 20px;
  display: flex;
  padding: var(--space-12, 12px);
  flex-direction: column;
  align-items: flex-start;
  gap: 10px;
  align-self: stretch;
  border-radius: var(--radius-sm, 6px);
  border: 1px solid var(--gray-400, #d0cccc);
  background: #fff;
`;

const AddButton = styled.button`
  display: flex;
  padding: 0;
  flex-shrink: 0;
  border: none;
  background: transparent;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
`;

const SelectedItem = styled.button<{ $isRemovable: boolean }>`
  display: flex;
  padding: 0;
  flex-shrink: 0;
  border: none;
  background: transparent;
  cursor: ${({ $isRemovable }) => ($isRemovable ? "pointer" : "default")};
  -webkit-tap-highlight-color: transparent;
`;
