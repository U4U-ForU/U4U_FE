import { api } from "@/src/shared/api";
import type {
  CreateRecipeRequest,
  DeleteRecipeResponse,
  RecipeResponse,
  UpdateRecipeRequest,
} from "./type";

export const getRecipesApi = async () => {
  const response = await api.get<RecipeResponse[]>(
    "/api/admin/cauldron/recipes",
  );

  return response.data;
};

export const createRecipeApi = async (body: CreateRecipeRequest) => {
  const response = await api.post<RecipeResponse>(
    "/api/admin/cauldron/recipes",
    body,
  );

  return response.data;
};

export const getRecipeApi = async (recipeId: string) => {
  const response = await api.get<RecipeResponse>(
    `/api/admin/cauldron/recipes/${recipeId}`,
  );

  return response.data;
};

export const updateRecipeApi = async ({
  recipeId,
  ...body
}: UpdateRecipeRequest) => {
  const response = await api.patch<RecipeResponse>(
    `/api/admin/cauldron/recipes/${recipeId}`,
    body,
  );

  return response.data;
};

export const deleteRecipeApi = async (recipeId: string) => {
  const response = await api.delete<DeleteRecipeResponse>(
    `/api/admin/cauldron/recipes/${recipeId}`,
  );

  return response.data;
};
