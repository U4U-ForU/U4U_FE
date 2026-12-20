import type { InventoryItem } from "@/src/entities/item/model/types";
import type { InventoryItemResponse } from "../api/type";

export const toPickerItems = (
  items: InventoryItemResponse[],
): InventoryItem[] =>
  items.map((item) => ({
    id: item.itemId,
    name: item.name,
    count: item.availableQuantity,
    imageUrl: item.imageUrl,
  }));
