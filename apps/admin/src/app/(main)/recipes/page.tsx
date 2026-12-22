"use client";

import RecipesList from "@/src/components/recipes/RecipesList";
import RecombModal from "@/src/components/submit/modal/RecombModal";
import useGetRecipes, {
  getRecipesErrorMessage,
} from "@/src/hooks/recipe/useGetRecipes";
import { useState } from "react";

export default function Page() {
  const [selectedRecipeId, setSelectedRecipeId] = useState<string | null>(null);
  const {
    data: recipes,
    isPending,
    isFetching,
    error,
    refetch,
  } = useGetRecipes();
  const selected =
    recipes?.find((recipe) => recipe.id === selectedRecipeId) ?? null;

  if (selectedRecipeId !== null && !selected) {
    setSelectedRecipeId(null);
  }

  return (
    <div>
      <RecipesList
        recipes={recipes}
        isLoading={isPending}
        errorMessage={error ? getRecipesErrorMessage(error) : ""}
        isFetching={isFetching}
        onRetry={() => refetch()}
        onSelect={(recipe) => setSelectedRecipeId(recipe.id)}
      />

      {selected && (
        <RecombModal
          recipe={selected}
          onClose={() => setSelectedRecipeId(null)}
        />
      )}
    </div>
  );
}
