import type { ItemStatus } from "@/src/api/Item/type";

export const ITEM_DRAG_TYPE = "application/x-u4u-item";

export interface SlotItem {
  itemId?: string;
  name: string;
  imageUrl?: string;
  description?: string;
  status?: ItemStatus;
}

export const canBeResult = (item: SlotItem) => item.status !== "GACHA";

export const readDraggedItem = (raw: string): SlotItem | null => {
  try {
    const parsed: unknown = JSON.parse(raw);

    if (
      typeof parsed === "object" &&
      parsed !== null &&
      typeof (parsed as SlotItem).name === "string"
    ) {
      return parsed as SlotItem;
    }
  } catch {
    return null;
  }

  return null;
};
