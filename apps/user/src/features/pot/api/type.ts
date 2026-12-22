export interface RecipeItemResponseProps {
  itemId: string;
  name: string;
  imageUrl: string;
  status: string;
}

export interface RecipeResponseProps {
  recipeId: string;
  resultItem: RecipeItemResponseProps;
  materials: RecipeItemResponseProps[];
  status: string;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
}
