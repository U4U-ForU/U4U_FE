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
          <Icon>
            <Image src="/icon/dropdown.svg" width={10} height={6} alt="" />
          </Icon>
        }
      />
    </Container>
  );
}

const Container = styled.div`
  display: flex;
  margin-left: auto;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 10px;
`;

const Icon = styled.div`
  width: 24px;
  height: 24px;
  display: flex;
  justify-content: center;
  align-items: center;
`;
