import styled from "@emotion/styled";
import FilterBox from "./FilterBox";

interface FilterBoxListProps<T extends string> {
  options: readonly T[];
  value: T;
  onChange: (value: T) => void;
  getLabel?: (value: T) => string;
}

export default function FilterBoxList<T extends string>({
  options,
  value,
  onChange,
  getLabel = (option) => option,
}: FilterBoxListProps<T>) {
  return (
    <Wrapper>
      {options.map((option) => (
        <FilterBox
          key={option}
          text={getLabel(option)}
          isActive={option === value}
          onClick={() => onChange(option)}
        />
      ))}
    </Wrapper>
  );
}

const Wrapper = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
`;
