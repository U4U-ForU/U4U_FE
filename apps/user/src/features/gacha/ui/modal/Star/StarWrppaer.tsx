import styled from "@emotion/styled";
import Image from "next/image";
import Star from "./Star";
import { useCurrency } from "@/src/entities/user/model/useCurrency";
import {
  GACHA_DRAW_COST,
  type GachaDrawCount,
} from "@/src/features/gacha/model/types";

interface StarWrppaerProps {
  drawCount: GachaDrawCount;
}

export default function StarWrppaer({ drawCount }: StarWrppaerProps) {
  const currency = useCurrency();
  const drawCost = GACHA_DRAW_COST[drawCount];

  return (
    <StarWrapper>
      <Star
        state="before"
        count={currency}
        fontColor="#8E8889"
        backgroundColor="#E0DDDD"
        boxShadow={false}
        borderColor="#D0CCCC"
      />
      <Image src={"/img/Gacha/arrow.svg"} width={12} height={10} alt="화살표" />
      <Star
        state="after"
        count={Math.max(currency - drawCost, 0)}
        fontColor="#A75959"
        backgroundColor="#FFE7E7"
        boxShadow={false}
        borderColor="#DFAFAF"
      />
    </StarWrapper>
  );
}

const StarWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`;
