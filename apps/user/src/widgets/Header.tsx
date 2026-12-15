"use client";

import styled from "@emotion/styled";
import Coin from "../entities/user/ui/Coin";
import UserProfile from "../entities/user/ui/Profile";
import { useCurrency } from "@/src/entities/user/model/useCurrency";

interface MainHeaderProps {
  onProfileClick?: () => void;
}

export default function MainHeader({ onProfileClick }: MainHeaderProps) {
  const currency = useCurrency();

  return (
    <Wrapper>
      <Coin coin={currency} />
      <UserProfile onClick={onProfileClick} />
    </Wrapper>
  );
}

const Wrapper = styled.div`
  display: flex;
  width: 100%;
  align-items: center;
  justify-content: space-between;
`;
