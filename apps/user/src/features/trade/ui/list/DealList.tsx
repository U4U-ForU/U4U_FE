"use client";

import { useState, type ReactNode } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import styled from "@emotion/styled";
import FilterBoxList from "./FilterBoxList";
import EmptyList from "@/src/shared/ui/EmptyList";
import Room from "./Room";
import type { DealFilter, DealRoom } from "../../model/list/types";
import { listBackQuery } from "../../model/list/listBackQuery";

const EMPTY_MESSAGE: Record<DealFilter, string> = {
  전체: "거래 중인 방이 없습니다.",
  "내 글": "작성한 글이 없습니다.",
  "내 댓글": "작성한 댓글이 없습니다.",
};

interface DealListProps {
  roomsByFilter: Record<DealFilter, DealRoom[]>;
  errorViews?: Partial<Record<DealFilter, ReactNode>>;
  loadingFilters?: Partial<Record<DealFilter, boolean>>;
}

export default function DealList({
  roomsByFilter,
  errorViews,
  loadingFilters,
}: DealListProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const backQuery = listBackQuery(searchParams);
  const [filter, setFilter] = useState<DealFilter>("전체");

  const rooms = roomsByFilter[filter];
  const errorView = errorViews?.[filter];
  const emptyText = loadingFilters?.[filter]
    ? "로딩 중입니다"
    : EMPTY_MESSAGE[filter];

  return (
    <>
      <FilterBoxList value={filter} onChange={setFilter} />
      {errorView}
      {rooms.length === 0 ? (
        !errorView && <EmptyList text={emptyText} />
      ) : (
        <RoomList>
          {rooms.map((room) => (
            <Room
              key={room.id}
              name={room.name}
              items={room.items}
              commentCount={room.commentCount}
              nickname={room.nickname}
              onClick={() =>
                router.push(
                  `${room.status === "내 글" ? "/trade/mytrade" : "/trade/detail"}?room=${room.id}${backQuery ? `&${backQuery}` : ""}`,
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
