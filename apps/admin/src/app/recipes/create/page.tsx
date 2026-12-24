"use client";

import ResultItem from "@/src/components/recipes/modify/main/result/ResultItem";
import { Global, css } from "@emotion/react";
import { useRouter } from "next/navigation";
import styled from "@emotion/styled";
import Inventory from "@/src/components/recipes/modify/inventory/Inventory";
import InfoLine from "@/src/components/recipes/modify/main/InfoLine";
import Inputs from "@/src/components/recipes/modify/main/input/Inputs";
import Buttons from "@/src/components/recipes/modify/main/Buttons";
import {
  isFilled,
  useRecipeSlots,
} from "@/src/components/recipes/modify/shared/useRecipeSlots";
import useCreateRecipe, {
  getCreateRecipeErrorMessage,
} from "@/src/hooks/recipe/useCreateRecipe";
import CheckModal from "@/src/components/submit/modal/CheckModal";
import { toast } from "sonner";
import { useState } from "react";

export default function Page() {
  const router = useRouter();
  const createRecipe = useCreateRecipe();
  const [isCheckOpen, setIsCheckOpen] = useState(false);

  const {
    result,
    slots,
    excludedItemIds,
    resultHighlight,
    slotHighlights,
    canSubmit,
    target,
    pickTarget,
    setOver,
    addItem,
    setResultItem,
    removeResult,
    setItemAt,
    removeItem,
  } = useRecipeSlots();

  const submit = () => {
    const resultItemId = result?.itemId;
    const materialItemIds = slots.map((item) => item?.itemId);

    if (resultItemId === undefined || !isFilled(materialItemIds)) return;

    createRecipe.mutate(
      { resultItemId, materialItemIds },
      {
        onSuccess: () => {
          setIsCheckOpen(false);
          toast.success("추가됐습니다!");
          router.push("/recipes");
        },
      },
    );
  };

  const closeCheck = () => {
    createRecipe.reset();
    setIsCheckOpen(false);
  };

  return (
    <>
      <Global styles={fixedViewport} />
      <Wrapper>
        <Main>
          <ResultItem
            result={result}
            emptyName="아이템을 추가해주세요"
            emptyDescription="-"
            highlight={resultHighlight}
            onPick={() => pickTarget("result")}
            onRemove={removeResult}
            onDropItem={setResultItem}
            onOverChange={(isOver) => setOver("result", isOver)}
          />
          <InfoLine />
          <Inputs
            slots={slots}
            highlights={slotHighlights}
            onPick={pickTarget}
            onRemove={removeItem}
            onDropItem={setItemAt}
            onOverChange={setOver}
          />
          <Bottom>
            <Buttons
              canSubmit={canSubmit}
              onCancel={() => router.push("/recipes")}
              onConfirm={() => setIsCheckOpen(true)}
            />
            <Info>오른쪽에서 재료를 선택하거나 드래그하여 배치</Info>
          </Bottom>
        </Main>
        <Inventory
          excludedItemIds={excludedItemIds}
          status={target === "result" ? "COMBINATION" : undefined}
          onSelect={addItem}
        />
      </Wrapper>

      {isCheckOpen && (
        <CheckModal
          type="추가"
          target="조합법"
          subText=""
          isPending={createRecipe.isPending}
          errorMessage={
            createRecipe.error
              ? getCreateRecipeErrorMessage(createRecipe.error)
              : ""
          }
          onCancel={closeCheck}
          onConfirm={submit}
        />
      )}
    </>
  );
}

const Bottom = styled.div`
  display: flex;
  gap: 8px;
  flex-direction: column;
`;

const Info = styled.div`
  color: var(--gray-600, #8e8889);
  text-align: center;

  /* body/body-small */
  font-family: Pretendard;
  font-size: var(--typo-body-small, 14px);
  font-style: normal;
  font-weight: 400;
  line-height: 150%; /* 21px */
`;

const fixedViewport = css`
  body {
    height: 100dvh;
    overflow: hidden;
  }
`;

const Wrapper = styled.div`
  display: flex;
  flex: 1;
  min-height: 0;
`;

const Main = styled.div`
  display: flex;
  flex: 1;
  min-width: 0;
  min-height: 0;
  flex-direction: column;
  overflow-y: auto;
  gap: 48px;
  padding: clamp(12px, 2vh, 24px) 0 clamp(28px, 6vh, 72px);
  align-items: center;
  justify-content: center;
  justify-content: safe center;
`;
