import type { RecipeItemResponse, RecipeResponse } from "@/src/api/Recipe/type";
import type { SlotItem } from "./modify/shared/dragType";

export interface Recipe {
  id: string;
  result: SlotItem;
  ingredients: SlotItem[];
}

const toSlotItem = ({
  itemId,
  name,
  imageUrl,
}: RecipeItemResponse): SlotItem => ({ itemId, name, imageUrl });

export const toRecipe = (recipe: RecipeResponse): Recipe => ({
  id: recipe.recipeId,
  result: toSlotItem(recipe.resultItem),
  ingredients: recipe.materials.map(toSlotItem),
});

export const toRecipes = (recipes: RecipeResponse[]): Recipe[] =>
  recipes.map(toRecipe);
