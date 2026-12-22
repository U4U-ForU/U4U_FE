"use client";

import RecipesList from "@/src/components/recipes/RecipesList";
import RecombModal from "@/src/components/submit/modal/RecombModal";
import ResultModal from "@/src/components/submit/modal/ResultModal";
import useGetRecipes, {
  getRecipesErrorMessage,
} from "@/src/hooks/recipe/useGetRecipes";
import styled from "@emotion/styled";
import { Button } from "@u4u/ui";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Page() {
  const router = useRouter();
  const [selectedRecipeId, setSelectedRecipeId] = useState<string | null>(null);
  const [isDeletedOpen, setIsDeletedOpen] = useState(false);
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
      <ButtonWrapper>
        <Button
          text="조합법 추가"
          fontColor="white"
          backgroundColor="#FFD0D0"
          fontBorderColor="#A75959"
          borderColor="#DFAFAF"
          boxShadow={false}
          onClick={() => router.push("/recipes/create")}
        />
      </ButtonWrapper>

      {selected && (
        <RecombModal
          recipe={selected}
          onClose={() => setSelectedRecipeId(null)}
          onDeleted={() => {
            setSelectedRecipeId(null);
            setIsDeletedOpen(true);
          }}
        />
      )}

      {isDeletedOpen && (
        <ResultModal type="삭제" onConfirm={() => setIsDeletedOpen(false)} />
      )}
    </div>
  );
}

const ButtonWrapper = styled.div`
  position: fixed;
  right: 250px;
  bottom: 40px;
  z-index: 1;
  white-space: nowrap;
  width: 200px;
`;
