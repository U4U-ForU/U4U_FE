export interface ItemDetailResponse {
  itemId: string;
  name: string;
  imageUrl: string;
  quantity: number;
  reservedQuantity: number;
  availableQuantity: number;
  description: string;
  approvedAt: string;
  creatorLoginId: string;
}
