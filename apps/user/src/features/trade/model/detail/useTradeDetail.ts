"use client";

import { skipToken, useQuery } from "@tanstack/react-query";
import { createErrorMessage, TOO_MANY_REQUESTS_MESSAGE } from "@u4u/shared";
import { getTrade } from "../../api/trade";

export const TRADE_DETAIL_QUERY_KEY = ["tradeDetail"] as const;

export const tradeDetailQueryKey = (tradeId: string | null) =>
  [...TRADE_DETAIL_QUERY_KEY, tradeId] as const;

export const getTradeDetailErrorMessage = createErrorMessage({
  status: {
    404: "거래 게시물을 찾을 수 없습니다.",
    429: TOO_MANY_REQUESTS_MESSAGE,
  },
  preferServerMessage: true,
  fallback: "거래 상세를 불러오지 못했습니다.",
});

export const useTradeDetail = (tradeId: string | null) =>
  useQuery({
    queryKey: tradeDetailQueryKey(tradeId),
    queryFn: tradeId === null ? skipToken : () => getTrade(tradeId),
  });
