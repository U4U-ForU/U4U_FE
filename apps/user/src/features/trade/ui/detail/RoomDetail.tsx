import DealItemList from "../item/DealItemList";
import styled from "@emotion/styled";
import type { ReactNode } from "react";
import type { DealRoomItem } from "../../model/list/types";

interface RoomDetailProps {
  title: string;
  date: string;
  nickname: string;
  loginId: string;
  text: string;
  items: DealRoomItem[];
  commentCount: number;
  menu?: ReactNode;
  children?: ReactNode;
}

export default function RoomDetail({
  title,
  date,
  nickname,
  loginId,
  text,
  items,
  commentCount,
  menu,
  children,
}: RoomDetailProps) {
  return (
    <Wrapper>
      <TopInfo>
        <TitleBlock>
          <TitleRow>
            <Title>{title}</Title>
            {menu}
          </TitleRow>
          <InfoDetail>
            {nickname}
            {loginId && ` (@${loginId})`}
          </InfoDetail>
        </TitleBlock>

        {text && <Text>{text}</Text>}

        <DealItemList items={items} showAll />
      </TopInfo>
      
      <InfoDetail>{date}</InfoDetail>

      <CommentCount>댓글 {commentCount}개</CommentCount>

      {children}
    </Wrapper>
  );
}

const CommentCount = styled.div`
  text-align: center;

  /* body/body-small */
  font-family: Pretendard;
  color: var(--gray-700, #504a4c);
  font-size: var(--typo-body-small, 14px);
  font-style: normal;
  font-weight: 400;
  line-height: 150%; /* 21px */
  display: flex;
  padding: var(--space-6, 6px);
  flex-direction: column;
  align-items: flex-start;
  align-self: stretch;
  border-top: 1px solid var(--gray-400, #d0cccc);
  border-bottom: 1px solid var(--gray-400, #d0cccc);
`;

const Text = styled.div`
  color: var(--gray-700, #504a4c);

  /* body/body-medium */
  font-family: Pretendard;
  font-size: var(--typo-body-medium, 16px);
  font-style: normal;
  font-weight: 400;
  line-height: 150%; /* 24px */
  color: var(--gray-700, #504a4c);
`;

const TitleBlock = styled.div`
  align-self: stretch;
`;

const TitleRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
`;

const TopInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: start;
`;

const InfoDetail = styled.div`
  color: var(--gray-600, #8e8889);

  /* body/body-small */
  font-family: Pretendard;
  font-size: var(--typo-body-small, 14px);
  font-style: normal;
  font-weight: 400;
  line-height: 150%; /* 21px */
`;

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--space-20, 20px);
  width: 353px;
  padding: var(--space-20, 20px);
  border-radius: var(--radius-md, 12px);
  background: #fff;
`;

const Title = styled.div`
  min-width: 0;
  overflow-wrap: anywhere;
  color: var(--gray-700, #504a4c);
  font-family: "Cafe24 Ssurround";
  font-size: 20px;
  font-style: normal;
  font-weight: 700;
  line-height: 150%; /* 30px */
`;
