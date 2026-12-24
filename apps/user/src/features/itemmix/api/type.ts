import type { InventoryItemResponse } from "@/src/features/inventory/api/type";

export interface MixRequestProps {
  materialItemIds: string[];
}

export interface MixResponseProps {
  resultItem: InventoryItemResponse;
  changedItems: InventoryItemResponse[];
}
