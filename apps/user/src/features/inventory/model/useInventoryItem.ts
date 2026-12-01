"use client";

import { useQuery } from "@tanstack/react-query";
import {
  createErrorMessage,
  TOO_MANY_REQUESTS_MESSAGE,
} from "@/src/shared/api/errorResponse";
import { getInventoryItem } from "../api/inventory";

export const INVENTORY_ITEM_QUERY_KEY = ["inventoryItem"] as const;

export const getInventoryItemErrorMessage = createErrorMessage({
  status: {
    404: "보유한 아이템을 찾을 수 없습니다.",
    429: TOO_MANY_REQUESTS_MESSAGE,
  },
  preferServerMessage: true,
  fallback: "아이템 정보를 불러오지 못했습니다.",
});

export const useInventoryItem = (itemId: string) =>
  useQuery({
    queryKey: [...INVENTORY_ITEM_QUERY_KEY, itemId],
    queryFn: () => getInventoryItem({ itemId }),
  });
