"use client";

import styled from "@emotion/styled";
import Image from "next/image";
import { DropDown as BaseDropDown, type DropDownProps } from "@u4u/ui";

export default function DropDown<T extends string>(
  props: Omit<DropDownProps<T>, "icon" | "className">,
) {
  return (
    <Container>
      <BaseDropDown
        {...props}
        icon={
          <div>
            <Image
              src="/img/dropdown/icon/UI_actions/Vector.svg"
              width={24}
              height={24}
              alt=""
            />
          </div>
        }
      />
    </Container>
  );
}

const Container = styled.div`
  display: flex;
  margin-top: var(--space-16, 16px);
  width: 100%;
  max-width: 393px;
  padding: var(--space-16, 16px) 20px;
  flex-direction: column;
  justify-content: center;
  align-items: flex-end;
  gap: 10px;
`;
