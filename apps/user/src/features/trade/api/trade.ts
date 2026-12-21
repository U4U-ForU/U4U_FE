import { api } from "@/src/shared/api";
import type {
  AcceptTradeCommentRequestProps,
  AcceptTradeCommentResponseProps,
  CreateTradeCommentRequestProps,
  CreateTradeRequestProps,
  DeleteTradeCommentRequestProps,
  DeleteTradeResponseProps,
  TradeCommentResponseProps,
  TradeResponseProps,
  TradeSummaryResponseProps,
  UpdateTradeTitleRequestProps,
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

export const getTrades = async () => {
  const response = await api.get<TradeSummaryResponseProps[]>(`/api/trades`);

  return response.data;
};

export const getTrade = async (tradeId: string) => {
  const response = await api.get<TradeResponseProps>(
    `/api/trades/${tradeId}`,
  );

  return response.data;
};

export const getMyTrades = async () => {
  const response = await api.get<TradeSummaryResponseProps[]>(
    `/api/trades/me`,
  );

  return response.data;
};

export const getMyCommentedTrades = async () => {
  const response = await api.get<TradeSummaryResponseProps[]>(
    `/api/trades/me/comments`,
  );

  return response.data;
};

export const deleteTrade = async (tradeId: string) => {
  const response = await api.delete<DeleteTradeResponseProps>(
    `/api/trades/${tradeId}`,
  );

  return response.data;
};

export const updateTradeTitle = async ({
  tradeId,
  title,
}: UpdateTradeTitleRequestProps) => {
  const response = await api.patch<TradeResponseProps>(
    `/api/trades/${tradeId}/title`,
    { title },
  );

  return response.data;
};

export const createTradeComment = async ({
  tradeId,
  items,
}: CreateTradeCommentRequestProps) => {
  const response = await api.post<TradeCommentResponseProps>(
    `/api/trades/${tradeId}/comments`,
    { items },
  );

  return response.data;
};

export const deleteTradeComment = async ({
  tradeId,
  commentId,
}: DeleteTradeCommentRequestProps) => {
  const response = await api.delete<TradeCommentResponseProps>(
    `/api/trades/${tradeId}/comments/${commentId}`,
  );

  return response.data;
};

export const acceptTradeComment = async ({
  tradeId,
  commentId,
}: AcceptTradeCommentRequestProps) => {
  const response = await api.patch<AcceptTradeCommentResponseProps>(
    `/api/trades/${tradeId}/comments/${commentId}/accept`,
  );

  return response.data;
};
