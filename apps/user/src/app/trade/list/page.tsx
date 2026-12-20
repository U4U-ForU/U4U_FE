"use client";

import { Global, css } from "@emotion/react";
import styled from "@emotion/styled";
import Header from "@/src/shared/ui/Header";
import DealList from "@/src/features/trade";
import {
  getMyTradesErrorMessage,
  useMyTrades,
} from "@/src/features/trade/model/list/useMyTrades";
import {
  getMyCommentedTradesErrorMessage,
  useMyCommentedTrades,
} from "@/src/features/trade/model/list/useMyCommentedTrades";
import {
  getTradesErrorMessage,
  useTrades,
} from "@/src/features/trade/model/list/useTrades";
import type { DealStatus } from "@/src/features/trade/model/list/types";
import ListError from "@/src/shared/ui/ListError";
import { Button } from "@u4u/ui";
import { getLoginId, useBackTo } from "@u4u/shared";
import Page from "@/src/shared/ui/PageFrame";
import { Suspense, useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export default function List() {
  return (
    <Suspense>
      <TradeList />
    </Suspense>
  );
}

function TradeList() {
  const searchParams = useSearchParams();
  const filter = searchParams.get("filter") ?? "전체";
  const goBack = useBackTo(
    searchParams.get("from") === "inventory"
      ? `/inventory?filter=${encodeURIComponent(filter)}`
      : "/main",
  );
  const router = useRouter();
  const trades = useTrades();
  const myTrades = useMyTrades();
  const commentedTrades = useMyCommentedTrades();

  const myLoginId = getLoginId();

  const allRooms = useMemo(
    () =>
      (trades.data ?? []).map((room) =>
        room.authorLoginId === myLoginId
          ? { ...room, status: "내 글" as DealStatus }
          : room,
      ),
    [trades.data, myLoginId],
  );

  return (
    <Page>
      <Global styles={dealBackground} />
      <Header title="거래 목록" onBackPress={goBack} />

      <DealList
        roomsByFilter={{
          전체: allRooms,
          "내 글": myTrades.data ?? [],
          "내 댓글": commentedTrades.data ?? [],
        }}
        loadingFilters={{
          전체: trades.isPending,
          "내 글": myTrades.isPending,
          "내 댓글": commentedTrades.isPending,
        }}
        errorViews={{
          전체: trades.error && (
            <ListError
              message={getTradesErrorMessage(trades.error)}
              isRetrying={trades.isFetching}
              onRetry={() => trades.refetch()}
              inline
            />
          ),
          "내 글": myTrades.error && (
            <ListError
              message={getMyTradesErrorMessage(myTrades.error)}
              isRetrying={myTrades.isFetching}
              onRetry={() => myTrades.refetch()}
              inline
            />
          ),
          "내 댓글": commentedTrades.error && (
            <ListError
              message={getMyCommentedTradesErrorMessage(commentedTrades.error)}
              isRetrying={commentedTrades.isFetching}
              onRetry={() => commentedTrades.refetch()}
              inline
            />
          ),
        }}
      />
      <CreateButton
        text="거래 생성"
        onClick={() => router.push("/trade/create")}
        fontColor="white"
        backgroundColor="#FFD0D0"
        borderColor="#DFAFAF"
        fontBorderColor="#A75959"
        boxShadow={false}
        type="button"
      />
    </Page>
  );
}

const CreateButton = styled(Button)`
  margin-top: auto;
  align-self: center;
`;

const dealBackground = css`
  .app-background {
    background-image: url("/img/background/100.png");
  }
`;
