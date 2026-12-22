"use client";

import { skipToken, useQuery } from "@tanstack/react-query";
import { createErrorMessage, TOO_MANY_REQUESTS_MESSAGE } from "@u4u/shared";
import { getRecipe } from "../api/recipe";
import { toRecipe } from "./recipes";
import { RECIPES_QUERY_KEY } from "./useRecipes";

export const recipeQueryKey = (recipeId: string | null) =>
  [...RECIPES_QUERY_KEY, recipeId] as const;

export const getRecipeErrorMessage = createErrorMessage({
  status: {
    404: "조합법을 찾을 수 없습니다.",
    429: TOO_MANY_REQUESTS_MESSAGE,
  },
  preferServerMessage: true,
  fallback: "조합법을 불러올 수 없습니다.",
});

export const useRecipe = (recipeId: string | null) =>
  useQuery({
    queryKey: recipeQueryKey(recipeId),
    queryFn: recipeId === null ? skipToken : () => getRecipe(recipeId),
    select: toRecipe,
  });
