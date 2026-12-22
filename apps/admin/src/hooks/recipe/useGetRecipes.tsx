"use client";

import { useQuery } from "@tanstack/react-query";
import { getRecipesApi } from "@/src/api/Recipe";
import { createErrorMessage, TOO_MANY_REQUESTS_MESSAGE } from "@u4u/shared";
import { toRecipes } from "@/src/components/recipes/recipe";

export const RECIPES_QUERY_KEY = ["recipes"] as const;

export const getRecipesErrorMessage = createErrorMessage({
  status: {
    403: "접근 권한이 없습니다.",
    429: TOO_MANY_REQUESTS_MESSAGE,
  },
  preferServerMessage: true,
  fallback: "조합법 목록을 불러오지 못했습니다.",
});

export default function useGetRecipes() {
  return useQuery({
    queryKey: RECIPES_QUERY_KEY,
    queryFn: getRecipesApi,
    select: toRecipes,
  });
}
