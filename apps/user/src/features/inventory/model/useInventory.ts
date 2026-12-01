"use client";

import { useQuery } from "@tanstack/react-query";
import {
  createErrorMessage,
  TOO_MANY_REQUESTS_MESSAGE,
} from "@/src/shared/api/errorResponse";
import { getInventoryItems } from "../api/inventory";
import type { InventoryItemsProps } from "../api/type";

export const INVENTORY_QUERY_KEY = ["inventory"] as const;

export const getInventoryErrorMessage = createErrorMessage({
  status: {
    400: "정렬 기준이 올바르지 않습니다.",
    429: TOO_MANY_REQUESTS_MESSAGE,
  },
  preferServerMessage: true,
  fallback: "인벤토리를 불러오지 못했습니다.",
});

export const useInventory = ({ sort, keyword }: InventoryItemsProps = {}) =>
  useQuery({
    queryKey: [...INVENTORY_QUERY_KEY, sort, keyword],
    queryFn: () => getInventoryItems({ sort, keyword }),
  });
