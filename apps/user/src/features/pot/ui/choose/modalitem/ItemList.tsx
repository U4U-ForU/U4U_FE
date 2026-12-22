import Item from "./Item";
import styled from "@emotion/styled";
import type { RecipeItem } from "@/src/features/pot/model/types";

interface ItemListProps {
  items: RecipeItem[];
}

export default function ItemList({ items }: ItemListProps) {
  return (
    <SubItems>
      {items.map((item, index) => (
        <Item key={`${item.itemId}-${index}`} item={item} />
      ))}
    </SubItems>
  );
}

const SubItems = styled.div`
  display: flex;

  & > * + * {
    margin-left: -14px;
  }
`;
