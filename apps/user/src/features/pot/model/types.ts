export interface RecipeItem {
  itemId: string;
  name: string;
  imageUrl: string;
}

export interface Recipe {
  id: string;
  result: RecipeItem;
  materials: RecipeItem[];
}
