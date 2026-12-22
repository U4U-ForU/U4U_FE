"use client";

import styled from "@emotion/styled";
import { useId } from "react";
import SelectBox, { TYPE_COLORS } from "../shared/SelectBox";
import { useDialogFocus } from "../shared/useDialogFocus";
import type { CheckType } from "./CheckModal";

const RESULT_TEXT: Record<CheckType, string> = {
  승인: "아이템이\n승인됐습니다",
  거절: "아이템이\n거절됐습니다",
  등록: "조합 아이템으로\n등록됐습니다",
  삭제: "삭제됐습니다",
  수정: "수정됐습니다",
  추가: "추가됐습니다",
};

const CONFIRM_LABEL: Record<CheckType, keyof typeof TYPE_COLORS> = {
  승인: "확인",
  거절: "확인",
  등록: "조합법 관리",
  삭제: "확인",
  수정: "확인",
  추가: "확인",
};

interface ResultModalProps {
  type: CheckType;
  onConfirm: () => void;
  onDismiss?: () => void;
}

export default function ResultModal({
  type,
  onConfirm,
  onDismiss,
}: ResultModalProps) {
  const titleId = useId();
  const dismiss = onDismiss ?? onConfirm;
  const { ref, handleKeyDown } = useDialogFocus(dismiss);

  return (
    <Backdrop
      onClick={(event) => {
        event.stopPropagation();
        dismiss();
      }}
    >
      <Wrapper
        ref={ref}
        role="alertdialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        onKeyDown={handleKeyDown}
        onClick={(event) => event.stopPropagation()}
      >
        <Title id={titleId} $colors={TYPE_COLORS[type]}>
          {RESULT_TEXT[type]}
        </Title>
        <SelectBox type={CONFIRM_LABEL[type]} width={280} onClick={onConfirm} />
      </Wrapper>
    </Backdrop>
  );
}

const Backdrop = styled.div`
  position: fixed;
  inset: 0;
  z-index: 110;
  display: flex;
  justify-content: center;
  align-items: center;
  background: rgba(0, 0, 0, 0.4);
`;

const Wrapper = styled.div`
  display: flex;
  width: 320px;
  padding: var(--space-20, 20px);
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 24px;
  border-radius: 12px;
  background: #fff;
`;

const Title = styled.div<{ $colors: { border: string; background: string } }>`
  margin: 0;
  text-align: center;
  white-space: pre-line;
  font-family: "Cafe24 Ssurround";
  font-size: 24px;
  font-style: normal;
  font-weight: 700;
  line-height: 150%;

  color: ${({ $colors }) => $colors.border};
`;
