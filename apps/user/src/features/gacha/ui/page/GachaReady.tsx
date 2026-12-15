"use client";

import styled from "@emotion/styled";
import Image from "next/image";
import Header from "@/src/shared/ui/Header";
import { Button } from "@u4u/ui";
import { useCurrency } from "@/src/entities/user/model/useCurrency";
import type { GachaDrawCount } from "@/src/features/gacha/model/types";
import { useBackTo } from "@u4u/shared";

interface GachaReadyProps {
  errorMessage?: string;
  onDraw: (drawCount: GachaDrawCount) => void;
}

export default function GachaReady({
  errorMessage,
  onDraw,
}: GachaReadyProps) {
  const goBack = useBackTo("/main");
  const currency = useCurrency();

  return (
    <Wrapper>
      <Header title="뽑기" onBackPress={goBack} />
      <GachaImage src="/img/Gacha/Gacha.svg" width={320} height={442} alt="" />
      <Bottom>
        <Buttons>
          <Button
            text="별 20개로 10회 뽑기"
            fontColor="white"
            backgroundColor="#FFD0D0"
            fontBorderColor="#A75959"
            borderColor="#DFAFAF"
            boxShadow={false}
            onClick={() => onDraw(10)}
          />
          <Button
            text="별 2개로 1회 뽑기"
            fontColor="#A75959"
            backgroundColor="white"
            borderColor="#DFAFAF"
            boxShadow={false}
            onClick={() => onDraw(1)}
          />
        </Buttons>
        {errorMessage ? (
          <ErrorText role="alert">{errorMessage}</ErrorText>
        ) : (
          <CurrentStar>현재 별 보유 : {currency}</CurrentStar>
        )}
      </Bottom>
    </Wrapper>
  );
}

const Bottom = styled.div`
  margin-top: 44px;
  display: flex;
  gap: 8px;
  flex-direction: column;
  width: 100%;
  padding: 0 20px;
`;

const Buttons = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  gap: 12px;
  && > button {
    width: 100%;
  }
`;

const ErrorText = styled.div`
  color: var(--color-red-600, #f03e3e);
  text-align: center;
  font-family: Pretendard;
  font-size: var(--typo-body-small, 14px);
  font-weight: 500;
  line-height: 150%;
`;

const CurrentStar = styled.div`
  color: var(--gray-500, #b3aeaf);
  text-align: center;
  font-family: Pretendard;
  font-size: var(--typo-body-small, 14px);
  font-style: normal;
  font-weight: 400;
  line-height: 150%; /* 21px */
`;

const Wrapper = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  margin-bottom: calc(20px + env(safe-area-inset-bottom));
`;

const GachaImage = styled(Image)`
  margin-top: 32px;
  width: 100%;
  max-width: 320px;
  height: auto;
`;
