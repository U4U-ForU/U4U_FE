"use client";

import { useQuery } from "@tanstack/react-query";
import { createErrorMessage, TOO_MANY_REQUESTS_MESSAGE } from "@u4u/shared";
import { getMyTrades } from "../../api/trade";
import type { TradeSummaryResponseProps } from "../../api/type";
import { toDealRooms } from "./dealRooms";

export const MY_TRADES_QUERY_KEY = ["myTrades"] as const;

export const getMyTradesErrorMessage = createErrorMessage({
  status: {
    429: TOO_MANY_REQUESTS_MESSAGE,
  },
  preferServerMessage: true,
  fallback: "내 거래 목록을 불러올 수 없습니다.",
});

const toMyRooms = (trades: TradeSummaryResponseProps[]) =>
  toDealRooms(trades, "내 글");

export const useMyTrades = () =>
  useQuery({
    queryKey: MY_TRADES_QUERY_KEY,
    queryFn: getMyTrades,
    select: toMyRooms,
  });
