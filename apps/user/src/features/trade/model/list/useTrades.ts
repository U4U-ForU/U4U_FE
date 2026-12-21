"use client";

import { useQuery } from "@tanstack/react-query";
import { createErrorMessage, TOO_MANY_REQUESTS_MESSAGE } from "@u4u/shared";
import { getTrades } from "../../api/trade";
import type { TradeSummaryResponseProps } from "../../api/type";
import { toDealRooms } from "./dealRooms";

export const TRADES_QUERY_KEY = ["trades"] as const;

export const getTradesErrorMessage = createErrorMessage({
  status: {
    429: TOO_MANY_REQUESTS_MESSAGE,
  },
  preferServerMessage: true,
  fallback: "거래 목록을 불러올 수 없습니다.",
});

const toAllRooms = (trades: TradeSummaryResponseProps[]) =>
  toDealRooms(trades, "다른 글");

export const useTrades = () =>
  useQuery({
    queryKey: TRADES_QUERY_KEY,
    queryFn: getTrades,
    select: toAllRooms,
  });
