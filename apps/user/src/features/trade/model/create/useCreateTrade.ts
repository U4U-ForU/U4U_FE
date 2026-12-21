"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createErrorMessage, TOO_MANY_REQUESTS_MESSAGE } from "@u4u/shared";
import { createTrade } from "../../api/trade";
import { INVENTORY_QUERY_KEY } from "@/src/features/inventory/model/useInventory";
import { MY_TRADES_QUERY_KEY } from "../list/useMyTrades";

export const getCreateTradeErrorMessage = createErrorMessage({
  status: {
    400: "거래 정보를 다시 확인해주세요.",
    429: TOO_MANY_REQUESTS_MESSAGE,
  },
  preferServerMessage: true,
  fallback: "거래 게시물 등록에 실패했습니다. 잠시 후 다시 시도해주세요.",
});

export const useCreateTrade = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createTrade,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: INVENTORY_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: MY_TRADES_QUERY_KEY });
    },
  });
};
