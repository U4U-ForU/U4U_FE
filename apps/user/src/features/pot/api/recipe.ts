import { api } from "@/src/shared/api";
import type { RecipeResponseProps } from "./type";

export const getRecipes = async () => {
  const response = await api.get<RecipeResponseProps[]>(
    `/api/cauldron/recipes`,
  );

  return response.data;
};

export const getRecipe = async (recipeId: string) => {
  const response = await api.get<RecipeResponseProps>(
    `/api/cauldron/recipes/${recipeId}`,
  );

  return response.data;
};
