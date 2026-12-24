import type {
  RecipeItemResponseProps,
  RecipeResponseProps,
} from "../api/type";
import type { Recipe, RecipeItem } from "./types";

const toRecipeItem = ({
  itemId,
  name,
  imageUrl,
}: RecipeItemResponseProps): RecipeItem => ({ itemId, name, imageUrl });

export const toRecipe = (recipe: RecipeResponseProps): Recipe => ({
  id: recipe.recipeId,
  result: toRecipeItem(recipe.resultItem),
  materials: recipe.materials.map(toRecipeItem),
});

export const toRecipes = (recipes: RecipeResponseProps[]): Recipe[] =>
  recipes.map(toRecipe);
