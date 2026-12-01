import { api } from "@/src/shared/api";
import type { InventoryItemResponse, InventoryItemsProps } from "./type";

export const getInventoryItems = async ({
  sort,
  keyword,
}: InventoryItemsProps) => {
  const response = await api.get<InventoryItemResponse[]>(`/api/items/me`, {
    params: {
      sort,
      keyword,
    },
  });

  return response.data;
};
