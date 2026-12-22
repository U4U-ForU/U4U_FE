"use client";

import ResultItem from "@/src/components/recipes/modify/main/result/ResultItem";
import { Global, css } from "@emotion/react";
import { redirect, useParams, useRouter } from "next/navigation";
import styled from "@emotion/styled";
import Inventory from "@/src/components/recipes/modify/inventory/Inventory";
import InfoLine from "@/src/components/recipes/modify/main/InfoLine";
import Inputs from "@/src/components/recipes/modify/main/input/Inputs";
import Buttons from "@/src/components/recipes/modify/main/Buttons";
import type { Recipe } from "@/src/components/recipes/recipe";
import useGetRecipe, {
  getRecipeErrorMessage,
  isRecipeGoneError,
} from "@/src/hooks/recipe/useGetRecipe";
import {
  isFilled,
  useRecipeSlots,
} from "@/src/components/recipes/modify/shared/useRecipeSlots";
import useUpdateRecipe, {
  getUpdateRecipeErrorMessage,
} from "@/src/hooks/recipe/useUpdateRecipe";
import CheckModal from "@/src/components/submit/modal/CheckModal";
import ResultModal from "@/src/components/submit/modal/ResultModal";
import { useState } from "react";

export default function Page() {
  const { id } = useParams<{ id: string }>();
  const {
    data: recipe,
    isPending,
    isFetching,
    error,
    refetch,
  } = useGetRecipe(id);

  if (isPending) return <Message>불러오는 중이에요</Message>;

  if (isRecipeGoneError(error)) redirect("/recipes");

  if (!recipe) {
    return (
      <Message role="alert">
        {getRecipeErrorMessage(error)}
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

  return <RecipeEditor recipe={recipe} />;
}

function RecipeEditor({ recipe }: { recipe: Recipe }) {
  const router = useRouter();
  const updateRecipe = useUpdateRecipe();
  const [isCheckOpen, setIsCheckOpen] = useState(false);
  const [isDoneOpen, setIsDoneOpen] = useState(false);

  const {
    result,
    slots,
    usedItemIds,
    isChanged,
    resultHighlight,
    slotHighlights,
    canSubmit,
    pickTarget,
    setOver,
    addItem,
    setResultItem,
    removeResult,
    setItemAt,
    removeItem,
  } = useRecipeSlots(recipe.result, recipe.ingredients);

  const submit = () => {
    const resultItemId = result?.itemId;
    const materialItemIds = slots.map((item) => item?.itemId);

    if (resultItemId === undefined || !isFilled(materialItemIds)) return;

    updateRecipe.mutate(
      { recipeId: recipe.id, resultItemId, materialItemIds },
      {
        onSuccess: () => {
          setIsCheckOpen(false);
          setIsDoneOpen(true);
        },
      },
    );
  };

  const closeCheck = () => {
    updateRecipe.reset();
    setIsCheckOpen(false);
  };

  return (
    <>
      <Global styles={fixedViewport} />
      <Wrapper>
        <Main>
          <ResultItem
            result={result}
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
              canSubmit={canSubmit && isChanged}
              onCancel={() => router.push("/recipes")}
              onConfirm={() => setIsCheckOpen(true)}
            />
            <Info>오른쪽에서 재료를 선택하거나 드래그하여 배치</Info>
          </Bottom>
        </Main>
        <Inventory usedItemIds={usedItemIds} onSelect={addItem} />
      </Wrapper>

      {isCheckOpen && !isDoneOpen && (
        <CheckModal
          type="수정"
          target="조합법"
          subText=""
          isPending={updateRecipe.isPending}
          errorMessage={
            updateRecipe.error
              ? getUpdateRecipeErrorMessage(updateRecipe.error)
              : ""
          }
          onCancel={closeCheck}
          onConfirm={submit}
        />
      )}

      {isDoneOpen && (
        <ResultModal type="수정" onConfirm={() => router.push("/recipes")} />
      )}
    </>
  );
}

const Message = styled.div`
  display: flex;
  padding: 80px 0;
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
