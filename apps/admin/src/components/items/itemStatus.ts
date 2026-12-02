import type { ItemStatus } from "@/src/api/Item/type";

export type ItemStatusFilter = "ALL" | ItemStatus;

export const ITEM_STATUS_LABEL: Record<ItemStatus, string> = {
  GACHA: "뽑기 아이템",
  COMBINATION: "조합 아이템",
};

export const ITEM_STATUS_FILTER_LABEL: Record<ItemStatusFilter, string> = {
  ALL: "전체",
  ...ITEM_STATUS_LABEL,
};

export const ITEM_STATUS_FILTERS = Object.keys(
  ITEM_STATUS_FILTER_LABEL,
) as ItemStatusFilter[];
