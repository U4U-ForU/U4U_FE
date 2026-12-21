"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createErrorMessage, TOO_MANY_REQUESTS_MESSAGE } from "@u4u/shared";
import { deleteTrade } from "../../api/trade";
import { INVENTORY_QUERY_KEY } from "@/src/features/inventory/model/useInventory";
import { TRADES_QUERY_KEY } from "../list/useTrades";
import { MY_TRADES_QUERY_KEY } from "../list/useMyTrades";
import { isTradeGoneError } from "./tradeGone";

export const getDeleteTradeErrorMessage = createErrorMessage({
  status: {
    403: "해당 거래를 삭제할 권한이 없습니다.",
    404: "거래 게시물을 찾을 수 없습니다.",
    409: "이미 성사되어 삭제할 수 없는 거래입니다.",
    429: TOO_MANY_REQUESTS_MESSAGE,
  },
  preferServerMessage: true,
  fallback: "거래 게시물 삭제에 실패했습니다. 잠시 후 다시 시도해주세요.",
});

export const useDeleteTrade = () => {
  const queryClient = useQueryClient();

  const refreshTrades = () => {
    queryClient.invalidateQueries({ queryKey: TRADES_QUERY_KEY });
    queryClient.invalidateQueries({ queryKey: MY_TRADES_QUERY_KEY });
    queryClient.invalidateQueries({ queryKey: INVENTORY_QUERY_KEY });
  };

  return useMutation({
    mutationFn: deleteTrade,
    onSuccess: refreshTrades,
    onError: (failure) => {
      if (!isTradeGoneError(failure)) return;

      refreshTrades();
    },
  });
};
