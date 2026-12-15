import styled from "@emotion/styled";
import type { ReactNode } from "react";

interface SubmitItemListProps {
  children: ReactNode;
  empty?: boolean;
}

export default function SubmitItemList({
  children,
  empty = false,
}: SubmitItemListProps) {
  return <Wrapper $empty={empty}>{children}</Wrapper>;
}

const Wrapper = styled.div<{ $empty: boolean }>`
  display: grid;
  grid-template-columns: repeat(2, 136px);
  justify-items: center;
  gap: 24px;
  padding: var(--space-12, 12px) 6px calc(100px + env(safe-area-inset-bottom));
  margin: 0 var(--space-20, 20px);
  justify-content: center;
  align-items: flex-start;
  align-content: ${({ $empty }) => ($empty ? "center" : "start")};
  border-radius: var(--radius-md, 12px) var(--radius-md, 12px) 0 0;
  background: rgba(255, 255, 255, 0.55);
  flex: 1;
  min-height: 0;
  overflow-y: auto;
`;
