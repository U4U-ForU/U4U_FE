"use client";

import { useQuery } from "@tanstack/react-query";
import { createErrorMessage, TOO_MANY_REQUESTS_MESSAGE } from "@u4u/shared";
import { getMyCommentedTrades } from "../../api/trade";
import type { TradeSummaryResponseProps } from "../../api/type";
import { toDealRooms } from "./dealRooms";

export const MY_COMMENTED_TRADES_QUERY_KEY = ["myCommentedTrades"] as const;

export const getMyCommentedTradesErrorMessage = createErrorMessage({
  status: {
    429: TOO_MANY_REQUESTS_MESSAGE,
  },
  preferServerMessage: true,
  fallback: "제안한 거래 목록을 불러올 수 없습니다.",
});

const toCommentedRooms = (trades: TradeSummaryResponseProps[]) =>
  toDealRooms(trades, "내 댓글");

export const useMyCommentedTrades = () =>
  useQuery({
    queryKey: MY_COMMENTED_TRADES_QUERY_KEY,
    queryFn: getMyCommentedTrades,
    select: toCommentedRooms,
  });
