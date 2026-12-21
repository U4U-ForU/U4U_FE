"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createErrorMessage, TOO_MANY_REQUESTS_MESSAGE } from "@u4u/shared";
import { createTradeComment } from "../../api/trade";
import { INVENTORY_QUERY_KEY } from "@/src/features/inventory/model/useInventory";
import { TRADES_QUERY_KEY } from "../list/useTrades";
import { MY_COMMENTED_TRADES_QUERY_KEY } from "../list/useMyCommentedTrades";
import { tradeDetailQueryKey } from "./useTradeDetail";

export const getCreateTradeCommentErrorMessage = createErrorMessage({
  status: {
    400: "아이템을 1개 이상 10개 이하로 선택해주세요.",
    403: "내 거래에는 제안할 수 없습니다.",
    404: "거래 게시물을 찾을 수 없습니다.",
    409: "이미 보낸 제안이 있거나 처리된 거래입니다.",
    429: TOO_MANY_REQUESTS_MESSAGE,
  },
  preferServerMessage: true,
  fallback: "거래 제안 전송에 실패했습니다. 잠시 후 다시 시도해주세요.",
});

export const useCreateTradeComment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createTradeComment,
    onSuccess: (_result, { tradeId }) => {
      queryClient.invalidateQueries({ queryKey: tradeDetailQueryKey(tradeId) });
      queryClient.invalidateQueries({ queryKey: TRADES_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: INVENTORY_QUERY_KEY });
      queryClient.invalidateQueries({
        queryKey: MY_COMMENTED_TRADES_QUERY_KEY,
      });
    },
  });
};
