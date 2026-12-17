import { api } from "@/src/shared/api";
import type {
  CreateTradeRequestProps,
  TradeResponseProps,
  TradeSummaryResponseProps,
} from "./type";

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

export const getMyTrades = async () => {
  const response = await api.get<TradeSummaryResponseProps[]>(
    `/api/trades/me`,
  );

  return response.data;
};
