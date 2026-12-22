import RecipeCard from "./RecipeCard";
import styled from "@emotion/styled";
import type { Recipe } from "./recipe";

interface RecipesListProps {
  recipes?: Recipe[];
  isLoading: boolean;
  errorMessage: string;
  isFetching: boolean;
  onRetry: () => void;
  onSelect: (recipe: Recipe) => void;
}

export default function RecipesList({
  recipes,
  isLoading,
  errorMessage,
  isFetching,
  onRetry,
  onSelect,
}: RecipesListProps) {
  if (isLoading) return <Message>불러오는 중이에요</Message>;

  const errorView = errorMessage && (
    <Message role="alert" $compact={Boolean(recipes)}>
      {errorMessage}
      <RetryButton type="button" onClick={onRetry} disabled={isFetching}>
        {isFetching ? "다시 불러오는 중" : "다시 시도"}
      </RetryButton>
    </Message>
  );

  if (!recipes) return errorView;

  return (
    <>
      {errorView}
      {recipes.length === 0 ? (
        <Message>등록된 조합법이 없어요</Message>
      ) : (
        <Wrapper $isFetching={isFetching}>
          {recipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} onSelect={onSelect} />
          ))}
        </Wrapper>
      )}
    </>
  );
}

const Wrapper = styled.div<{ $isFetching: boolean }>`
  display: grid;
  grid-template-columns: repeat(3, max-content);
  justify-content: center;
  gap: 48px 32px;
  margin: 48px 0px;
  opacity: ${({ $isFetching }) => ($isFetching ? 0.5 : 1)};
  transition: opacity 0.2s;
`;

const Message = styled.div<{ $compact?: boolean }>`
  display: flex;
  padding: ${({ $compact }) => ($compact ? "0 0 16px" : "80px 0")};
  flex-direction: column;
  align-items: center;
  gap: 8px;
  color: var(--gray-600, #8e8889);
  font-size: var(--typo-body-medium, 16px);
  font-weight: 600;
`;

const RetryButton = styled.button`
  padding: 4px 8px;
  border: none;
  background: none;
  color: inherit;
  font: inherit;
  text-decoration: underline;
  cursor: pointer;

  &:disabled {
    cursor: default;
    text-decoration: none;
  }
`;
