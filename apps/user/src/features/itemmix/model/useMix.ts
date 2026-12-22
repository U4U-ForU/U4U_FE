"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createErrorMessage, TOO_MANY_REQUESTS_MESSAGE } from "@u4u/shared";
import {
  INVENTORY_QUERY_KEY,
} from "@/src/features/inventory/model/useInventory";
import { postMix } from "../api/mix";

export const getMixErrorMessage = createErrorMessage({
  status: {
    400: "섞기에 필요한 아이템 수량이 부족합니다.",
    404: "아이템을 찾을 수 없습니다.",
    409: "섞기 결과로 지급할 수 있는 아이템이 없습니다.",
    429: TOO_MANY_REQUESTS_MESSAGE,
  },
  preferServerMessage: true,
  fallback: "아이템 섞기에 실패했습니다.",
});

export const useMix = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: postMix,
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: INVENTORY_QUERY_KEY }),
  });
};
