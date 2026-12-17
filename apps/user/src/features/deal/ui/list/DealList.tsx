"use client";

import { useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import styled from "@emotion/styled";
import FilterBoxList from "./FilterBoxList";
import EmptyList from "@/src/shared/ui/EmptyList";
import Room from "./Room";
import type { DealFilter, DealRoom } from "../../model/list/types";

const EMPTY_MESSAGE: Record<DealFilter, string> = {
  전체: "거래 중인 방이 없습니다.",
  "내 글": "작성한 글이 없습니다.",
  "내 댓글": "작성한 댓글이 없습니다.",
};

interface DealListProps {
  rooms: DealRoom[];
  errorView?: ReactNode;
}

export default function DealList({ rooms, errorView }: DealListProps) {
  const router = useRouter();
  const [filter, setFilter] = useState<DealFilter>("전체");

  const filteredRooms =
    filter === "전체" ? rooms : rooms.filter((room) => room.status === filter);
  const showError = filter !== "내 댓글" && Boolean(errorView);

  return (
    <>
      <FilterBoxList value={filter} onChange={setFilter} />
      {showError && errorView}
      {filteredRooms.length === 0 ? (
        !showError && <EmptyList text={EMPTY_MESSAGE[filter]} />
      ) : (
        <RoomList>
          {filteredRooms.map((room) => (
            <Room
              key={room.id}
              name={room.name}
              itemCount={room.itemCount}
              commentCount={room.commentCount}
              nickname={room.nickname}
              onClick={() =>
                router.push(
                  `${room.status === "내 글" ? "/trade/mytrade" : "/trade/detail"}?room=${room.id}`,
                )
              }
            />
          ))}
        </RoomList>
      )}
    </>
  );
}

const RoomList = styled.div`
  display: flex;
  flex: 1;
  padding: 0 20px 20px;
  flex-direction: column;
  gap: 12px;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
`;
