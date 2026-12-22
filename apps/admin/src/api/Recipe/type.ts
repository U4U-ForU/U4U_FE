export interface RecipeItemResponse {
  itemId: string;
  name: string;
  imageUrl: string;
  status: string;
}

export interface RecipeResponse {
  recipeId: string;
  resultItem: RecipeItemResponse;
  materials: RecipeItemResponse[];
  status: string;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
}

export interface CreateRecipeRequest {
  resultItemId: string;
  materialItemIds: string[];
}

export interface UpdateRecipeRequest extends CreateRecipeRequest {
  recipeId: string;
}

export interface DeleteRecipeResponse {
  recipeId: string;
  status: string;
  deletedAt: string;
}
