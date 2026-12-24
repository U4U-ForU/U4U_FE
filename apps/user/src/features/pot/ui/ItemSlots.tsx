import styled from "@emotion/styled";
import Image from "next/image";
import PlusIcon from "@/src/shared/ui/PlusIcon";
import ItemImage from "@/src/shared/ui/ItemImage";
import {
  IDLE_BORDER_COLOR,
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
            >
              {item ? (
                <ItemImage
                  imageUrl={item.imageUrl}
                  size={100}
                  alt={item.name}
                />
              ) : (
                <Empty>
                  {hint && (
                    <Hint>
                      <ItemImage
                        imageUrl={hint.imageUrl}
                        size={100}
                        alt=""
                      />
                    </Hint>
                  )}
                  <Plus>
                    <PlusIcon />
                  </Plus>
                </Empty>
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

const Empty = styled.span`
  position: relative;
  display: flex;
  width: 100%;
  height: 100%;
  justify-content: center;
  align-items: center;
`;

const Hint = styled.span`
  position: absolute;
  inset: 0;
  display: flex;
  opacity: 0.3;
`;

const Plus = styled.span`
  position: relative;
  display: flex;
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

const Slot = styled.button<{ $filled: boolean }>`
  display: flex;
  width: 100px;
  height: 100px;
  padding: 0;
  justify-content: center;
  align-items: center;
  border: ${({ $filled }) =>
    $filled
      ? `2px solid ${IDLE_BORDER_COLOR}`
      : `1px dashed ${NEXT_COLOR}`};
  border-radius: ${({ $filled }) => ($filled ? "0" : "var(--radius-sm, 6px)")};
  background: ${({ $filled }) => ($filled ? "#fff" : NEXT_BACKGROUND)};
  color: ${NEXT_COLOR};
  cursor: pointer;
  overflow: hidden;
  -webkit-tap-highlight-color: transparent;

  &:disabled {
    cursor: default;
  }
`;
