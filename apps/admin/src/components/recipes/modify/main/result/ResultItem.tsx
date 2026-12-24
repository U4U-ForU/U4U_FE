import styled from "@emotion/styled";
import ItemSlot from "../../shared/ItemSlot";
import type { SlotHighlight } from "../../shared/slotStyle";
import type { SlotItem } from "../../shared/dragType";
import useGetItemDetail, {
  getItemDetailErrorMessage,
} from "@/src/hooks/item/useGetItemDetail";

interface ResultItemProps {
  result: SlotItem | null;
  emptyName?: string;
  emptyDescription?: string;
  highlight: SlotHighlight;
  onPick: () => void;
  onRemove: () => void;
  onDropItem: (item: SlotItem) => void;
  onOverChange: (isOver: boolean) => void;
}

export default function ResultItem({
  result,
  emptyName,
  emptyDescription,
  ...slot
}: ResultItemProps) {
  const missingItemId =
    result?.description === undefined ? (result?.itemId ?? null) : null;
  const { data: detail, error } = useGetItemDetail(missingItemId);

  const getDescription = () => {
    if (result === null) return emptyDescription ?? "";
    if (result.description !== undefined) return result.description;
    if (error && !detail) return getItemDetailErrorMessage(error);

    return detail?.description ?? "";
  };

  return (
    <Wrapper>
      <Slot
        {...slot}
        item={result}
        emptyLabel="결과 아이템 칸"
        size={200}
        plusSize={20}
        imageAlt="결과 아이템"
      />
      <ItemInfo>
        <ItemName>{result?.name ?? emptyName}</ItemName>
        <ItemDesc>{getDescription()}</ItemDesc>
      </ItemInfo>
    </Wrapper>
  );
}

const Wrapper = styled.div`
  display: flex;
  width: 100%;
  max-width: 500px;
  gap: 20px;
`;

const Slot = styled(ItemSlot)`
  flex-shrink: 0;
`;

const ItemInfo = styled.div`
  display: flex;
  flex-direction: column;
  min-width: 0;
`;

const ItemName = styled.div`
  color: var(--brown-b3, #6f5e4c);
  font-family: "Cafe24 Ssurround";
  font-size: 24px;
  font-style: normal;
  font-weight: 700;
  line-height: 150%; /* 36px */
  margin-bottom: 4px;
`;

const ItemDesc = styled.div`
  color: var(--gray-600, #8e8889);

  /* body/body-small */
  font-family: Pretendard;
  font-size: var(--typo-body-small, 14px);
  font-style: normal;
  font-weight: 400;
  line-height: 150%; /* 21px */
`;
