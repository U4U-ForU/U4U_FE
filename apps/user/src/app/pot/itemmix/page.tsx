"use client";

import { useMemo, useState } from "react";
import { Global, css } from "@emotion/react";
import styled from "@emotion/styled";
import Header from "@/src/shared/ui/Header";
import ItemInputList from "@/src/features/itemmix/ui/itemInputList";
import { Button } from "@u4u/ui";
import ItemPickerSheet from "@/src/entities/item/ui/ItemPickerSheet";
import ListError from "@/src/shared/ui/ListError";
import { toPickerItems } from "@/src/features/inventory/model/pickerItems";
import {
  getInventoryErrorMessage,
  useInventory,
} from "@/src/features/inventory/model/useInventory";
import { useItemSlots } from "@/src/features/pot/model/useItemSlots";
import {
  getMixErrorMessage,
  useMix,
} from "@/src/features/itemmix/model/useMix";
import MixModal from "@/src/features/itemmix/ui/modal/MixModal";
import PotResultModal from "@/src/features/pot/ui/modal/PotResultModal";
import Page from "@/src/shared/ui/PageFrame";
import ConfirmModal from "@/src/shared/ui/modal/Modal";
import { useRouter } from "next/navigation";

export default function Itemmix() {
  const router = useRouter();

  const {
    slots,
    selectedItems,
    isFull: canMix,
    isPickerOpen,
    openPicker,
    closePicker,
    fillSlot,
    clearSlot,
    clearAllSlots,
  } = useItemSlots(4);

  const inventory = useInventory();
  const mix = useMix();

  const pickerItems = useMemo(
    () => (inventory.data ? toPickerItems(inventory.data) : []),
    [inventory.data],
  );
  const [mixStep, setMixStep] = useState<"idle" | "mixing" | "success">("idle");
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const resetMixStep = () => setMixStep("idle");

  const closeConfirm = () => {
    mix.reset();
    setIsConfirmOpen(false);
  };

  const confirmMix = () => {
    mix.mutate(
      { materialItemIds: selectedItems.map((item) => String(item.id)) },
      {
        onSuccess: () => {
          setIsConfirmOpen(false);
          setMixStep("mixing");
        },
      },
    );
  };

  return (
    <Page>
      <Global styles={inventoryBackground} />
      <Header title="아이템 섞기" onBackPress={() => router.push("/pot")} />
      <ItemInputList
        slots={slots}
        onSlotClick={openPicker}
        onRemove={clearSlot}
      />
      <MixButton
        text="섞기"
        borderColor={canMix ? "#DFAFAF" : "white"}
        fontBorderColor={canMix ? "#A75959" : "none"}
        backgroundColor={canMix ? "#FFD0D0" : "#E0DDDD"}
        fontColor={canMix ? "white" : "#B3AEAF"}
        boxShadow={false}
        disabled={!canMix}
        onClick={() => setIsConfirmOpen(true)}
      />
      <ItemPickerSheet
        isOpen={isPickerOpen}
        onClose={closePicker}
        onSelect={fillSlot}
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
        title={"아이템을 정말\n섞으시겠어요?"}
        text="섞기 시작하면 넣은 아이템은"
        text2="되돌릴 수 없습니다."
        confirmText="섞기"
        confirmDisabled={mix.isPending}
        errorMessage={mix.error ? getMixErrorMessage(mix.error) : ""}
        onCancel={closeConfirm}
        onConfirm={confirmMix}
      />

      <MixModal
        isOpen={mixStep === "mixing"}
        onDone={() => {
          clearAllSlots();
          setMixStep("success");
        }}
      />
      <PotResultModal
        isOpen={mixStep === "success"}
        title="아이템 생성 완료!"
        text={"인벤토리를\n확인해보세요"}
        item={mix.data?.resultItem}
        onDone={resetMixStep}
      />
    </Page>
  );
}

const inventoryBackground = css`
  .app-background {
    background-image: url("/img/background/50.png");
  }
`;

const MixButton = styled(Button)`
  margin-top: auto;
  align-self: center;

  &:disabled {
    opacity: 1;
  }
`;
