import ChooseBox from "./ChooseBox";
import styled from "@emotion/styled";
import type { Recipe } from "@/src/features/pot/model/types";

interface ChooseBoxListProps {
  recipes: Recipe[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}

export default function ChooseBoxList({
  recipes,
  selectedId,
  onSelect,
}: ChooseBoxListProps) {
  return (
    <Wrapper>
      {recipes.map((recipe) => (
        <ChooseBox
          key={recipe.id}
          result={recipe.result}
          materials={recipe.materials}
          selected={selectedId === recipe.id}
          onClick={() => onSelect(recipe.id)}
        />
      ))}
    </Wrapper>
  );
}

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  padding: 20px;
  gap: 16px;
`;
