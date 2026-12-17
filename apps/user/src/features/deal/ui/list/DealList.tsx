"use client";

import { Fragment, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import styled from "@emotion/styled";
import FilterBoxList from "./FilterBoxList";
import EmptyList from "@/src/shared/ui/EmptyList";
import Room from "./Room";
import type { DealFilter, DealRoom, DealStatus } from "../../model/list/types";

const EMPTY_MESSAGE: Record<DealFilter, string> = {
  전체: "거래 중인 방이 없습니다.",
  "내 글": "작성한 글이 없습니다.",
  "내 댓글": "작성한 댓글이 없습니다.",
};

const VISIBLE_STATUSES: Record<DealFilter, DealStatus[]> = {
  전체: ["내 글", "내 댓글"],
  "내 글": ["내 글"],
  "내 댓글": ["내 댓글"],
};

interface DealListProps {
  rooms: DealRoom[];
  errorViews?: Partial<Record<DealStatus, ReactNode>>;
  isLoading?: boolean;
}

export default function DealList({
  rooms,
  errorViews,
  isLoading = false,
}: DealListProps) {
  const router = useRouter();
  const [filter, setFilter] = useState<DealFilter>("전체");

  const filteredRooms =
    filter === "전체" ? rooms : rooms.filter((room) => room.status === filter);
  const shownStatuses = VISIBLE_STATUSES[filter].filter((status) =>
    Boolean(errorViews?.[status]),
  );
  const showEmpty = shownStatuses.length === 0;
  const emptyText = isLoading ? "로딩 중입니다" : EMPTY_MESSAGE[filter];

  return (
    <>
      <FilterBoxList value={filter} onChange={setFilter} />
      {shownStatuses.map((status) => (
        <Fragment key={status}>{errorViews?.[status]}</Fragment>
      ))}
      {filteredRooms.length === 0 ? (
        showEmpty && <EmptyList text={emptyText} />
      ) : (
        <RoomList>
          {filteredRooms.map((room) => (
            <Room
              key={room.id}
              name={room.name}
              items={room.items}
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
