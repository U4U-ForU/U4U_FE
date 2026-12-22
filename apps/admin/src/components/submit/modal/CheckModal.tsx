import styled from "@emotion/styled";
import SubText from "./modalItem/SubText";
import SelectBox from "../shared/SelectBox";
import { TYPE_COLORS } from "../shared/SelectBox";
import { useId } from "react";
import { useDialogFocus } from "../shared/useDialogFocus";

export type CheckType =
  | "거절"
  | "승인"
  | "등록"
  | "삭제"
  | "수정"
  | "추가";

interface CheckModalProps {
  type: CheckType;
  target?: "아이템" | "조합법";
  subText?: string;
  isPending?: boolean;
  errorMessage?: string;
  onCancel: () => void;
  onConfirm: () => void;
  onClick?: () => void;
}

export default function CheckModal({
  type,
  target = "아이템",
  subText,
  isPending = false,
  errorMessage = "",
  onCancel,
  onConfirm,
  onClick,
}: CheckModalProps) {
  const titleId = useId();
  const noticeText = subText ?? `${type} 시 복구가 불가능합니다.`;
  const { ref, handleKeyDown } = useDialogFocus(() => {
    if (!isPending) onCancel();
  });

  return (
    <Backdrop
      onClick={(event) => {
        event.stopPropagation();
        if (!isPending) onCancel();
      }}
    >
      <Wrapper
        ref={ref}
        $compact={!noticeText}
        role="alertdialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        onKeyDown={handleKeyDown}
        onClick={(event) => {
          event.stopPropagation();
          onClick?.();
        }}
      >
        <Top>
          <Title id={titleId} $colors={TYPE_COLORS[type]}>
            정말 이 {target}을
            <br />
            {type}하시겠습니까?
          </Title>
          {noticeText && <SubText text={noticeText} />}
          {errorMessage && <ErrorText>{errorMessage}</ErrorText>}
        </Top>
        <SelectBoxWrapper>
          <SelectBox
            type="취소"
            width={134}
            onClick={onCancel}
            disabled={isPending}
          />
          <SelectBox
            type={type}
            width={134}
            onClick={onConfirm}
            disabled={isPending}
          />
        </SelectBoxWrapper>
      </Wrapper>
    </Backdrop>
  );
}

const ErrorText = styled.p`
  margin: 0;
  color: #e26c7a;
  text-align: center;
  font-family: Pretendard;
  font-size: 14px;
  font-weight: 500;
  line-height: 150%;
`;

const SelectBoxWrapper = styled.div`
  display: flex;
  gap: 12px;
`;

const Backdrop = styled.div`
  position: fixed;
  inset: 0;
  z-index: 110;
  display: flex;
  justify-content: center;
  align-items: center;
  background: rgba(0, 0, 0, 0.4);
`;

const Top = styled.div`
  display: flex;
  gap: 4px;
  flex-direction: column;
`;

const Wrapper = styled.div<{ $compact: boolean }>`
  display: flex;
  width: 320px;
  padding: var(--space-20, 20px);
  flex-direction: column;
  justify-content: space-between;
  gap: 10px;
  border-radius: 12px;
  background: #fff;
  height: ${({ $compact }) => ($compact ? 224 : 252)}px;
`;

const Title = styled.div<{ $colors: { border: string; background: string } }>`
  text-align: center;
  font-family: "Cafe24 Ssurround";
  font-size: 24px;
  font-style: normal;
  font-weight: 700;
  line-height: 150%;

  color: ${({ $colors }) => $colors.border};
`;
