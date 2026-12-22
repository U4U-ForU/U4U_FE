import { useCallback, useEffect, useState } from "react";
import type { SlotItem } from "./dragType";
import type { SlotHighlight } from "./slotStyle";

export const SLOT_COUNT = 3;

export const isFilled = (
  itemIds: (string | undefined)[],
): itemIds is string[] => itemIds.every((itemId) => itemId !== undefined);

export type Target = "result" | number;

export function useRecipeSlots(
  initialResult: SlotItem | null = null,
  initialIngredients: readonly SlotItem[] = [],
  slotCount: number = SLOT_COUNT,
) {
  const [result, setResult] = useState<SlotItem | null>(initialResult);
  const [slots, setSlots] = useState<(SlotItem | null)[]>(() =>
    Array.from(
      { length: slotCount },
      (_, index) => initialIngredients[index] ?? null,
    ),
  );
  const [pickedTarget, setPickedTarget] = useState<Target | null>(null);
  const [overTarget, setOverTarget] = useState<Target | null>(null);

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

  const setResultItem = useCallback((item: SlotItem) => setResult(item), []);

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
      if (target === "result") setResultItem(item);
      else setItemAt(target, item);
      setPickedTarget(null);
    },
    [target, setResultItem, setItemAt],
  );

  return {
    result,
    slots,
    usedItemIds: [result, ...slots]
      .map((item) => item?.itemId)
      .filter((itemId): itemId is string => itemId !== undefined),
    canSubmit: result !== null && slots.every((item) => item !== null),
    isChanged:
      result?.itemId !== initialResult?.itemId ||
      slots.some(
        (item, index) => item?.itemId !== initialIngredients[index]?.itemId,
      ),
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
