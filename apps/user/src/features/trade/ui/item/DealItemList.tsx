import styled from "@emotion/styled";
import { css } from "@emotion/react";
import DealItem from "./DealItem";
import type { DealRoomItem } from "../../model/list/types";

interface DealItemListProps {
  items: DealRoomItem[];
  showAll?: boolean;
  itemSize?: number;
}

const VISIBLE_ITEM_COUNT = 5;
const DEFAULT_ITEM_SIZE = 50;

const toSlots = (items: DealRoomItem[]) =>
  items.flatMap(({ itemId, name, imageUrl, quantity }) =>
    Array.from({ length: quantity }, (_, index) => ({
      key: `${itemId}-${index}`,
      name,
      imageUrl,
    })),
  );

export default function DealItemList({
  items,
  showAll = false,
  itemSize = DEFAULT_ITEM_SIZE,
}: DealItemListProps) {
  const slots = toSlots(items);
  const visibleSlots = showAll ? slots : slots.slice(0, VISIBLE_ITEM_COUNT);
  const hiddenCount = slots.length - visibleSlots.length;

  return (
    <ListBox $showAll={showAll} $itemSize={itemSize}>
      {visibleSlots.map((slot) => (
        <DealItem
          key={slot.key}
          size={itemSize}
          name={slot.name}
          imageUrl={slot.imageUrl}
        />
      ))}
      {hiddenCount > 0 && <MoreCount>+{hiddenCount}</MoreCount>}
    </ListBox>
  );
}

const ListBox = styled.div<{ $showAll: boolean; $itemSize: number }>`
  gap: 8px;
  justify-items: center;
  width: 100%;

  ${({ $showAll, $itemSize }) =>
    $showAll
      ? css`
          display: grid;
          grid-template-columns: repeat(5, ${$itemSize}px);
        `
      : css`
          display: flex;
        `}
`;

const MoreCount = styled.div`
  display: flex;
  flex-shrink: 0;
  justify-content: center;
  align-items: center;

  color: var(--gray-600, #8e8889);
  text-align: center;

  /* body/body-medium */
  font-family: Pretendard;
  font-size: var(--typo-body-medium, 16px);
  font-style: normal;
  font-weight: 400;
  line-height: 150%; /* 24px */
`;
