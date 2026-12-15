import { api } from "@/src/shared/api";
import type { ItemDetailResponse } from "./type";

export const getItemDetail = async (itemId: string) => {
  const response = await api.get<ItemDetailResponse>(`/api/items/me/${itemId}`);

  return response.data;
};
