"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteRecipeApi } from "@/src/api/Recipe";
import { createErrorMessage, TOO_MANY_REQUESTS_MESSAGE } from "@u4u/shared";
import { RECIPES_QUERY_KEY } from "./useGetRecipes";

export const getDeleteRecipeErrorMessage = createErrorMessage({
  status: {
    403: "접근 권한이 없습니다.",
    404: "조합법을 찾을 수 없습니다.",
    429: TOO_MANY_REQUESTS_MESSAGE,
  },
  preferServerMessage: true,
  fallback: "조합법 삭제에 실패했습니다. 잠시 후 다시 시도해주세요.",
});

export default function useDeleteRecipe() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteRecipeApi,

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: RECIPES_QUERY_KEY });
    },
  });
}
