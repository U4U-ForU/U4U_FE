"use client";

import { useQuery } from "@tanstack/react-query";
import { createErrorMessage, TOO_MANY_REQUESTS_MESSAGE } from "@u4u/shared";
import { getRecipes } from "../api/recipe";
import { toRecipes } from "./recipes";

export const RECIPES_QUERY_KEY = ["recipes"] as const;

export const getRecipesErrorMessage = createErrorMessage({
  status: {
    429: TOO_MANY_REQUESTS_MESSAGE,
  },
  preferServerMessage: true,
  fallback: "조합법 목록을 불러올 수 없습니다.",
});

export const useRecipes = () =>
  useQuery({
    queryKey: RECIPES_QUERY_KEY,
    queryFn: getRecipes,
    select: toRecipes,
  });
