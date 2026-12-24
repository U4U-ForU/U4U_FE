"use client";

import styled from "@emotion/styled";
import Header from "@/src/shared/ui/Header";
import { Button } from "@u4u/ui";
import ItemPickerSheet from "@/src/entities/item/ui/ItemPickerSheet";
import { toPickerItems } from "@/src/features/inventory/model/pickerItems";
import {
  getInventoryErrorMessage,
  useInventory,
} from "@/src/features/inventory/model/useInventory";
import ItemSlots from "@/src/features/pot/ui/ItemSlots";
import ItemImage from "@/src/shared/ui/ItemImage";
import {
  SLOT_COUNT,
  useItemSlots,
} from "@/src/features/pot/model/useItemSlots";
import PageFrame from "@/src/shared/ui/PageFrame";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useMemo, useState } from "react";
import ConfirmModal from "@/src/shared/ui/modal/Modal";
import ResultModal from "@/src/shared/ui/modal/ResultModal";
import {
  getRecipeErrorMessage,
  useRecipe,
} from "@/src/features/pot/model/useRecipe";
import {
  getRecombineErrorMessage,
  useRecombine,
} from "@/src/features/pot/model/useRecombine";
import ListError from "@/src/shared/ui/ListError";
import type { InventoryItem } from "@/src/entities/item/model/types";

const MISSING_RECIPE_MESSAGE = "조합법 정보를 찾을 수 없습니다.";
const CHANGED_RECIPE_MESSAGE = "조합법이 바뀌었어요. 재료를 다시 넣어주세요.";

export default function Itemmix() {
  return (
    <Suspense>
      <Recombine />
    </Suspense>
  );
}

function Recombine() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const recipeId = searchParams.get("recipe");
  const recipe = useRecipe(recipeId);
  const isMissingRecipe = recipeId === null;
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [isCompleteOpen, setIsCompleteOpen] = useState(false);
  const [isRecipeChanged, setIsRecipeChanged] = useState(false);
  const inventory = useInventory();
  const recombine = useRecombine();

  const errorMessage = isMissingRecipe
    ? MISSING_RECIPE_MESSAGE
    : recipe.error
      ? getRecipeErrorMessage(recipe.error)
      : isRecipeChanged
        ? CHANGED_RECIPE_MESSAGE
        : "";

  const materials = recipe.data?.materials;

  const materialIds = useMemo(
    () => materials?.map((material) => material.itemId),
    [materials],
  );

  const {
    slots,
    selectedItems,
    isFull,
    isPickerOpen,
    openPicker,
    closePicker,
    fillSlot,
    clearSlot,
    clearAllSlots,
  } = useItemSlots(SLOT_COUNT, materialIds);

  const pickerItems = useMemo(() => {
    const items = inventory.data ? toPickerItems(inventory.data) : [];

    if (!materialIds) return items;

    const openIds = new Set(
      materialIds.filter((_, index) => slots[index] === null),
    );

    return items.filter((item) => openIds.has(String(item.id)));
  }, [inventory.data, materialIds, slots]);

  const materialKey = materialIds?.join();
  const [lastMaterialKey, setLastMaterialKey] = useState(materialKey);

  if (materialKey !== undefined && materialKey !== lastMaterialKey) {
    setLastMaterialKey(materialKey);

    if (selectedItems.length > 0) {
      clearAllSlots();
      setIsConfirmOpen(false);
      setIsRecipeChanged(true);
    }
  }

  const putItem = (item: InventoryItem) => {
    recombine.reset();
    setIsRecipeChanged(false);
    fillSlot(item);
  };

  const closeConfirm = () => {
    recombine.reset();
    setIsConfirmOpen(false);
  };

  const confirmRecombine = () => {
    if (recipeId === null) return;

    recombine.mutate(
      { recipeId },
      {
        onSuccess: () => {
          setIsConfirmOpen(false);
          clearAllSlots();
          setIsCompleteOpen(true);
        },
      },
    );
  };

  const canRecombine = isFull && recipe.data !== undefined;

  return (
    <Page>
      <Header
        title="아이템 재조합"
        onBackPress={() => router.push("/pot/recipechoice")}
      />

      <ItemSlots
        slots={slots}
        hints={materials}
        onSlotClick={openPicker}
        onRemove={clearSlot}
      />

      <Result>
        <ItemImage
          imageUrl={recipe.data?.result.imageUrl}
          size={285}
          alt={recipe.data?.result.name ?? ""}
        />
        <ItemName>{recipe.data?.result.name ?? ""}</ItemName>
      </Result>

      {errorMessage && (
        <ListError
          message={errorMessage}
          isRetrying={recipe.isFetching}
          onRetry={recipe.error ? () => recipe.refetch() : undefined}
          inline
        />
      )}

      <ButtonWrapper>
        <RecombineButton
          text="재조합하기"
          borderColor={canRecombine ? "#DFAFAF" : "white"}
          fontBorderColor={canRecombine ? "#A75959" : "none"}
          backgroundColor={canRecombine ? "#FFD0D0" : "#E0DDDD"}
          fontColor={canRecombine ? "white" : "#B3AEAF"}
          boxShadow={false}
          disabled={!canRecombine}
          onClick={() => setIsConfirmOpen(true)}
        />
        <Button
          text="조합법 변경"
          fontBorderColor="none"
          borderColor="#DFAFAF"
          backgroundColor="white"
          fontColor="#A75959"
          boxShadow={false}
          onClick={() => router.push("/pot/recipechoice")}
        />
      </ButtonWrapper>

      <ItemPickerSheet
        isOpen={isPickerOpen}
        onClose={closePicker}
        onSelect={putItem}
        selectedItems={selectedItems}
        items={pickerItems}
        errorView={
          inventory.error && (
            <ListError
              message={getInventoryErrorMessage(inventory.error)}
              isRetrying={inventory.isFetching}
              onRetry={() => inventory.refetch()}
              inline
            />
          )
        }
      />

      <ConfirmModal
        isOpen={isConfirmOpen}
        type="confirm"
        title={"재조합을 정말\n하시겠어요?"}
        text="재조합 시 넣은 재료는 사라지며,"
        text2="조합된 아이템이 인벤토리에 지급됩니다."
        confirmText="재조합"
        confirmDisabled={recombine.isPending}
        errorMessage={
          recombine.error ? getRecombineErrorMessage(recombine.error) : ""
        }
        onCancel={closeConfirm}
        onConfirm={confirmRecombine}
      />

      <ResultModal
        isOpen={isCompleteOpen}
        title="재조합 완료!"
        text="인벤토리를 확인해보세요"
        onDone={() => router.push("/pot/recipechoice")}
      />
    </Page>
  );
}

const Result = styled.div``;

const ItemName = styled.div`
  color: var(--brown-b3, #6f5e4c);
  text-align: center;
  font-family: "Cafe24 Ssurround";
  font-size: 16px;
  font-style: normal;
  font-weight: 700;
  line-height: 150%; /* 24px */
  margin-top: 4px;
`;

const RecombineButton = styled(Button)`
  &:disabled {
    opacity: 1;
  }
`;

const ButtonWrapper = styled.div`
  display: flex;
  align-self: stretch;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  margin-top: 32px;
`;

const Page = styled(PageFrame)`
  align-items: center;
  justify-content: space-between;
`;
