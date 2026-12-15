import styled from "@emotion/styled";
import Input from "./Input";
import type { SlotHighlight } from "../../shared/slotStyle";
import type { SlotItem } from "../../shared/dragType";

interface InputsProps {
  slots: (SlotItem | null)[];
  highlights: SlotHighlight[];
  onPick: (index: number) => void;
  onRemove: (index: number) => void;
  onDropItem: (index: number, item: SlotItem) => void;
  onOverChange: (index: number, isOver: boolean) => void;
}

export default function Inputs({
  slots,
  highlights,
  onPick,
  onRemove,
  onDropItem,
  onOverChange,
}: InputsProps) {
  return (
    <Wrapper>
      {slots.map((item, idx) => (
        <Input
          key={idx}
          item={item}
          index={idx}
          highlight={highlights[idx]}
          onPick={() => onPick(idx)}
          onRemove={() => onRemove(idx)}
          onDropItem={(dropped) => onDropItem(idx, dropped)}
          onOverChange={(isOver) => onOverChange(idx, isOver)}
        />
      ))}
    </Wrapper>
  );
}

const Wrapper = styled.div`
  display: flex;
  gap: 24px;
`;
