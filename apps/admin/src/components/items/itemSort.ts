import type { ItemSort } from "@/src/api/Item/type";

export const ITEM_SORT_LABEL: Record<ItemSort, string> = {
  APPROVED_AT_DESC: "최신순",
  APPROVED_AT_ASC: "오래된순",
  NAME_ASC: "가나다순",
};

export const ITEM_SORTS = Object.keys(ITEM_SORT_LABEL) as ItemSort[];
