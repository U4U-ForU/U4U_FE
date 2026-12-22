"use client";

import { useQuery } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { getRecipeApi } from "@/src/api/Recipe";
import { createErrorMessage, TOO_MANY_REQUESTS_MESSAGE } from "@u4u/shared";
import { toRecipe } from "@/src/components/recipes/recipe";
import { RECIPES_QUERY_KEY } from "./useGetRecipes";

export const isRecipeGoneError = (error: unknown) =>
  isAxiosError(error) && error.response?.status === 404;

export const getRecipeErrorMessage = createErrorMessage({
  status: {
    403: "접근 권한이 없습니다.",
    404: "조합법을 찾을 수 없습니다.",
    429: TOO_MANY_REQUESTS_MESSAGE,
  },
  preferServerMessage: true,
  fallback: "조합법을 불러오지 못했습니다.",
});

export default function useGetRecipe(recipeId: string) {
  return useQuery({
    queryKey: [...RECIPES_QUERY_KEY, recipeId],
    queryFn: () => getRecipeApi(recipeId),
    select: toRecipe,
  });
}
