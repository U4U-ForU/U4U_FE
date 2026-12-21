"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createErrorMessage, TOO_MANY_REQUESTS_MESSAGE } from "@u4u/shared";
import { updateTradeTitle } from "../../api/trade";
import { TRADES_QUERY_KEY } from "../list/useTrades";
import { MY_TRADES_QUERY_KEY } from "../list/useMyTrades";
import { tradeDetailQueryKey } from "./useTradeDetail";
import { isTradeGoneError } from "./tradeGone";

export const getUpdateTradeTitleErrorMessage = createErrorMessage({
  status: {
    400: "제목은 1~100자로 입력해주세요.",
    403: "해당 거래를 수정할 권한이 없습니다.",
    404: "거래 게시물을 찾을 수 없습니다.",
    409: "이미 성사되어 수정할 수 없는 거래입니다.",
    429: TOO_MANY_REQUESTS_MESSAGE,
  },
  preferServerMessage: true,
  fallback: "거래 제목 수정에 실패했습니다. 잠시 후 다시 시도해주세요.",
});

export const useUpdateTradeTitle = () => {
  const queryClient = useQueryClient();

  const refreshTrade = (tradeId: string) => {
    queryClient.invalidateQueries({ queryKey: tradeDetailQueryKey(tradeId) });
    queryClient.invalidateQueries({ queryKey: TRADES_QUERY_KEY });
    queryClient.invalidateQueries({ queryKey: MY_TRADES_QUERY_KEY });
  };

  return useMutation({
    mutationFn: updateTradeTitle,
    onSuccess: (_result, { tradeId }) => refreshTrade(tradeId),
    onError: (failure, { tradeId }) => {
      if (!isTradeGoneError(failure)) return;

      refreshTrade(tradeId);
    },
  });
};
