import Item from "./Item";
import styled from "@emotion/styled";
import type { ItemResponse } from "@/src/api/Item/type";

interface ItemListProps {
  items?: ItemResponse[];
  emptyMessage: string;
  isLoading: boolean;
  errorMessage: string;
  isFetching: boolean;
  onRetry: () => void;
  onItemClick: (item: ItemResponse) => void;
}

export default function ItemList({
  items,
  emptyMessage,
  isLoading,
  errorMessage,
  isFetching,
  onRetry,
  onItemClick,
}: ItemListProps) {
  if (isLoading) return <Message>불러오는 중이에요</Message>;

  const errorView = errorMessage && (
    <Message role="alert" $compact={Boolean(items)}>
      {errorMessage}
      <RetryButton type="button" onClick={onRetry} disabled={isFetching}>
        {isFetching ? "다시 불러오는 중" : "다시 시도"}
      </RetryButton>
    </Message>
  );

  if (!items) return errorView;

  return (
    <>
      {errorView}
      {items.length === 0 ? (
        <Message>{emptyMessage}</Message>
      ) : (
        <Wrapper $isFetching={isFetching}>
          {items.map((item) => (
            <Item
              key={item.itemId}
              name={item.name}
              imageUrl={item.imageUrl}
              onClick={() => onItemClick(item)}
            />
          ))}
        </Wrapper>
      )}
    </>
  );
}

const Wrapper = styled.div<{ $isFetching: boolean }>`
  display: grid;
  width: 100%;
  max-width: 1092px;
  margin: 0 auto 36px;
  padding: 0 16px;
  gap: 20px;
  grid-template-columns: repeat(auto-fill, 160px);
  justify-content: space-between;
  opacity: ${({ $isFetching }) => ($isFetching ? 0.5 : 1)};
  transition: opacity 0.2s;
`;

const Message = styled.div<{ $compact?: boolean }>`
  display: flex;
  padding: ${({ $compact }) => ($compact ? "0 0 16px" : "80px 0")};
  flex-direction: column;
  align-items: center;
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
