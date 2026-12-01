export type InventorySort =
  "APPROVED_AT_DESC" | "QUANTITY_DESC" | "QUANTITY_ASC";

export interface InventoryItemResponse {
  itemId: string;
  name: string;
  imageUrl: string;
  quantity: number;
  reservedQuantity: number;
  availableQuantity: number;
}

export interface InventoryItemDetailResponse extends InventoryItemResponse {
  description: string;
  approvedAt: string;
  creatorLoginId: string;
}

export interface InventoryItemsProps {
  sort?: InventorySort;
  keyword?: string;
}

export interface InventoryItemProps {
  itemId: string;
}
