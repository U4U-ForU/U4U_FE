"use client";

import { skipToken, useQuery } from "@tanstack/react-query";
import { createErrorMessage, TOO_MANY_REQUESTS_MESSAGE } from "@u4u/shared";
import { getItemDetail } from "../api/item";

export const ITEM_DETAIL_QUERY_KEY = ["itemDetail"] as const;

export const getItemDetailErrorMessage = createErrorMessage({
  status: {
    404: "보유한 아이템을 찾을 수 없습니다.",
    429: TOO_MANY_REQUESTS_MESSAGE,
  },
  preferServerMessage: true,
  fallback: "아이템 정보를 불러오지 못했습니다.",
});

export const useItemDetail = (itemId: string | null) =>
  useQuery({
    queryKey: [...ITEM_DETAIL_QUERY_KEY, itemId],
    queryFn: itemId === null ? skipToken : () => getItemDetail(itemId),
  });
