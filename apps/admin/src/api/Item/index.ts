import { api } from "@/src/shared/api";
import type { GetItemsParams, ItemDetailResponse, ItemResponse } from "./type";

export const getItemsApi = async ({
  status,
  sort,
  keyword,
}: GetItemsParams = {}) => {
  const response = await api.get<ItemResponse[]>("/api/admin/items", {
    params: { status, sort, keyword },
  });

  return response.data;
};

export const getItemDetailApi = async (itemId: string) => {
  const response = await api.get<ItemDetailResponse>(
    `/api/admin/items/${itemId}`,
  );

  return response.data;
};
