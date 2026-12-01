import { api } from "@/src/shared/api";
import type {
  InventoryItemDetailResponse,
  InventoryItemProps,
  InventoryItemResponse,
  InventoryItemsProps,
} from "./type";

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

export const getInventoryItem = async ({ itemId }: InventoryItemProps) => {
  const response = await api.get<InventoryItemDetailResponse>(
    `/api/items/me/${itemId}`,
  );

  return response.data;
};
