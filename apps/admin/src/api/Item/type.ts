export type ItemStatus = "GACHA" | "COMBINATION";

export type ItemSort = "APPROVED_AT_DESC" | "APPROVED_AT_ASC" | "NAME_ASC";

export interface ItemResponse {
  itemId: string;
  name: string;
  imageUrl: string;
  status: ItemStatus;
  creatorLoginId: string;
  approvedAt: string;
}

export interface ItemDetailResponse extends ItemResponse {
  description: string;
}

export interface GetItemsParams {
  status?: ItemStatus;
  sort?: ItemSort;
  keyword?: string;
}
