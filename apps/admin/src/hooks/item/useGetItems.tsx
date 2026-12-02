"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { getItemsApi } from "@/src/api/Item";
import type { GetItemsParams } from "@/src/api/Item/type";
import {
  createErrorMessage,
  TOO_MANY_REQUESTS_MESSAGE,
} from "@/src/shared/api/errorResponse";

export const ITEMS_QUERY_KEY = ["items"] as const;

export const getItemsErrorMessage = createErrorMessage({
  status: {
    400: "조회 조건이 올바르지 않습니다.",
    403: "접근 권한이 없습니다.",
    429: TOO_MANY_REQUESTS_MESSAGE,
  },
  preferServerMessage: true,
  fallback: "아이템 목록을 불러오지 못했습니다.",
});

export default function useGetItems({
  status,
  sort,
  keyword,
}: GetItemsParams = {}) {
  return useQuery({
    queryKey: [...ITEMS_QUERY_KEY, status, sort, keyword],
    queryFn: () => getItemsApi({ status, sort, keyword }),
    placeholderData: keepPreviousData,
  });
}
