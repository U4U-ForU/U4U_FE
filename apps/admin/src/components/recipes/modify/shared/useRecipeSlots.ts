import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { canBeResult, type SlotItem } from "./dragType";
import type { SlotHighlight } from "./slotStyle";

export const SLOT_COUNT = 3;

const RESULT_ONLY_MESSAGE = "완성 아이템은 조합 아이템만 가능합니다.";

const toKey = (items: (SlotItem | null)[]) =>
  items.map((item) => item?.itemId).join();

export const isFilled = (
  itemIds: (string | undefined)[],
): itemIds is string[] => itemIds.every((itemId) => itemId !== undefined);

export type Target = "result" | number;

export function useRecipeSlots(
  initialResult: SlotItem | null = null,
  initialIngredients: readonly SlotItem[] = [],
  slotCount: number = SLOT_COUNT,
) {
  const incomingSlots = Array.from(
    { length: slotCount },
    (_, index) => initialIngredients[index] ?? null,
  );
  const incomingKey = toKey([initialResult, ...incomingSlots]);

  const [result, setResult] = useState<SlotItem | null>(initialResult);
  const [slots, setSlots] = useState<(SlotItem | null)[]>(incomingSlots);
  const [baseKey, setBaseKey] = useState(incomingKey);
  const [pickedTarget, setPickedTarget] = useState<Target | null>(null);
  const [overTarget, setOverTarget] = useState<Target | null>(null);

  const currentKey = toKey([result, ...slots]);

  if (incomingKey !== baseKey) {
    setBaseKey(incomingKey);

    if (currentKey === baseKey) {
      setResult(initialResult);
      setSlots(incomingSlots);
    }
  }

  useEffect(() => {
    const clear = () => setOverTarget(null);
    window.addEventListener("dragend", clear);
    return () => window.removeEventListener("dragend", clear);
  }, []);

  const isEmptyTarget = (target: Target | null) =>
    target === "result"
      ? result === null
      : typeof target === "number" && slots[target] === null;

  const fillOrder: Target[] = ["result", ...slots.map((_, index) => index)];

  const target: Target | null = isEmptyTarget(pickedTarget)
    ? pickedTarget
    : (fillOrder.find(isEmptyTarget) ?? null);

  const highlightOf = (position: Target): SlotHighlight => {
    if (overTarget !== null) return overTarget === position ? "over" : "none";
    return target === position ? "target" : "none";
  };

  const setOver = useCallback((position: Target, isOver: boolean) => {
    setOverTarget((prev) =>
      isOver ? position : prev === position ? null : prev,
    );
  }, []);

  const setResultItem = useCallback((item: SlotItem) => {
    if (!canBeResult(item)) {
      toast.error(RESULT_ONLY_MESSAGE);
      return;
    }

    setResult(item);
  }, []);

  const removeResult = useCallback(() => setResult(null), []);

  const setItemAt = useCallback((index: number, item: SlotItem) => {
    setSlots((prev) => {
      const next = [...prev];
      next[index] = item;
      return next;
    });
  }, []);

  const removeItem = useCallback((index: number) => {
    setSlots((prev) => {
      const next = [...prev];
      next[index] = null;
      return next;
    });
  }, []);

  const addItem = useCallback(
    (item: SlotItem) => {
      if (target === null) return;

      if (target === "result") {
        if (!canBeResult(item)) {
          toast.error(RESULT_ONLY_MESSAGE);
          return;
        }

        setResult(item);
      } else {
        setItemAt(target, item);
      }

      setPickedTarget(null);
    },
    [target, setItemAt],
  );

  return {
    result,
    slots,
    target,
    usedItemIds: [result, ...slots]
      .map((item) => item?.itemId)
      .filter((itemId): itemId is string => itemId !== undefined),
    canSubmit: result !== null && slots.every((item) => item !== null),
    isChanged: currentKey !== baseKey,
    resultHighlight: highlightOf("result"),
    slotHighlights: slots.map((_, index) => highlightOf(index)),
    pickTarget: setPickedTarget,
    setOver,
    addItem,
    setResultItem,
    removeResult,
    setItemAt,
    removeItem,
  };
}
