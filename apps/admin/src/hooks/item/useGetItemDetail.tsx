"use client";

import { useQuery } from "@tanstack/react-query";
import { getItemDetailApi } from "@/src/api/Item";
import {
  createErrorMessage,
  TOO_MANY_REQUESTS_MESSAGE,
} from "@/src/shared/api/errorResponse";

export const ITEM_DETAIL_QUERY_KEY = ["itemDetail"] as const;

export const getItemDetailErrorMessage = createErrorMessage({
  status: {
    403: "접근 권한이 없습니다.",
    404: "아이템을 찾을 수 없습니다.",
    429: TOO_MANY_REQUESTS_MESSAGE,
  },
  preferServerMessage: true,
  fallback: "아이템 상세를 불러오지 못했습니다.",
});

export default function useGetItemDetail(itemId: string) {
  return useQuery({
    queryKey: [...ITEM_DETAIL_QUERY_KEY, itemId],
    queryFn: () => getItemDetailApi(itemId),
  });
}
