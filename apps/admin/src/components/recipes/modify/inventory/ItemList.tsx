"use client";

import styled from "@emotion/styled";
import InventoryItem from "./InventoryItem";
import useGetItems, {
  getItemsErrorMessage,
} from "@/src/hooks/item/useGetItems";
import type { SlotItem } from "../shared/dragType";
import type { ItemStatus } from "@/src/api/Item/type";

interface ItemListProps {
  input: string;
  excludedItemIds: string[];
  status?: ItemStatus;
  onSelect: (item: SlotItem) => void;
}

export default function ItemList({
  input,
  excludedItemIds,
  status,
  onSelect,
}: ItemListProps) {
  const {
    data: items,
    isPending,
    isFetching,
    error,
    refetch,
  } = useGetItems({ status });
  const keyword = input.trim();

  if (isPending) return <Message>불러오는 중이에요</Message>;

  if (!items) {
    return (
      <Message role="alert">
        {getItemsErrorMessage(error)}
        <RetryButton
          type="button"
          onClick={() => refetch()}
          disabled={isFetching}
        >
          {isFetching ? "다시 불러오는 중" : "다시 시도"}
        </RetryButton>
      </Message>
    );
  }

  const filtered = items.filter(
    (item) =>
      !excludedItemIds.includes(item.itemId) && item.name.includes(keyword),
  );

  if (filtered.length === 0) {
    return (
      <Message>
        {keyword
          ? "검색 결과가 없어요"
          : items.length === 0
            ? status === "COMBINATION"
              ? "조합 승인된 아이템이 없어요"
              : "아이템이 없어요"
            : "모두 배치했어요"}
      </Message>
    );
  }

  return (
    <Wrapper>
      {filtered.map((item) => (
        <InventoryItem key={item.itemId} item={item} onSelect={onSelect} />
      ))}
    </Wrapper>
  );
}

const Wrapper = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 92px);
  justify-content: center;
  align-content: start;
  align-items: start;
  gap: var(--space-12, 12px);
  align-self: stretch;
  margin: 12px -68px;
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  scrollbar-gutter: stable;
`;

const Message = styled.div`
  display: flex;
  align-self: stretch;
  flex: 1;
  min-height: 0;
  margin: 12px -68px;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  color: var(--gray-600, #8e8889);
  font-size: var(--typo-body-medium, 16px);
  font-weight: 600;
`;

const RetryButton = styled.button`
  padding: 4px 8px;
  border: none;
  background: none;
  color: inherit;
  font: inherit;
  text-decoration: underline;
  cursor: pointer;

  &:disabled {
    cursor: default;
    text-decoration: none;
  }
`;
