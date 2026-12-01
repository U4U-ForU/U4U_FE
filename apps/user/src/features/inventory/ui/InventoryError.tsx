import styled from "@emotion/styled";

interface InventoryErrorProps {
  message: string;
  isRetrying: boolean;
  onRetry: () => void;
}

export default function InventoryError({
  message,
  isRetrying,
  onRetry,
}: InventoryErrorProps) {
  return (
    <Wrapper role="alert">
      <Message>{message}</Message>
      <RetryButton type="button" onClick={onRetry} disabled={isRetrying}>
        {isRetrying ? "다시 불러오는 중" : "다시 시도"}
      </RetryButton>
    </Wrapper>
  );
}

const Wrapper = styled.div`
  position: fixed;
  inset: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 8px;
  pointer-events: none;
`;

const Message = styled.p`
  margin: 0;
  color: var(--color-gray-600, #868e96);
  text-align: center;
  white-space: pre-line;
  font-family: Pretendard;
  font-size: var(--typo-body-medium, 16px);
  font-style: normal;
  font-weight: 400;
  line-height: 150%;
`;

const RetryButton = styled.button`
  padding: 4px 8px;
  border: none;
  background: none;
  color: var(--color-gray-600, #868e96);
  font-family: Pretendard;
  font-size: var(--typo-body-small, 14px);
  font-weight: 600;
  line-height: 150%;
  text-decoration: underline;
  cursor: pointer;
  pointer-events: auto;

  &:disabled {
    cursor: default;
    text-decoration: none;
  }
`;
