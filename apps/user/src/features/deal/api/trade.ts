import { api } from "@/src/shared/api";
import type { CreateTradeRequestProps, TradeResponseProps } from "./type";

export const createTrade = async ({
  title,
  items,
}: CreateTradeRequestProps) => {
  const response = await api.post<TradeResponseProps>(`/api/trades`, {
    title,
    items,
  });

  return response.data;
};
