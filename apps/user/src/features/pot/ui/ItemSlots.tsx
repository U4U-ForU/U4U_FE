import styled from "@emotion/styled";
import Image from "next/image";
import PlusIcon from "@/src/shared/ui/PlusIcon";
import ItemImage from "@/src/shared/ui/ItemImage";
import {
  IDLE_BACKGROUND,
  IDLE_BORDER_COLOR,
  IDLE_COLOR,
  NEXT_BACKGROUND,
  NEXT_COLOR,
} from "@/src/shared/ui/slotStyle";
import type { InventoryItem } from "@/src/entities/item/model/types";
import type { RecipeItem } from "@/src/features/pot/model/types";


interface ItemSlotsProps {
  slots: (InventoryItem | null)[];
  hints?: RecipeItem[];
  onSlotClick: (index: number) => void;
  onRemove: (index: number) => void;
}

export default function ItemSlots({
  slots,
  hints,
  onSlotClick,
  onRemove,
}: ItemSlotsProps) {
  const targetIndex = slots.findIndex((item) => item === null);

  return (
    <ImageWrapper>
      {slots.map((item, index) => {
        const hint = hints?.[index];

        return (
          <SlotWrapper key={index}>
            <Slot
              type="button"
              aria-label={
                item
                  ? item.name
                  : hint
                    ? `${index + 1}번 재료 ${hint.name} 선택`
                    : `${index + 1}번 재료 선택`
              }
              onClick={() => onSlotClick(index)}
              disabled={item !== null}
              $filled={item !== null}
              $target={index === targetIndex}
            >
              {item ? (
                <ItemImage
                  imageUrl={item.imageUrl}
                  size={100}
                  alt={item.name}
                />
              ) : hint ? (
                <Hint>
                  <ItemImage imageUrl={hint.imageUrl} size={100} alt="" />
                </Hint>
              ) : (
                <PlusIcon />
              )}
            </Slot>
            {item && (
              <DeleteButton
                type="button"
                aria-label={`${item.name} 빼기`}
                onClick={() => onRemove(index)}
              >
                <Image
                  src={"/icon/deleteIcon/icon/UI_actions/close.svg"}
                  width={24}
                  height={24}
                  alt=""
                />
              </DeleteButton>
            )}
          </SlotWrapper>
        );
      })}
    </ImageWrapper>
  );
}

const ImageWrapper = styled.div`
  display: flex;
  gap: 16px;
  margin-bottom: 48px;
  margin-top: 24px;
`;

const SlotWrapper = styled.div`
  position: relative;
`;

const Hint = styled.div`
  display: flex;
  opacity: 0.3;
`;

const DeleteButton = styled.button`
  position: absolute;
  top: -8px;
  right: -8px;
  display: flex;
  padding: 0;
  border: none;
  background: transparent;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
`;

const Slot = styled.button<{ $filled: boolean; $target: boolean }>`
  display: flex;
  width: 100px;
  height: 100px;
  padding: 0;
  justify-content: center;
  align-items: center;
  border: ${({ $filled, $target }) =>
    $filled
      ? `2px solid ${IDLE_BORDER_COLOR}`
      : `1px dashed ${$target ? NEXT_COLOR : IDLE_BORDER_COLOR}`};
  border-radius: ${({ $filled }) => ($filled ? "0" : "var(--radius-sm, 6px)")};
  background: ${({ $filled, $target }) => {
    if ($filled) return "#fff";

    return $target ? NEXT_BACKGROUND : IDLE_BACKGROUND;
  }};
  color: ${({ $target }) => ($target ? NEXT_COLOR : IDLE_COLOR)};
  cursor: pointer;
  overflow: hidden;
  -webkit-tap-highlight-color: transparent;

  &:disabled {
    cursor: default;
  }
`;
