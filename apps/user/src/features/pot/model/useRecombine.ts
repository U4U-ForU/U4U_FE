"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createErrorMessage, TOO_MANY_REQUESTS_MESSAGE } from "@u4u/shared";
import {
  INVENTORY_QUERY_KEY,
} from "@/src/features/inventory/model/useInventory";
import { postRecombine } from "../api/recombine";
import { recipeQueryKey } from "./useRecipe";

export const getRecombineErrorMessage = createErrorMessage({
  status: {
    400: "재조합에 필요한 아이템 수량이 부족합니다.",
    404: "조합법을 찾을 수 없습니다.",
    429: TOO_MANY_REQUESTS_MESSAGE,
  },
  preferServerMessage: true,
  fallback: "재조합에 실패했습니다.",
});

export const useRecombine = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: postRecombine,
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: INVENTORY_QUERY_KEY }),
    onError: (_error, { recipeId }) => {
      queryClient.invalidateQueries({ queryKey: recipeQueryKey(recipeId) });
      queryClient.invalidateQueries({ queryKey: INVENTORY_QUERY_KEY });
    },
  });
};
