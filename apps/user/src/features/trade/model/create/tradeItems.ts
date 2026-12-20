import type { InventoryItem } from "@/src/entities/item/model/types";
import type { TradeItemRequestProps } from "../../api/type";

export const toTradeItems = (
  items: InventoryItem[],
): TradeItemRequestProps[] => {
  const quantityById = new Map<string, number>();

  items.forEach((item) => {
    const itemId = String(item.id);

    quantityById.set(itemId, (quantityById.get(itemId) ?? 0) + 1);
  });

  return [...quantityById].map(([itemId, quantity]) => ({ itemId, quantity }));
};
