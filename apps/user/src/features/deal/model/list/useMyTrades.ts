"use client";

import { useQuery } from "@tanstack/react-query";
import { createErrorMessage, TOO_MANY_REQUESTS_MESSAGE } from "@u4u/shared";
import { getMyTrades } from "../../api/trade";
import type { TradeSummaryResponseProps } from "../../api/type";
import type { DealRoom } from "./types";

export const MY_TRADES_QUERY_KEY = ["myTrades"] as const;

export const getMyTradesErrorMessage = createErrorMessage({
  status: {
    429: TOO_MANY_REQUESTS_MESSAGE,
  },
  preferServerMessage: true,
  fallback: "내 거래 목록을 불러오지 못했습니다.",
});

const toDealRooms = (trades: TradeSummaryResponseProps[]): DealRoom[] =>
  trades.map((trade) => ({
    id: trade.tradeId,
    name: trade.title,
    itemCount: trade.items.reduce((total, item) => total + item.quantity, 0),
    commentCount: trade.commentCount,
    nickname: trade.authorNickname,
    status: "내 글",
  }));

export const useMyTrades = () =>
  useQuery({
    queryKey: MY_TRADES_QUERY_KEY,
    queryFn: getMyTrades,
    select: toDealRooms,
  });
