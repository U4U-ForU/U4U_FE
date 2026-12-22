import { api } from "@/src/shared/api";
import type { RecipeResponse } from "./type";

export const getRecipesApi = async () => {
  const response = await api.get<RecipeResponse[]>(
    "/api/admin/cauldron/recipes",
  );

  return response.data;
};

export const getRecipeApi = async (recipeId: string) => {
  const response = await api.get<RecipeResponse>(
    `/api/admin/cauldron/recipes/${recipeId}`,
  );

  return response.data;
};
